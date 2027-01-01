window.GRAPH = {
  "nodes": [
    {
      "id": "sd",
      "name": "System Design",
      "desc": "Chọn đánh đổi phù hợp với yêu cầu.",
      "quote": "Thiết kế hệ thống là chọn đánh đổi phù hợp với yêu cầu.",
      "file": "02-system-design/01-quy-trinh-thiet-ke.md",
      "page": null,
      "verified": true
    },
    {
      "id": "sec",
      "name": "Bảo mật API",
      "desc": "Bộ tài liệu về lỗ hổng, xác thực, phòng thủ và Next.js.",
      "quote": "Tài liệu DevOps, System Design, Bảo mật API",
      "file": "README.md",
      "page": null,
      "verified": true
    },
    {
      "id": "devops",
      "name": "DevOps",
      "desc": "Cùng một nhóm lo từ lúc viết code đến lúc phần mềm chạy ổn định.",
      "quote": "DevOps là cách làm việc trong đó cùng một nhóm chịu trách nhiệm từ lúc viết code đến lúc phần mềm chạy ổn định cho người dùng.",
      "file": "01-devops/01-tong-quan.md",
      "page": null,
      "verified": true
    },
    {
      "id": "ci",
      "name": "Continuous Integration",
      "desc": "Mỗi lần gộp code đều được build và test tự động.",
      "quote": "Gộp code thường xuyên; mỗi lần gộp đều được build và test tự động",
      "file": "01-devops/01-tong-quan.md",
      "page": null,
      "verified": true
    },
    {
      "id": "cd",
      "name": "Continuous Delivery",
      "desc": "Bản build luôn sẵn sàng để đưa lên production.",
      "quote": "Bản build luôn sẵn sàng để deploy, con người bấm nút",
      "file": "01-devops/01-tong-quan.md",
      "page": null,
      "verified": true
    },
    {
      "id": "artifact",
      "name": "Artifact",
      "desc": "Kết quả build, tạo một lần và dùng cho mọi môi trường.",
      "quote": "build một lần rồi dùng cho mọi môi trường",
      "file": "01-devops/01-tong-quan.md",
      "page": null,
      "verified": true
    },
    {
      "id": "dora",
      "name": "DORA metrics",
      "desc": "Năm chỉ số đo hiệu quả đưa phần mềm ra production.",
      "quote": "DORA hiện dùng năm chỉ số, không còn là \"four keys\".",
      "file": "01-devops/01-tong-quan.md",
      "page": null,
      "verified": true
    },
    {
      "id": "stateless",
      "name": "Tiến trình không trạng thái",
      "desc": "Dữ liệu nằm ngoài tiến trình để restart và chạy nhiều bản được.",
      "quote": "Lưu trong RAM thì mất khi restart và sai khi chạy nhiều bản.",
      "file": "01-devops/01-tong-quan.md",
      "page": null,
      "verified": true
    },
    {
      "id": "sigterm",
      "name": "Tắt êm",
      "desc": "Nhận SIGTERM, xử lý nốt request rồi mới thoát.",
      "quote": "Nhận SIGTERM thì xử lý nốt request đang dở rồi mới thoát.",
      "file": "01-devops/01-tong-quan.md",
      "page": null,
      "verified": true
    },
    {
      "id": "trunk",
      "name": "Trunk-based",
      "desc": "Nhánh sống ngắn, gộp vào main liên tục.",
      "quote": "Trunk-based: nhánh sống ngắn (dưới 1–2 ngày), gộp vào main liên tục",
      "file": "01-devops/02-ci-cd.md",
      "page": null,
      "verified": true
    },
    {
      "id": "pinsha",
      "name": "Ghim action theo SHA",
      "desc": "Tránh việc tag bị trỏ sang mã độc.",
      "quote": "Tag như @v7 có thể bị trỏ sang commit khác.",
      "file": "01-devops/02-ci-cd.md",
      "page": null,
      "verified": true
    },
    {
      "id": "oidc",
      "name": "OIDC cho CI",
      "desc": "CI vào cloud mà không lưu khóa dài hạn.",
      "quote": "thay vì lưu access key dài hạn trong GitHub Secrets.",
      "file": "01-devops/02-ci-cd.md",
      "page": null,
      "verified": true
    },
    {
      "id": "rolling",
      "name": "Rolling deploy",
      "desc": "Thay dần từng bản sao của ứng dụng.",
      "quote": "Thay dần từng bản sao",
      "file": "01-devops/02-ci-cd.md",
      "page": null,
      "verified": true
    },
    {
      "id": "canary",
      "name": "Canary",
      "desc": "Tăng traffic từng bước và theo dõi chỉ số.",
      "quote": "1% → 10% → 100%, theo dõi chỉ số mỗi bước",
      "file": "01-devops/02-ci-cd.md",
      "page": null,
      "verified": true
    },
    {
      "id": "flag",
      "name": "Feature flag",
      "desc": "Bật tắt tính năng mà không cần deploy lại.",
      "quote": "Tính năng lỗi thì tắt flag, không cần deploy lại.",
      "file": "01-devops/02-ci-cd.md",
      "page": null,
      "verified": true
    },
    {
      "id": "expand",
      "name": "Expand rồi contract",
      "desc": "Đổi schema từng bước để code cũ và mới chạy cùng lúc.",
      "quote": "Khi rolling deploy, code cũ và code mới chạy cùng lúc trên cùng DB.",
      "file": "01-devops/02-ci-cd.md",
      "page": null,
      "verified": true
    },
    {
      "id": "image",
      "name": "Docker image",
      "desc": "Gói chỉ đọc chứa code, runtime và thư viện.",
      "quote": "gói chỉ đọc gồm code, runtime, thư viện.",
      "file": "01-devops/03-docker.md",
      "page": null,
      "verified": true
    },
    {
      "id": "container",
      "name": "Container",
      "desc": "Tiến trình cô lập chạy từ image.",
      "quote": "một tiến trình chạy từ image, được cô lập.",
      "file": "01-devops/03-docker.md",
      "page": null,
      "verified": true
    },
    {
      "id": "multistage",
      "name": "Build nhiều stage",
      "desc": "Giữ công cụ build ngoài image cuối.",
      "quote": "công cụ build không lọt vào image cuối.",
      "file": "01-devops/03-docker.md",
      "page": null,
      "verified": true
    },
    {
      "id": "standalone",
      "name": "Next.js standalone",
      "desc": "Chỉ gom các file cần để chạy.",
      "quote": "Bật standalone để Next.js chỉ gom các file cần chạy",
      "file": "01-devops/03-docker.md",
      "page": null,
      "verified": true
    },
    {
      "id": "iac",
      "name": "Infrastructure as Code",
      "desc": "Hạ tầng khai báo bằng code, review qua PR.",
      "quote": "Khai báo hạ tầng bằng code, lưu trong Git, review qua PR.",
      "file": "01-devops/04-ha-tang-va-kubernetes.md",
      "page": null,
      "verified": true
    },
    {
      "id": "k8s",
      "name": "Kubernetes",
      "desc": "Hợp khi có nhiều dịch vụ, cần co giãn và có người vận hành.",
      "quote": "Dấu hiệu nên cân nhắc Kubernetes",
      "file": "01-devops/04-ha-tang-va-kubernetes.md",
      "page": null,
      "verified": true
    },
    {
      "id": "pod",
      "name": "Pod",
      "desc": "Đơn vị chạy nhỏ nhất trong Kubernetes.",
      "quote": "Đơn vị chạy nhỏ nhất, gồm một hoặc vài container",
      "file": "01-devops/04-ha-tang-va-kubernetes.md",
      "page": null,
      "verified": true
    },
    {
      "id": "gateway",
      "name": "Gateway API",
      "desc": "Cách đưa traffic vào cluster cho hệ thống mới.",
      "quote": "Hệ thống mới nên dùng Gateway API",
      "file": "01-devops/04-ha-tang-va-kubernetes.md",
      "page": null,
      "verified": true
    },
    {
      "id": "readiness",
      "name": "Readiness probe",
      "desc": "Thất bại thì Pod ngừng nhận traffic mới.",
      "quote": "Pod bị rút khỏi Service, không nhận traffic mới. Không restart.",
      "file": "01-devops/04-ha-tang-va-kubernetes.md",
      "page": null,
      "verified": true
    },
    {
      "id": "liveness",
      "name": "Liveness probe",
      "desc": "Thất bại thì container bị restart.",
      "quote": "Liveness chỉ nên kiểm tra chính tiến trình đó.",
      "file": "01-devops/04-ha-tang-va-kubernetes.md",
      "page": null,
      "verified": true
    },
    {
      "id": "gitops",
      "name": "GitOps",
      "desc": "Trạng thái mong muốn của cluster nằm trong Git.",
      "quote": "Trạng thái mong muốn của cluster nằm trong Git.",
      "file": "01-devops/04-ha-tang-va-kubernetes.md",
      "page": null,
      "verified": true
    },
    {
      "id": "metrics",
      "name": "Metrics",
      "desc": "Cho biết có vấn đề không và mức độ nào.",
      "quote": "Có vấn đề không, mức độ nào?",
      "file": "01-devops/05-giam-sat-va-su-co.md",
      "page": null,
      "verified": true
    },
    {
      "id": "traces",
      "name": "Traces",
      "desc": "Cho biết chậm hoặc lỗi ở đâu.",
      "quote": "Chậm hoặc lỗi ở đâu?",
      "file": "01-devops/05-giam-sat-va-su-co.md",
      "page": null,
      "verified": true
    },
    {
      "id": "logs",
      "name": "Log có cấu trúc",
      "desc": "JSON ra stdout, có requestId xuyên suốt.",
      "quote": "Ghi JSON ra stdout, có requestId xuyên suốt các dịch vụ.",
      "file": "01-devops/05-giam-sat-va-su-co.md",
      "page": null,
      "verified": true
    },
    {
      "id": "golden",
      "name": "Four golden signals",
      "desc": "Latency, traffic, errors, saturation.",
      "quote": "latency, traffic, errors, saturation (mức độ đầy của tài nguyên).",
      "file": "01-devops/05-giam-sat-va-su-co.md",
      "page": null,
      "verified": true
    },
    {
      "id": "slo",
      "name": "SLO",
      "desc": "Mục tiêu nội bộ cho độ tin cậy.",
      "quote": "mục tiêu nội bộ. Ví dụ: 99,9% trong 30 ngày.",
      "file": "01-devops/05-giam-sat-va-su-co.md",
      "page": null,
      "verified": true
    },
    {
      "id": "budget",
      "name": "Error budget",
      "desc": "Phần được phép hỏng.",
      "quote": "phần được phép hỏng, bằng 100% trừ SLO.",
      "file": "01-devops/05-giam-sat-va-su-co.md",
      "page": null,
      "verified": true
    },
    {
      "id": "postmortem",
      "name": "Postmortem",
      "desc": "Phân tích sự cố, không đổ lỗi cá nhân.",
      "quote": "Mẫu postmortem (không đổ lỗi cá nhân)",
      "file": "01-devops/05-giam-sat-va-su-co.md",
      "page": null,
      "verified": true
    },
    {
      "id": "backup",
      "name": "Backup",
      "desc": "Phải khôi phục thử mới tin được.",
      "quote": "Backup chưa từng khôi phục thử thì chưa thể tin là dùng được.",
      "file": "01-devops/05-giam-sat-va-su-co.md",
      "page": null,
      "verified": true
    },
    {
      "id": "slsa",
      "name": "SBOM và SLSA",
      "desc": "Ký image và ghi nguồn gốc build khi quy mô lớn.",
      "quote": "SBOM, ký image, nguồn gốc build theo SLSA",
      "file": "01-devops/06-checklist.md",
      "page": null,
      "verified": true
    },
    {
      "id": "req",
      "name": "Yêu cầu phi chức năng",
      "desc": "Quy mô, độ trễ, uptime, mức chấp nhận mất dữ liệu, ngân sách.",
      "quote": "bao nhiêu người dùng, độ trễ chấp nhận được, uptime",
      "file": "02-system-design/01-quy-trinh-thiet-ke.md",
      "page": null,
      "verified": true
    },
    {
      "id": "estimate",
      "name": "Ước lượng",
      "desc": "Biết hệ thống ở cỡ nào trước khi chọn kiến trúc.",
      "quote": "Mục đích là biết hệ thống ở cỡ nào, sai số vài lần cũng không sao.",
      "file": "02-system-design/01-quy-trinh-thiet-ke.md",
      "page": null,
      "verified": true
    },
    {
      "id": "adr",
      "name": "ADR",
      "desc": "Mỗi quyết định kiến trúc ghi trong một file ngắn.",
      "quote": "mỗi quyết định một file ngắn",
      "file": "02-system-design/01-quy-trinh-thiet-ke.md",
      "page": null,
      "verified": true
    },
    {
      "id": "monolith",
      "name": "Modular monolith",
      "desc": "Chia module rõ ràng trong một ứng dụng.",
      "quote": "Hãy chia module rõ ràng trong một ứng dụng.",
      "file": "02-system-design/01-quy-trinh-thiet-ke.md",
      "page": null,
      "verified": true
    },
    {
      "id": "micro",
      "name": "Microservices",
      "desc": "Nhiều dịch vụ deploy độc lập.",
      "quote": "Nhiều nhóm cần deploy độc lập",
      "file": "02-system-design/01-quy-trinh-thiet-ke.md",
      "page": null,
      "verified": true
    },
    {
      "id": "horizontal",
      "name": "Mở rộng ngang",
      "desc": "Thêm máy thay vì tăng cỡ máy.",
      "quote": "Cần app không giữ trạng thái và có load balancer.",
      "file": "02-system-design/02-mo-rong-va-cache.md",
      "page": null,
      "verified": true
    },
    {
      "id": "lb",
      "name": "Load balancer",
      "desc": "Phân phối request và loại máy hỏng.",
      "quote": "Cần health check để loại máy hỏng.",
      "file": "02-system-design/02-mo-rong-va-cache.md",
      "page": null,
      "verified": true
    },
    {
      "id": "cdn",
      "name": "CDN và header cache",
      "desc": "Cache gần người dùng, nhanh nhưng khó xóa.",
      "quote": "Càng gần người dùng càng nhanh, nhưng càng khó xóa.",
      "file": "02-system-design/02-mo-rong-va-cache.md",
      "page": null,
      "verified": true
    },
    {
      "id": "cacheaside",
      "name": "Cache-aside",
      "desc": "Đọc cache trước, không có thì đọc DB rồi ghi cache.",
      "quote": "App đọc cache, không có thì đọc DB rồi ghi cache",
      "file": "02-system-design/02-mo-rong-va-cache.md",
      "page": null,
      "verified": true
    },
    {
      "id": "stampede",
      "name": "Cache stampede",
      "desc": "Key nóng hết hạn làm request dồn vào DB.",
      "quote": "Key nóng hết hạn, hàng nghìn request cùng vào DB",
      "file": "02-system-design/02-mo-rong-va-cache.md",
      "page": null,
      "verified": true
    },
    {
      "id": "postgres",
      "name": "PostgreSQL",
      "desc": "Lựa chọn mặc định cho database.",
      "quote": "Chỉ thêm loại khác khi đo được nhu cầu cụ thể.",
      "file": "02-system-design/03-du-lieu.md",
      "page": null,
      "verified": true
    },
    {
      "id": "index",
      "name": "Index",
      "desc": "Đọc nhanh hơn, ghi chậm hơn.",
      "quote": "Index giúp đọc nhanh, đổi lại ghi chậm hơn và tốn chỗ.",
      "file": "02-system-design/03-du-lieu.md",
      "page": null,
      "verified": true
    },
    {
      "id": "cursor",
      "name": "Phân trang bằng cursor",
      "desc": "Tốc độ đều ở mọi trang, nhưng không nhảy trang được.",
      "quote": "Đổi lại, không nhảy thẳng tới trang 57 được.",
      "file": "02-system-design/03-du-lieu.md",
      "page": null,
      "verified": true
    },
    {
      "id": "isolation",
      "name": "Mức cô lập giao dịch",
      "desc": "Phần của ACID hay gây lỗi khi chạy song song.",
      "quote": "Phần hay gây lỗi là Isolation",
      "file": "02-system-design/03-du-lieu.md",
      "page": null,
      "verified": true
    },
    {
      "id": "replication",
      "name": "Replication",
      "desc": "Ghi vào bản chính, đọc từ bản sao.",
      "quote": "ghi vào bản chính, đọc từ bản sao.",
      "file": "02-system-design/03-du-lieu.md",
      "page": null,
      "verified": true
    },
    {
      "id": "sharding",
      "name": "Sharding",
      "desc": "Chia dữ liệu theo khóa sang nhiều máy.",
      "quote": "Chia dữ liệu theo khóa sang nhiều máy khi một máy không còn đủ",
      "file": "02-system-design/03-du-lieu.md",
      "page": null,
      "verified": true
    },
    {
      "id": "cap",
      "name": "CAP và PACELC",
      "desc": "Chọn nhất quán hay sẵn sàng khi mạng bị chia cắt.",
      "quote": "Quyết định theo từng tính năng, không phải cho cả hệ thống",
      "file": "02-system-design/03-du-lieu.md",
      "page": null,
      "verified": true
    },
    {
      "id": "retry",
      "name": "Timeout và retry",
      "desc": "Chỉ retry lỗi tạm thời, có giới hạn số lần.",
      "quote": "để các client không cùng thử lại một lúc.",
      "file": "02-system-design/04-do-tin-cay-va-bat-dong-bo.md",
      "page": null,
      "verified": true
    },
    {
      "id": "idem",
      "name": "Idempotency",
      "desc": "Gọi một hay nhiều lần đều cho cùng kết quả.",
      "quote": "Gọi một lần hay nhiều lần đều cho cùng kết quả.",
      "file": "02-system-design/04-do-tin-cay-va-bat-dong-bo.md",
      "page": null,
      "verified": true
    },
    {
      "id": "breaker",
      "name": "Circuit breaker",
      "desc": "Ngừng gọi dịch vụ đang hỏng một lúc.",
      "quote": "Dịch vụ kia đang hỏng thì ngừng gọi một lúc, báo lỗi ngay",
      "file": "02-system-design/04-do-tin-cay-va-bat-dong-bo.md",
      "page": null,
      "verified": true
    },
    {
      "id": "queue",
      "name": "Hàng đợi",
      "desc": "Đưa việc chậm ra khỏi request.",
      "quote": "Đưa việc chậm hoặc không cần trả lời ngay ra khỏi request",
      "file": "02-system-design/04-do-tin-cay-va-bat-dong-bo.md",
      "page": null,
      "verified": true
    },
    {
      "id": "dlq",
      "name": "Dead-letter queue",
      "desc": "Nơi giữ message lỗi nhiều lần.",
      "quote": "cho message lỗi nhiều lần, và cảnh báo khi nó có message.",
      "file": "02-system-design/04-do-tin-cay-va-bat-dong-bo.md",
      "page": null,
      "verified": true
    },
    {
      "id": "outbox",
      "name": "Transactional outbox",
      "desc": "Ghi dữ liệu và message trong cùng giao dịch.",
      "quote": "Một tiến trình khác đọc outbox rồi gửi đi.",
      "file": "02-system-design/04-do-tin-cay-va-bat-dong-bo.md",
      "page": null,
      "verified": true
    },
    {
      "id": "saga",
      "name": "Saga",
      "desc": "Giao dịch qua nhiều dịch vụ, mỗi bước có thao tác bù.",
      "quote": "chia thành các bước, mỗi bước có thao tác bù.",
      "file": "02-system-design/04-do-tin-cay-va-bat-dong-bo.md",
      "page": null,
      "verified": true
    },
    {
      "id": "shortlink",
      "name": "Bài tập: rút gọn link",
      "desc": "Trọng tâm là luồng đọc và cache.",
      "quote": "Một DB là đủ; trọng tâm là cache.",
      "file": "02-system-design/05-bai-tap-mau.md",
      "page": null,
      "verified": true
    },
    {
      "id": "optimistic",
      "name": "Optimistic locking",
      "desc": "Dùng cột version khi hai người cùng sửa.",
      "quote": "Không có dòng nào đổi thì trả 409 và cho người dùng xem bản mới.",
      "file": "02-system-design/05-bai-tap-mau.md",
      "page": null,
      "verified": true
    },
    {
      "id": "notify",
      "name": "Bài tập: gửi thông báo",
      "desc": "Mỗi kênh một hàng đợi riêng.",
      "quote": "Mỗi kênh một hàng đợi riêng, để SMS nghẽn không kéo chậm email.",
      "file": "02-system-design/05-bai-tap-mau.md",
      "page": null,
      "verified": true
    },
    {
      "id": "owasp",
      "name": "OWASP API Top 10",
      "desc": "Danh sách rủi ro dành riêng cho API, bản 2023.",
      "quote": "ba trong năm mục đầu là lỗi phân quyền.",
      "file": "03-bao-mat-api/01-owasp-api-top-10.md",
      "page": null,
      "verified": true
    },
    {
      "id": "bola",
      "name": "BOLA",
      "desc": "Đổi ID là xem được dữ liệu người khác.",
      "quote": "Đổi ID trong URL là xem được dữ liệu người khác.",
      "file": "03-bao-mat-api/01-owasp-api-top-10.md",
      "page": null,
      "verified": true
    },
    {
      "id": "massassign",
      "name": "Mass assignment",
      "desc": "Client gửi thêm trường và server lưu luôn.",
      "quote": "client gửi thêm \"role\": \"admin\" và server lưu luôn.",
      "file": "03-bao-mat-api/01-owasp-api-top-10.md",
      "page": null,
      "verified": true
    },
    {
      "id": "ssrf",
      "name": "SSRF",
      "desc": "Server bị lừa gọi vào mạng nội bộ.",
      "quote": "Server tải URL do người dùng đưa, kẻ tấn công trỏ vào mạng nội bộ",
      "file": "03-bao-mat-api/01-owasp-api-top-10.md",
      "page": null,
      "verified": true
    },
    {
      "id": "authn",
      "name": "Xác thực",
      "desc": "Bạn là ai? Thất bại trả 401.",
      "quote": "bạn là ai? Thất bại trả 401.",
      "file": "03-bao-mat-api/02-xac-thuc-va-phan-quyen.md",
      "page": null,
      "verified": true
    },
    {
      "id": "authz",
      "name": "Phân quyền",
      "desc": "Bạn được làm gì? Mặc định từ chối.",
      "quote": "Kiểm tra ở server, mỗi request, gần dữ liệu nhất.",
      "file": "03-bao-mat-api/02-xac-thuc-va-phan-quyen.md",
      "page": null,
      "verified": true
    },
    {
      "id": "argon",
      "name": "Argon2id",
      "desc": "Thuật toán băm mật khẩu được khuyến nghị.",
      "quote": "(tối thiểu 19 MiB bộ nhớ, 2 vòng, song song 1).",
      "file": "03-bao-mat-api/02-xac-thuc-va-phan-quyen.md",
      "page": null,
      "verified": true
    },
    {
      "id": "session",
      "name": "Session cookie",
      "desc": "Phù hợp cho web app của chính bạn.",
      "quote": "Đăng xuất phải xóa session ở server, không chỉ xóa cookie.",
      "file": "03-bao-mat-api/02-xac-thuc-va-phan-quyen.md",
      "page": null,
      "verified": true
    },
    {
      "id": "jwt",
      "name": "JWT",
      "desc": "Token có chữ ký, ai cầm cũng đọc được.",
      "quote": "JWT là token có chữ ký, không mã hóa: ai cầm cũng đọc được nội dung.",
      "file": "03-bao-mat-api/02-xac-thuc-va-phan-quyen.md",
      "page": null,
      "verified": true
    },
    {
      "id": "pkce",
      "name": "OAuth + PKCE",
      "desc": "Luồng ủy quyền nên dùng, thay implicit grant.",
      "quote": "Dùng authorization code + PKCE với S256.",
      "file": "03-bao-mat-api/02-xac-thuc-va-phan-quyen.md",
      "page": null,
      "verified": true
    },
    {
      "id": "validate",
      "name": "Kiểm tra đầu vào",
      "desc": "Kiểm tra ở server, từ chối trường lạ.",
      "quote": "Liệt kê cái được phép thay vì chặn cái xấu.",
      "file": "03-bao-mat-api/03-phong-thu.md",
      "page": null,
      "verified": true
    },
    {
      "id": "injection",
      "name": "Chống injection",
      "desc": "Truy vấn dùng tham số, không ghép chuỗi.",
      "quote": "không ghép chuỗi vào lệnh shell",
      "file": "03-bao-mat-api/03-phong-thu.md",
      "page": null,
      "verified": true
    },
    {
      "id": "ratelimit",
      "name": "Rate limiting",
      "desc": "Giới hạn theo tài khoản và theo IP.",
      "quote": "Đăng nhập cần giới hạn chặt hơn, theo cả hai.",
      "file": "03-bao-mat-api/03-phong-thu.md",
      "page": null,
      "verified": true
    },
    {
      "id": "cors",
      "name": "CORS",
      "desc": "Nới lỏng same-origin, không phải lớp bảo vệ API.",
      "quote": "Nó không phải lớp bảo vệ API",
      "file": "03-bao-mat-api/03-phong-thu.md",
      "page": null,
      "verified": true
    },
    {
      "id": "csrf",
      "name": "CSRF",
      "desc": "Lợi dụng việc trình duyệt tự gửi cookie.",
      "quote": "Xảy ra khi trình duyệt tự gửi cookie.",
      "file": "03-bao-mat-api/03-phong-thu.md",
      "page": null,
      "verified": true
    },
    {
      "id": "secret",
      "name": "Quản lý secret",
      "desc": "Lộ thì thu hồi và thay khóa ngay.",
      "quote": "Xóa khỏi lịch sử Git là chưa đủ, hãy coi như đã lộ.",
      "file": "03-bao-mat-api/03-phong-thu.md",
      "page": null,
      "verified": true
    },
    {
      "id": "action",
      "name": "Server Action",
      "desc": "Là API công khai, phải kiểm tra quyền bên trong.",
      "quote": "Người khác có thể gọi trực tiếp, không cần qua giao diện.",
      "file": "03-bao-mat-api/04-nextjs.md",
      "page": null,
      "verified": true
    },
    {
      "id": "dal",
      "name": "Data Access Layer",
      "desc": "Một module server kiểm tra quyền và trả dữ liệu tối thiểu.",
      "quote": "Module này kiểm tra quyền và chỉ trả các trường cần thiết.",
      "file": "03-bao-mat-api/04-nextjs.md",
      "page": null,
      "verified": true
    },
    {
      "id": "proxy",
      "name": "Next.js Proxy",
      "desc": "Dùng để chuyển hướng sớm, không phải lớp phân quyền duy nhất.",
      "quote": "Từ Next.js 16, middleware đổi tên thành proxy.",
      "file": "03-bao-mat-api/04-nextjs.md",
      "page": null,
      "verified": true
    },
    {
      "id": "pbackup",
      "name": "Backup",
      "desc": "Phải khôi phục thử mới tin được.",
      "quote": "Backup DB tự động và đã khôi phục thử",
      "page": null,
      "verified": true,
      "file": "02-system-design/06-checklist.md"
    },
    {
      "id": "pslsa",
      "name": "SBOM và SLSA",
      "desc": "Ký image và ghi nguồn gốc build khi quy mô lớn.",
      "quote": "SBOM, ký image, nguồn gốc build theo SLSA",
      "page": null,
      "verified": true,
      "file": "02-system-design/06-checklist.md"
    },
    {
      "id": "p06-0",
      "name": "Latency và throughput",
      "desc": "Thời gian một việc và số việc mỗi đơn vị thời gian.",
      "quote": "thời gian để xong một việc.",
      "page": null,
      "verified": true,
      "file": "02-system-design/06-san-sang-va-nhat-quan.md"
    },
    {
      "id": "p06-1",
      "name": "Mức nhất quán",
      "desc": "Yếu, cuối cùng, mạnh.",
      "quote": "Có thể thấy, có thể không",
      "page": null,
      "verified": true,
      "file": "02-system-design/06-san-sang-va-nhat-quan.md"
    },
    {
      "id": "p06-2",
      "name": "Failover",
      "desc": "Máy dự phòng tiếp quản khi máy chính chết.",
      "quote": "Máy chờ theo dõi nhịp tim (heartbeat)",
      "page": null,
      "verified": true,
      "file": "02-system-design/06-san-sang-va-nhat-quan.md"
    },
    {
      "id": "p06-3",
      "name": "Nối tiếp và song song",
      "desc": "Cách ghép ảnh hưởng tới độ sẵn sàng.",
      "quote": "giả định hai máy hỏng độc lập.",
      "page": null,
      "verified": true,
      "file": "02-system-design/06-san-sang-va-nhat-quan.md"
    },
    {
      "id": "p07-0",
      "name": "DNS",
      "desc": "Đổi tên miền thành địa chỉ IP, cache theo TTL.",
      "quote": "DNS đổi tên miền thành địa chỉ IP.",
      "page": null,
      "verified": true,
      "file": "02-system-design/07-dns-cdn-proxy.md"
    },
    {
      "id": "p07-1",
      "name": "Push và Pull CDN",
      "desc": "Bạn đẩy file lên, hoặc CDN tự kéo.",
      "quote": "CDN tự lấy khi có người hỏi lần đầu",
      "page": null,
      "verified": true,
      "file": "02-system-design/07-dns-cdn-proxy.md"
    },
    {
      "id": "p07-2",
      "name": "Reverse proxy",
      "desc": "Mặt tiền đứng trước server.",
      "quote": "là mặt tiền duy nhất mà client thấy.",
      "page": null,
      "verified": true,
      "file": "02-system-design/07-dns-cdn-proxy.md"
    },
    {
      "id": "p07-3",
      "name": "Service discovery",
      "desc": "Giúp các dịch vụ tìm thấy nhau.",
      "quote": "giữ danh sách tên, địa chỉ, cổng và kiểm tra sức khỏe.",
      "page": null,
      "verified": true,
      "file": "02-system-design/07-dns-cdn-proxy.md"
    },
    {
      "id": "p08-0",
      "name": "Federation",
      "desc": "Chia database theo chức năng.",
      "quote": "Thay một database khổng lồ bằng ba database",
      "page": null,
      "verified": true,
      "file": "02-system-design/08-mo-rong-database.md"
    },
    {
      "id": "p08-1",
      "name": "Denormalization",
      "desc": "Chép thừa dữ liệu để đọc nhanh.",
      "quote": "lưu sẵn kết quả join",
      "page": null,
      "verified": true,
      "file": "02-system-design/08-mo-rong-database.md"
    },
    {
      "id": "p08-2",
      "name": "Bốn loại NoSQL",
      "desc": "Key-value, document, wide column, graph.",
      "quote": "Khóa trỏ tới tài liệu JSON",
      "page": null,
      "verified": true,
      "file": "02-system-design/08-mo-rong-database.md"
    },
    {
      "id": "p09-0",
      "name": "TCP và UDP",
      "desc": "Đảm bảo đầy đủ, hoặc nhanh và chấp nhận mất.",
      "quote": "Đủ, đúng thứ tự, gửi lại khi mất",
      "page": null,
      "verified": true,
      "file": "02-system-design/09-giao-tiep-va-qua-tai.md"
    },
    {
      "id": "p09-1",
      "name": "RPC và REST",
      "desc": "Xoay quanh hành động, hoặc tài nguyên.",
      "quote": "Client gắn chặt với server",
      "page": null,
      "verified": true,
      "file": "02-system-design/09-giao-tiep-va-qua-tai.md"
    },
    {
      "id": "p09-2",
      "name": "Back pressure",
      "desc": "Giới hạn hàng đợi khi quá tải.",
      "quote": "giới hạn độ dài hàng đợi",
      "page": null,
      "verified": true,
      "file": "02-system-design/09-giao-tiep-va-qua-tai.md"
    },
    {
      "id": "p10-0",
      "name": "Bảng độ trễ",
      "desc": "Bậc độ lớn của các thao tác.",
      "quote": "Giá trị của bảng là tỷ lệ",
      "page": null,
      "verified": true,
      "file": "02-system-design/10-con-so-va-bai-toan.md"
    },
    {
      "id": "p10-1",
      "name": "Fan-out",
      "desc": "Chép sẵn lúc ghi, hoặc gom lúc đọc.",
      "quote": "người thường thì chép sẵn, người nổi tiếng thì gộp vào lúc đọc.",
      "page": null,
      "verified": true,
      "file": "02-system-design/10-con-so-va-bai-toan.md"
    },
    {
      "id": "p10-2",
      "name": "LRU cache",
      "desc": "Đầy thì bỏ mục lâu không dùng.",
      "quote": "đầy thì bỏ mục lâu nhất không ai dùng.",
      "page": null,
      "verified": true,
      "file": "02-system-design/10-con-so-va-bai-toan.md"
    },
    {
      "id": "p11-0",
      "name": "Base62",
      "desc": "Mã hóa dùng chữ và số, hợp cho URL.",
      "quote": "chữ và số, dùng được trong URL",
      "page": null,
      "verified": true,
      "file": "02-system-design/11-pastebin-va-mint.md"
    },
    {
      "id": "p11-1",
      "name": "Object storage",
      "desc": "Nơi giữ nội dung file lớn.",
      "quote": "giữ nội dung.",
      "page": null,
      "verified": true,
      "file": "02-system-design/11-pastebin-va-mint.md"
    },
    {
      "id": "p11-2",
      "name": "Phân loại giao dịch",
      "desc": "Bảng tra người bán ra danh mục.",
      "quote": "bảng tra người bán → danh mục",
      "page": null,
      "verified": true,
      "file": "02-system-design/11-pastebin-va-mint.md"
    },
    {
      "id": "p12-0",
      "name": "BFS",
      "desc": "Duyệt đồ thị theo từng lớp gần trước.",
      "quote": "xét bạn của mình trước, rồi bạn của bạn.",
      "page": null,
      "verified": true,
      "file": "02-system-design/12-mang-xa-hoi-va-xep-hang.md"
    },
    {
      "id": "p12-1",
      "name": "MapReduce",
      "desc": "Chia việc tính toán lớn ra nhiều máy rồi gộp.",
      "quote": "cộng số lượng theo (danh mục, sản phẩm), rồi sắp xếp.",
      "page": null,
      "verified": true,
      "file": "02-system-design/12-mang-xa-hoi-va-xep-hang.md"
    },
    {
      "id": "p13-0",
      "name": "Mở rộng theo điểm nghẽn",
      "desc": "Đo rồi mới sửa đúng chỗ.",
      "quote": "đo tải → tìm chỗ nghẽn → sửa đúng chỗ đó → đo lại",
      "page": null,
      "verified": true,
      "file": "02-system-design/13-mo-rong-tren-aws.md"
    },
    {
      "id": "p13-1",
      "name": "Autoscaling",
      "desc": "Tự thêm bớt máy theo tải.",
      "quote": "Tải lên xuống theo giờ",
      "page": null,
      "verified": true,
      "file": "02-system-design/13-mo-rong-tren-aws.md"
    },
    {
      "id": "p14-0",
      "name": "Hash map",
      "desc": "Hàm băm chọn ô, đụng độ thì nối chuỗi.",
      "quote": "hàm băm key % size chọn ô.",
      "page": null,
      "verified": true,
      "file": "02-system-design/14-oop-hashmap-lru-bai-do-xe.md"
    },
    {
      "id": "p14-1",
      "name": "Thiết kế hướng đối tượng",
      "desc": "Chia trách nhiệm cho các lớp.",
      "quote": "chốt giả định → tìm các đối tượng → giao trách nhiệm cho từng lớp",
      "page": null,
      "verified": true,
      "file": "02-system-design/14-oop-hashmap-lru-bai-do-xe.md"
    },
    {
      "id": "p15-0",
      "name": "Chuỗi trách nhiệm",
      "desc": "Cấp này không xử lý được thì chuyển cấp trên.",
      "quote": "mỗi cấp xử lý được thì làm, không thì chuyển lên.",
      "page": null,
      "verified": true,
      "file": "02-system-design/15-oop-tong-dai-bo-bai-chat.md"
    },
    {
      "id": "p15-1",
      "name": "Kế thừa lớp",
      "desc": "Luật riêng đặt ở lớp con.",
      "quote": "Luật riêng nằm ở lớp con",
      "page": null,
      "verified": true,
      "file": "02-system-design/15-oop-tong-dai-bo-bai-chat.md"
    },
    {
      "id": "ai",
      "name": "AI",
      "desc": "Cách LLM, RAG và agent hoạt động.",
      "quote": "Trả lời câu hỏi, viết code, dịch thuật đều là kết quả của việc đoán lặp đi lặp lại.",
      "file": "04-ai/01-llm-la-gi.md",
      "page": null,
      "verified": true
    },
    {
      "id": "ai01-0",
      "name": "LLM",
      "desc": "Mô hình đoán token tiếp theo.",
      "quote": "nhìn đoạn chữ đã có và đoán token tiếp theo",
      "page": null,
      "verified": true,
      "file": "04-ai/01-llm-la-gi.md"
    },
    {
      "id": "ai01-1",
      "name": "Temperature",
      "desc": "Chỉnh mức ngẫu nhiên khi chọn token.",
      "quote": "Tập trung vào lựa chọn chắc nhất, ít bất ngờ",
      "page": null,
      "verified": true,
      "file": "04-ai/01-llm-la-gi.md"
    },
    {
      "id": "ai01-2",
      "name": "Hallucination",
      "desc": "Nói sai nhưng nghe hợp lý.",
      "quote": "mô hình chọn chữ nghe hợp lý, không tra sự thật.",
      "page": null,
      "verified": true,
      "file": "04-ai/01-llm-la-gi.md"
    },
    {
      "id": "ai01-3",
      "name": "Cửa sổ ngữ cảnh",
      "desc": "Số token mô hình nhìn được mỗi lần.",
      "quote": "chỉ nhìn được một số token nhất định mỗi lần.",
      "page": null,
      "verified": true,
      "file": "04-ai/01-llm-la-gi.md"
    },
    {
      "id": "ai02-0",
      "name": "Token",
      "desc": "Mẩu chữ được đổi thành số.",
      "quote": "Mẩu từ là điểm cân bằng.",
      "page": null,
      "verified": true,
      "file": "04-ai/02-token-va-embedding.md"
    },
    {
      "id": "ai02-1",
      "name": "BPE",
      "desc": "Gộp dần cặp hay đứng cạnh nhau.",
      "quote": "tìm cặp đứng cạnh nhau nhiều nhất rồi gộp thành một token mới.",
      "page": null,
      "verified": true,
      "file": "04-ai/02-token-va-embedding.md"
    },
    {
      "id": "ai02-2",
      "name": "Embedding",
      "desc": "Vector đại diện cho ý nghĩa.",
      "quote": "Nghĩa gần nhau thì vector gần nhau",
      "page": null,
      "verified": true,
      "file": "04-ai/02-token-va-embedding.md"
    },
    {
      "id": "ai03-0",
      "name": "Transformer",
      "desc": "Kiến trúc xếp chồng attention và feed-forward.",
      "quote": "mô hình xếp chồng hàng chục khối như vậy.",
      "page": null,
      "verified": true,
      "file": "04-ai/03-transformer-va-attention.md"
    },
    {
      "id": "ai03-1",
      "name": "Attention",
      "desc": "Mỗi token tính nên chú ý vào đâu.",
      "quote": "nên chú ý bao nhiêu đến từng token khác.",
      "page": null,
      "verified": true,
      "file": "04-ai/03-transformer-va-attention.md"
    },
    {
      "id": "ai03-2",
      "name": "KV cache",
      "desc": "Giữ lại Key và Value cũ để sinh nhanh hơn.",
      "quote": "để không phải tính lại khi sinh token mới.",
      "page": null,
      "verified": true,
      "file": "04-ai/03-transformer-va-attention.md"
    },
    {
      "id": "ai04-0",
      "name": "Pre-training",
      "desc": "Học từ lượng chữ khổng lồ.",
      "quote": "Biết ngôn ngữ và kiến thức chung, nhưng chỉ biết viết tiếp",
      "page": null,
      "verified": true,
      "file": "04-ai/04-huan-luyen-va-fine-tuning.md"
    },
    {
      "id": "ai04-1",
      "name": "Fine-tuning",
      "desc": "Dạy thêm cho mô hình có sẵn.",
      "quote": "Cần giọng văn hoặc hành vi ổn định, prompt đã quá dài",
      "page": null,
      "verified": true,
      "file": "04-ai/04-huan-luyen-va-fine-tuning.md"
    },
    {
      "id": "ai04-2",
      "name": "LoRA",
      "desc": "Chỉ học thêm vài ma trận nhỏ.",
      "quote": "đóng băng mô hình gốc và chỉ học thêm vài ma trận nhỏ gắn kèm.",
      "page": null,
      "verified": true,
      "file": "04-ai/04-huan-luyen-va-fine-tuning.md"
    },
    {
      "id": "ai04-3",
      "name": "Quantization",
      "desc": "Lưu trọng số bằng ít bit hơn.",
      "quote": "Lưu trọng số bằng ít bit hơn.",
      "page": null,
      "verified": true,
      "file": "04-ai/04-huan-luyen-va-fine-tuning.md"
    },
    {
      "id": "ai05-0",
      "name": "Prompt",
      "desc": "Đầu vào hướng dẫn mô hình.",
      "quote": "Định dạng đầu ra mong muốn.",
      "page": null,
      "verified": true,
      "file": "04-ai/05-viet-prompt.md"
    },
    {
      "id": "ai05-1",
      "name": "Few-shot",
      "desc": "Kèm vài ví dụ trong prompt.",
      "quote": "Kèm vài ví dụ đầu vào và đầu ra",
      "page": null,
      "verified": true,
      "file": "04-ai/05-viet-prompt.md"
    },
    {
      "id": "ai05-2",
      "name": "Chain-of-thought",
      "desc": "Suy luận từng bước rồi kết luận.",
      "quote": "Cho mô hình suy luận từng bước rồi mới kết luận",
      "page": null,
      "verified": true,
      "file": "04-ai/05-viet-prompt.md"
    },
    {
      "id": "ai06-0",
      "name": "RAG",
      "desc": "Tìm tài liệu liên quan rồi đưa vào prompt.",
      "quote": "tìm đoạn liên quan trong kho tài liệu rồi đưa kèm vào prompt.",
      "page": null,
      "verified": true,
      "file": "04-ai/06-rag-co-ban.md"
    },
    {
      "id": "ai06-1",
      "name": "Chunking",
      "desc": "Cắt tài liệu thành đoạn nhỏ.",
      "quote": "Nên cắt theo tiêu đề và đoạn văn thay vì đếm ký tự",
      "page": null,
      "verified": true,
      "file": "04-ai/06-rag-co-ban.md"
    },
    {
      "id": "ai06-2",
      "name": "Vector database",
      "desc": "Nơi lưu và tìm vector.",
      "quote": "Lưu vector cùng nội dung và nguồn vào vector database.",
      "page": null,
      "verified": true,
      "file": "04-ai/06-rag-co-ban.md"
    },
    {
      "id": "ai07-0",
      "name": "Hybrid search",
      "desc": "Gộp tìm theo từ khóa và theo nghĩa.",
      "quote": "gộp tìm theo từ khóa",
      "page": null,
      "verified": true,
      "file": "04-ai/07-rag-nang-cao.md"
    },
    {
      "id": "ai07-1",
      "name": "Re-ranking",
      "desc": "Chấm lại các đoạn đã tìm được.",
      "quote": "chỉ giữ vài đoạn tốt nhất.",
      "page": null,
      "verified": true,
      "file": "04-ai/07-rag-nang-cao.md"
    },
    {
      "id": "ai07-2",
      "name": "Agentic RAG",
      "desc": "Mô hình tự quyết tìm gì và tìm lại khi cần.",
      "quote": "tìm gì, tìm ở đâu, kết quả đủ chưa, có cần tìm lại không.",
      "page": null,
      "verified": true,
      "file": "04-ai/07-rag-nang-cao.md"
    },
    {
      "id": "ai08-0",
      "name": "Tool",
      "desc": "Hàm mô hình có thể yêu cầu gọi.",
      "quote": "là một hàm do bạn viết mà mô hình có thể yêu cầu gọi.",
      "page": null,
      "verified": true,
      "file": "04-ai/08-agent-va-tool.md"
    },
    {
      "id": "ai08-1",
      "name": "Agent",
      "desc": "LLM dùng tool trong vòng lặp.",
      "quote": "là LLM dùng tool trong một vòng lặp cho tới khi xong việc",
      "page": null,
      "verified": true,
      "file": "04-ai/08-agent-va-tool.md"
    },
    {
      "id": "ai08-2",
      "name": "MCP",
      "desc": "Chuẩn chung nối AI với công cụ.",
      "quote": "là chuẩn chung để nối ứng dụng AI với công cụ và dữ liệu.",
      "page": null,
      "verified": true,
      "file": "04-ai/08-agent-va-tool.md"
    },
    {
      "id": "ai09-0",
      "name": "Đánh giá LLM",
      "desc": "Chạy lại bộ câu hỏi mỗi khi thay đổi.",
      "quote": "Chạy lại mỗi khi đổi prompt, mô hình hoặc dữ liệu.",
      "page": null,
      "verified": true,
      "file": "04-ai/09-danh-gia-va-bao-mat-ai.md"
    },
    {
      "id": "ai09-1",
      "name": "Prompt injection",
      "desc": "Giấu mệnh lệnh trong dữ liệu.",
      "quote": "kẻ xấu có thể giấu mệnh lệnh trong dữ liệu.",
      "page": null,
      "verified": true,
      "file": "04-ai/09-danh-gia-va-bao-mat-ai.md"
    },
    {
      "id": "ai10-0",
      "name": "Lộ trình AI engineer",
      "desc": "Xây ứng dụng bằng mô hình có sẵn.",
      "quote": "gọi mô hình qua API, làm RAG, agent, đánh giá, triển khai.",
      "page": null,
      "verified": true,
      "file": "04-ai/10-lo-trinh-hoc-ai.md"
    },
    {
      "id": "pocx",
      "name": "PO và CX",
      "desc": "Từ quản lý sản phẩm tới trải nghiệm khách hàng.",
      "quote": "Điểm khó nhất khi lên CX: chỗ hỏng thường nằm ở phòng ban bạn không quản lý.",
      "file": "05-po-cx/07-cx-la-gi.md",
      "page": null,
      "verified": true
    },
    {
      "id": "pocx01-0",
      "name": "Product Owner",
      "desc": "Người chịu trách nhiệm về giá trị của sản phẩm.",
      "quote": "chịu trách nhiệm để công việc của nhóm tạo ra nhiều giá trị nhất",
      "page": null,
      "verified": true,
      "file": "05-po-cx/01-product-owner-la-ai.md"
    },
    {
      "id": "pocx01-1",
      "name": "Product Goal",
      "desc": "Đích dài hạn của nhóm.",
      "quote": "Đặt ra và truyền đạt Product Goal",
      "page": null,
      "verified": true,
      "file": "05-po-cx/01-product-owner-la-ai.md"
    },
    {
      "id": "pocx02-0",
      "name": "Khám phá liên tục",
      "desc": "Tiếp xúc khách hàng ít nhất mỗi tuần.",
      "quote": "chính nhóm làm sản phẩm tiếp xúc khách hàng ít nhất mỗi tuần",
      "page": null,
      "verified": true,
      "file": "05-po-cx/02-tim-hieu-khach-hang.md"
    },
    {
      "id": "pocx02-1",
      "name": "Opportunity Solution Tree",
      "desc": "Nối kết quả với cơ hội và giải pháp.",
      "quote": "Cơ hội là nhu cầu, nỗi đau, mong muốn nghe được từ khách hàng.",
      "page": null,
      "verified": true,
      "file": "05-po-cx/02-tim-hieu-khach-hang.md"
    },
    {
      "id": "pocx02-2",
      "name": "Jobs to be Done",
      "desc": "Khách thuê sản phẩm để làm một việc.",
      "quote": "Khách hàng \"thuê\" sản phẩm để làm một việc.",
      "page": null,
      "verified": true,
      "file": "05-po-cx/02-tim-hieu-khach-hang.md"
    },
    {
      "id": "pocx03-0",
      "name": "OKR",
      "desc": "Mục tiêu kèm con số chứng minh.",
      "quote": "Key Results là các con số chứng minh đã đạt.",
      "page": null,
      "verified": true,
      "file": "05-po-cx/03-tam-nhin-va-okr.md"
    },
    {
      "id": "pocx03-1",
      "name": "Outcome",
      "desc": "Hành vi khách hàng thay đổi.",
      "quote": "hành vi khách hàng thay đổi.",
      "page": null,
      "verified": true,
      "file": "05-po-cx/03-tam-nhin-va-okr.md"
    },
    {
      "id": "pocx04-0",
      "name": "Product Backlog",
      "desc": "Danh sách việc có thứ tự.",
      "quote": "là nguồn việc duy nhất của nhóm.",
      "page": null,
      "verified": true,
      "file": "05-po-cx/04-backlog-va-user-story.md"
    },
    {
      "id": "pocx04-1",
      "name": "User story",
      "desc": "Ai, muốn gì, để được gì.",
      "quote": "Story là lời hẹn nói chuyện, không phải bản đặc tả.",
      "page": null,
      "verified": true,
      "file": "05-po-cx/04-backlog-va-user-story.md"
    },
    {
      "id": "pocx04-2",
      "name": "Tiêu chí chấp nhận",
      "desc": "Cách biết story đã đúng.",
      "quote": "Viết theo Given, When, Then để ai cũng kiểm tra được",
      "page": null,
      "verified": true,
      "file": "05-po-cx/04-backlog-va-user-story.md"
    },
    {
      "id": "pocx05-0",
      "name": "RICE",
      "desc": "Chấm điểm ưu tiên bằng bốn yếu tố.",
      "quote": "Điểm = Reach × Impact × Confidence ÷ Effort",
      "page": null,
      "verified": true,
      "file": "05-po-cx/05-uu-tien-viec.md"
    },
    {
      "id": "pocx05-1",
      "name": "Kano",
      "desc": "Cơ bản, hiệu năng, gây thích thú.",
      "quote": "có thì bình thường, thiếu thì giận.",
      "page": null,
      "verified": true,
      "file": "05-po-cx/05-uu-tien-viec.md"
    },
    {
      "id": "pocx06-0",
      "name": "North Star Metric",
      "desc": "Một số thể hiện giá trị khách nhận được.",
      "quote": "là một con số thể hiện giá trị khách hàng nhận được.",
      "page": null,
      "verified": true,
      "file": "05-po-cx/06-do-luong-san-pham.md"
    },
    {
      "id": "pocx06-1",
      "name": "Retention",
      "desc": "Khách có quay lại không.",
      "quote": "Sửa retention trước khi đổ tiền quảng cáo.",
      "page": null,
      "verified": true,
      "file": "05-po-cx/06-do-luong-san-pham.md"
    },
    {
      "id": "pocx06-2",
      "name": "A/B test",
      "desc": "So hai phiên bản bằng số liệu.",
      "quote": "Chạy đủ thời gian đã định, đừng dừng sớm khi thấy đẹp.",
      "page": null,
      "verified": true,
      "file": "05-po-cx/06-do-luong-san-pham.md"
    },
    {
      "id": "pocx07-0",
      "name": "CX",
      "desc": "Cảm nhận qua mọi lần tiếp xúc với công ty.",
      "quote": "là toàn bộ cảm nhận của khách hàng qua mọi lần tiếp xúc với công ty",
      "page": null,
      "verified": true,
      "file": "05-po-cx/07-cx-la-gi.md"
    },
    {
      "id": "pocx07-1",
      "name": "Năng lực CX",
      "desc": "Năm nhóm năng lực của nghề.",
      "quote": "Hiệp hội CXPA chia nghề CX thành năm nhóm.",
      "page": null,
      "verified": true,
      "file": "05-po-cx/07-cx-la-gi.md"
    },
    {
      "id": "pocx08-0",
      "name": "Bản đồ hành trình",
      "desc": "Trải nghiệm theo thời gian, từ góc nhìn của khách.",
      "quote": "Kể lại trải nghiệm theo thời gian, từ góc nhìn của khách.",
      "page": null,
      "verified": true,
      "file": "05-po-cx/08-ban-do-hanh-trinh.md"
    },
    {
      "id": "pocx08-1",
      "name": "Service blueprint",
      "desc": "Những gì công ty làm phía sau.",
      "quote": "cho biết công ty phải làm gì phía sau",
      "page": null,
      "verified": true,
      "file": "05-po-cx/08-ban-do-hanh-trinh.md"
    },
    {
      "id": "pocx09-0",
      "name": "NPS",
      "desc": "Khả năng khách giới thiệu cho người khác.",
      "quote": "NPS = % người cho 9–10 trừ % người cho 0–6.",
      "page": null,
      "verified": true,
      "file": "05-po-cx/09-nps-csat-ces.md"
    },
    {
      "id": "pocx09-1",
      "name": "CSAT và CES",
      "desc": "Hài lòng và mức dễ dàng sau một việc.",
      "quote": "CSAT = số người cho 4–5 ÷ tổng số người trả lời × 100.",
      "page": null,
      "verified": true,
      "file": "05-po-cx/09-nps-csat-ces.md"
    },
    {
      "id": "pocx09-2",
      "name": "Khép vòng phản hồi",
      "desc": "Báo lại góp ý đã được xử lý.",
      "quote": "là báo lại cho khách và nhân viên rằng góp ý đã được xử lý.",
      "page": null,
      "verified": true,
      "file": "05-po-cx/09-nps-csat-ces.md"
    },
    {
      "id": "pocx10-0",
      "name": "ROI của CX",
      "desc": "Nối trải nghiệm với tiền.",
      "quote": "Sửa trải nghiệm → hành vi đổi → tiền đổi",
      "page": null,
      "verified": true,
      "file": "05-po-cx/10-chien-luoc-va-van-hoa-cx.md"
    },
    {
      "id": "pocx10-1",
      "name": "Văn hóa khách hàng",
      "desc": "Cả công ty cùng tạo ra trải nghiệm.",
      "quote": "Trải nghiệm do mọi người tạo ra, không phải riêng phòng CX.",
      "page": null,
      "verified": true,
      "file": "05-po-cx/10-chien-luoc-va-van-hoa-cx.md"
    },
    {
      "id": "pocx11-0",
      "name": "Lộ trình PO lên CX",
      "desc": "Ba chặng nghề nghiệp.",
      "quote": "Nhận một vấn đề cần ít nhất hai phòng ban cùng sửa.",
      "page": null,
      "verified": true,
      "file": "05-po-cx/11-lo-trinh-po-len-cx.md"
    },
    {
      "id": "ai11-0",
      "name": "CLAUDE.md",
      "desc": "File dặn dò Claude đọc đầu mỗi phiên.",
      "quote": "là file markdown Claude đọc vào đầu mỗi phiên",
      "page": null,
      "verified": true,
      "file": "04-ai/11-claude-md.md"
    },
    {
      "id": "ai11-1",
      "name": "Hook",
      "desc": "Lệnh Claude Code tự chạy, không phụ thuộc mô hình.",
      "quote": "Điều bắt buộc phải đúng mọi lần thì dùng hook, tức lệnh do Claude Code tự chạy.",
      "page": null,
      "verified": true,
      "file": "04-ai/11-claude-md.md"
    },
    {
      "id": "ai12-0",
      "name": "Skill",
      "desc": "Thư mục dạy Claude làm một việc.",
      "quote": "là thư mục chứa file SKILL.md, dạy Claude làm một việc theo đúng cách của bạn.",
      "page": null,
      "verified": true,
      "file": "04-ai/12-skill-la-gi.md"
    },
    {
      "id": "ai12-1",
      "name": "Progressive disclosure",
      "desc": "Nạp dần: mô tả, thân bài, file phụ.",
      "quote": "Nhờ vậy có nhiều skill mà ngữ cảnh vẫn nhẹ.",
      "page": null,
      "verified": true,
      "file": "04-ai/12-skill-la-gi.md"
    },
    {
      "id": "ai13-0",
      "name": "Thử skill",
      "desc": "So kết quả có và không có skill.",
      "quote": "Chạy lại trong phiên mới, so kết quả có và không có skill.",
      "page": null,
      "verified": true,
      "file": "04-ai/13-tu-viet-skill.md"
    },
    {
      "id": "ai13-1",
      "name": "An toàn skill",
      "desc": "Đọc kỹ skill lạ trước khi cài.",
      "quote": "Đọc hết SKILL.md và mọi script trước khi cài.",
      "page": null,
      "verified": true,
      "file": "04-ai/13-tu-viet-skill.md"
    }
  ],
  "links": [
    {
      "source": "devops",
      "target": "ci",
      "relation": "dùng"
    },
    {
      "source": "ci",
      "target": "cd",
      "relation": "mở đường cho"
    },
    {
      "source": "ci",
      "target": "artifact",
      "relation": "tạo ra"
    },
    {
      "source": "dora",
      "target": "devops",
      "relation": "đo hiệu quả của"
    },
    {
      "source": "stateless",
      "target": "devops",
      "relation": "là nguyên tắc nền của"
    },
    {
      "source": "sigterm",
      "target": "devops",
      "relation": "là nguyên tắc nền của"
    },
    {
      "source": "trunk",
      "target": "flag",
      "relation": "cần"
    },
    {
      "source": "trunk",
      "target": "ci",
      "relation": "là cách chia nhánh cho"
    },
    {
      "source": "pinsha",
      "target": "ci",
      "relation": "bảo vệ"
    },
    {
      "source": "oidc",
      "target": "ci",
      "relation": "bảo vệ"
    },
    {
      "source": "cd",
      "target": "rolling",
      "relation": "triển khai bằng"
    },
    {
      "source": "cd",
      "target": "canary",
      "relation": "triển khai bằng"
    },
    {
      "source": "rolling",
      "target": "expand",
      "relation": "đòi hỏi"
    },
    {
      "source": "image",
      "target": "artifact",
      "relation": "là một loại"
    },
    {
      "source": "container",
      "target": "image",
      "relation": "chạy từ"
    },
    {
      "source": "multistage",
      "target": "image",
      "relation": "làm gọn"
    },
    {
      "source": "standalone",
      "target": "image",
      "relation": "làm gọn"
    },
    {
      "source": "container",
      "target": "sigterm",
      "relation": "cần"
    },
    {
      "source": "devops",
      "target": "iac",
      "relation": "dùng"
    },
    {
      "source": "k8s",
      "target": "pod",
      "relation": "quản lý"
    },
    {
      "source": "pod",
      "target": "container",
      "relation": "chứa"
    },
    {
      "source": "gateway",
      "target": "k8s",
      "relation": "đưa traffic vào"
    },
    {
      "source": "readiness",
      "target": "pod",
      "relation": "kiểm tra"
    },
    {
      "source": "liveness",
      "target": "pod",
      "relation": "kiểm tra"
    },
    {
      "source": "gitops",
      "target": "k8s",
      "relation": "đồng bộ"
    },
    {
      "source": "k8s",
      "target": "stateless",
      "relation": "đòi hỏi app"
    },
    {
      "source": "devops",
      "target": "metrics",
      "relation": "cần"
    },
    {
      "source": "metrics",
      "target": "traces",
      "relation": "đi cùng"
    },
    {
      "source": "traces",
      "target": "logs",
      "relation": "đi cùng"
    },
    {
      "source": "golden",
      "target": "metrics",
      "relation": "là nhóm"
    },
    {
      "source": "slo",
      "target": "budget",
      "relation": "xác định"
    },
    {
      "source": "metrics",
      "target": "slo",
      "relation": "dùng để đo"
    },
    {
      "source": "postmortem",
      "target": "devops",
      "relation": "là một bước xử lý sự cố của"
    },
    {
      "source": "slsa",
      "target": "artifact",
      "relation": "bảo vệ"
    },
    {
      "source": "devops",
      "target": "backup",
      "relation": "yêu cầu"
    },
    {
      "source": "sd",
      "target": "req",
      "relation": "bắt đầu từ"
    },
    {
      "source": "req",
      "target": "estimate",
      "relation": "dẫn tới"
    },
    {
      "source": "sd",
      "target": "adr",
      "relation": "ghi lại bằng"
    },
    {
      "source": "sd",
      "target": "monolith",
      "relation": "nên bắt đầu bằng"
    },
    {
      "source": "monolith",
      "target": "micro",
      "relation": "tách ra khi cần thành"
    },
    {
      "source": "micro",
      "target": "traces",
      "relation": "cần"
    },
    {
      "source": "sd",
      "target": "horizontal",
      "relation": "mở rộng bằng"
    },
    {
      "source": "horizontal",
      "target": "lb",
      "relation": "cần"
    },
    {
      "source": "horizontal",
      "target": "stateless",
      "relation": "cần"
    },
    {
      "source": "sd",
      "target": "cacheaside",
      "relation": "giảm tải bằng"
    },
    {
      "source": "cdn",
      "target": "cacheaside",
      "relation": "là tầng ngoài của"
    },
    {
      "source": "stampede",
      "target": "cacheaside",
      "relation": "là lỗi của"
    },
    {
      "source": "sd",
      "target": "postgres",
      "relation": "lưu dữ liệu bằng"
    },
    {
      "source": "index",
      "target": "postgres",
      "relation": "tăng tốc đọc cho"
    },
    {
      "source": "cursor",
      "target": "index",
      "relation": "cần"
    },
    {
      "source": "isolation",
      "target": "postgres",
      "relation": "là tính chất giao dịch của"
    },
    {
      "source": "replication",
      "target": "postgres",
      "relation": "mở rộng đọc cho"
    },
    {
      "source": "sharding",
      "target": "replication",
      "relation": "là bước sau"
    },
    {
      "source": "cap",
      "target": "replication",
      "relation": "giải thích đánh đổi của"
    },
    {
      "source": "sd",
      "target": "retry",
      "relation": "chịu lỗi bằng"
    },
    {
      "source": "retry",
      "target": "idem",
      "relation": "chỉ an toàn khi có"
    },
    {
      "source": "breaker",
      "target": "retry",
      "relation": "bổ sung cho"
    },
    {
      "source": "sd",
      "target": "queue",
      "relation": "xử lý bất đồng bộ bằng"
    },
    {
      "source": "queue",
      "target": "idem",
      "relation": "đòi hỏi consumer"
    },
    {
      "source": "queue",
      "target": "dlq",
      "relation": "cần"
    },
    {
      "source": "outbox",
      "target": "queue",
      "relation": "gửi message an toàn vào"
    },
    {
      "source": "micro",
      "target": "saga",
      "relation": "có thể cần"
    },
    {
      "source": "shortlink",
      "target": "cacheaside",
      "relation": "luyện tập"
    },
    {
      "source": "shortlink",
      "target": "ratelimit",
      "relation": "dùng"
    },
    {
      "source": "notify",
      "target": "queue",
      "relation": "luyện tập"
    },
    {
      "source": "notify",
      "target": "outbox",
      "relation": "dùng"
    },
    {
      "source": "optimistic",
      "target": "postgres",
      "relation": "tránh ghi đè trong"
    },
    {
      "source": "sec",
      "target": "owasp",
      "relation": "học từ"
    },
    {
      "source": "owasp",
      "target": "bola",
      "relation": "gồm"
    },
    {
      "source": "owasp",
      "target": "massassign",
      "relation": "gồm"
    },
    {
      "source": "owasp",
      "target": "ssrf",
      "relation": "gồm"
    },
    {
      "source": "sec",
      "target": "authn",
      "relation": "cần"
    },
    {
      "source": "sec",
      "target": "authz",
      "relation": "cần"
    },
    {
      "source": "authn",
      "target": "argon",
      "relation": "lưu mật khẩu bằng"
    },
    {
      "source": "authn",
      "target": "session",
      "relation": "duy trì bằng"
    },
    {
      "source": "authn",
      "target": "jwt",
      "relation": "duy trì bằng"
    },
    {
      "source": "pkce",
      "target": "authn",
      "relation": "cấp token cho"
    },
    {
      "source": "authz",
      "target": "bola",
      "relation": "ngăn"
    },
    {
      "source": "sec",
      "target": "validate",
      "relation": "phòng thủ bằng"
    },
    {
      "source": "validate",
      "target": "massassign",
      "relation": "ngăn"
    },
    {
      "source": "validate",
      "target": "injection",
      "relation": "hỗ trợ"
    },
    {
      "source": "sec",
      "target": "ratelimit",
      "relation": "phòng thủ bằng"
    },
    {
      "source": "sec",
      "target": "cors",
      "relation": "cấu hình đúng"
    },
    {
      "source": "csrf",
      "target": "session",
      "relation": "lợi dụng"
    },
    {
      "source": "sec",
      "target": "secret",
      "relation": "cần"
    },
    {
      "source": "injection",
      "target": "postgres",
      "relation": "bảo vệ"
    },
    {
      "source": "action",
      "target": "dal",
      "relation": "gọi qua"
    },
    {
      "source": "dal",
      "target": "authz",
      "relation": "thực hiện"
    },
    {
      "source": "proxy",
      "target": "authz",
      "relation": "không thay thế"
    },
    {
      "source": "action",
      "target": "validate",
      "relation": "cần"
    },
    {
      "source": "secret",
      "target": "image",
      "relation": "không được nằm trong"
    },
    {
      "source": "sec",
      "target": "action",
      "relation": "kiểm soát từng"
    },
    {
      "source": "sd",
      "target": "p06-0",
      "relation": "đo bằng"
    },
    {
      "source": "sd",
      "target": "p06-1",
      "relation": "chọn"
    },
    {
      "source": "cap",
      "target": "p06-1",
      "relation": "đánh đổi"
    },
    {
      "source": "replication",
      "target": "p06-2",
      "relation": "cần cho"
    },
    {
      "source": "sd",
      "target": "p06-3",
      "relation": "tính sẵn sàng"
    },
    {
      "source": "sd",
      "target": "p07-0",
      "relation": "đi qua"
    },
    {
      "source": "cdn",
      "target": "p07-1",
      "relation": "hai kiểu"
    },
    {
      "source": "lb",
      "target": "p07-2",
      "relation": "gần với"
    },
    {
      "source": "micro",
      "target": "p07-3",
      "relation": "cần"
    },
    {
      "source": "replication",
      "target": "p08-0",
      "relation": "cách mở rộng khác"
    },
    {
      "source": "sharding",
      "target": "p08-0",
      "relation": "chia theo chức năng"
    },
    {
      "source": "postgres",
      "target": "p08-1",
      "relation": "đọc nhanh hơn"
    },
    {
      "source": "postgres",
      "target": "p08-2",
      "relation": "so với"
    },
    {
      "source": "sd",
      "target": "p09-0",
      "relation": "giao tiếp"
    },
    {
      "source": "micro",
      "target": "p09-1",
      "relation": "gọi nhau bằng"
    },
    {
      "source": "queue",
      "target": "p09-2",
      "relation": "giới hạn"
    },
    {
      "source": "estimate",
      "target": "p10-0",
      "relation": "dựa vào"
    },
    {
      "source": "queue",
      "target": "p10-1",
      "relation": "thực hiện bằng"
    },
    {
      "source": "cacheaside",
      "target": "p10-2",
      "relation": "đầy thì bỏ"
    },
    {
      "source": "estimate",
      "target": "p11-0",
      "relation": "dùng cho"
    },
    {
      "source": "postgres",
      "target": "p11-1",
      "relation": "tách file khỏi"
    },
    {
      "source": "queue",
      "target": "p11-2",
      "relation": "chạy sau"
    },
    {
      "source": "sharding",
      "target": "p12-0",
      "relation": "chạy trên nhiều"
    },
    {
      "source": "queue",
      "target": "p12-1",
      "relation": "xử lý theo lô"
    },
    {
      "source": "horizontal",
      "target": "p13-0",
      "relation": "hướng dẫn"
    },
    {
      "source": "horizontal",
      "target": "p13-1",
      "relation": "tự động hóa"
    },
    {
      "source": "index",
      "target": "p14-0",
      "relation": "tra cứu như"
    },
    {
      "source": "sd",
      "target": "p14-1",
      "relation": "bổ sung"
    },
    {
      "source": "p14-1",
      "target": "p15-0",
      "relation": "ví dụ của"
    },
    {
      "source": "p14-1",
      "target": "p15-1",
      "relation": "kỹ thuật của"
    },
    {
      "source": "ai",
      "target": "ai01-0",
      "relation": ""
    },
    {
      "source": "ai01-0",
      "target": "ai01-1",
      "relation": "chỉnh bằng"
    },
    {
      "source": "ai01-0",
      "target": "ai01-2",
      "relation": "dễ mắc"
    },
    {
      "source": "ai01-0",
      "target": "ai01-3",
      "relation": "bị giới hạn bởi"
    },
    {
      "source": "ai01-0",
      "target": "ai02-0",
      "relation": "đọc theo"
    },
    {
      "source": "ai02-0",
      "target": "ai02-1",
      "relation": "tạo ra bằng"
    },
    {
      "source": "ai02-0",
      "target": "ai02-2",
      "relation": "biến thành"
    },
    {
      "source": "ai01-0",
      "target": "ai03-0",
      "relation": "xây trên"
    },
    {
      "source": "ai03-0",
      "target": "ai03-1",
      "relation": "cốt lõi là"
    },
    {
      "source": "ai03-1",
      "target": "ai03-2",
      "relation": "tăng tốc bằng"
    },
    {
      "source": "ai01-0",
      "target": "ai04-0",
      "relation": "bắt đầu từ"
    },
    {
      "source": "ai04-0",
      "target": "ai04-1",
      "relation": "tiếp theo là"
    },
    {
      "source": "ai04-1",
      "target": "ai04-2",
      "relation": "làm nhẹ bằng"
    },
    {
      "source": "ai01-0",
      "target": "ai04-3",
      "relation": "nén bằng"
    },
    {
      "source": "ai01-0",
      "target": "ai05-0",
      "relation": "điều khiển bằng"
    },
    {
      "source": "ai05-0",
      "target": "ai05-1",
      "relation": "kỹ thuật"
    },
    {
      "source": "ai05-0",
      "target": "ai05-2",
      "relation": "kỹ thuật"
    },
    {
      "source": "ai01-0",
      "target": "ai06-0",
      "relation": "bổ sung kiến thức bằng"
    },
    {
      "source": "ai06-0",
      "target": "ai06-1",
      "relation": "cần"
    },
    {
      "source": "ai06-0",
      "target": "ai06-2",
      "relation": "tìm trong"
    },
    {
      "source": "ai06-0",
      "target": "ai07-0",
      "relation": "cải thiện bằng"
    },
    {
      "source": "ai06-0",
      "target": "ai07-1",
      "relation": "cải thiện bằng"
    },
    {
      "source": "ai06-0",
      "target": "ai07-2",
      "relation": "mở rộng thành"
    },
    {
      "source": "ai08-1",
      "target": "ai08-0",
      "relation": "dùng"
    },
    {
      "source": "ai01-0",
      "target": "ai08-1",
      "relation": "nâng thành"
    },
    {
      "source": "ai08-0",
      "target": "ai08-2",
      "relation": "kết nối qua"
    },
    {
      "source": "ai01-0",
      "target": "ai09-0",
      "relation": "kiểm tra bằng"
    },
    {
      "source": "ai08-1",
      "target": "ai09-1",
      "relation": "bị tấn công bởi"
    },
    {
      "source": "ai",
      "target": "ai10-0",
      "relation": "học theo"
    },
    {
      "source": "pocx",
      "target": "pocx01-0",
      "relation": "bắt đầu từ"
    },
    {
      "source": "pocx01-0",
      "target": "pocx01-1",
      "relation": "đặt ra"
    },
    {
      "source": "pocx01-0",
      "target": "pocx02-0",
      "relation": "thực hành"
    },
    {
      "source": "pocx02-0",
      "target": "pocx02-1",
      "relation": "sắp xếp bằng"
    },
    {
      "source": "pocx02-0",
      "target": "pocx02-2",
      "relation": "góc nhìn"
    },
    {
      "source": "pocx01-1",
      "target": "pocx03-0",
      "relation": "đo bằng"
    },
    {
      "source": "pocx03-0",
      "target": "pocx03-1",
      "relation": "hướng tới"
    },
    {
      "source": "pocx01-0",
      "target": "pocx04-0",
      "relation": "sắp xếp"
    },
    {
      "source": "pocx04-0",
      "target": "pocx04-1",
      "relation": "gồm"
    },
    {
      "source": "pocx04-1",
      "target": "pocx04-2",
      "relation": "kèm theo"
    },
    {
      "source": "pocx04-0",
      "target": "pocx05-0",
      "relation": "xếp thứ tự bằng"
    },
    {
      "source": "pocx05-0",
      "target": "pocx05-1",
      "relation": "dùng cùng"
    },
    {
      "source": "pocx01-0",
      "target": "pocx06-0",
      "relation": "theo dõi"
    },
    {
      "source": "pocx06-0",
      "target": "pocx06-1",
      "relation": "phụ thuộc"
    },
    {
      "source": "pocx03-1",
      "target": "pocx06-2",
      "relation": "kiểm chứng"
    },
    {
      "source": "pocx",
      "target": "pocx07-0",
      "relation": "tiến lên"
    },
    {
      "source": "pocx07-0",
      "target": "pocx07-1",
      "relation": "đòi hỏi"
    },
    {
      "source": "pocx07-0",
      "target": "pocx08-0",
      "relation": "nhìn thấy qua"
    },
    {
      "source": "pocx08-0",
      "target": "pocx08-1",
      "relation": "soi phía sau bằng"
    },
    {
      "source": "pocx07-0",
      "target": "pocx09-0",
      "relation": "đo bằng"
    },
    {
      "source": "pocx07-0",
      "target": "pocx09-1",
      "relation": "đo bằng"
    },
    {
      "source": "pocx09-0",
      "target": "pocx09-2",
      "relation": "phải đi kèm"
    },
    {
      "source": "pocx07-0",
      "target": "pocx10-0",
      "relation": "chứng minh bằng"
    },
    {
      "source": "pocx07-0",
      "target": "pocx10-1",
      "relation": "dựa vào"
    },
    {
      "source": "pocx",
      "target": "pocx11-0",
      "relation": "đi theo"
    },
    {
      "source": "ai08-1",
      "target": "ai11-0",
      "relation": "được dặn bằng"
    },
    {
      "source": "ai11-0",
      "target": "ai11-1",
      "relation": "khi cần chắc chắn"
    },
    {
      "source": "ai08-1",
      "target": "ai12-0",
      "relation": "học việc từ"
    },
    {
      "source": "ai12-0",
      "target": "ai12-1",
      "relation": "tiết kiệm nhờ"
    },
    {
      "source": "ai12-0",
      "target": "ai13-0",
      "relation": "kiểm chứng bằng"
    },
    {
      "source": "ai12-0",
      "target": "ai13-1",
      "relation": "cần"
    },
    {
      "source": "ai11-0",
      "target": "ai12-0",
      "relation": "quy trình dài chuyển sang"
    }
  ]
};
