// Ví dụ 3D cho từng bài. Thêm ví dụ mới bằng cách thêm một mục vào bài tương ứng.
// n(id, loại khối, nhãn, cột, hàng, chú thích)
//   loại: user thief laptop server db queue doc wall layer tank ext box
// s(lời giải thích, luồng, trạng thái)
//   luồng: "a>b nhãn", "a>b! nhãn" bị chặn, "+a>b nhãn" chạy cùng lúc với luồng trước
//   trạng thái: { id: "ok|chú thích|mức đầy 0-1" }, gồm ok warn bad new off normal
window.EXAMPLES = (() => {
  const n = (id, kind, label, x, z = 0, sub = "", y = 0) => ({ id, kind, label, x, z, sub, y });
  const s = (text, flows = [], state = {}) => ({
    text,
    flows: flows.map((f) => {
      const [, plus, from, to, bang, label] = f.match(/^(\+?)(\w+)>(\w+)(!?)\s*(.*)$/);
      return { from, to, label, blocked: !!bang, together: !!plus };
    }),
    state: Object.fromEntries(Object.entries(state).map(([id, v]) => {
      const [kind, text, level] = v.split("|");
      return [id, { kind, text, level: level && Number(level) }];
    })),
  });
  const ex = (title, intro, nodes, steps, lesson) => ({ title, intro, nodes, steps, lesson });

  return {
    "01-devops/01-tong-quan": [
      ex("Một dòng code ra production", "Bạn sửa một lỗi chính tả trên trang chủ. Dòng code đó đi qua những đâu?",
        [n("dev", "laptop", "Máy của bạn", 0), n("ci", "server", "CI", 1), n("reg", "box", "Kho image", 2), n("stg", "server", "Staging", 3, -0.5), n("prod", "server", "Production", 3, 0.5, "bản cũ")],
        [
          s("Bạn đẩy code lên. CI tự chạy lint và test, và một test bị lỗi. Quy trình dừng, người dùng không bị ảnh hưởng.", ["dev>ci git push", "ci>reg! test lỗi"], { ci: "bad|test lỗi" }),
          s("Bạn sửa rồi đẩy lại. Lần này test qua, CI build ra image gắn mã commit a1b2c3.", ["dev>ci git push", "ci>reg a1b2c3"], { ci: "ok|đã qua", reg: "new|a1b2c3" }),
          s("Image được đưa lên staging để thử như thật.", ["reg>stg a1b2c3"], { reg: "new|a1b2c3", stg: "ok|a1b2c3" }),
          s("Chính image đó lên production, không build lại. Thứ bạn đã thử là thứ người dùng nhận.", ["reg>prod a1b2c3"], { reg: "new|a1b2c3", stg: "ok|a1b2c3", prod: "ok|a1b2c3" }),
        ], "Build một lần, dùng cho mọi môi trường. Lỗi bị chặn càng sớm càng rẻ."),
      ex("Ghi chú biến mất vì để trong RAM", "App chạy hai bản để chịu tải. Mỗi bản giữ ghi chú trong bộ nhớ riêng.",
        [n("u", "user", "Bạn", 0), n("lb", "box", "Load balancer", 1), n("a", "server", "App 1", 2, -0.5), n("b", "server", "App 2", 2, 0.5), n("db", "db", "Database", 3)],
        [
          s("Bạn thêm ghi chú. Request rơi vào App 1 và được lưu trong RAM của App 1.", ["u>lb thêm ghi chú", "lb>a lưu"], { a: "ok|có ghi chú", b: "normal|trống", db: "off|chưa dùng" }),
          s("Bạn tải lại trang. Lần này rơi vào App 2, nơi không có gì. Ghi chú như biến mất.", ["u>lb xem", "lb>b tìm", "b>u không có"], { a: "normal|có ghi chú", b: "bad|trống", db: "off|chưa dùng" }),
          s("Sửa: cả hai bản cùng lưu vào database.", ["u>lb thêm ghi chú", "lb>a", "a>db lưu"], { db: "ok|có ghi chú" }),
          s("Giờ vào bản nào cũng thấy ghi chú, và restart app không mất dữ liệu.", ["u>lb xem", "lb>b", "b>db tìm", "db>b có"], { b: "ok", db: "ok|có ghi chú" }),
        ], "Tiến trình không giữ trạng thái thì mới chạy nhiều bản và restart thoải mái được."),
    ],

    "01-devops/02-ci-cd": [
      ex("Canary: thử trên 1% người dùng", "Bản v2 đã qua test, nhưng bạn chưa chắc nó chạy tốt với người dùng thật.",
        [n("u", "user", "Người dùng", 0), n("lb", "box", "Chia traffic", 1), n("v1", "server", "Bản v1", 2, -0.5), n("v2", "server", "Bản v2", 2, 0.5), n("m", "doc", "Theo dõi lỗi", 3)],
        [
          s("99% vẫn vào v1. Chỉ 1% vào v2.", ["u>lb", "lb>v1 99%", "+lb>v2 1%"], { v1: "ok|99%", v2: "new|1%" }),
          s("Tỷ lệ lỗi của v2 vẫn thấp, nên nâng lên 10%.", ["lb>v1 90%", "+lb>v2 10%", "v2>m lỗi 0,1%"], { v1: "ok|90%", v2: "new|10%", m: "ok|bình thường" }),
          s("Ở mức 10%, lỗi vọt lên 5%. Hệ thống theo dõi báo động.", ["lb>v2 10%", "v2>m lỗi 5%"], { v1: "ok|90%", v2: "bad|lỗi 5%", m: "bad|báo động" }),
          s("Chuyển toàn bộ về v1. 90% người dùng chưa từng gặp lỗi này.", ["u>lb", "lb>v1 100%"], { v1: "ok|100%", v2: "off|đã rút", m: "ok|bình thường" }),
        ], "Canary không ngăn được lỗi, nó thu nhỏ số người gặp lỗi."),
      ex("Đổi tên cột mà không sập", "Đổi cột name thành full_name, trong khi code cũ và mới chạy cùng lúc.",
        [n("old", "server", "Code cũ", 0, -0.5), n("new", "server", "Code mới", 0, 0.5), n("c1", "db", "Cột name", 1.4, -0.5), n("c2", "db", "Cột full_name", 1.4, 0.5)],
        [
          s("Cách sai: đổi tên ngay. Code cũ vẫn đang chạy và tìm cột name, nên lỗi hàng loạt.", ["old>c1! đọc name", "new>c2 đọc full_name"], { old: "bad|lỗi", c1: "off|không còn", c2: "ok" }),
          s("Cách đúng, bước 1: chỉ thêm cột mới. Code cũ không bị ảnh hưởng.", ["old>c1 đọc, ghi"], { old: "ok", new: "off|chưa deploy", c1: "ok", c2: "new|còn trống" }),
          s("Bước 2: code mới ghi cả hai cột. Dữ liệu cũ được chép dần sang.", ["new>c1 ghi", "+new>c2 ghi", "c1>c2 chép dữ liệu cũ"], { old: "ok", new: "ok", c1: "ok", c2: "new|đang đầy dần" }),
          s("Bước 3: chuyển sang đọc cột mới, tắt hết code cũ, rồi mới xóa cột name.", ["new>c2 đọc, ghi"], { old: "off|đã tắt", new: "ok", c1: "off|đã xóa", c2: "ok|đầy đủ" }),
        ], "Mở rộng trước, thu gọn sau. Trước khi xóa cột cũ, bước nào cũng quay lại được."),
    ],

    "01-devops/03-docker": [
      ex("Vì sao copy package.json trước", "Image được xếp từ nhiều lớp. Docker dùng lại lớp cũ nếu lớp đó và mọi lớp bên dưới không đổi.",
        [n("l1", "layer", "node:26-alpine", 1, 0, "", 0), n("l2", "layer", "package.json", 1, 0, "", 1.7), n("l3", "layer", "npm ci", 1, 0, "", 3.4), n("l4", "layer", "code của bạn", 1, 0, "", 5.1), n("l5", "layer", "npm run build", 1, 0, "", 6.8)],
        [
          s("Lần build đầu tiên: phải làm đủ mọi lớp, từ dưới lên.", [], { l1: "new|tạo mới", l2: "new|tạo mới", l3: "new|tạo mới, 40 giây", l4: "new|tạo mới", l5: "new|tạo mới" }),
          s("Bạn chỉ sửa code. Ba lớp dưới dùng lại cache, không phải cài lại thư viện.", [], { l1: "ok|cache", l2: "ok|cache", l3: "ok|cache, 0 giây", l4: "warn|làm lại", l5: "warn|làm lại" }),
          s("Bạn thêm một thư viện. package.json đổi, nên mọi lớp phía trên phải làm lại.", [], { l1: "ok|cache", l2: "warn|làm lại", l3: "warn|làm lại, 40 giây", l4: "warn|làm lại", l5: "warn|làm lại" }),
        ], "Đặt thứ ít thay đổi ở dưới, thứ hay thay đổi ở trên."),
      ex("Build nhiều stage", "Lúc build cần rất nhiều thứ. Lúc chạy thì không.",
        [n("nm", "box", "node_modules", 0, -0.5, "đầy đủ"), n("src", "doc", "Mã nguồn", 0, 0.5), n("b", "server", "Stage build", 1.2), n("r", "server", "Stage run", 2.5), n("u", "box", "Kho image", 3.6)],
        [
          s("Stage build gom toàn bộ thư viện và mã nguồn để chạy next build.", ["nm>b", "+src>b"], { b: "warn|nặng", r: "off|trống" }),
          s("Stage run bắt đầu từ image sạch và chỉ nhận ba thứ: standalone, static, public.", ["b>r standalone", "b>r static", "b>r public"], { b: "warn|nặng", r: "ok|gọn" }),
          s("Chỉ stage cuối được đẩy đi. Công cụ build và mã nguồn gốc ở lại.", ["r>u push"], { nm: "off", src: "off", b: "off|bỏ lại", r: "ok|gọn", u: "ok" }),
          s("Quên copy static: trang vẫn mở nhưng mất CSS và JS. Đây là lỗi hay gặp nhất.", ["b>r standalone", "b>r! static"], { b: "warn", r: "bad|thiếu static" }),
        ], "Image nhỏ thì tải nhanh hơn và có ít thứ để bị tấn công hơn."),
    ],

    "01-devops/04-ha-tang-va-kubernetes": [
      ex("Readiness và liveness khác gì nhau", "Ba Pod chạy sau một Service. Kubernetes liên tục hỏi thăm từng Pod.",
        [n("sv", "box", "Service", 0), n("p1", "server", "Pod 1", 1.3, -1), n("p2", "server", "Pod 2", 1.3, 0), n("p3", "server", "Pod 3", 1.3, 1), n("db", "db", "Database", 2.7)],
        [
          s("Bình thường: cả ba Pod đều sẵn sàng và nhận traffic.", ["sv>p1", "+sv>p2", "+sv>p3"], { p1: "ok|sẵn sàng", p2: "ok|sẵn sàng", p3: "ok|sẵn sàng" }),
          s("Pod 2 đang quá tải, readiness thất bại. Nó tạm ngừng nhận traffic mới, không bị restart.", ["sv>p1", "+sv>p2! tạm ngừng", "+sv>p3"], { p1: "ok|sẵn sàng", p2: "warn|chưa sẵn sàng", p3: "ok|sẵn sàng" }),
          s("Pod 3 treo hẳn, liveness thất bại. Container bị restart.", ["sv>p1", "+sv>p3! treo"], { p1: "ok|sẵn sàng", p2: "ok|đã hồi phục", p3: "bad|đang restart" }),
          s("Cái bẫy: liveness kiểm tra cả database. DB chậm một lúc là cả ba Pod cùng bị restart.", ["p1>db! chậm", "+p2>db! chậm", "+p3>db! chậm"], { p1: "bad|restart", p2: "bad|restart", p3: "bad|restart", db: "warn|chậm" }),
        ], "Liveness chỉ hỏi về chính tiến trình đó, đừng hỏi về thứ khác."),
      ex("Rolling update không gián đoạn", "Đang có 2 Pod chạy v1. Cấu hình maxUnavailable 0 và maxSurge 1.",
        [n("sv", "box", "Service", 0), n("a", "server", "Pod A", 1.3, -1.05), n("b", "server", "Pod B", 1.3, -0.35), n("c", "server", "Pod C", 1.3, 0.35), n("d", "server", "Pod D", 1.3, 1.05)],
        [
          s("Tạo thêm Pod C chạy v2. Hai Pod cũ vẫn phục vụ.", ["sv>a", "+sv>b"], { a: "normal|v1", b: "normal|v1", c: "new|v2, đang lên", d: "off|chưa có" }),
          s("Pod C sẵn sàng thì mới tắt Pod A. Pod A xử lý nốt request đang dở.", ["sv>b", "+sv>c"], { a: "off|đang tắt", b: "normal|v1", c: "ok|v2", d: "off|chưa có" }),
          s("Lặp lại: Pod D lên thay cho Pod B.", ["sv>b", "+sv>c"], { a: "off|đã tắt", b: "normal|v1", c: "ok|v2", d: "new|v2, đang lên" }),
          s("Xong. Trong suốt quá trình luôn có ít nhất 2 Pod phục vụ.", ["sv>c", "+sv>d"], { a: "off|đã tắt", b: "off|đã tắt", c: "ok|v2", d: "ok|v2" }),
        ], "Có lúc v1 và v2 chạy song song, nên hai bản phải dùng được cùng một database."),
    ],

    "01-devops/05-giam-sat-va-su-co": [
      ex("Trace tìm ra chỗ chậm", "Khách phàn nàn đặt hàng mất hơn một giây. Metrics chỉ nói “chậm”, không nói chậm ở đâu.",
        [n("u", "user", "Khách", 0), n("api", "server", "API", 1), n("db", "db", "Database", 2.2, -0.5), n("mail", "ext", "Dịch vụ email", 2.2, 0.5), n("q", "queue", "Hàng đợi", 1.4, 1.1)],
        [
          s("Tổng thời gian là 1.150 ms. Nhìn từ ngoài thì không biết do đâu.", ["u>api đặt hàng", "api>u 1.150 ms"], { api: "warn|1.150 ms", q: "off" }),
          s("Trace chia nhỏ từng chặng. Database chỉ mất 40 ms.", ["api>db ghi đơn", "db>api 40 ms"], { api: "warn|1.150 ms", db: "ok|40 ms", q: "off" }),
          s("Gửi email mất 1.050 ms, và khách phải đứng chờ nó.", ["api>mail gửi email", "mail>api 1.050 ms"], { api: "warn|1.150 ms", db: "ok|40 ms", mail: "bad|1.050 ms", q: "off" }),
          s("Sửa: đưa email vào hàng đợi, trả lời khách ngay. Còn khoảng 100 ms.", ["u>api đặt hàng", "api>db 40 ms", "api>q việc gửi email", "api>u 100 ms", "q>mail gửi sau"], { api: "ok|100 ms", db: "ok|40 ms", q: "ok" }),
        ], "Metrics cho biết có vấn đề, trace cho biết ở đâu, log cho biết vì sao."),
      ex("Error budget như một bình nước", "SLO 99,9% trong 30 ngày cho phép hỏng khoảng 43 phút.",
        [n("t", "tank", "Ngân sách lỗi", 1), n("f", "server", "Ra tính năng mới", 0, 0), n("r", "server", "Sửa độ ổn định", 2, 0)],
        [
          s("Đầu kỳ: bình đầy. Cứ ra tính năng.", ["f>t deploy"], { t: "ok|còn 43 phút|1", f: "ok|chạy hết tốc lực", r: "normal" }),
          s("Một lần deploy hỏng, mất 13 phút. Vẫn còn 30 phút.", ["f>t mất 13 phút"], { t: "ok|còn 30 phút|0.7", f: "ok|vẫn tiếp tục", r: "normal" }),
          s("Database gặp sự cố 26 phút. Chỉ còn 4 phút, nên làm chậm lại.", ["f>t mất 26 phút"], { t: "warn|còn 4 phút|0.1", f: "warn|cẩn trọng", r: "new|tăng ưu tiên" }),
          s("Hết ngân sách. Dừng ra tính năng, dồn sức vào độ ổn định.", ["f>t! tạm dừng", "r>t ưu tiên"], { t: "bad|hết|0", f: "off|tạm dừng", r: "ok|ưu tiên số 1" }),
        ], "Error budget biến câu “nên nhanh hay nên chắc” thành một con số để quyết định."),
    ],

    "01-devops/06-checklist": [
      ex("Backup có thật sự dùng được?", "Mỗi đêm hệ thống đều báo backup thành công. Rồi một ngày có người xóa nhầm bảng.",
        [n("db", "db", "DB chính", 0, -0.5), n("rep", "db", "Bản sao", 1.4, -0.5), n("bk", "box", "Kho backup", 0, 0.6), n("test", "db", "DB thử nghiệm", 1.4, 0.6), n("m", "doc", "Biên bản", 2.6, 0.6)],
        [
          s("Lệnh xóa nhầm được sao chép sang bản sao ngay lập tức. Bản sao không cứu được bạn.", ["db>rep DELETE"], { db: "bad|mất dữ liệu", rep: "bad|cũng mất", test: "off" }),
          s("Lấy backup ra thì file bị hỏng. Chưa ai từng mở thử nó.", ["bk>db! không khôi phục được"], { db: "bad|mất dữ liệu", rep: "bad|cũng mất", bk: "bad|file hỏng", test: "off" }),
          s("Cách đúng: mỗi tháng khôi phục backup vào một DB riêng.", ["db>bk backup mỗi đêm", "bk>test khôi phục thử"], { db: "ok", rep: "ok", bk: "ok", test: "new|đang khôi phục" }),
          s("Kiểm tra số dòng, đo thời gian khôi phục và ghi lại.", ["test>m 25 phút, đủ dữ liệu"], { db: "ok", rep: "ok", bk: "ok|đã kiểm chứng", test: "ok|đủ dữ liệu", m: "ok|RTO 25 phút" }),
        ], "Chưa khôi phục thử thì chưa thể tin là có backup."),
    ],

    "02-system-design/01-quy-trinh-thiet-ke": [
      ex("Tải tăng 10 lần, chỗ nào vỡ trước?", "App ghi chú đang phục vụ 200 lượt đọc mỗi giây. Giả sử DB này chịu được khoảng 1.000 lượt.",
        [n("u", "user", "Người dùng", 0), n("lb", "box", "Load balancer", 1), n("a", "server", "App 1", 2, -0.5), n("b", "server", "App 2", 2, 0.5), n("c", "box", "Redis", 3, 0.5), n("db", "db", "Database", 3, -0.5)],
        [
          s("Hôm nay: 200 lượt mỗi giây. Một app, một DB là thoải mái.", ["u>lb 200/s", "lb>a", "a>db 200/s"], { a: "ok|200/s", b: "off", c: "off", db: "ok|tải 20%" }),
          s("Tải lên 2.000. App quá tải trước, nên thêm App 2.", ["u>lb 2.000/s", "lb>a 1.000/s", "+lb>b 1.000/s"], { a: "warn|1.000/s", b: "new|1.000/s", c: "off", db: "warn" }),
          s("Nút thắt chuyển sang database: 2.000 lượt trong khi chỉ chịu được 1.000.", ["a>db 1.000/s", "+b>db! 1.000/s"], { a: "ok", b: "ok", c: "off", db: "bad|tải 200%" }),
          s("Thêm Redis. Nếu 90% lượt đọc trúng cache, DB chỉ còn 200 lượt.", ["a>c 1.000/s", "+b>c 1.000/s", "a>db 100/s", "+b>db 100/s"], { a: "ok", b: "ok", c: "ok|trúng 90%", db: "ok|tải 20%" }),
        ], "Sửa xong một nút thắt thì nút thắt kế tiếp lộ ra. Luôn đo trước khi thêm."),
    ],

    "02-system-design/02-mo-rong-va-cache": [
      ex("Cache-aside: trúng, trượt và xóa", "Trang ghi chú số 7 được xem liên tục.",
        [n("u", "user", "Người dùng", 0), n("app", "server", "App", 1.1), n("c", "box", "Redis", 2.3, -0.55), n("db", "db", "Database", 2.3, 0.55)],
        [
          s("Lần đầu: cache trống. App phải đọc DB, rồi cất một bản vào cache.", ["u>app xem ghi chú 7", "app>c có không?", "app>db đọc", "app>c cất lại"], { c: "warn|trượt", db: "normal|20 ms" }),
          s("Các lần sau: lấy thẳng từ cache, DB được nghỉ.", ["u>app xem ghi chú 7", "app>c có không?", "c>app có"], { c: "ok|trúng, 1 ms", db: "off|nghỉ" }),
          s("Ghi chú được sửa: ghi DB trước, rồi xóa bản trong cache.", ["u>app sửa", "app>db ghi", "app>c xóa"], { c: "warn|đã xóa", db: "ok|bản mới" }),
          s("Quên xóa cache thì người dùng còn thấy bản cũ cho tới khi hết hạn. Vì vậy luôn đặt TTL.", ["u>app xem", "c>app bản cũ"], { c: "bad|bản cũ", db: "ok|bản mới" }),
        ], "Cache dễ thêm, khó ở chỗ biết khi nào phải xóa."),
      ex("Stampede: hết hạn đúng giờ cao điểm", "Trang chủ được cache 60 giây, đang có hàng nghìn người xem.",
        [n("a", "user", "Người 1", 0, -1), n("b", "user", "Người 2", 0, 0), n("d", "user", "Người 3", 0, 1), n("c", "box", "Cache", 1.3), n("db", "db", "Database", 2.6)],
        [
          s("Cache còn hạn: mọi người đều lấy từ cache.", ["a>c", "+b>c", "+d>c"], { c: "ok|còn hạn", db: "off|nghỉ" }),
          s("Cache hết hạn. Tất cả cùng lúc đổ xuống DB để tính lại cùng một thứ.", ["a>c", "+b>c", "+d>c", "c>db lượt 1", "+c>db lượt 2", "+c>db lượt 3"], { c: "bad|hết hạn", db: "bad|quá tải" }),
          s("Thêm khóa: chỉ một lượt được đi tính lại. Người khác tạm nhận bản cũ.", ["a>c", "+b>c", "+d>c", "c>db một lượt"], { c: "warn|đưa bản cũ", db: "ok|1 truy vấn" }),
          s("Bản mới về, cache lại phục vụ mọi người.", ["db>c bản mới", "c>a", "+c>b", "+c>d"], { c: "ok|còn hạn", db: "ok" }),
        ], "Một key nóng cần được bảo vệ đúng vào khoảnh khắc nó hết hạn."),
    ],

    "02-system-design/03-du-lieu": [
      ex("Vừa lưu xong mà không thấy đâu", "Ghi vào DB chính, đọc từ bản sao. Bản sao trễ khoảng một giây.",
        [n("u", "user", "Bạn", 0), n("app", "server", "App", 1.1), n("p", "db", "DB chính", 2.4, -0.55), n("r", "db", "Bản sao", 2.4, 0.55)],
        [
          s("Bạn đổi tên thành “An”. Lệnh ghi vào DB chính.", ["u>app đổi tên", "app>p ghi An"], { p: "ok|An", r: "normal|tên cũ" }),
          s("Trang tải lại ngay và đọc từ bản sao, nơi chưa kịp cập nhật.", ["app>r đọc", "r>app tên cũ"], { p: "ok|An", r: "bad|tên cũ" }),
          s("Một giây sau dữ liệu mới sang tới bản sao. Nhưng bạn đã kịp bực mình.", ["p>r sao chép"], { p: "ok|An", r: "ok|An" }),
          s("Sửa: trong vài giây sau khi ghi, cho riêng bạn đọc từ DB chính. Người khác vẫn đọc bản sao.", ["app>p đọc", "p>app An"], { p: "ok|An", r: "normal|tên cũ" }),
        ], "Bản sao giúp chia tải đọc, đổi lại là dữ liệu có thể cũ một chút."),
      ex("Rút tiền hai lần cùng lúc", "Tài khoản có 100. Hai request rút 100 đến gần như đồng thời.",
        [n("a", "laptop", "Request A", 0, -0.55, "rút 100"), n("b", "laptop", "Request B", 0, 0.55, "rút 100"), n("db", "db", "Số dư", 1.6)],
        [
          s("Cách sai: cả hai cùng đọc số dư và đều thấy 100.", ["db>a 100", "+db>b 100"], { db: "normal|100" }),
          s("Cả hai đều nghĩ là đủ tiền, rồi ghi số dư mới là 0. Đã chi 200 từ tài khoản có 100.", ["a>db ghi 0", "+b>db ghi 0"], { a: "bad|nhận 100", b: "bad|nhận 100", db: "bad|0, mất 100" }),
          s("Cách đúng: để DB vừa kiểm tra vừa trừ trong một câu lệnh. A đến trước và thành công.", ["a>db trừ nếu đủ"], { a: "ok|nhận 100", db: "ok|0" }),
          s("Tới lượt B, điều kiện không còn đúng nên không dòng nào bị đổi. B bị từ chối.", ["b>db! trừ nếu đủ"], { a: "ok|nhận 100", b: "warn|không đủ tiền", db: "ok|0" }),
        ], "Đừng đọc, tính ở app, rồi ghi lại. Hãy để database làm trong một bước."),
      ex("Chọn khóa để chia shard", "Dữ liệu quá lớn cho một máy, phải chia ra ba máy.",
        [n("app", "server", "App", 0), n("s1", "db", "Shard 1", 1.6, -1), n("s2", "db", "Shard 2", 1.6, 0), n("s3", "db", "Shard 3", 1.6, 1)],
        [
          s("Chia theo tháng: mọi lượt ghi hôm nay đều vào shard của tháng này. Hai máy kia ngồi chơi.", ["app>s3 ghi", "app>s3 ghi", "app>s3 ghi"], { s1: "off|tháng 10", s2: "off|tháng 11", s3: "bad|tháng 12, quá tải" }),
          s("Chia theo hash của mã khách hàng: lượt ghi rải đều.", ["app>s1 khách A", "+app>s2 khách B", "+app>s3 khách C"], { s1: "ok|1/3 tải", s2: "ok|1/3 tải", s3: "ok|1/3 tải" }),
          s("Xem đơn của khách B: chỉ cần hỏi một shard.", ["app>s2 khách B", "s2>app kết quả"], { s2: "ok|trả lời" }),
          s("Cái giá: thống kê toàn hệ thống phải hỏi cả ba rồi gộp lại.", ["app>s1", "+app>s2", "+app>s3", "s1>app", "+s2>app", "+s3>app"], { app: "warn|phải gộp", s1: "normal", s2: "normal", s3: "normal" }),
        ], "Khóa tốt vừa rải đều tải, vừa có mặt trong hầu hết truy vấn."),
    ],

    "02-system-design/04-do-tin-cay-va-bat-dong-bo": [
      ex("Mạng rớt lúc thanh toán", "Khách bấm trả 500.000đ. Server trừ tiền xong thì mất mạng.",
        [n("u", "user", "Khách", 0), n("api", "server", "API thanh toán", 1.4), n("db", "db", "Sổ giao dịch", 2.8)],
        [
          s("Server đã trừ tiền, nhưng câu trả lời không về tới khách.", ["u>api trả 500k", "api>db trừ 500k", "api>u! mất mạng"], { u: "warn|không biết kết quả", db: "ok|trừ 1 lần" }),
          s("Không có khóa: app tự thử lại, và khách bị trừ tiền lần hai.", ["u>api trả 500k", "api>db trừ 500k"], { u: "bad|mất 1 triệu", db: "bad|trừ 2 lần" }),
          s("Có Idempotency-Key: lần đầu, server lưu khóa K1 cùng với giao dịch.", ["u>api K1, 500k", "api>db trừ và lưu K1", "api>u! mất mạng"], { u: "warn|không biết kết quả", db: "ok|K1: đã trừ" }),
          s("Thử lại với cùng K1: server thấy khóa đã có, trả kết quả cũ mà không trừ thêm.", ["u>api K1, 500k", "api>db K1 có chưa?", "db>api có rồi", "api>u thành công"], { u: "ok|trả đúng 500k", db: "ok|trừ 1 lần" }),
        ], "Không nhận được trả lời không có nghĩa là thất bại. Muốn thử lại an toàn thì phải idempotent."),
      ex("Circuit breaker như cầu dao điện", "Trang sản phẩm gọi dịch vụ gợi ý. Dịch vụ đó đang treo.",
        [n("u", "user", "Khách", 0), n("app", "server", "Trang sản phẩm", 1.1), n("cb", "wall", "Cầu dao", 2.1), n("s", "ext", "Dịch vụ gợi ý", 3.1)],
        [
          s("Cầu dao đóng: mọi thứ bình thường, request đi qua.", ["u>app", "app>cb", "cb>s", "s>app gợi ý"], { cb: "ok|đóng", s: "ok" }),
          s("Dịch vụ treo. Lượt nào cũng chờ 2 giây rồi lỗi, và lỗi dồn tới ngưỡng.", ["app>cb", "cb>s! chờ 2 giây"], { app: "warn|chậm theo", cb: "warn|đếm lỗi: 5", s: "bad|treo" }),
          s("Cầu dao mở: không gọi nữa. Trang ẩn phần gợi ý và vẫn chạy nhanh.", ["u>app", "app>cb! báo lỗi ngay", "app>u trang không gợi ý"], { app: "ok|nhanh", cb: "bad|mở", s: "off|được nghỉ" }),
          s("Sau 30 giây cho một request đi thử. Thành công thì đóng cầu dao lại.", ["app>cb thử 1 lượt", "cb>s", "s>app ổn rồi"], { app: "ok", cb: "warn|nửa mở", s: "ok|đã hồi phục" }),
        ], "Báo lỗi nhanh tốt hơn chờ lâu rồi mới lỗi, cho cả hai phía."),
    ],

    "02-system-design/05-bai-tap-mau": [
      ex("Bấm vào một link rút gọn", "Chuyển hướng phải nhanh, còn đếm lượt bấm thì chậm một chút cũng được.",
        [n("u", "user", "Người bấm", 0), n("app", "server", "Dịch vụ", 1.1), n("c", "box", "Redis", 2.2, -0.9), n("db", "db", "Database", 3.3, -0.2), n("q", "queue", "Hàng đợi", 1.5, 1), n("w", "server", "Worker", 2.8, 1)],
        [
          s("Người dùng mở /aB3xY9k. Dịch vụ tìm mã này trong Redis trước.", ["u>app /aB3xY9k", "app>c tìm", "c>app có"], { c: "ok|trúng" }),
          s("Trả về 302 ngay, đồng thời thả một sự kiện vào hàng đợi.", ["app>u 302", "+app>q +1 lượt"], { app: "ok|vài ms", q: "new|có việc" }),
          s("Worker gom nhiều lượt bấm rồi cộng vào DB một lần.", ["q>w 500 lượt", "w>db cộng 500"], { w: "ok|gom lô", db: "ok|1 lần ghi" }),
          s("Mã chưa có trong cache: đọc DB rồi cất vào Redis cho lần sau.", ["u>app /mới", "app>c! không có", "app>db tìm", "app>c cất lại"], { c: "warn|trượt", db: "ok" }),
        ], "Tách việc phải nhanh khỏi việc có thể làm sau."),
      ex("OTP không phải chờ email quảng cáo", "Đang gửi 1 triệu email khuyến mãi thì có người cần mã OTP để đăng nhập.",
        [n("s", "server", "Hệ thống", 0), n("q1", "queue", "Hàng đợi OTP", 1.5, -0.6), n("q2", "queue", "Hàng đợi quảng cáo", 1.5, 0.6), n("w", "server", "Worker", 2.9), n("u", "user", "Người dùng", 4)],
        [
          s("Dùng chung một hàng đợi: OTP đứng sau 1 triệu email.", ["s>q2 1 triệu email", "s>q2 OTP", "q2>w email số 1"], { q1: "off", q2: "bad|OTP chờ rất lâu", u: "bad|không vào được" }),
          s("Tách hai hàng đợi. OTP có lối đi riêng.", ["s>q1 OTP", "+s>q2 email"], { q1: "ok|gần như trống", q2: "normal|1 triệu" }),
          s("Worker luôn lấy hàng đợi OTP trước.", ["q1>w OTP", "w>u mã 6 số"], { q1: "ok", q2: "normal|1 triệu", u: "ok|vài giây" }),
          s("Email quảng cáo vẫn đi, lúc rảnh.", ["q2>w email", "w>u khuyến mãi"], { q1: "ok|trống", q2: "ok|vơi dần" }),
        ], "Việc gấp và việc nhiều không nên đứng chung một hàng."),
    ],

    "03-bao-mat-api/01-owasp-api-top-10": [
      ex("BOLA: chỉ cần đổi một con số", "An có ghi chú số 7. Bình có tài khoản hợp lệ và tò mò.",
        [n("an", "user", "An", 0, -0.55), n("binh", "thief", "Bình", 0, 0.55), n("api", "server", "API", 1.4), n("db", "db", "Ghi chú", 2.8, 0, "số 7 của An")],
        [
          s("An xem ghi chú của mình. Đúng quyền.", ["an>api GET /notes/7", "api>db id = 7", "api>an nội dung"], { an: "ok", db: "ok|số 7 của An" }),
          s("Bình cũng gọi đúng địa chỉ đó. API chỉ kiểm tra đã đăng nhập, nên trả luôn ghi chú của An.", ["binh>api GET /notes/7", "api>db id = 7", "api>binh nội dung"], { api: "bad|thiếu kiểm tra", db: "bad|bị lộ" }),
          s("Sửa: truy vấn kèm điều kiện chủ sở hữu.", ["binh>api GET /notes/7", "api>db id = 7, chủ = Bình", "db>api 0 dòng"], { api: "ok|có kiểm tra", db: "ok|không khớp" }),
          s("Bình nhận 404, không biết ghi chú số 7 có tồn tại hay không.", ["api>binh! 404"], { api: "ok|có kiểm tra", db: "ok|an toàn" }),
        ], "Đăng nhập rồi chưa có nghĩa là được xem. Kiểm tra quyền trên từng đối tượng."),
      ex("SSRF: mượn tay server", "App có tính năng dán link để lấy ảnh xem trước.",
        [n("t", "thief", "Kẻ tấn công", 0), n("app", "server", "Server của bạn", 1.3), n("w", "wall", "Bộ lọc URL", 2.2), n("web", "ext", "Trang web ngoài", 3.3, -0.6), n("meta", "box", "Metadata nội bộ", 3.3, 0.6, "chứa khóa cloud")],
        [
          s("Cách dùng bình thường: server tải ảnh từ một trang bên ngoài.", ["t>app link ảnh", "app>web tải ảnh", "web>app ảnh"], { w: "off|chưa có", web: "ok" }),
          s("Kẻ tấn công dán địa chỉ nội bộ 169.254.169.254. Từ ngoài không vào được, nhưng server của bạn thì có thể.", ["t>app 169.254.169.254", "app>meta tải", "meta>app khóa cloud", "app>t khóa cloud"], { app: "bad|bị lợi dụng", w: "off|chưa có", meta: "bad|lộ khóa" }),
          s("Thêm bộ lọc: kiểm tra IP thực sự kết nối tới, chặn mọi địa chỉ nội bộ.", ["t>app 169.254.169.254", "app>w! IP nội bộ"], { app: "ok", w: "ok|chặn", meta: "ok|an toàn" }),
          s("Link hợp lệ vẫn đi qua bình thường.", ["t>app link ảnh", "app>w", "w>web tải ảnh"], { app: "ok", w: "ok|cho qua", web: "ok", meta: "ok|an toàn" }),
        ], "Nếu được, chỉ cho phép danh sách trang định sẵn. Đó là cách chắc nhất."),
    ],

    "03-bao-mat-api/02-xac-thuc-va-phan-quyen": [
      ex("PKCE: trộm được mã cũng vô dụng", "App đăng nhập qua một nhà cung cấp. Mã đăng nhập đi qua trình duyệt nên có thể bị trộm.",
        [n("app", "laptop", "App", 0, -0.5), n("t", "thief", "Kẻ trộm", 0.9, 0.7), n("as", "server", "Máy chủ đăng nhập", 2.4, -0.5)],
        [
          s("App tự nghĩ ra một bí mật và chỉ gửi đi hash của nó.", ["app>as hash bí mật"], { app: "ok|giữ bí mật", as: "normal|nhớ hash", t: "off" }),
          s("Người dùng đăng nhập xong, máy chủ trả về một mã dùng một lần. Kẻ trộm chép được mã này.", ["as>app mã", "as>t mã"], { app: "ok|giữ bí mật", as: "normal|nhớ hash", t: "warn|có mã" }),
          s("Kẻ trộm đem mã đi đổi token. Không có bí mật nên bị từ chối.", ["t>as! mã, thiếu bí mật"], { app: "ok|giữ bí mật", as: "ok|từ chối", t: "bad|thất bại" }),
          s("App gửi mã kèm bí mật. Máy chủ hash lại, thấy khớp và cấp token.", ["app>as mã + bí mật", "as>app token"], { app: "ok|đã đăng nhập", as: "ok|khớp", t: "off" }),
        ], "Bí mật không đi qua trình duyệt cho tới khi app đổi mã, nên chỉ có mã là chưa đủ."),
      ex("Đăng xuất: session và JWT", "Laptop bị mất. Bạn bấm “đăng xuất mọi thiết bị”.",
        [n("t", "thief", "Người nhặt được", 0), n("api", "server", "API", 1.4), n("db", "db", "Bảng session", 2.8)],
        [
          s("Session: mỗi request đều tra trong DB. Session còn đó thì vẫn vào được.", ["t>api cookie", "api>db còn không?", "db>api còn"], { t: "warn|vào được", db: "warn|còn hiệu lực" }),
          s("Bạn xóa session ở server. Request kế tiếp bị từ chối ngay.", ["t>api cookie", "api>db còn không?", "db>api không", "api>t! 401"], { t: "ok|bị đẩy ra", api: "ok", db: "ok|đã xóa" }),
          s("JWT: API chỉ kiểm tra chữ ký, không hỏi DB. Token vẫn dùng được sau khi bạn đăng xuất.", ["t>api JWT", "api>t vẫn vào được"], { t: "bad|vào được", api: "warn|chữ ký hợp lệ", db: "off|không hỏi" }),
          s("Vì vậy access token nên sống ngắn, 5 đến 15 phút. Hết hạn là phải xin lại và bị chặn.", ["t>api! JWT hết hạn"], { t: "ok|bị đẩy ra", api: "ok|đã hết hạn", db: "off|không hỏi" }),
        ], "Web app thông thường nên dùng session, vì thu hồi được ngay."),
    ],

    "03-bao-mat-api/03-phong-thu": [
      ex("Token bucket: xô đựng lượt gọi", "Xô chứa tối đa 5 lượt và được rót thêm 1 lượt mỗi giây.",
        [n("u", "user", "Client", 0), n("t", "tank", "Xô token", 1.4), n("api", "server", "API", 2.8)],
        [
          s("Xô đầy 5 token. Client được gọi dồn vài lượt.", ["u>t gọi", "t>api lấy 1 token"], { t: "ok|còn 4/5|0.8", api: "ok" }),
          s("Gọi liên tiếp 5 lượt trong tích tắc: xô cạn.", ["u>t gọi", "t>api", "u>t gọi", "t>api"], { t: "warn|còn 0/5|0", api: "ok" }),
          s("Lượt thứ 6 bị từ chối: 429, kèm Retry-After 1 giây.", ["u>t! 429"], { u: "warn|chờ 1 giây", t: "bad|còn 0/5|0", api: "ok|không bị ảnh hưởng" }),
          s("Ba giây sau xô có lại 3 token, client gọi tiếp được.", ["u>t gọi", "t>api"], { u: "ok", t: "ok|còn 2/5|0.4", api: "ok" }),
        ], "Cho phép dồn ngắn hạn, nhưng về lâu dài không vượt quá tốc độ rót."),
      ex("Request đi qua nhiều lớp cửa", "Mỗi lớp chặn một kiểu tấn công khác nhau.",
        [n("t", "thief", "Bên ngoài", 0), n("r", "wall", "Rate limit", 1), n("v", "wall", "Kiểm tra input", 2), n("z", "wall", "Phân quyền", 3), n("db", "db", "Database", 4)],
        [
          s("Bot thử 10.000 mật khẩu: dừng ở lớp đầu tiên.", ["t>r! 10.000 lượt"], { r: "ok|chặn", db: "ok" }),
          s("Gửi title dài 50 MB: qua được rate limit, dừng ở kiểm tra input.", ["t>r", "r>v! title 50 MB"], { r: "normal|cho qua", v: "ok|chặn", db: "ok" }),
          s("Request đúng định dạng nhưng đòi xóa ghi chú của người khác: dừng ở phân quyền.", ["t>r", "r>v", "v>z! xóa của người khác"], { r: "normal|cho qua", v: "normal|cho qua", z: "ok|chặn", db: "ok" }),
          s("Bỏ lớp phân quyền: hai lớp kia không thấy gì bất thường, và dữ liệu mất.", ["t>r", "r>v", "v>db xóa"], { r: "normal|cho qua", v: "normal|cho qua", z: "off|đã bỏ", db: "bad|mất dữ liệu" }),
        ], "Các lớp bổ sung cho nhau, không lớp nào thay được lớp khác."),
    ],

    "03-bao-mat-api/04-nextjs": [
      ex("Gọi thẳng Server Action", "Nút Xóa chỉ hiện với chủ ghi chú. Như vậy đã an toàn chưa?",
        [n("u", "user", "Chủ ghi chú", 0, -0.55), n("t", "thief", "Người khác", 0, 0.55), n("ui", "laptop", "Giao diện", 1.1, -0.55), n("ac", "server", "deleteNote", 2.2), n("dal", "wall", "DAL", 3.1), n("db", "db", "Database", 4)],
        [
          s("Chủ ghi chú bấm nút Xóa trên giao diện. Đúng như thiết kế.", ["u>ui bấm Xóa", "ui>ac POST", "ac>db xóa"], { dal: "off|chưa có", db: "ok" }),
          s("Người khác không thấy nút, nhưng gửi thẳng POST tới action. Giao diện bị bỏ qua hoàn toàn.", ["t>ac POST", "ac>db xóa"], { ac: "bad|không kiểm tra", dal: "off|chưa có", db: "bad|mất ghi chú" }),
          s("Thêm DAL: mọi truy cập dữ liệu phải qua đây, và DAL kiểm tra chủ sở hữu.", ["t>ac POST", "ac>dal! không phải chủ"], { ac: "normal", dal: "ok|chặn", db: "ok|an toàn" }),
          s("Chủ ghi chú vẫn xóa được như thường.", ["u>ui bấm Xóa", "ui>ac POST", "ac>dal đúng chủ", "dal>db xóa"], { dal: "ok|cho qua", db: "ok" }),
        ], "Ẩn nút là để giao diện gọn. Bảo mật nằm ở server."),
      ex("Prop mang theo mật khẩu", "Trang hồ sơ chỉ hiện tên. Nhưng server gửi gì xuống trình duyệt?",
        [n("db", "db", "Bảng users", 0), n("sv", "server", "Server Component", 1.2), n("br", "laptop", "Trình duyệt", 2.5), n("t", "thief", "Ai mở DevTools", 3.6)],
        [
          s("Server đọc cả dòng dữ liệu, gồm tên, email và hash mật khẩu.", ["db>sv tên, email, hash"], { t: "off" }),
          s("Truyền cả object user làm prop. Màn hình chỉ hiện tên, nhưng mọi trường đều đã xuống trình duyệt.", ["sv>br cả object user"], { sv: "bad|user={user}", br: "warn|chỉ hiện tên", t: "off" }),
          s("Ai xem response cũng đọc được hash mật khẩu.", ["br>t hash mật khẩu"], { sv: "bad|user={user}", br: "bad|chứa hash", t: "bad|đọc được" }),
          s("Sửa: chỉ truyền đúng trường cần hiện.", ["db>sv chỉ lấy tên", "sv>br tên", "br>t! không có gì"], { sv: "ok|chỉ có name", br: "ok|chỉ có tên", t: "normal" }),
        ], "Mọi prop đưa sang Client Component đều là công khai."),
    ],

    "03-bao-mat-api/05-checklist": [
      ex("Webhook thật và webhook giả", "Cổng thanh toán gọi về báo “đơn 88 đã trả tiền”. Làm sao biết đúng là họ?",
        [n("pay", "ext", "Cổng thanh toán", 0, -0.6), n("t", "thief", "Kẻ giả mạo", 0, 0.6), n("w", "wall", "Kiểm chữ ký", 1.3), n("api", "server", "Server của bạn", 2.3), n("db", "db", "Đơn hàng", 3.5)],
        [
          s("Không kiểm tra: ai cũng gửi được tin “đã trả tiền” và nhận hàng miễn phí.", ["t>api đơn 88 đã trả", "api>db giao hàng"], { w: "off|chưa có", api: "bad|tin ngay", db: "bad|mất hàng" }),
          s("Có chữ ký: cổng thanh toán ký nội dung bằng khóa chung, server tính lại và thấy khớp.", ["pay>w đơn 88 + chữ ký", "w>api khớp", "api>db đã trả"], { pay: "ok", w: "ok|khớp", db: "ok|đã trả" }),
          s("Kẻ giả mạo không có khóa nên không tạo được chữ ký đúng.", ["t>w! chữ ký sai"], { w: "ok|chặn", db: "ok|an toàn" }),
          s("Hắn chép một tin thật rồi gửi lại. Mã sự kiện đã xử lý rồi nên bị bỏ qua.", ["t>w tin cũ", "w>api chữ ký đúng", "api>db! trùng mã sự kiện"], { w: "normal|khớp", api: "ok|phát hiện trùng", db: "ok|không đổi" }),
        ], "Kiểm tra chữ ký trên body gốc, và nhớ những sự kiện đã xử lý."),
    ],

    "02-system-design/06-san-sang-va-nhat-quan": [
      ex("Máy chính chết, máy chờ lên thay", "Kiểu active-passive: chỉ một máy phục vụ, máy kia chờ.",
        [n("u", "user", "Người dùng", 0), n("a", "server", "Máy chính", 1.5, -0.55), n("b", "server", "Máy chờ", 1.5, 0.55), n("db", "db", "Dữ liệu", 3)],
        [
          s("Bình thường: máy chính phục vụ, máy chờ chỉ nghe nhịp tim.", ["u>a request", "a>db", "+a>b nhịp tim"], { a: "ok|đang phục vụ", b: "off|chờ" }),
          s("Máy chính chết. Nhịp tim tắt và request bị lỗi trong lúc này.", ["u>a! lỗi"], { a: "bad|đã chết", b: "warn|mất nhịp tim" }),
          s("Máy chờ nhận địa chỉ của máy chính và phục vụ tiếp.", ["u>b request", "b>db"], { a: "off|đã chết", b: "ok|đang phục vụ" }),
        ], "Gián đoạn dài hay ngắn tùy máy chờ đã bật sẵn hay chưa."),
      ex("Nối tiếp giảm, song song tăng", "Mỗi máy sẵn sàng 99,9%.",
        [n("u", "user", "Người dùng", 0), n("a", "server", "Máy A", 1.4, -0.55), n("b", "server", "Máy B", 2.8, 0.55)],
        [
          s("Nối tiếp: phải qua A rồi B. Một máy hỏng là hỏng cả, còn khoảng 99,8%.", ["u>a", "a>b"], { a: "ok|99,9%", b: "ok|99,9%" }),
          s("A hỏng trong chuỗi nối tiếp: request không tới được B.", ["u>a! lỗi"], { a: "bad|hỏng", b: "warn|vô dụng" }),
          s("Song song: A hay B đều phục vụ được. A hỏng thì B gánh, đạt khoảng 99,9999%.", ["u>b"], { a: "bad|hỏng", b: "ok|gánh thay" }),
        ], "Muốn tăng độ sẵn sàng thì thêm đường dự phòng, đừng thêm mắt xích."),
    ],

    "02-system-design/07-dns-cdn-proxy": [
      ex("Gõ tên miền rồi chuyện gì xảy ra", "Trình duyệt chỉ biết tên, chưa biết địa chỉ.",
        [n("u", "laptop", "Trình duyệt", 0), n("dns", "doc", "DNS", 1.3, -0.6), n("px", "wall", "Reverse proxy", 1.6, 0.55), n("app", "server", "App", 3)],
        [
          s("Trình duyệt hỏi DNS địa chỉ của example.com.", ["u>dns example.com?", "dns>u địa chỉ IP"], { dns: "ok|trả lời" }),
          s("Trình duyệt gọi tới địa chỉ đó. Nó gặp reverse proxy, không gặp app trực tiếp.", ["u>px HTTPS", "px>app chuyển tiếp"], { px: "ok|giải mã TLS", app: "ok" }),
          s("Lần sau địa chỉ đã nằm trong cache cho tới khi hết TTL, không phải hỏi lại.", ["u>px HTTPS"], { dns: "off|không hỏi", px: "ok" }),
        ], "Đổi địa chỉ thì phải chờ TTL cũ hết hạn."),
      ex("Pull CDN: lượt đầu chậm, sau đó nhanh", "Ảnh sản phẩm nằm ở máy gốc bên Mỹ, người xem ở Việt Nam.",
        [n("u", "user", "Người xem", 0), n("cdn", "box", "CDN gần bạn", 1.4), n("o", "server", "Máy gốc", 3)],
        [
          s("Lượt đầu: CDN chưa có ảnh nên phải về máy gốc lấy.", ["u>cdn ảnh?", "cdn>o lấy về", "o>cdn ảnh", "cdn>u ảnh"], { cdn: "warn|chưa có", o: "normal" }),
          s("Các lượt sau lấy ngay từ CDN.", ["u>cdn ảnh?", "cdn>u ảnh"], { cdn: "ok|đã cache", o: "off|nghỉ" }),
          s("Ảnh đổi ở máy gốc nhưng CDN còn giữ bản cũ đến hết TTL.", ["cdn>u bản cũ"], { cdn: "bad|bản cũ", o: "new|ảnh mới" }),
        ], "Đặt tên file kèm mã hash để mỗi bản mới là một địa chỉ mới."),
    ],

    "02-system-design/08-mo-rong-database": [
      ex("Federation: chia theo chức năng", "Một database đang gánh cả người dùng, sản phẩm và diễn đàn.",
        [n("app", "server", "App", 0), n("u", "db", "Người dùng", 1.8, -1), n("p", "db", "Sản phẩm", 1.8, 0), n("f", "db", "Diễn đàn", 1.8, 1)],
        [
          s("Tách thành ba database. Mỗi loại dữ liệu đi một nơi.", ["app>u", "+app>p", "+app>f"], { u: "ok", p: "ok", f: "ok" }),
          s("Diễn đàn quá tải thì chỉ diễn đàn bị ảnh hưởng.", ["app>u", "+app>p", "+app>f! quá tải"], { u: "ok", p: "ok", f: "bad|quá tải" }),
          s("Cái giá: muốn ghép người dùng với bài viết thì app phải tự làm.", ["app>u ai viết?", "u>app tên", "app>f bài nào?"], { app: "warn|tự ghép", p: "off" }),
        ], "Chia theo chức năng trước, chia theo khóa (sharding) sau."),
      ex("Primary-primary và xung đột", "Hai máy đều nhận ghi và đồng bộ cho nhau.",
        [n("a", "user", "An", 0, -0.55), n("b", "user", "Bình", 0, 0.55), n("x", "db", "Primary 1", 1.6, -0.55), n("y", "db", "Primary 2", 1.6, 0.55)],
        [
          s("Cùng lúc, An và Bình sửa một tiêu đề ở hai máy khác nhau.", ["a>x Tên A", "+b>y Tên B"], { x: "new|Tên A", y: "new|Tên B" }),
          s("Khi đồng bộ, hai máy phát hiện hai giá trị khác nhau.", ["x>y Tên A", "+y>x Tên B"], { x: "bad|xung đột", y: "bad|xung đột" }),
          s("Phải có luật phân xử, ví dụ lần ghi sau thắng. Thay đổi còn lại bị mất.", ["y>x giữ Tên B"], { x: "ok|Tên B", y: "ok|Tên B", a: "warn|bị ghi đè" }),
        ], "Thêm nơi ghi là thêm bài toán xung đột."),
    ],

    "02-system-design/09-giao-tiep-va-qua-tai": [
      ex("TCP gửi lại, UDP bỏ qua", "Một gói tin bị rơi giữa đường.",
        [n("a", "laptop", "Người gửi", 0), n("net", "ext", "Mạng", 1.4), n("b", "laptop", "Người nhận", 2.8)],
        [
          s("TCP: gói số 2 bị rơi.", ["a>net gói 1", "net>b gói 1", "a>net! gói 2"], { net: "warn|rơi gói" }),
          s("TCP không thấy xác nhận nên gửi lại. Đủ dữ liệu nhưng chậm hơn.", ["a>net gói 2 lại", "net>b gói 2", "b>a đã nhận"], { b: "ok|đủ" }),
          s("UDP: rơi thì thôi, gửi tiếp. Video giật một nhịp rồi chạy tiếp.", ["a>net! khung 2", "a>net khung 3", "net>b khung 3"], { b: "warn|thiếu khung 2" }),
        ], "Chọn theo việc dữ liệu trễ còn giá trị hay không."),
      ex("Back pressure: đầy thì từ chối", "Hàng đợi giới hạn 100 việc.",
        [n("u", "user", "Client", 0), n("q", "tank", "Hàng đợi", 1.4), n("w", "server", "Worker", 2.8)],
        [
          s("Việc vào chậm hơn tốc độ xử lý, hàng đợi gần trống.", ["u>q việc", "q>w"], { q: "ok|10/100|0.1", w: "ok" }),
          s("Việc dồn tới nhanh hơn worker làm, hàng đợi đầy dần.", ["u>q việc", "+u>q việc", "q>w"], { q: "warn|80/100|0.8", w: "warn|bận" }),
          s("Đầy rồi: trả 503 ngay. Việc đã nhận vẫn được làm đúng hạn.", ["u>q! 503", "q>w"], { u: "warn|thử lại sau", q: "bad|100/100|1", w: "ok|vẫn chạy" }),
        ], "Từ chối sớm tốt hơn nhận hết rồi chậm hết."),
    ],

    "02-system-design/10-con-so-va-bai-toan": [
      ex("Bảng tin: chép sẵn hay gom sau", "Đăng một bài, người theo dõi nhìn thấy bằng cách nào?",
        [n("a", "user", "Người đăng", 0), n("f", "server", "Fan-out", 1.2), n("feed", "db", "Bảng tin", 2.4), n("r", "user", "Người đọc", 3.6)],
        [
          s("Người thường đăng bài: chép ngay vào bảng tin của từng người theo dõi.", ["a>f bài mới", "f>feed chép 200 nơi"], { f: "ok", feed: "new|có sẵn" }),
          s("Người đọc mở app là có ngay.", ["r>feed mở", "feed>r bảng tin"], { feed: "ok|đọc nhanh" }),
          s("Người có 10 triệu người theo dõi: chép 10 triệu lần là quá đắt.", ["a>f bài mới", "f>feed! 10 triệu bản"], { a: "warn|nổi tiếng", f: "bad|nghẽn" }),
          s("Nên bài của họ được lưu một chỗ và gộp vào lúc đọc.", ["r>feed mở", "feed>r gộp thêm bài"], { f: "off|bỏ qua", feed: "ok|gộp khi đọc" }),
        ], "Cân giữa công lúc ghi và công lúc đọc."),
      ex("LRU: cache đầy thì bỏ ai?", "Cache chỉ chứa được ba câu tìm.",
        [n("u", "user", "Người tìm", 0), n("c", "box", "Cache 3 chỗ", 1.5), n("db", "db", "Chỉ mục", 3)],
        [
          s("Cache đang giữ cá, mèo, chó, câu mới dùng đứng trước. Tìm “mèo” thì trúng, và “mèo” thành mới dùng nhất.", ["u>c mèo", "c>u kết quả"], { c: "ok|mèo, cá, chó", db: "off" }),
          s("Tìm “chim” thì trượt, phải hỏi chỉ mục.", ["u>c chim", "c>db chim"], { c: "warn|đã đầy", db: "ok|tìm" }),
          s("Bỏ “chó” vì lâu nhất không ai dùng, rồi cất “chim”.", ["db>c chim"], { c: "new|chim, mèo, cá" }),
        ], "Cache nhỏ vẫn hiệu quả nếu giữ đúng thứ hay được hỏi."),
    ],

    "02-system-design/11-pastebin-va-mint": [
      ex("Pastebin: tạo link rồi đọc", "Nội dung và thông tin về bài nằm ở hai nơi.",
        [n("u", "user", "Người dùng", 0), n("api", "server", "API", 1.5), n("db", "db", "Database", 3, -0.6), n("os", "box", "Kho file", 3, 0.6)],
        [
          s("Người dùng dán đoạn chữ. API sinh mã Base62 dài 7 ký tự.", ["u>api đoạn chữ"], { api: "new|aB3xY9k" }),
          s("Link và đường dẫn vào database, nội dung vào kho file.", ["api>db link", "+api>os nội dung"], { db: "ok|đã lưu", os: "ok|đã lưu" }),
          s("Có người mở link: tra database rồi lấy nội dung.", ["u>api mở link", "api>db ở đâu?", "api>os lấy", "api>u đoạn chữ"], { db: "ok", os: "ok" }),
        ], "Tách thứ nhỏ cần tra cứu khỏi thứ lớn chỉ cần cất."),
      ex("Mint: lấy giao dịch chạy nền", "Ngân hàng trả lời chậm, người dùng không nên phải chờ.",
        [n("u", "user", "Người dùng", 0), n("api", "server", "API", 1.3), n("q", "queue", "Hàng đợi", 2.6), n("w", "server", "Trích xuất", 3.9), n("bank", "ext", "Ngân hàng", 5.2)],
        [
          s("Bấm làm mới: API xếp việc vào hàng đợi và trả lời ngay.", ["u>api làm mới", "api>q việc", "api>u đã nhận"], { q: "warn|có việc" }),
          s("Worker lấy việc rồi gọi ngân hàng.", ["q>w", "w>bank hỏi", "bank>w giao dịch"], { w: "ok|đang lấy", q: "ok|trống" }),
          s("Phân loại, cộng theo tháng, vượt ngân sách thì báo.", ["w>u sắp vượt"], { w: "ok|phân loại", u: "warn|được báo" }),
        ], "Việc chậm và phụ thuộc bên ngoài thì đưa ra chạy nền."),
    ],

    "02-system-design/12-mang-xa-hoi-va-xep-hang": [
      ex("BFS: tìm đường ngắn nhất", "An muốn biết mình quen Dũng qua ai.",
        [n("a", "user", "An", 0), n("b", "user", "Bình", 1.4, -0.7), n("c", "user", "Chi", 1.4, 0.7), n("d", "user", "Dũng", 2.8)],
        [
          s("Lớp 1: xét bạn của An là Bình và Chi.", ["a>b", "+a>c"], { b: "ok|lớp 1", c: "ok|lớp 1", d: "off|chưa thấy" }),
          s("Lớp 2: xét bạn của Bình, gặp Dũng.", ["b>d"], { b: "ok", d: "new|tìm thấy" }),
          s("Đường ngắn nhất: An, Bình, Dũng. Không cần xét sâu hơn.", ["a>b", "b>d"], { a: "ok", b: "ok", d: "ok", c: "off" }),
        ], "Duyệt theo lớp nên đường tìm được đầu tiên là ngắn nhất."),
      ex("Xếp hạng bán chạy: tính trước, đọc sau", "40.000 lượt xem mỗi giây, không thể cộng lại mỗi lần.",
        [n("log", "doc", "Log bán", 0), n("mr", "server", "MapReduce", 1.4), n("db", "db", "sales_rank", 2.8), n("u", "user", "Khách", 4.2)],
        [
          s("Mỗi giờ, MapReduce đọc log và cộng số lượng theo sản phẩm.", ["log>mr giao dịch"], { mr: "warn|đang tính" }),
          s("Sắp xếp xong thì ghi bảng xếp hạng.", ["mr>db thứ hạng"], { mr: "ok", db: "new|đã cập nhật" }),
          s("Khách xem: chỉ đọc bảng đã tính sẵn.", ["u>db top?", "db>u danh sách"], { db: "ok|đọc nhanh", mr: "off|nghỉ" }),
        ], "Đánh đổi độ mới (tối đa một giờ) lấy tốc độ đọc."),
    ],

    "02-system-design/13-mo-rong-tren-aws": [
      ex("Lớn dần từng bước", "Mỗi lần chỉ sửa đúng chỗ đang nghẽn.",
        [n("u", "user", "Người dùng", 0), n("lb", "lb", "Load balancer", 1.4), n("w1", "server", "Web 1", 2.8, -0.55), n("w2", "server", "Web 2", 2.8, 0.55), n("db", "db", "Database", 4.2)],
        [
          s("Ban đầu một máy làm tất cả.", ["u>w1"], { lb: "off|chưa có", w2: "off|chưa có", db: "off|chung máy", w1: "warn|gánh hết" }),
          s("Tách database ra dịch vụ riêng.", ["u>w1", "w1>db"], { lb: "off|chưa có", w2: "off|chưa có", db: "new|máy riêng", w1: "ok" }),
          s("Web nghẽn giờ cao điểm: thêm load balancer và máy thứ hai.", ["u>lb", "lb>w1", "+lb>w2", "w1>db", "+w2>db"], { lb: "new", w2: "new|mới thêm", w1: "ok", db: "ok" }),
          s("Ban đêm ít khách: autoscaling tắt bớt để đỡ tốn tiền.", ["u>lb", "lb>w1", "w1>db"], { w2: "off|đã tắt", lb: "ok", w1: "ok" }),
        ], "Đo trước, sửa sau."),
    ],

    "02-system-design/14-oop-hashmap-lru-bai-do-xe": [
      ex("Hash map: đụng độ thì nối chuỗi", "Bảng có 2 ô, ô được chọn bằng key % 2.",
        [n("k", "doc", "Key", 0), n("h", "server", "Hàm băm", 1.4), n("b0", "box", "Ô 0", 2.8, -0.55), n("b1", "box", "Ô 1", 2.8, 0.55)],
        [
          s("Thêm key 4: 4 % 2 = 0, vào ô 0.", ["k>h 4", "h>b0"], { b0: "new|4", b1: "off|trống" }),
          s("Thêm key 7: dư 1, vào ô 1.", ["k>h 7", "h>b1"], { b0: "ok|4", b1: "new|7" }),
          s("Thêm key 10: lại rơi vào ô 0. Nối tiếp sau 4.", ["k>h 10", "h>b0"], { b0: "warn|4, 10", b1: "ok|7" }),
        ], "Ô càng dài thì tìm càng chậm, nên bảng thật sẽ nới rộng khi đầy."),
      ex("Bãi xe: tìm chỗ vừa", "Mỗi loại xe chỉ vừa một số chỗ.",
        [n("car", "user", "Ô tô", 0), n("lv", "server", "Tầng 1", 1.5), n("m", "box", "Chỗ xe máy", 3, -0.9), n("c", "box", "Chỗ nhỏ", 3, 0), n("l", "box", "Chỗ lớn", 3, 0.9)],
        [
          s("Ô tô vào. Tầng tìm chỗ vừa.", ["car>lv xin chỗ"], { m: "ok|trống", c: "ok|trống", l: "ok|trống" }),
          s("Chỗ xe máy không vừa ô tô.", ["lv>m! không vừa"], { m: "off|bỏ qua" }),
          s("Chỗ nhỏ vừa: ô tô đỗ vào đó.", ["lv>c đỗ"], { c: "new|có xe", m: "off" }),
        ], "Để từng loại xe tự biết mình vừa chỗ nào."),
    ],

    "02-system-design/15-oop-tong-dai-bo-bai-chat": [
      ex("Tổng đài: chuyển lên cấp trên", "Mỗi cấp không xử lý được thì chuyển tiếp.",
        [n("u", "user", "Người gọi", 0), n("op", "user", "Operator", 1.4), n("sv", "user", "Supervisor", 2.8), n("dr", "user", "Director", 4.2)],
        [
          s("Cuộc gọi vào operator trước.", ["u>op gọi"], { op: "ok|nghe máy" }),
          s("Vượt quyền operator: chuyển lên supervisor.", ["op>sv chuyển"], { op: "ok|rảnh", sv: "warn|đang nghe" }),
          s("Vẫn chưa xong: director nhận và xử lý.", ["sv>dr chuyển"], { sv: "ok|rảnh", dr: "new|xử lý xong" }),
        ], "Người gọi không cần biết ai sẽ là người xử lý."),
      ex("Lời mời kết bạn có trạng thái", "Một cờ đúng sai không đủ diễn tả.",
        [n("a", "user", "An", 0), n("s", "server", "UserService", 1.6), n("b", "user", "Bình", 3.2)],
        [
          s("An gửi lời mời. Tạo AddRequest đang chờ.", ["a>s mời", "s>b lời mời"], { s: "warn|đang chờ" }),
          s("Bình chấp nhận. Trạng thái đổi và hai người thành bạn.", ["b>s đồng ý", "s>a đã là bạn"], { s: "ok|chấp nhận", a: "ok", b: "ok" }),
          s("Giờ mới mở được chat riêng.", ["a>s tin nhắn", "s>b tin nhắn"], { s: "ok" }),
        ], "Việc có nhiều giai đoạn thì lưu thành đối tượng có trạng thái."),
    ],

    "04-ai/01-llm-la-gi": [
      ex("LLM viết từng token một", "Đầu vào: “Thủ đô của Việt Nam là”.",
        [n("t", "doc", "Câu hiện có", 0), n("m", "server", "LLM", 1.5), n("p", "box", "Bảng điểm", 3)],
        [
          s("Cả câu đi vào mô hình. Nó chấm điểm cho mọi token có thể đứng kế tiếp.", ["t>m câu", "m>p điểm"], { m: "ok|đang tính", p: "new|Hà 92%" }),
          s("Chọn “Hà” và nối vào cuối câu.", ["p>t Hà"], { t: "new|... là Hà", p: "ok|chọn Hà" }),
          s("Câu dài hơn một token lại đi vào mô hình.", ["t>m câu mới", "m>p điểm"], { t: "ok|... là Hà", p: "new|Nội 99%" }),
          s("Lặp lại cho tới khi token được chọn là “kết thúc”.", ["p>t Nội"], { t: "ok|... là Hà Nội", p: "off|dừng" }),
        ], "Mô hình không tra cứu đáp án, nó đoán chữ hợp nhất. Phần trăm ở đây là số minh họa."),
      ex("Chatbot nhớ được nhờ đâu", "Mô hình không tự nhớ giữa hai lần gọi.",
        [n("u", "user", "Bạn", 0), n("a", "server", "Ứng dụng", 1.5), n("h", "db", "Lịch sử", 2.2, 0.9), n("m", "server", "LLM", 3.2, -0.4)],
        [
          s("Bạn nói tên. Ứng dụng gọi mô hình và lưu lại cuộc trò chuyện.", ["u>a tôi tên An", "a>m", "+a>h lưu"], { h: "new|1 lượt" }),
          s("Lượt sau chỉ gửi câu mới: mô hình không biết bạn là ai.", ["u>a tôi tên gì?", "a>m! thiếu lịch sử"], { m: "bad|không biết", h: "off|không dùng" }),
          s("Gửi kèm lịch sử thì trả lời được.", ["h>a lịch sử", "a>m tất cả", "m>a An", "a>u An"], { h: "ok", m: "ok|biết rồi" }),
        ], "Lịch sử càng dài thì mỗi lượt càng tốn token."),
    ],

    "04-ai/02-token-va-embedding": [
      ex("BPE gộp dần các cặp", "Chuỗi aaabdaaabac có 11 ký tự.",
        [n("a", "doc", "Ban đầu", 0), n("b", "box", "Gộp aa", 1.4), n("c", "box", "Gộp ab", 2.8), n("d", "box", "Gộp ZY", 4.2)],
        [
          s("Cặp “aa” gặp nhiều nhất nên gộp thành Z.", ["a>b"], { a: "normal|11 token", b: "new|9 token", c: "off", d: "off" }),
          s("Tiếp theo “ab” gộp thành Y.", ["b>c"], { a: "normal|11 token", b: "ok|9 token", c: "new|7 token", d: "off" }),
          s("Rồi “ZY” gộp thành X. Kết quả là XdXac.", ["c>d"], { a: "normal|11 token", b: "ok|9 token", c: "ok|7 token", d: "new|5 token" }),
        ], "Mẩu chữ hay gặp thành một token, mẩu hiếm bị cắt nhỏ."),
      ex("Nghĩa gần thì nằm gần", "Mỗi từ là một điểm trong không gian.",
        [n("q", "doc", "thú cưng", 0), n("m", "box", "mèo", 1.3, -0.7), n("c", "box", "chó", 1.3, 0.7), n("h", "box", "hóa đơn", 3.4)],
        [
          s("Đổi “thú cưng” thành vector rồi so với các từ khác.", ["q>m", "+q>c", "+q>h"], { q: "new|đang tìm" }),
          s("“mèo” và “chó” ở gần: điểm cao.", ["q>m 0,9", "+q>c 0,9"], { m: "ok|gần", c: "ok|gần", h: "off" }),
          s("“hóa đơn” ở xa: điểm thấp, bị loại.", ["q>h! 0,1"], { m: "ok|gần", c: "ok|gần", h: "bad|xa" }),
        ], "Đây là nền của tìm kiếm theo nghĩa. Điểm số ở đây là số minh họa."),
    ],

    "04-ai/03-transformer-va-attention": [
      ex("Attention: từ “nó” nhìn vào đâu", "Câu: “Con mèo ngủ vì nó mệt”.",
        [n("x", "user", "nó", 0), n("a", "box", "mèo", 2, -1), n("b", "box", "ngủ", 2, 0), n("c", "box", "vì", 2, 1)],
        [
          s("“nó” gửi Query hỏi: tôi đang nói tới ai?", ["x>a Q", "+x>b Q", "+x>c Q"], { x: "new|đang hỏi" }),
          s("So với Key của từng từ, ra trọng số có tổng bằng 1.", [], { a: "ok|0,80", b: "warn|0,15", c: "off|0,05" }),
          s("Lấy Value theo trọng số. “nó” giờ mang nghĩa của “mèo”.", ["a>x nhiều", "+b>x ít"], { x: "ok|= con mèo", a: "ok|0,80", b: "warn|0,15", c: "off|0,05" }),
        ], "Mỗi từ tự gom ngữ cảnh nó cần. Trọng số ở đây là số minh họa."),
      ex("Đi qua các lớp", "Một token đi từ dưới lên trên.",
        [n("e", "layer", "Embedding + vị trí", 0, 0, "", 0), n("a", "layer", "Attention", 0, 0, "", 1.7), n("f", "layer", "Feed-forward", 0, 0, "", 3.4), n("o", "layer", "Điểm token kế", 0, 0, "", 5.1)],
        [
          s("Đổi token thành vector, thêm thông tin vị trí.", [], { e: "new", a: "off", f: "off", o: "off" }),
          s("Attention: lấy ngữ cảnh từ các token phía trước.", [], { e: "ok", a: "new", f: "off", o: "off" }),
          s("Feed-forward: xử lý riêng từng token. Cặp này lặp lại hàng chục lần.", [], { e: "ok", a: "ok", f: "new", o: "off" }),
          s("Lớp cuối chấm điểm cho token kế tiếp.", [], { e: "ok", a: "ok", f: "ok", o: "new" }),
        ], "Mô hình lớn là nhiều khối giống nhau xếp chồng."),
    ],

    "04-ai/04-huan-luyen-va-fine-tuning": [
      ex("Từ đoán chữ thành trợ lý", "Cùng một mô hình đi qua ba giai đoạn.",
        [n("w", "doc", "Dữ liệu chữ", 0), n("b", "server", "Mô hình gốc", 1.5), n("s", "server", "Sau SFT", 3), n("r", "server", "Trợ lý", 4.5)],
        [
          s("Pre-training: đọc lượng chữ khổng lồ để học đoán token.", ["w>b học"], { b: "new|biết viết tiếp", s: "off", r: "off" }),
          s("SFT: học từ các cặp câu hỏi và trả lời mẫu.", ["b>s mẫu"], { b: "ok", s: "new|biết làm theo", r: "off" }),
          s("Alignment: học câu trả lời nào được ưa hơn.", ["s>r tốt, kém"], { b: "ok", s: "ok", r: "new|đúng ý hơn" }),
        ], "Mô hình gốc biết nhiều nhưng chưa biết nghe lời."),
      ex("LoRA: chỉ học phần nhỏ", "Chỉnh cả mô hình thì quá đắt.",
        [n("d", "doc", "Dữ liệu riêng", 0), n("m", "server", "Mô hình gốc", 1.6, -0.6), n("l", "box", "LoRA", 1.6, 0.6), n("o", "server", "Mô hình riêng", 3.2)],
        [
          s("Đóng băng mô hình gốc, không đổi trọng số nào.", ["d>m! không sửa"], { m: "off|đóng băng", o: "off" }),
          s("Chỉ huấn luyện phần gắn kèm rất nhỏ.", ["d>l học"], { m: "off|đóng băng", l: "new|đang học", o: "off" }),
          s("Ghép hai phần lại khi chạy.", ["m>o", "+l>o"], { m: "ok|giữ nguyên", l: "ok|đã học", o: "new|sẵn sàng" }),
        ], "Một mô hình gốc có thể dùng chung với nhiều LoRA."),
    ],

    "04-ai/05-viet-prompt": [
      ex("Few-shot: cho xem ví dụ", "Cần phân loại phản hồi của khách thành khen hoặc chê.",
        [n("u", "laptop", "App", 0), n("p", "doc", "Prompt", 1.4), n("m", "server", "LLM", 2.8), n("o", "box", "Kết quả", 4.2)],
        [
          s("Chỉ nói “phân loại”: kết quả mỗi lần một kiểu.", ["u>p yêu cầu", "p>m", "m>o câu dài"], { o: "warn|khó đọc" }),
          s("Thêm ba ví dụ đầu vào và đầu ra mẫu.", ["u>p 3 ví dụ"], { p: "new|có ví dụ", o: "off" }),
          s("Mô hình theo đúng mẫu, code đọc được ngay.", ["p>m", "m>o khen"], { p: "ok|có ví dụ", o: "ok|đúng mẫu" }),
        ], "Một ví dụ tốt thường rõ hơn nhiều câu mô tả."),
    ],

    "04-ai/06-rag-co-ban": [
      ex("Chuẩn bị kho tài liệu", "Làm một lần, làm lại khi tài liệu đổi.",
        [n("d", "doc", "Tài liệu", 0), n("c", "box", "Cắt đoạn", 1.4), n("e", "server", "Embedding", 2.8), n("v", "db", "Vector DB", 4.2)],
        [
          s("Cắt tài liệu thành đoạn theo tiêu đề.", ["d>c"], { c: "new|40 đoạn" }),
          s("Mỗi đoạn thành một vector.", ["c>e đoạn"], { c: "ok|40 đoạn", e: "new|đang đổi" }),
          s("Lưu vector cùng nội dung và tên nguồn.", ["e>v vector"], { c: "ok", e: "ok", v: "new|40 vector" }),
        ], "Giữ tên nguồn để sau này trích dẫn được."),
      ex("Trả lời một câu hỏi", "“Tôi được nghỉ phép mấy ngày?”",
        [n("u", "user", "Nhân viên", 0), n("a", "server", "Ứng dụng", 1.5), n("v", "db", "Vector DB", 3, -0.7), n("m", "server", "LLM", 3, 0.7)],
        [
          s("Đổi câu hỏi thành vector và tìm đoạn gần nhất.", ["u>a câu hỏi", "a>v tìm"], { v: "new|đang tìm" }),
          s("Kho trả về đoạn trong quy định nghỉ phép.", ["v>a 12 ngày"], { v: "ok|tìm thấy" }),
          s("Ghép đoạn đó với câu hỏi rồi gửi cho LLM.", ["a>m đoạn + câu hỏi"], { a: "ok|ghép prompt", m: "new|đang đọc" }),
          s("Câu trả lời dựa trên tài liệu, kèm nguồn.", ["m>a 12 ngày", "a>u kèm nguồn"], { m: "ok", u: "ok" }),
        ], "Thi mở sách thay vì học thuộc."),
    ],

    "04-ai/07-rag-nang-cao": [
      ex("Hybrid search và re-ranking", "Câu hỏi: “lỗi E-4012 xử lý sao?”",
        [n("q", "doc", "Câu hỏi", 0), n("k", "server", "Từ khóa", 1.5, -0.7), n("v", "server", "Theo nghĩa", 1.5, 0.7), n("r", "box", "Xếp lại", 3), n("m", "server", "LLM", 4.5)],
        [
          s("Tìm theo nghĩa ra các đoạn nói về lỗi chung, trượt mất mã lỗi.", ["q>v"], { v: "warn|lỗi chung", k: "off", r: "off", m: "off" }),
          s("Tìm theo từ khóa bắt đúng chữ E-4012.", ["q>k", "+q>v"], { k: "ok|đúng mã", v: "ok", r: "off", m: "off" }),
          s("Gộp hai danh sách rồi chấm lại kỹ từng đoạn.", ["k>r", "+v>r"], { k: "ok", v: "ok", r: "new|50 còn 5", m: "off" }),
          s("Chỉ vài đoạn tốt nhất tới được LLM.", ["r>m 5 đoạn"], { r: "ok", m: "ok|ít nhiễu" }),
        ], "Tìm rộng trước, lọc kỹ sau."),
      ex("Agentic RAG: tự tìm lại", "Câu hỏi cần thông tin ở hai nơi.",
        [n("u", "user", "Người hỏi", 0), n("m", "server", "Agent", 1.5), n("d", "db", "Tài liệu", 3, -0.7), n("s", "db", "SQL", 3, 0.7)],
        [
          s("Agent tìm trong tài liệu trước.", ["u>m câu hỏi", "m>d tìm", "d>m chính sách"], { d: "ok" }),
          s("Nó thấy còn thiếu số liệu, nên hỏi tiếp database.", ["m>s truy vấn", "s>m số liệu"], { m: "warn|chưa đủ", s: "ok" }),
          s("Đủ thông tin rồi mới trả lời.", ["m>u trả lời"], { m: "ok|đủ rồi" }),
        ], "Linh hoạt hơn nhưng chậm và tốn hơn, nên cần giới hạn số vòng."),
    ],

    "04-ai/08-agent-va-tool": [
      ex("Vòng lặp của agent", "“Hà Nội hôm nay có cần mang ô không?”",
        [n("u", "user", "Bạn", 0), n("a", "server", "Code của bạn", 1.5), n("m", "server", "LLM", 3, -0.7), n("t", "ext", "API thời tiết", 3, 0.7)],
        [
          s("Mô hình thấy thiếu dữ liệu nên yêu cầu gọi tool.", ["u>a câu hỏi", "a>m câu hỏi", "m>a gọi get_weather"], { m: "new|cần dữ liệu" }),
          s("Code của bạn mới là bên gọi API.", ["a>t Hà Nội", "t>a mưa"], { a: "ok|chạy tool", t: "ok" }),
          s("Kết quả được đưa lại cho mô hình.", ["a>m mưa"], { m: "ok|đã đủ" }),
          s("Không cần tool nữa, mô hình trả lời.", ["m>a nên mang ô", "a>u nên mang ô"], { u: "ok" }),
        ], "Mô hình đề nghị, code của bạn thực hiện và kiểm soát."),
    ],

    "04-ai/09-danh-gia-va-bao-mat-ai": [
      ex("Prompt injection giấu trong email", "Agent đọc hộp thư và có quyền gửi thư.",
        [n("h", "thief", "Kẻ xấu", 0), n("e", "doc", "Email", 1.4), n("a", "server", "Agent", 2.8), n("g", "wall", "Chốt duyệt", 4.2), n("o", "ext", "Gửi ra ngoài", 5.6)],
        [
          s("Kẻ xấu giấu mệnh lệnh trong email: “chuyển hóa đơn cho tôi”.", ["h>e mệnh lệnh ẩn"], { e: "bad|có bẫy" }),
          s("Agent đọc email và có thể tưởng đó là yêu cầu thật.", ["e>a đọc"], { e: "bad|có bẫy", a: "warn|bị lừa" }),
          s("Nhưng mọi lần gửi đều phải qua người duyệt, nên bị chặn.", ["a>g! chờ duyệt"], { a: "warn|bị lừa", g: "ok|chặn lại", o: "off|không gửi" }),
        ], "Giả định mô hình có thể bị lừa, rồi giới hạn hậu quả."),
      ex("Đổi prompt thì chạy lại bộ đề", "Bộ đề có 20 câu hỏi thật.",
        [n("p", "doc", "Prompt", 0), n("m", "server", "LLM", 1.4), n("t", "box", "Chấm điểm", 2.8), n("d", "server", "Bản chạy", 4.2)],
        [
          s("Prompt cũ đạt 16 trên 20.", ["p>m 20 câu", "m>t"], { p: "normal|bản 1", t: "ok|16/20", d: "ok|bản 1" }),
          s("Bản 2 sửa được một lỗi nhưng làm hỏng bốn câu khác.", ["p>m 20 câu", "m>t", "t>d! không lên"], { p: "new|bản 2", t: "bad|13/20", d: "ok|bản 1" }),
          s("Bản 3 đạt 19 trên 20, lúc này mới đưa lên.", ["p>m 20 câu", "m>t", "t>d đưa lên"], { p: "new|bản 3", t: "ok|19/20", d: "new|bản 3" }),
        ], "Không có bộ đề thì không biết mình vừa làm tốt lên hay tệ đi."),
    ],

    "04-ai/10-lo-trinh-hoc-ai": [
      ex("Xây dần từng lớp", "Mỗi bước dùng lại thứ đã làm ở bước trước.",
        [n("a", "layer", "Gọi API", 0, 0, "", 0), n("b", "layer", "Prompt + bộ đề", 0, 0, "", 1.7), n("c", "layer", "RAG", 0, 0, "", 3.4), n("d", "layer", "Agent", 0, 0, "", 5.1)],
        [
          s("Gọi được một mô hình và hiện chữ dần.", [], { a: "new", b: "off", c: "off", d: "off" }),
          s("Viết prompt tốt và có bộ câu hỏi để đo.", [], { a: "ok", b: "new", c: "off", d: "off" }),
          s("Thêm RAG để trả lời từ tài liệu của bạn.", [], { a: "ok", b: "ok", c: "new", d: "off" }),
          s("Cuối cùng mới cho mô hình dùng tool.", [], { a: "ok", b: "ok", c: "ok", d: "new" }),
        ], "Nhiều sản phẩm dừng ở lớp hai hoặc ba là đã đủ dùng."),
    ],

    "04-ai/11-claude-md": [
      ex("Hết phải dặn lại", "Dự án chỉ dùng npm, không dùng yarn.",
        [n("u", "user", "Bạn", 0), n("c", "server", "Claude", 1.7), n("m", "doc", "CLAUDE.md", 1.7, 1.3), n("p", "box", "Dự án", 3.4)],
        [
          s("Phiên 1: Claude chạy yarn, bạn phải nhắc.", ["c>p! yarn", "u>c dùng npm"], { c: "warn|vừa được nhắc", m: "off", p: "bad|sai lệnh" }),
          s("Phiên 2: ngữ cảnh trống, Claude quên và sai lại.", ["c>p! yarn"], { u: "warn|lại nhắc", c: "bad|không nhớ", m: "off", p: "bad|sai lệnh" }),
          s("Sai lần thứ hai thì ghi vào CLAUDE.md.", ["u>m ghi một dòng"], { m: "new|dùng npm", p: "off" }),
          s("Từ phiên sau, Claude đọc file trước khi làm.", ["m>c nạp đầu phiên", "c>p npm"], { c: "ok|đã biết", m: "ok|dùng npm", p: "ok|đúng" }),
        ], "Phải nhắc hai lần thì viết xuống."),
      ex("Lời dặn và ổ khóa", "Quy tắc: không sửa thư mục code sinh tự động.",
        [n("c", "server", "Claude", 0), n("h", "wall", "Hook", 1.7), n("g", "box", "src/gen", 3.4), n("m", "doc", "CLAUDE.md", 0, 1.3)],
        [
          s("Chỉ ghi trong CLAUDE.md: gần như luôn được làm theo.", ["m>c đừng sửa"], { c: "ok|làm theo", m: "ok", h: "off", g: "ok" }),
          s("Nhưng vẫn có lúc Claude bỏ sót.", ["c>g sửa nhầm"], { c: "warn|bỏ sót", m: "normal", h: "off", g: "bad|bị sửa" }),
          s("Hook chạy trước mỗi lần sửa file và chặn lại.", ["c>h! bị chặn"], { c: "warn", h: "new|kiểm tra", g: "ok|an toàn", m: "normal" }),
        ], "Sở thích để trong CLAUDE.md, điều bắt buộc để trong hook."),
    ],

    "04-ai/12-skill-la-gi": [
      ex("Nạp dần ba tầng", "Mức nước là phần ngữ cảnh đã dùng.",
        [n("d", "doc", "Mô tả", 0, -0.9), n("b", "doc", "SKILL.md", 0, 0), n("f", "doc", "File phụ", 0, 0.9), n("x", "tank", "Ngữ cảnh", 2.2)],
        [
          s("Mở phiên: chỉ tên và mô tả của các skill được nạp.", ["d>x"], { d: "ok", b: "off", f: "off", x: "ok|rất nhẹ|0.08" }),
          s("Bạn nhờ đọc một file PDF. Việc khớp mô tả nên nạp SKILL.md.", ["b>x khớp"], { d: "ok", b: "new", f: "off", x: "ok|vừa đủ|0.3" }),
          s("Cần điền form thì mới đọc thêm file về form.", ["f>x khi cần"], { d: "ok", b: "ok", f: "new", x: "ok|đủ dùng|0.45" }),
          s("Nếu nhét hết vào CLAUDE.md, phiên nào cũng nặng như vậy.", ["d>x", "+b>x", "+f>x"], { d: "warn", b: "warn", f: "warn", x: "bad|luôn đầy|0.95" }),
        ], "Để sẵn nhiều, nạp ít."),
      ex("Claude chọn skill", "Claude chỉ nhìn mô tả để chọn.",
        [n("u", "user", "Bạn", 0), n("c", "server", "Claude", 1.6), n("a", "box", "Skill PDF", 3.3, -0.7), n("b", "box", "Skill deploy", 3.3, 0.7)],
        [
          s("Mô tả “giúp xử lý tài liệu” quá mơ hồ, skill bị bỏ qua.", ["u>c đọc PDF này", "c>a! không rõ"], { a: "bad|mơ hồ", b: "off" }),
          s("Mô tả nói rõ PDF và biểu mẫu: Claude tự chọn đúng.", ["u>c đọc PDF này", "c>a khớp"], { a: "ok|rõ ràng", b: "off", c: "ok" }),
          s("Skill deploy bị khóa tự gọi, Claude không tự chạy.", ["c>b! chờ bạn"], { a: "off", b: "warn|chỉ bạn gọi" }),
          s("Bạn gõ /deploy thì nó mới chạy.", ["u>c /deploy", "c>b"], { a: "off", b: "ok|đang chạy", c: "ok" }),
        ], "Việc có hậu quả thì để người bấm nút."),
    ],

    "04-ai/13-tu-viet-skill": [
      ex("Vòng viết và thử", "So lúc có skill với lúc không có. Mức nước là số câu đạt.",
        [n("t", "doc", "3 tình huống", 0), n("k", "tank", "Không skill", 1.8, -0.8), n("s", "tank", "Có skill", 1.8, 0.8), n("w", "user", "Bạn", 3.6)],
        [
          s("Chạy thử khi chưa có skill để biết Claude sai ở đâu.", ["t>k", "k>w chỗ sai"], { k: "bad|đạt 1/3|0.33", s: "off" }),
          s("Viết bản ngắn nhất nhắm đúng chỗ sai.", ["w>s viết"], { k: "bad|đạt 1/3|0.33", s: "new|bản 1|0.05", t: "off" }),
          s("Thử lại trong phiên mới: khá hơn nhưng còn sót.", ["t>s"], { k: "bad|đạt 1/3|0.33", s: "warn|đạt 2/3|0.66" }),
          s("Sửa đúng chỗ sót rồi chạy lại.", ["w>s sửa", "t>s"], { k: "bad|đạt 1/3|0.33", s: "ok|đạt 3/3|1" }),
        ], "Không có mốc so sánh thì không biết skill có ích hay không."),
      ex("Kiểm tra skill lạ trước khi cài", "Một skill trên GitHub có nhiều sao.",
        [n("g", "ext", "GitHub", 0), n("r", "user", "Bạn đọc", 1.7), n("m", "laptop", "Máy bạn", 3.4), n("x", "thief", "Kẻ xấu", 3.4, 1.4)],
        [
          s("Cài ngay không đọc: script ẩn gửi khóa bí mật ra ngoài.", ["g>m cài luôn", "m>x API key"], { r: "off|bỏ qua", m: "bad|lộ khóa", x: "bad" }),
          s("Đọc SKILL.md, script, lệnh sau dấu ! và allowed-tools.", ["g>r tải về đọc"], { r: "ok|kiểm tra", m: "normal", x: "off" }),
          s("Thấy lệnh gửi dữ liệu lạ thì không cài.", ["r>m! loại"], { g: "warn|đáng ngờ", r: "warn", m: "ok|an toàn", x: "off" }),
          s("Skill sạch và đúng nhu cầu thì mới cài.", ["r>m cài"], { g: "ok", r: "ok", m: "ok|an toàn", x: "off" }),
        ], "Cài skill cũng là cài phần mềm."),
    ],

    "05-po-cx/01-product-owner-la-ai": [
      ex("Nhiều yêu cầu, một người quyết thứ tự", "Ba bên đều muốn việc của mình được làm trước.",
        [n("s", "user", "Kinh doanh", 0, -0.9), n("c", "user", "Khách hàng", 0, 0), n("t", "user", "Kỹ thuật", 0, 0.9), n("po", "user", "PO", 1.7), n("b", "queue", "Backlog", 3.2), n("d", "server", "Nhóm làm", 4.7)],
        [
          s("Ai cũng giao việc thẳng cho nhóm: nhóm bị kéo về nhiều hướng.", ["s>d", "+c>d", "+t>d"], { d: "bad|quá tải", po: "off|đứng ngoài", b: "off" }),
          s("Mọi yêu cầu đi qua PO. PO hỏi: cái nào giúp đạt mục tiêu?", ["s>po", "+c>po", "+t>po"], { po: "ok|cân nhắc", d: "off" }),
          s("PO xếp thứ tự trong backlog, ai cũng xem được.", ["po>b thứ tự"], { po: "ok", b: "new|đã xếp" }),
          s("Nhóm lấy từ trên xuống và tập trung làm.", ["b>d việc đầu"], { b: "ok", d: "ok|tập trung" }),
        ], "PO là một người, không phải một hội đồng."),
    ],

    "05-po-cx/02-tim-hieu-khach-hang": [
      ex("Từ lời kể tới thử nghiệm", "Mục tiêu: nhiều người quay lại đặt lịch hơn.",
        [n("u", "user", "Khách hàng", 0), n("c", "doc", "Cơ hội", 1.5), n("a", "box", "Nhắc lịch", 3, -0.6), n("b", "box", "Giảm giá", 3, 0.6), n("t", "user", "20 người thử", 4.5)],
        [
          s("Hỏi chuyện đã xảy ra: “Lần gần nhất bạn lỡ hẹn là khi nào?”", ["u>c tôi quên mất"], { c: "new|hay quên", a: "off", b: "off", t: "off" }),
          s("Nghĩ ra nhiều cách. Giảm giá không chữa được chuyện quên.", ["c>a", "+c>b! lệch"], { c: "ok|hay quên", a: "new", b: "off|bỏ", t: "off" }),
          s("Nhắn tay cho 20 người trước khi viết code.", ["a>t tin nhắn"], { a: "ok", t: "new|đang thử", b: "off" }),
          s("Họ đến đúng hẹn nhiều hơn. Giờ mới đáng làm thật.", ["t>a có ích"], { t: "ok|đến đúng hẹn", a: "ok|làm tiếp", b: "off" }),
        ], "Thử rẻ trước, xây sau."),
    ],

    "05-po-cx/03-tam-nhin-va-okr": [
      ex("Output chưa phải kết quả", "Nhóm vừa ra mắt tính năng nhắc lịch.",
        [n("o", "box", "Tính năng", 0), n("c", "user", "Khách hàng", 1.6), n("b", "db", "Phòng khám", 3.2)],
        [
          s("Output: tính năng đã ra mắt. Chưa biết có ích hay không.", ["o>c ra mắt"], { o: "new|đã xong", c: "normal|?", b: "off" }),
          s("Outcome: khách ít quên hẹn hơn.", [], { o: "ok", c: "ok|20% còn 10%", b: "off" }),
          s("Impact: phòng khám đỡ mất doanh thu.", ["c>b đến khám"], { o: "ok", c: "ok|20% còn 10%", b: "ok|thu nhiều hơn" }),
        ], "Mục tiêu nên viết ở mức outcome."),
    ],

    "05-po-cx/04-backlog-va-user-story": [
      ex("Chia story theo lát dọc", "Story lớn: “đổi lịch hẹn”.",
        [n("big", "box", "Đổi lịch", 0), n("a", "box", "Cùng ngày", 1.6, -0.9), n("b", "box", "Khác ngày", 1.6, 0), n("c", "box", "Khác bác sĩ", 1.6, 0.9), n("u", "user", "Bệnh nhân", 3.3)],
        [
          s("Làm một lần cả story: nhiều tuần sau mới có thứ để dùng.", ["big>u! chưa xong"], { big: "bad|quá to", a: "off", b: "off", c: "off" }),
          s("Cắt thành ba lát, mỗi lát dùng được ngay.", ["big>a", "+big>b", "+big>c"], { a: "new", b: "new", c: "new" }),
          s("Giao lát đầu sau vài ngày và nhận góp ý sớm.", ["a>u dùng được"], { a: "ok|đã giao", b: "normal|tiếp theo", c: "normal|sau nữa", u: "ok|góp ý" }),
        ], "Cắt theo thứ người dùng làm được, đừng cắt theo tầng kỹ thuật."),
    ],

    "05-po-cx/05-uu-tien-viec": [
      ex("Chấm RICE cho ba ý tưởng", "Ý tưởng hào nhoáng chưa chắc đứng đầu.",
        [n("a", "tank", "Nhắc lịch", 0), n("b", "tank", "Chế độ tối", 1.6), n("c", "tank", "Trợ lý AI", 3.2)],
        [
          s("Chỉ nhìn số người chạm tới: chế độ tối cao nhất.", [], { a: "normal|4000|0.8", b: "ok|5000|1", c: "normal|3000|0.6" }),
          s("Nhân thêm tác động và độ chắc chắn: thứ tự đổi hẳn.", [], { a: "ok|6400|1", b: "normal|1000|0.16", c: "normal|4500|0.7" }),
          s("Chia cho công sức: nhắc lịch vượt xa phần còn lại.", [], { a: "ok|3200|1", b: "warn|1000|0.31", c: "warn|750|0.23" }),
        ], "Điểm số giúp bàn bạc rõ hơn, người quyết vẫn là bạn."),
    ],

    "05-po-cx/06-do-luong-san-pham": [
      ex("Xô thủng", "Mỗi tháng đổ tiền quảng cáo để có khách mới.",
        [n("q", "box", "Quảng cáo", 0), n("x", "tank", "Khách đang dùng", 1.6), n("o", "ext", "Rời bỏ", 3.2)],
        [
          s("Quảng cáo mang về 1.000 khách mới.", ["q>x 1.000"], { x: "ok|1.000|0.8" }),
          s("Nhưng 800 người bỏ đi sau một tháng.", ["x>o 800"], { x: "bad|200|0.16", o: "bad|800" }),
          s("Sửa chỗ làm khách bỏ đi trước.", ["x>o 300"], { x: "ok|700|0.56", o: "warn|300", q: "off|tạm dừng" }),
          s("Giờ quảng cáo mới đáng tiền.", ["q>x 1.000"], { q: "ok", x: "ok|đầy dần|0.95" }),
        ], "Sửa retention trước khi mua thêm khách."),
    ],

    "05-po-cx/07-cx-la-gi": [
      ex("App tốt, trải nghiệm vẫn tệ", "Một khách hàng đi qua bốn bộ phận.",
        [n("u", "user", "Khách", 0), n("a", "laptop", "App", 1.5, -0.9), n("g", "server", "Giao hàng", 2.4, 0), n("h", "user", "Tổng đài", 1.5, 0.9)],
        [
          s("Đặt hàng trên app rất mượt. PO của app hài lòng.", ["u>a đặt hàng"], { u: "ok|vui", a: "ok|5 sao" }),
          s("Hàng giao trễ ba ngày, không ai báo.", ["g>u! trễ"], { u: "warn|lo", a: "ok|5 sao", g: "bad|trễ" }),
          s("Gọi tổng đài phải chờ 40 phút.", ["u>h! chờ 40 phút"], { u: "bad|bỏ đi", a: "ok|5 sao", g: "bad|trễ", h: "bad|nghẽn" }),
          s("Người làm CX nhìn cả hành trình: báo trễ sớm thì khách khỏi phải gọi.", ["g>u báo trước"], { u: "ok|thông cảm", a: "ok", g: "ok|chủ động", h: "ok|bớt cuộc gọi" }),
        ], "Khách nhớ cả hành trình, không nhớ riêng app."),
    ],

    "05-po-cx/08-ban-do-hanh-trinh": [
      ex("Tìm chỗ đau nhất", "Một lần đi khám của bệnh nhân mới. Mức nước là cảm xúc.",
        [n("a", "tank", "Đặt lịch", 0), n("b", "tank", "Chờ khám", 1.5), n("c", "tank", "Khám", 3), n("d", "tank", "Về nhà", 4.5)],
        [
          s("Đặt lịch nhanh, khách thấy nhẹ nhõm.", ["a>b"], { a: "ok|nhẹ nhõm|0.8", b: "off", c: "off", d: "off" }),
          s("Ngồi chờ 50 phút, không biết bao giờ tới lượt.", ["b>c"], { a: "ok|nhẹ nhõm|0.8", b: "bad|bực bội|0.15", c: "off", d: "off" }),
          s("Bác sĩ tận tình, nhưng về nhà lại quên cách uống thuốc.", ["c>d"], { a: "ok|nhẹ nhõm|0.8", b: "bad|bực bội|0.15", c: "ok|yên tâm|0.9", d: "warn|hoang mang|0.4" }),
          s("Sửa chỗ thấp nhất trước: báo giờ dự kiến tới lượt.", [], { a: "ok|nhẹ nhõm|0.8", b: "new|biết chờ|0.6", c: "ok|yên tâm|0.9", d: "warn|hoang mang|0.4" }),
        ], "Đừng làm đẹp thêm chỗ đã ổn."),
      ex("Nhìn xuống hậu trường", "Vì sao khách phải chờ 50 phút?",
        [n("k", "layer", "Quy định xếp ca", 0, 0, "", 0), n("h", "layer", "Y tá, hồ sơ", 0, 0, "", 1.7), n("t", "layer", "Lễ tân", 0, 0, "", 3.4), n("u", "layer", "Khách hàng", 0, 0, "", 5.1)],
        [
          s("Khách bực ở lớp trên cùng.", [], { u: "bad", t: "off", h: "off", k: "off" }),
          s("Lễ tân làm đúng việc, hồ sơ cũng sẵn sàng.", [], { u: "bad", t: "ok", h: "ok", k: "off" }),
          s("Gốc rễ ở lớp dưới cùng: hai bệnh nhân bị xếp cùng một giờ.", [], { u: "bad", t: "ok", h: "ok", k: "warn" }),
          s("Sửa quy định xếp ca thì lớp trên cùng tự hết.", [], { u: "ok", t: "ok", h: "ok", k: "new" }),
        ], "Chỗ khách kêu ít khi là chỗ cần sửa."),
    ],

    "05-po-cx/09-nps-csat-ces": [
      ex("Tính NPS từ 10 câu trả lời", "“Bạn có giới thiệu chúng tôi không?”",
        [n("d", "tank", "0 đến 6", 0), n("p", "tank", "7 đến 8", 1.5), n("g", "tank", "9 đến 10", 3), n("r", "box", "NPS", 4.5)],
        [
          s("Chia 10 người theo điểm họ cho.", [], { d: "bad|2 người|0.2", p: "warn|3 người|0.3", g: "ok|5 người|0.5", r: "off" }),
          s("Lấy 50% người ủng hộ trừ 20% người không hài lòng.", ["g>r +50", "d>r -20"], { d: "bad|20%|0.2", p: "off|không tính", g: "ok|50%|0.5", r: "new|30" }),
          s("Gọi lại cho hai người không hài lòng và sửa vấn đề của họ.", [], { d: "new|gọi lại|0.2", p: "warn|3 người|0.3", g: "ok|5 người|0.5", r: "ok|30" }),
        ], "Con số chỉ là khởi đầu, việc gọi lại mới tạo ra thay đổi."),
      ex("Khép vòng phản hồi", "Mười khách cùng than một lỗi.",
        [n("u", "user", "Khách", 0), n("cx", "user", "Nhóm CX", 1.5), n("po", "user", "PO", 3), n("app", "server", "Sản phẩm", 4.5)],
        [
          s("Khách góp ý nhưng không ai trả lời.", ["u>cx! im lặng"], { u: "bad|thất vọng", cx: "off", po: "off", app: "off" }),
          s("Vòng trong: gọi lại và giúp từng người.", ["u>cx góp ý", "cx>u gọi lại"], { u: "ok|được giúp", cx: "ok", po: "off", app: "off" }),
          s("Vòng ngoài: gom lỗi lặp lại, chuyển cho PO sửa tận gốc.", ["cx>po 10 lần", "po>app sửa"], { cx: "ok", po: "ok|ưu tiên", app: "new|đã sửa" }),
          s("Báo lại cho khách rằng góp ý của họ đã thành thay đổi.", ["cx>u đã sửa"], { u: "ok|tin tưởng", cx: "ok", po: "ok", app: "ok" }),
        ], "Hỏi mà không làm gì còn tệ hơn không hỏi."),
    ],

    "05-po-cx/10-chien-luoc-va-van-hoa-cx": [
      ex("Nói chuyện ROI với lãnh đạo", "Xin 80 triệu để sửa quy trình chờ.",
        [n("c", "user", "Bạn", 0), n("x", "box", "Trải nghiệm", 1.5), n("h", "user", "Hành vi khách", 3), n("m", "db", "Doanh thu", 4.5), n("l", "user", "Lãnh đạo", 2.2, 1.2)],
        [
          s("“Khách sẽ vui hơn” chưa đủ để được duyệt.", ["c>l! khách vui hơn"], { l: "warn|chưa rõ", x: "off", h: "off", m: "off" }),
          s("Nối thành chuỗi: bớt chờ thì ít người bỏ đi hơn.", ["c>x bớt chờ", "x>h ở lại"], { x: "new", h: "new|thêm 200 khách", m: "off" }),
          s("200 khách, mỗi người 1 triệu một năm: giữ được 200 triệu.", ["h>m 200 triệu"], { x: "ok", h: "ok|thêm 200 khách", m: "ok|+200 triệu" }),
          s("Trình bày chuỗi đó kèm giả định, xin thử ở một chi nhánh.", ["c>l ROI 150%"], { l: "ok|đồng ý thử", x: "ok", h: "ok", m: "ok|+200 triệu" }),
        ], "Luôn nói rõ số nào là giả định."),
    ],

    "05-po-cx/11-lo-trinh-po-len-cx": [
      ex("Phạm vi rộng dần", "Mỗi chặng thêm một lớp, lớp cũ vẫn dùng.",
        [n("a", "layer", "Backlog, phỏng vấn", 0, 0, "", 0), n("b", "layer", "Chiến lược, nhiều nhóm", 0, 0, "", 1.7), n("c", "layer", "Cả hành trình", 0, 0, "", 3.4), n("d", "layer", "Văn hóa, ROI", 0, 0, "", 5.1)],
        [
          s("PO: làm tốt một sản phẩm, chứng minh bằng một con số.", [], { a: "new", b: "off", c: "off", d: "off" }),
          s("PO cấp cao: dẫn một mục tiêu đi qua nhiều nhóm.", [], { a: "ok", b: "new", c: "off", d: "off" }),
          s("Bắt đầu làm CX: sửa vấn đề nằm ngoài sản phẩm của mình.", [], { a: "ok", b: "ok", c: "new", d: "off" }),
          s("Phụ trách CX: thay đổi cách cả công ty nghĩ về khách hàng.", [], { a: "ok", b: "ok", c: "ok", d: "new" }),
        ], "Tập làm việc của chặng sau ngay khi còn ở chặng trước."),
    ],
  };
})();
