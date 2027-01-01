window.CONTENT = [
 {
  "id": "01-devops",
  "name": "DevOps",
  "desc": "Đưa code từ máy bạn lên production và giữ cho nó chạy ổn định.",
  "lessons": [
   {
    "id": "01-tong-quan",
    "title": "Tổng quan DevOps",
    "minutes": 3,
    "concepts": [
     {
      "name": "DevOps",
      "desc": "Cùng một nhóm lo từ lúc viết code đến lúc phần mềm chạy ổn định."
     },
     {
      "name": "Continuous Integration",
      "desc": "Mỗi lần gộp code đều được build và test tự động."
     },
     {
      "name": "Continuous Delivery",
      "desc": "Bản build luôn sẵn sàng để đưa lên production."
     },
     {
      "name": "Artifact",
      "desc": "Kết quả build, tạo một lần và dùng cho mọi môi trường."
     },
     {
      "name": "DORA metrics",
      "desc": "Năm chỉ số đo hiệu quả đưa phần mềm ra production."
     },
     {
      "name": "Tiến trình không trạng thái",
      "desc": "Dữ liệu nằm ngoài tiến trình để restart và chạy nhiều bản được."
     },
     {
      "name": "Tắt êm",
      "desc": "Nhận SIGTERM, xử lý nốt request rồi mới thoát."
     }
    ],
    "md": "## DevOps là gì\n\nDevOps là cách làm việc trong đó cùng một nhóm chịu trách nhiệm từ lúc viết code đến lúc phần mềm chạy ổn định cho người dùng. Mục tiêu là đưa thay đổi nhỏ ra production thường xuyên, phát hiện lỗi sớm và khôi phục nhanh.\n\nCông cụ (Docker, Kubernetes, GitHub Actions) chỉ hỗ trợ mục tiêu đó. Có Kubernetes mà mỗi tháng mới dám deploy một lần thì vẫn chưa đạt được điều DevOps hướng tới.\n\n## Vòng đời một thay đổi\n\n```mermaid\nflowchart LR\n  A[Viết code] --> B[Pull request]\n  B --> C[CI: lint, test, build, quét lỗ hổng]\n  C --> D[Artifact bất biến]\n  D --> E[Staging]\n  E --> F[Production]\n  F --> G[Theo dõi]\n  G --> A\n```\n\n| Khái niệm | Nghĩa |\n|---|---|\n| Continuous Integration (CI) | Gộp code thường xuyên; mỗi lần gộp đều được build và test tự động |\n| Continuous Delivery | Bản build luôn sẵn sàng để deploy, con người bấm nút |\n| Continuous Deployment | Qua hết kiểm tra thì tự động ra production |\n| Artifact | Kết quả build (ví dụ Docker image), build một lần rồi dùng cho mọi môi trường |\n\n## Đo hiệu quả bằng DORA metrics\n\nDORA hiện dùng **năm** chỉ số, không còn là \"four keys\". Nhiều bài viết cũ vẫn ghi bốn chỉ số và dùng MTTR.\n\n| Nhóm | Chỉ số | Câu hỏi nó trả lời |\n|---|---|---|\n| Throughput | Change lead time | Từ commit đến production mất bao lâu? |\n| Throughput | Deployment frequency | Bao lâu deploy một lần? |\n| Throughput | Failed deployment recovery time | Deploy hỏng thì bao lâu khôi phục được? |\n| Instability | Change fail rate | Bao nhiêu phần trăm deploy phải can thiệp ngay (rollback, hotfix)? |\n| Instability | Deployment rework rate | Bao nhiêu phần trăm deploy là ngoài kế hoạch, do sự cố production? |\n\nKhi sử dụng:\n\n- Đo theo từng ứng dụng. Không gộp nhiều nhóm có bối cảnh khác nhau.\n- Theo dõi xu hướng của chính mình. Đừng biến chỉ số thành KPI, vì mọi người sẽ tối ưu con số thay vì tối ưu công việc.\n- Theo nghiên cứu của DORA, tốc độ và độ ổn định thường đi cùng nhau, không phải đánh đổi.\n\n## Các nguyên tắc nền\n\nRút từ [The Twelve-Factor App](https://12factor.net/), áp dụng tốt cho web app:\n\n1. **Cấu hình nằm ngoài code.** Mật khẩu DB, URL dịch vụ lấy từ biến môi trường hoặc secret manager.\n2. **Tiến trình không giữ trạng thái.** Session, file upload, dữ liệu phải nằm ở DB, Redis, object storage. Lưu trong RAM thì mất khi restart và sai khi chạy nhiều bản.\n3. **Các môi trường giống nhau.** Dev, staging, production dùng cùng loại DB, cùng image.\n4. **Log ghi ra stdout.** Nền tảng thu gom, ứng dụng không tự quản file log.\n5. **Khởi động nhanh, tắt êm.** Nhận `SIGTERM` thì xử lý nốt request đang dở rồi mới thoát.\n\n## Nên học theo thứ tự nào\n\n1. Linux cơ bản, HTTP, DNS, TLS\n2. Git và CI ([bài 2](02-ci-cd.md))\n3. Docker ([bài 3](03-docker.md))\n4. Deploy lên một máy hoặc một PaaS, có log và cảnh báo ([bài 5](05-giam-sat-va-su-co.md))\n5. Infrastructure as Code, rồi Kubernetes khi thật sự cần ([bài 4](04-ha-tang-va-kubernetes.md))\n\n## Nguồn\n\n- [DORA: software delivery performance metrics](https://dora.dev/guides/dora-metrics/)\n- [DORA: lịch sử các chỉ số](https://dora.dev/insights/dora-metrics-history/)\n- [The Twelve-Factor App](https://12factor.net/)\n"
   },
   {
    "id": "02-ci-cd",
    "title": "Git và CI/CD",
    "minutes": 4,
    "concepts": [
     {
      "name": "Trunk-based",
      "desc": "Nhánh sống ngắn, gộp vào main liên tục."
     },
     {
      "name": "Ghim action theo SHA",
      "desc": "Tránh việc tag bị trỏ sang mã độc."
     },
     {
      "name": "OIDC cho CI",
      "desc": "CI vào cloud mà không lưu khóa dài hạn."
     },
     {
      "name": "Rolling deploy",
      "desc": "Thay dần từng bản sao của ứng dụng."
     },
     {
      "name": "Canary",
      "desc": "Tăng traffic từng bước và theo dõi chỉ số."
     },
     {
      "name": "Feature flag",
      "desc": "Bật tắt tính năng mà không cần deploy lại."
     },
     {
      "name": "Expand rồi contract",
      "desc": "Đổi schema từng bước để code cũ và mới chạy cùng lúc."
     }
    ],
    "md": "## Chiến lược nhánh\n\n| Cách làm | Hợp với | Đánh đổi |\n|---|---|---|\n| Trunk-based: nhánh sống ngắn (dưới 1–2 ngày), gộp vào `main` liên tục | Web app, SaaS, deploy thường xuyên | Cần test tự động tốt và feature flag |\n| GitHub Flow: nhánh tính năng, PR, gộp vào `main` | Nhóm nhỏ, đa số dự án | PR để lâu sẽ dễ xung đột |\n| Git Flow: `develop`, `release`, `hotfix` | Phần mềm phát hành theo phiên bản, phải hỗ trợ nhiều bản cùng lúc | Nặng nề nếu chỉ có một bản production |\n\nMặc định nên chọn GitHub Flow với PR nhỏ. Bảo vệ nhánh `main`: bắt buộc qua PR và CI xanh.\n\n## Pipeline nên có gì\n\nXếp bước nhanh lên trước để báo lỗi sớm:\n\n1. Cài dependency từ lockfile (`npm ci`, không dùng `npm install`)\n2. Lint, kiểm tra kiểu\n3. Unit test, rồi integration test\n4. Quét lỗ hổng dependency và secret bị lộ\n5. Build artifact, gắn tag bằng commit SHA\n6. Deploy staging, chạy smoke test\n7. Deploy production bằng **chính artifact đó**, không build lại\n\n## Ví dụ: GitHub Actions cho app Next.js\n\nFile `.github/workflows/ci.yml`:\n\n```yaml\nname: CI\non:\n  pull_request:\n  push:\n    branches: [main]\n\npermissions:\n  contents: read\n\nconcurrency:\n  group: ci-${{ github.ref }}\n  cancel-in-progress: ${{ github.event_name == 'pull_request' }}\n\njobs:\n  check:\n    runs-on: ubuntu-latest\n    timeout-minutes: 10\n    steps:\n      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1\n        with:\n          persist-credentials: false\n      - uses: actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce # v7.2.0\n        with:\n          node-version: 26\n          cache: npm\n      - run: npm ci\n      - run: npm run lint\n      - run: npm run build\n      - run: npm audit --audit-level=high\n```\n\nKhi có test, thêm `- run: npm test` trước bước build.\n\n## Bảo mật pipeline\n\nCI có quyền deploy và đọc secret nên là mục tiêu tấn công thật.\n\n- **Ghim action theo commit SHA đầy đủ.** Tag như `@v7` có thể bị trỏ sang commit khác. Đã có vụ kẻ tấn công ghi đè tag của action phổ biến để chạy mã độc.\n- **Quyền tối thiểu cho `GITHUB_TOKEN`.** Mặc định `contents: read`, chỉ cấp thêm ở job cần.\n- **Dùng OIDC để vào cloud** thay vì lưu access key dài hạn trong GitHub Secrets.\n- **Cẩn thận với `pull_request_target`.** Nó chạy với quyền của repo gốc; checkout rồi chạy code từ fork trong đó là lỗ hổng.\n- **Không chèn dữ liệu ngoài vào shell.** Tiêu đề PR là do người khác nhập. Truyền qua `env`:\n\n```yaml\n# Sai: tiêu đề PR có thể chứa lệnh shell\n- run: echo \"${{ github.event.pull_request.title }}\"\n\n# Đúng\n- run: echo \"$TITLE\"\n  env:\n    TITLE: ${{ github.event.pull_request.title }}\n```\n\n- Dùng Dependabot hoặc Renovate để cập nhật cả dependency lẫn SHA của action.\n\n## Chiến lược deploy\n\n| Cách | Hoạt động | Rollback | Dùng khi |\n|---|---|---|---|\n| Recreate | Tắt bản cũ, bật bản mới | Chậm, có downtime | Công cụ nội bộ |\n| Rolling | Thay dần từng bản sao | Trung bình | Mặc định cho đa số dịch vụ |\n| Blue/green | Hai môi trường, chuyển traffic một lần | Rất nhanh | Cần đảo chiều tức thì, chấp nhận tốn gấp đôi tài nguyên lúc deploy |\n| Canary | 1% → 10% → 100%, theo dõi chỉ số mỗi bước | Nhanh | Traffic lớn, rủi ro cao |\n\n**Feature flag** tách *deploy* (đưa code lên) khỏi *release* (bật cho người dùng). Tính năng lỗi thì tắt flag, không cần deploy lại. Nhớ xóa flag khi không dùng nữa.\n\n## Thay đổi database không gây downtime\n\nKhi rolling deploy, code cũ và code mới chạy cùng lúc trên cùng DB. Vì vậy đổi schema theo kiểu **expand rồi contract**. Ví dụ đổi tên cột `name` thành `full_name`:\n\n1. Thêm cột `full_name`, cho phép null\n2. Deploy code ghi cả hai cột, vẫn đọc cột cũ\n3. Backfill dữ liệu cũ theo lô nhỏ\n4. Deploy code đọc cột mới\n5. Deploy code ngừng ghi cột cũ\n6. Xóa cột cũ\n\nMỗi bước đều rollback được. Gộp tất cả vào một lần thì không.\n\n## Nguồn\n\n- [GitHub: Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use)\n- [OWASP: GitHub Actions Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/GitHub_Actions_Security_Cheat_Sheet.html)\n- [Trunk Based Development](https://trunkbaseddevelopment.com/)\n- [Martin Fowler: Feature Toggles](https://martinfowler.com/articles/feature-toggles.html)\n"
   },
   {
    "id": "03-docker",
    "title": "Docker",
    "minutes": 3,
    "concepts": [
     {
      "name": "Docker image",
      "desc": "Gói chỉ đọc chứa code, runtime và thư viện."
     },
     {
      "name": "Container",
      "desc": "Tiến trình cô lập chạy từ image."
     },
     {
      "name": "Build nhiều stage",
      "desc": "Giữ công cụ build ngoài image cuối."
     },
     {
      "name": "Next.js standalone",
      "desc": "Chỉ gom các file cần để chạy."
     }
    ],
    "md": "## Khái niệm\n\n- **Image**: gói chỉ đọc gồm code, runtime, thư viện. Tạo từ `Dockerfile`, xếp thành nhiều layer.\n- **Container**: một tiến trình chạy từ image, được cô lập. Xóa container là mất dữ liệu ghi bên trong.\n- **Volume**: nơi lưu dữ liệu tồn tại độc lập với container.\n- **Registry**: kho chứa image (Docker Hub, GHCR, ECR).\n\nContainer dùng chung kernel với máy chủ, nên nhẹ hơn máy ảo nhưng cô lập kém hơn.\n\n## Dockerfile cho Next.js\n\nBật standalone để Next.js chỉ gom các file cần chạy:\n\n```js\n// next.config.mjs\nconst nextConfig = {\n  output: \"standalone\",\n};\nexport default nextConfig;\n```\n\n```dockerfile\nFROM node:26-alpine AS deps\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN npm ci\n\nFROM node:26-alpine AS build\nWORKDIR /app\nCOPY --from=deps /app/node_modules ./node_modules\nCOPY . .\nRUN npm run build\n\nFROM node:26-alpine AS run\nWORKDIR /app\nENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000\nCOPY --from=build --chown=node:node /app/.next/standalone ./\nCOPY --from=build --chown=node:node /app/.next/static ./.next/static\nCOPY --from=build --chown=node:node /app/public ./public\nUSER node\nEXPOSE 3000\nCMD [\"node\", \"server.js\"]\n```\n\n`.dockerignore`:\n\n```text\nnode_modules\n.next\n.git\n.env*\nnpm-debug.log*\n```\n\nVì sao viết như vậy:\n\n- **Nhiều stage**: công cụ build không lọt vào image cuối.\n- **Copy `package*.json` trước**: sửa code thì layer `npm ci` vẫn dùng lại cache.\n- **`.next/static` và `public` phải copy riêng**: standalone không tự kèm hai thư mục này. Quên là trang mất CSS và JS.\n- **`USER node`**: không chạy bằng root.\n- **`CMD` dạng mảng**: Node nhận trực tiếp `SIGTERM` và tắt êm được.\n- **Bỏ `.env*`**: khi build, Next.js copy `.env` và `.env.production` vào standalone. Không loại ra thì secret nằm luôn trong image.\n\n> Image `alpine` dùng musl thay vì glibc. Thư viện native nào lỗi thì đổi sang `node:26-slim`.\n\n## Biến môi trường trong Next.js\n\n| Loại | Đọc lúc nào | Lưu ý |\n|---|---|---|\n| `NEXT_PUBLIC_*` | Nhúng vào bundle JS **lúc build** | Ai cũng xem được. Đổi giá trị phải build lại |\n| Biến khác | Server đọc lúc chạy (khi render động) | Một image dùng được cho nhiều môi trường |\n\n## Chạy app kèm Postgres ở máy dev\n\n`compose.yaml`:\n\n```yaml\nservices:\n  web:\n    build: .\n    ports: [\"3000:3000\"]\n    environment:\n      DATABASE_URL: postgres://app:${DB_PASSWORD}@db:5432/app\n    depends_on:\n      db:\n        condition: service_healthy\n  db:\n    image: postgres:18-alpine\n    environment:\n      POSTGRES_USER: app\n      POSTGRES_PASSWORD: ${DB_PASSWORD:?chua dat DB_PASSWORD}\n      POSTGRES_DB: app\n    volumes: [\"db-data:/var/lib/postgresql\"]\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -U app\"]\n      interval: 5s\n      retries: 10\nvolumes:\n  db-data:\n```\n\nTừ Postgres 18, image chính thức gắn volume ở `/var/lib/postgresql`. Bản 17 trở về trước dùng `/var/lib/postgresql/data`.\n\nMật khẩu ở trên được ghép vào URL, nên chọn mật khẩu chỉ gồm chữ và số, hoặc mã hóa URL các ký tự đặc biệt.\n\n## Chạy nhiều bản Next.js\n\nMột container thì mọi thứ tự chạy. Từ hai bản trở lên cần thêm:\n\n- **Cache dùng chung**: mặc định mỗi bản giữ cache riêng, nên người dùng có thể thấy dữ liệu khác nhau. Cấu hình cache handler (ví dụ Redis).\n- **`NEXT_SERVER_ACTIONS_ENCRYPTION_KEY`** giống nhau ở mọi bản, đặt lúc build.\n- **`deploymentId`** để xử lý lệch phiên bản khi rolling deploy.\n- **Reverse proxy** (nginx, Caddy) phía trước để giới hạn kích thước payload, rate limit, chặn kết nối chậm.\n- Cho 10–30 giây để tắt êm.\n\n## Lệnh hay dùng\n\n```bash\ndocker build -t ghi-chu:dev .\ndocker run --rm -p 3000:3000 ghi-chu:dev\ndocker compose up -d --build\ndocker compose logs -f web\ndocker exec -it <container> sh\ndocker system df\n```\n\n## Nguồn\n\n- [Docker: Building best practices](https://docs.docker.com/build/building/best-practices/)\n- [Next.js: Self-hosting](https://nextjs.org/docs/app/guides/self-hosting)\n- [Next.js: output](https://nextjs.org/docs/app/api-reference/config/next-config-js/output)\n- [Next.js: ví dụ with-docker](https://github.com/vercel/next.js/tree/canary/examples/with-docker)\n- [Docker Official Image: postgres](https://hub.docker.com/_/postgres)\n"
   },
   {
    "id": "04-ha-tang-va-kubernetes",
    "title": "Hạ tầng và Kubernetes",
    "minutes": 4,
    "concepts": [
     {
      "name": "Infrastructure as Code",
      "desc": "Hạ tầng khai báo bằng code, review qua PR."
     },
     {
      "name": "Kubernetes",
      "desc": "Hợp khi có nhiều dịch vụ, cần co giãn và có người vận hành."
     },
     {
      "name": "Pod",
      "desc": "Đơn vị chạy nhỏ nhất trong Kubernetes."
     },
     {
      "name": "Gateway API",
      "desc": "Cách đưa traffic vào cluster cho hệ thống mới."
     },
     {
      "name": "Readiness probe",
      "desc": "Thất bại thì Pod ngừng nhận traffic mới."
     },
     {
      "name": "Liveness probe",
      "desc": "Thất bại thì container bị restart."
     },
     {
      "name": "GitOps",
      "desc": "Trạng thái mong muốn của cluster nằm trong Git."
     }
    ],
    "md": "## Chọn nơi chạy\n\nBắt đầu từ lựa chọn đơn giản nhất đáp ứng được nhu cầu.\n\n| Lựa chọn | Bạn phải lo | Hợp với |\n|---|---|---|\n| PaaS / serverless (Vercel, Cloud Run, Fly.io) | Code, cấu hình | Dự án cá nhân, startup, đa số web app |\n| Một máy ảo + Docker Compose | Vá OS, backup, TLS, giám sát | App nhỏ, chi phí cố định, chấp nhận downtime ngắn |\n| Kubernetes được quản lý (EKS, GKE, AKS) | Cluster, mạng, phân quyền, nâng cấp | Nhiều dịch vụ, nhiều nhóm, có người vận hành |\n\nDấu hiệu nên cân nhắc Kubernetes: có nhiều dịch vụ cần deploy độc lập, cần tự co giãn, và có người đủ thời gian chăm cluster. Thiếu điều cuối thì chưa nên.\n\n## Infrastructure as Code (IaC)\n\nKhai báo hạ tầng bằng code, lưu trong Git, review qua PR.\n\n```hcl\nresource \"aws_s3_bucket\" \"uploads\" {\n  bucket = \"ghi-chu-uploads-prod\"\n}\n\nresource \"aws_s3_bucket_public_access_block\" \"uploads\" {\n  bucket                  = aws_s3_bucket.uploads.id\n  block_public_acls       = true\n  block_public_policy     = true\n  ignore_public_acls      = true\n  restrict_public_buckets = true\n}\n```\n\n- Quy trình: `plan` trong PR, người review đọc plan, gộp rồi mới `apply`.\n- State chứa dữ liệu nhạy cảm. Lưu ở remote backend có mã hóa và khóa, không commit vào Git.\n- Không sửa tay trên console. Sửa tay làm code và thực tế lệch nhau (drift).\n- Tách state theo môi trường để lỗi ở dev không chạm production.\n\nTerraform và OpenTofu dùng cú pháp gần giống nhau; OpenTofu là nhánh mã nguồn mở tách ra sau khi Terraform đổi giấy phép năm 2023.\n\n## Kubernetes: các đối tượng chính\n\n| Đối tượng | Vai trò |\n|---|---|\n| Pod | Đơn vị chạy nhỏ nhất, gồm một hoặc vài container |\n| Deployment | Giữ đủ số Pod, thực hiện rolling update và rollback |\n| Service | Địa chỉ ổn định trỏ tới nhóm Pod |\n| Gateway / HTTPRoute | Đưa traffic HTTP từ ngoài vào |\n| ConfigMap, Secret | Cấu hình và dữ liệu nhạy cảm |\n| HorizontalPodAutoscaler | Tăng giảm số Pod theo tải |\n\n> **Ingress NGINX đã ngừng hỗ trợ.** Dự án cộng đồng `kubernetes/ingress-nginx` dừng bảo trì từ tháng 3/2026, không còn bản vá bảo mật. Ingress API vẫn dùng được nhưng đã đóng băng tính năng. Hệ thống mới nên dùng **Gateway API**; hệ thống cũ có công cụ chuyển đổi Ingress2Gateway. Nhiều hướng dẫn trên mạng vẫn dạy cài ingress-nginx.\n\n## Ví dụ Deployment\n\n```yaml\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: ghi-chu\nspec:\n  replicas: 2\n  selector:\n    matchLabels: { app: ghi-chu }\n  strategy:\n    rollingUpdate: { maxUnavailable: 0, maxSurge: 1 }\n  template:\n    metadata:\n      labels: { app: ghi-chu }\n    spec:\n      automountServiceAccountToken: false\n      terminationGracePeriodSeconds: 30\n      securityContext:\n        runAsNonRoot: true\n        runAsUser: 1000\n        seccompProfile: { type: RuntimeDefault }\n      containers:\n        - name: web\n          image: ghcr.io/ten-ban/ghi-chu:COMMIT_SHA\n          ports: [{ containerPort: 3000 }]\n          envFrom: [{ secretRef: { name: ghi-chu-env } }]\n          resources:\n            requests: { cpu: 100m, memory: 256Mi }\n            limits: { memory: 512Mi }\n          readinessProbe:\n            httpGet: { path: /api/health, port: 3000 }\n          livenessProbe:\n            httpGet: { path: /api/health, port: 3000 }\n            initialDelaySeconds: 15\n            periodSeconds: 20\n          securityContext:\n            allowPrivilegeEscalation: false\n            capabilities: { drop: [ALL] }\n---\napiVersion: v1\nkind: Service\nmetadata:\n  name: ghi-chu\nspec:\n  selector: { app: ghi-chu }\n  ports: [{ port: 80, targetPort: 3000 }]\n```\n\nEndpoint health tương ứng, `app/api/health/route.js`:\n\n```js\nexport async function GET() {\n  return Response.json({ ok: true });\n}\n```\n\nCon số tài nguyên ở trên chỉ là điểm bắt đầu; hãy đo rồi chỉnh.\n\n**Lưu ý:** ví dụ có 2 bản sao, nên app phải lưu dữ liệu ngoài tiến trình trước. App đang giữ dữ liệu trong RAM thì mỗi Pod sẽ có dữ liệu riêng.\n\n## Readiness và liveness\n\n- **Readiness** thất bại: Pod bị rút khỏi Service, không nhận traffic mới. Không restart.\n- **Liveness** thất bại: container bị restart.\n\nLỗi hay gặp là cho liveness kiểm tra database. DB chậm một lúc thì mọi Pod cùng bị restart, biến sự cố nhỏ thành sập toàn bộ. Liveness chỉ nên kiểm tra chính tiến trình đó.\n\n## GitOps\n\nTrạng thái mong muốn của cluster nằm trong Git. Công cụ như Argo CD hoặc Flux chạy trong cluster, liên tục kéo về và đồng bộ. CI không cần quyền vào cluster, và rollback là `git revert`.\n\n## Nguồn\n\n- [Kubernetes: Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)\n- [Kubernetes: Liveness, Readiness, Startup Probes](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/)\n- [Kubernetes: Pod Security Standards](https://kubernetes.io/docs/concepts/security/pod-security-standards/)\n- [Kubernetes: Ingress NGINX Retirement](https://kubernetes.io/blog/2025/11/11/ingress-nginx-retirement/)\n- [Kubernetes: Ingress2Gateway 1.0](https://kubernetes.io/blog/2026/03/20/ingress2gateway-1-0-release)\n- [Terraform intro](https://developer.hashicorp.com/terraform/intro), [OpenTofu intro](https://opentofu.org/docs/intro/)\n- [OpenGitOps](https://opengitops.dev/)\n"
   },
   {
    "id": "05-giam-sat-va-su-co",
    "title": "Giám sát và xử lý sự cố",
    "minutes": 4,
    "concepts": [
     {
      "name": "Metrics",
      "desc": "Cho biết có vấn đề không và mức độ nào."
     },
     {
      "name": "Traces",
      "desc": "Cho biết chậm hoặc lỗi ở đâu."
     },
     {
      "name": "Log có cấu trúc",
      "desc": "JSON ra stdout, có requestId xuyên suốt."
     },
     {
      "name": "Four golden signals",
      "desc": "Latency, traffic, errors, saturation."
     },
     {
      "name": "SLO",
      "desc": "Mục tiêu nội bộ cho độ tin cậy."
     },
     {
      "name": "Error budget",
      "desc": "Phần được phép hỏng."
     },
     {
      "name": "Postmortem",
      "desc": "Phân tích sự cố, không đổ lỗi cá nhân."
     },
     {
      "name": "Backup",
      "desc": "Phải khôi phục thử mới tin được."
     }
    ],
    "md": "## Ba loại tín hiệu\n\n| Tín hiệu | Trả lời | Ví dụ |\n|---|---|---|\n| Metrics | *Có* vấn đề không, mức độ nào? | Tỷ lệ lỗi 5xx, p95 latency |\n| Traces | Chậm hoặc lỗi *ở đâu*? | Request đi qua API → DB → dịch vụ email |\n| Logs | *Vì sao*? | Chi tiết lỗi của một request |\n\n[OpenTelemetry](https://opentelemetry.io/docs/concepts/signals/) là chuẩn chung để thu thập cả ba mà không phụ thuộc nhà cung cấp.\n\n## Đo cái gì trước\n\nGoogle SRE gọi là **four golden signals**: latency, traffic, errors, saturation (mức độ đầy của tài nguyên).\n\n- Dùng percentile (p50, p95, p99), không chỉ trung bình. Trung bình 100 ms vẫn có thể che việc 1% người dùng chờ 5 giây.\n- Tách latency của request lỗi và request thành công, vì lỗi thường trả về rất nhanh.\n\n## Log có cấu trúc\n\n```json\n{\"time\":\"2026-12-30T03:00:00Z\",\"level\":\"error\",\"msg\":\"tạo ghi chú thất bại\",\"requestId\":\"9f1c\",\"userId\":\"u_12\",\"durationMs\":812,\"err\":\"DB_TIMEOUT\"}\n```\n\n- Ghi JSON ra stdout, có `requestId` xuyên suốt các dịch vụ.\n- Không ghi mật khẩu, token, cookie, số thẻ. Che dữ liệu cá nhân.\n- Đặt thời hạn lưu, vì log vừa tốn tiền vừa là rủi ro lộ dữ liệu.\n\n## SLI, SLO, error budget\n\n- **SLI**: chỉ số đo được. Ví dụ: % request trả về dưới 500 ms và không lỗi 5xx.\n- **SLO**: mục tiêu nội bộ. Ví dụ: 99,9% trong 30 ngày.\n- **SLA**: cam kết với khách hàng, có hậu quả nếu vi phạm. Nên thấp hơn SLO.\n- **Error budget**: phần được phép hỏng, bằng 100% trừ SLO. Còn ngân sách thì cứ ra tính năng; hết thì ưu tiên độ ổn định.\n\n| SLO | Được phép hỏng trong 30 ngày |\n|---|---|\n| 99% | 7 giờ 12 phút |\n| 99,9% | 43 phút 12 giây |\n| 99,99% | 4 phút 19 giây |\n\nMỗi số 9 thêm vào tốn kém hơn nhiều. Chọn mức người dùng thật sự cần.\n\n## Cảnh báo\n\n- Cảnh báo theo **triệu chứng người dùng thấy** (tỷ lệ lỗi, độ chậm), không theo nguyên nhân (CPU 80%).\n- Cảnh báo gọi người dậy lúc 3 giờ sáng phải khẩn cấp và có việc để làm. Còn lại đưa vào ticket.\n- Mỗi cảnh báo kèm link runbook.\n- Nên cảnh báo theo tốc độ đốt error budget (burn rate) thay vì ngưỡng cố định.\n\n## Khi có sự cố\n\n1. **Xác nhận và công bố**: ai chỉ huy, kênh liên lạc ở đâu.\n2. **Giảm thiệt hại trước, tìm nguyên nhân sau**: rollback, tắt feature flag, chuyển traffic.\n3. **Cập nhật định kỳ** cho người bị ảnh hưởng.\n4. **Xác nhận đã ổn** bằng số liệu.\n5. **Viết postmortem** trong vài ngày.\n\n### Mẫu postmortem (không đổ lỗi cá nhân)\n\n```markdown\n# Sự cố: <tên> - <ngày>\nẢnh hưởng: bao nhiêu người, bao lâu, tính năng nào\nDòng thời gian: phát hiện / giảm thiệt hại / khôi phục\nNguyên nhân và các yếu tố góp phần:\nĐiều làm tốt:\nĐiều chưa tốt:\nViệc cần làm: <việc> - <người phụ trách> - <hạn>\n```\n\nCâu hỏi đúng là \"hệ thống thiếu gì để một thao tác nhầm gây ra chuyện này\", không phải \"ai làm\".\n\n## Backup\n\n- **RPO**: chấp nhận mất tối đa bao nhiêu dữ liệu. **RTO**: phải khôi phục trong bao lâu.\n- Backup chưa từng khôi phục thử thì chưa thể tin là dùng được. Lên lịch thử định kỳ.\n- Giữ ít nhất một bản ở tài khoản hoặc vùng khác, không xóa được từ tài khoản production.\n- Replica không phải backup: lệnh `DELETE` nhầm được sao chép sang ngay.\n\n## Nguồn\n\n- [Google SRE: Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/)\n- [Google SRE: Service Level Objectives](https://sre.google/sre-book/service-level-objectives/)\n- [Google SRE Workbook: Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/)\n- [Google SRE: Postmortem Culture](https://sre.google/sre-book/postmortem-culture/)\n"
   },
   {
    "id": "06-checklist",
    "title": "Checklist DevOps",
    "minutes": 2,
    "concepts": [
     {
      "name": "Backup",
      "desc": "Phải khôi phục thử mới tin được."
     },
     {
      "name": "SBOM và SLSA",
      "desc": "Ký image và ghi nguồn gốc build khi quy mô lớn."
     }
    ],
    "md": "## Mức 1: trước khi có người dùng thật\n\n- [ ] Code trong Git, `main` được bảo vệ, thay đổi đi qua PR\n- [ ] CI chạy lint, test, build trên mỗi PR\n- [ ] Deploy bằng một lệnh hoặc tự động, không copy file bằng tay\n- [ ] Không có secret trong repo và trong image\n- [ ] Dữ liệu nằm trong DB, không nằm trong RAM của tiến trình\n- [ ] HTTPS bật, chứng chỉ tự gia hạn\n- [ ] Backup DB tự động và **đã khôi phục thử**\n- [ ] Có thu lỗi và kiểm tra uptime từ bên ngoài\n\n## Mức 2: khi có người phụ thuộc vào hệ thống\n\n- [ ] Staging giống production\n- [ ] Build một lần, đưa cùng artifact qua các môi trường\n- [ ] Rollback được trong vài phút, đã thử\n- [ ] Migration theo kiểu expand/contract\n- [ ] Log có cấu trúc, có `requestId`\n- [ ] Dashboard bốn golden signals\n- [ ] Có SLO và cảnh báo dựa trên SLO\n- [ ] Action CI ghim SHA, quyền token tối thiểu, dùng OIDC\n- [ ] Dependency được cập nhật tự động\n- [ ] Hạ tầng khai báo bằng code\n\n## Mức 3: khi quy mô lớn\n\n- [ ] Canary hoặc blue/green với tự động rollback\n- [ ] Tracing xuyên dịch vụ\n- [ ] SBOM, ký image, nguồn gốc build theo [SLSA](https://slsa.dev/)\n- [ ] Diễn tập sự cố và khôi phục thảm họa định kỳ\n- [ ] Theo dõi năm chỉ số DORA theo từng ứng dụng\n- [ ] Theo dõi chi phí theo dịch vụ\n"
   }
  ]
 },
 {
  "id": "02-system-design",
  "name": "System Design",
  "desc": "Thiết kế hệ thống chịu được tải, lỗi và dữ liệu lớn dần.",
  "lessons": [
   {
    "id": "01-quy-trinh-thiet-ke",
    "title": "Quy trình thiết kế hệ thống",
    "minutes": 3,
    "concepts": [
     {
      "name": "System Design",
      "desc": "Chọn đánh đổi phù hợp với yêu cầu."
     },
     {
      "name": "Yêu cầu phi chức năng",
      "desc": "Quy mô, độ trễ, uptime, mức chấp nhận mất dữ liệu, ngân sách."
     },
     {
      "name": "Ước lượng",
      "desc": "Biết hệ thống ở cỡ nào trước khi chọn kiến trúc."
     },
     {
      "name": "ADR",
      "desc": "Mỗi quyết định kiến trúc ghi trong một file ngắn."
     },
     {
      "name": "Modular monolith",
      "desc": "Chia module rõ ràng trong một ứng dụng."
     },
     {
      "name": "Microservices",
      "desc": "Nhiều dịch vụ deploy độc lập."
     }
    ],
    "md": "Thiết kế hệ thống là chọn đánh đổi phù hợp với yêu cầu. Không có kiến trúc đúng cho mọi trường hợp, nên hãy bắt đầu từ yêu cầu thay vì từ công nghệ.\n\n## Sáu bước\n\n### 1. Làm rõ yêu cầu\n\n- **Chức năng**: người dùng làm được gì? Chọn 3–5 việc cốt lõi, ghi rõ việc gì *không* làm.\n- **Phi chức năng**: bao nhiêu người dùng, độ trễ chấp nhận được, uptime, mất dữ liệu được không, dữ liệu cũ vài giây có sao không, ngân sách, quy định pháp lý.\n\n### 2. Ước lượng\n\nMục đích là biết hệ thống ở cỡ nào, sai số vài lần cũng không sao.\n\nVí dụ: 1 triệu người dùng mỗi ngày, mỗi người đọc 20 lần và ghi 2 lần, mỗi bản ghi 1 KB. Một ngày có 86.400 giây, làm tròn thành 100.000.\n\n| Đại lượng | Cách tính | Kết quả |\n|---|---|---|\n| Đọc trung bình | 20 triệu / 100.000 | 200 req/s |\n| Đọc giờ cao điểm | × 5 | 1.000 req/s |\n| Ghi trung bình | 2 triệu / 100.000 | 20 req/s |\n| Dung lượng mỗi năm | 2 triệu × 1 KB × 365 | khoảng 730 GB |\n\nKết luận: một database tốt cùng cache là đủ. Chưa cần sharding.\n\n### 3. Thiết kế API và dữ liệu\n\n```text\nPOST   /v1/notes            tạo\nGET    /v1/notes?cursor=…   liệt kê, phân trang\nGET    /v1/notes/{id}       xem\nPATCH  /v1/notes/{id}       sửa\nDELETE /v1/notes/{id}       xóa\n```\n\nXác định thực thể, quan hệ, và **các câu truy vấn chính**. Cách truy vấn quyết định index và loại DB.\n\n### 4. Vẽ sơ đồ tổng thể\n\n```mermaid\nflowchart LR\n  U[Trình duyệt] --> CDN\n  CDN --> LB[Load balancer]\n  LB --> A1[App 1]\n  LB --> A2[App 2]\n  A1 & A2 --> R[(Redis)]\n  A1 & A2 --> P[(DB chính)]\n  P --> RR[(DB bản sao)]\n  A1 & A2 --> Q[[Hàng đợi]]\n  Q --> W[Worker]\n```\n\n### 5. Đi sâu vào chỗ khó\n\nTìm nút thắt và điểm hỏng: thành phần nào chết thì cả hệ thống chết? Tải tăng 10 lần thì chỗ nào vỡ trước?\n\n### 6. Ghi lại quyết định\n\nDùng ADR (Architecture Decision Record), mỗi quyết định một file ngắn:\n\n```markdown\n# ADR 003: Dùng Postgres cho dữ liệu chính\nTrạng thái: chấp nhận, 2026-12-30\nBối cảnh: cần giao dịch, truy vấn quan hệ; dưới 1 TB trong 2 năm\nQuyết định: Postgres được quản lý, một bản chính và một bản sao\nĐã cân nhắc: MongoDB, DynamoDB\nHệ quả: mở rộng ghi sẽ khó hơn nếu vượt khả năng một máy\n```\n\n## Bắt đầu bằng monolith\n\n| | Modular monolith | Microservices |\n|---|---|---|\n| Deploy | Một lần, đơn giản | Độc lập từng dịch vụ |\n| Giao dịch | Dùng transaction của DB | Phải dùng saga, outbox |\n| Debug | Một tiến trình | Cần tracing phân tán |\n| Hợp với | Đa số dự án, nhóm nhỏ | Nhiều nhóm cần deploy độc lập |\n\nHãy chia module rõ ràng trong một ứng dụng. Tách dịch vụ khi có lý do cụ thể, như nhu cầu tải khác hẳn hoặc các nhóm cản trở nhau.\n\n## Vẽ sơ đồ bằng mô hình C4\n\nBốn mức chi tiết: Context (hệ thống và người dùng), Container (app, DB, hàng đợi), Component, Code. Hai mức đầu thường là đủ.\n\n## Nguồn\n\n- [C4 model](https://c4model.com/)\n- [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)\n- [System Design Primer](https://github.com/donnemartin/system-design-primer)\n"
   },
   {
    "id": "02-mo-rong-va-cache",
    "title": "Mở rộng và cache",
    "minutes": 3,
    "concepts": [
     {
      "name": "Mở rộng ngang",
      "desc": "Thêm máy thay vì tăng cỡ máy."
     },
     {
      "name": "Load balancer",
      "desc": "Phân phối request và loại máy hỏng."
     },
     {
      "name": "CDN và header cache",
      "desc": "Cache gần người dùng, nhanh nhưng khó xóa."
     },
     {
      "name": "Cache-aside",
      "desc": "Đọc cache trước, không có thì đọc DB rồi ghi cache."
     },
     {
      "name": "Cache stampede",
      "desc": "Key nóng hết hạn làm request dồn vào DB."
     }
    ],
    "md": "## Mở rộng dọc và ngang\n\n- **Dọc**: máy mạnh hơn. Đơn giản, có trần, vẫn là một điểm hỏng. Thường là bước đầu hợp lý, nhất là với DB.\n- **Ngang**: nhiều máy hơn. Cần app **không giữ trạng thái** và có load balancer.\n\nThứ tự thường hiệu quả nhất: đo để tìm nút thắt → sửa truy vấn và thêm index → cache → tăng cỡ máy → thêm bản app → thêm replica đọc → sharding.\n\n## Load balancer\n\n| Thuật toán | Dùng khi |\n|---|---|\n| Round robin | Các request tốn sức như nhau |\n| Least connections | Request dài ngắn khác nhau, WebSocket |\n| Hash theo key | Cần cùng key tới cùng máy (cache cục bộ) |\n\n- **L4** định tuyến theo IP và cổng, nhanh. **L7** hiểu HTTP, định tuyến theo đường dẫn, kết thúc TLS.\n- Cần health check để loại máy hỏng.\n- Tránh sticky session; đưa session vào Redis hoặc DB.\n\n## Các tầng cache\n\n```text\nTrình duyệt → CDN → Reverse proxy → Cache ứng dụng (Redis) → Cache của DB\n```\n\nCàng gần người dùng càng nhanh, nhưng càng khó xóa.\n\n### Header HTTP hay dùng\n\n| Nội dung | `Cache-Control` |\n|---|---|\n| File tĩnh có hash trong tên | `public, max-age=31536000, immutable` |\n| Trang công khai, cũ một chút không sao | `public, s-maxage=60, stale-while-revalidate=300` |\n| Dữ liệu riêng của người dùng | `private, no-store` |\n\nĐể CDN cache nhầm trang cá nhân là lỗi lộ dữ liệu nghiêm trọng. Mặc định coi response có đăng nhập là `private, no-store`.\n\n## Mẫu cache\n\n| Mẫu | Cách chạy | Đánh đổi |\n|---|---|---|\n| Cache-aside | App đọc cache, không có thì đọc DB rồi ghi cache | Phổ biến nhất; có lúc dữ liệu cũ |\n| Write-through | Ghi cache và DB cùng lúc | Cache mới, ghi chậm hơn |\n| Write-behind | Ghi cache, đẩy xuống DB sau | Ghi nhanh, có thể mất dữ liệu |\n\n```js\nexport async function getNote(id) {\n  const key = `note:${id}`;\n  const hit = await redis.get(key);\n  if (hit) return JSON.parse(hit);\n\n  const note = await db.findNote(id);\n  if (note) {\n    const ttl = 300 + Math.floor(Math.random() * 60);\n    await redis.set(key, JSON.stringify(note), { EX: ttl });\n  }\n  return note;\n}\n\nexport async function updateNote(id, data) {\n  await db.updateNote(id, data);\n  await redis.del(`note:${id}`);\n}\n```\n\nGhi DB trước rồi **xóa** cache, đừng cập nhật cache: hai lần ghi song song có thể để lại giá trị cũ. Cách này vẫn còn khe hở nhỏ, nên luôn đặt TTL.\n\nCache không thay cho kiểm tra quyền. Hàm trên phải được gọi sau khi đã xác định người dùng có quyền xem ghi chú đó.\n\n## Các lỗi cache thường gặp\n\n| Lỗi | Chuyện gì xảy ra | Cách xử lý |\n|---|---|---|\n| Stampede | Key nóng hết hạn, hàng nghìn request cùng vào DB | Khóa để chỉ một request nạp lại; stale-while-revalidate |\n| Avalanche | Nhiều key hết hạn cùng lúc | TTL cộng ngẫu nhiên |\n| Penetration | Hỏi liên tục key không tồn tại | Cache cả kết quả rỗng với TTL ngắn; Bloom filter |\n| Hot key | Một key nhận quá nhiều traffic | Cache thêm trong RAM của app; nhân bản key |\n\nTrước khi thêm cache, hãy hỏi: dữ liệu được phép cũ bao lâu, và ai xóa nó khi thay đổi?\n\n## Nguồn\n\n- [Azure: Cache-Aside pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside)\n- [Next.js: Self-hosting, phần caching](https://nextjs.org/docs/app/guides/self-hosting)\n- [System Design Primer](https://github.com/donnemartin/system-design-primer)\n"
   },
   {
    "id": "03-du-lieu",
    "title": "Dữ liệu",
    "minutes": 4,
    "concepts": [
     {
      "name": "PostgreSQL",
      "desc": "Lựa chọn mặc định cho database."
     },
     {
      "name": "Index",
      "desc": "Đọc nhanh hơn, ghi chậm hơn."
     },
     {
      "name": "Phân trang bằng cursor",
      "desc": "Tốc độ đều ở mọi trang, nhưng không nhảy trang được."
     },
     {
      "name": "Mức cô lập giao dịch",
      "desc": "Phần của ACID hay gây lỗi khi chạy song song."
     },
     {
      "name": "Replication",
      "desc": "Ghi vào bản chính, đọc từ bản sao."
     },
     {
      "name": "Sharding",
      "desc": "Chia dữ liệu theo khóa sang nhiều máy."
     },
     {
      "name": "CAP và PACELC",
      "desc": "Chọn nhất quán hay sẵn sàng khi mạng bị chia cắt."
     }
    ],
    "md": "## Chọn database\n\n| Loại | Mạnh ở | Ví dụ |\n|---|---|---|\n| Quan hệ | Giao dịch, ràng buộc, truy vấn linh hoạt | PostgreSQL, MySQL |\n| Tài liệu | Dữ liệu lồng nhau, đọc theo cả khối | MongoDB |\n| Key-value | Tra theo khóa rất nhanh | Redis, DynamoDB |\n| Wide-column | Ghi cực lớn, truy vấn biết trước | Cassandra |\n| Tìm kiếm | Full-text, xếp hạng | OpenSearch, Elasticsearch |\n| Object storage | File, ảnh, video | S3, R2 |\n\nMặc định chọn **PostgreSQL**. Nó có sẵn JSONB, full-text search và nhiều extension. Chỉ thêm loại khác khi đo được nhu cầu cụ thể.\n\n## Index\n\n- Index giúp đọc nhanh, đổi lại ghi chậm hơn và tốn chỗ.\n- Index nhiều cột `(user_id, created_at)` phục vụ tốt truy vấn lọc theo `user_id`, hoặc lọc `user_id` rồi sắp theo `created_at`. Nó thường không giúp truy vấn chỉ lọc `created_at`.\n- Kiểm tra bằng `EXPLAIN ANALYZE`, đừng đoán.\n- Lỗi **N+1**: lấy 50 bài rồi chạy 50 truy vấn lấy tác giả. Dùng `JOIN` hoặc `WHERE id = ANY(...)`.\n\n## Phân trang\n\n```sql\n-- Offset: càng sâu càng chậm, có thể trùng hoặc sót khi dữ liệu thay đổi\nSELECT * FROM notes WHERE user_id = $1\nORDER BY created_at DESC, id DESC LIMIT 20 OFFSET 100000;\n\n-- Cursor: nhanh đều nhau\nSELECT * FROM notes\nWHERE user_id = $1 AND (created_at, id) < ($2, $3)\nORDER BY created_at DESC, id DESC LIMIT 20;\n```\n\nCursor cần index `(user_id, created_at DESC, id DESC)`. Đổi lại, không nhảy thẳng tới trang 57 được.\n\n## Giao dịch và mức cô lập\n\nACID: Atomicity, Consistency, Isolation, Durability. Phần hay gây lỗi là Isolation:\n\n| Mức | Còn có thể gặp (trong PostgreSQL) |\n|---|---|\n| Read Committed (mặc định) | Hai lần đọc trong một giao dịch ra kết quả khác nhau |\n| Repeatable Read | Write skew |\n| Serializable | Không còn bất thường, nhưng phải sẵn sàng retry khi giao dịch bị hủy |\n\nLỗi điển hình là đọc số dư, tính ở app, rồi ghi lại. Hai request song song sẽ ghi đè nhau. Để DB làm trong một câu lệnh:\n\n```sql\nUPDATE accounts SET balance = balance - 100\nWHERE id = $1 AND balance >= 100;\n```\n\nKiểm tra số dòng bị ảnh hưởng; bằng 0 nghĩa là không đủ tiền.\n\n## Replication\n\n- **Một bản chính, nhiều bản sao**: ghi vào bản chính, đọc từ bản sao. Phổ biến nhất.\n- **Đồng bộ**: không mất dữ liệu đã xác nhận khi bản chính chết, ghi chậm hơn.\n- **Bất đồng bộ**: ghi nhanh, có thể mất vài giao dịch cuối khi failover.\n\nBản sao bất đồng bộ có độ trễ. Người dùng vừa lưu xong tải lại không thấy dữ liệu của mình là vì đọc từ bản sao. Cách xử lý: đọc từ bản chính trong ít giây sau khi người đó ghi.\n\n## Sharding\n\nChia dữ liệu theo khóa sang nhiều máy khi một máy không còn đủ cho việc **ghi** hoặc dung lượng.\n\n- Chọn khóa phân bố đều và có mặt trong hầu hết truy vấn, ví dụ `tenant_id`.\n- Khóa xấu tạo hot shard: chia theo ngày thì mọi lượt ghi hôm nay dồn vào một máy.\n- Cái giá: truy vấn, giao dịch và ràng buộc unique qua nhiều shard đều khó.\n- Consistent hashing giảm lượng dữ liệu phải di chuyển khi thêm máy.\n\nĐây là bước gần cuối. Tối ưu truy vấn, tăng cỡ máy, thêm replica, partition bảng trước.\n\n## CAP và PACELC\n\n**CAP** hay bị hiểu là \"chọn 2 trong 3\". Nói đúng hơn: khi mạng **bị chia cắt**, hệ phân tán phải chọn hoặc nhất quán (từ chối một số request) hoặc sẵn sàng (trả lời nhưng có thể cũ).\n\n**PACELC** bổ sung: khi **không** chia cắt, vẫn phải chọn giữa độ trễ và nhất quán.\n\nQuyết định theo từng tính năng, không phải cho cả hệ thống:\n\n| Tính năng | Nên ưu tiên |\n|---|---|\n| Thanh toán, tồn kho lúc đặt hàng | Nhất quán |\n| Số lượt thích, bảng tin | Sẵn sàng, độ trễ thấp |\n\n## Nguồn\n\n- [PostgreSQL: High Availability, Replication](https://www.postgresql.org/docs/current/high-availability.html)\n- [PostgreSQL: Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html)\n- [PostgreSQL: Multicolumn Indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html)\n- [Abadi: Consistency Tradeoffs (PACELC)](https://www.cs.umd.edu/~abadi/papers/abadi-pacelc.pdf)\n"
   },
   {
    "id": "04-do-tin-cay-va-bat-dong-bo",
    "title": "Độ tin cậy và xử lý bất đồng bộ",
    "minutes": 4,
    "concepts": [
     {
      "name": "Timeout và retry",
      "desc": "Chỉ retry lỗi tạm thời, có giới hạn số lần."
     },
     {
      "name": "Idempotency",
      "desc": "Gọi một hay nhiều lần đều cho cùng kết quả."
     },
     {
      "name": "Circuit breaker",
      "desc": "Ngừng gọi dịch vụ đang hỏng một lúc."
     },
     {
      "name": "Hàng đợi",
      "desc": "Đưa việc chậm ra khỏi request."
     },
     {
      "name": "Dead-letter queue",
      "desc": "Nơi giữ message lỗi nhiều lần."
     },
     {
      "name": "Transactional outbox",
      "desc": "Ghi dữ liệu và message trong cùng giao dịch."
     },
     {
      "name": "Saga",
      "desc": "Giao dịch qua nhiều dịch vụ, mỗi bước có thao tác bù."
     }
    ],
    "md": "Trong hệ phân tán, mọi lời gọi mạng đều có thể chậm, lỗi, hoặc **thành công mà bạn không nhận được trả lời**. Thiết kế với giả định đó.\n\n## Timeout, retry, backoff\n\n- **Luôn đặt timeout.** Không có timeout, một dịch vụ chậm sẽ giữ hết kết nối của bạn.\n- **Chỉ retry lỗi tạm thời** (mất mạng, 429, 503) và **thao tác idempotent**.\n- **Backoff tăng dần kèm jitter** để các client không cùng thử lại một lúc.\n- **Giới hạn số lần**, và chỉ retry ở một tầng. Ba tầng, mỗi tầng gọi 3 lần, thành 27 lần gọi xuống dưới cùng.\n\n```js\nconst sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));\n\nexport async function getWithRetry(url, { attempts = 3, timeoutMs = 2000, baseMs = 200 } = {}) {\n  for (let i = 0; ; i++) {\n    let res, error;\n    try {\n      res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });\n    } catch (e) {\n      error = e;\n    }\n    const retryable = error || [429, 502, 503, 504].includes(res.status);\n    if (!retryable) return res;\n    if (i === attempts - 1) {\n      if (error) throw error;\n      return res;\n    }\n    await res?.body?.cancel();\n    await sleep(Math.random() * baseMs * 2 ** i);\n  }\n}\n```\n\nHàm này chỉ dành cho `GET`. Nếu server trả header `Retry-After` thì nên tôn trọng nó.\n\n## Idempotency\n\nGọi một lần hay nhiều lần đều cho cùng kết quả. `GET`, `PUT`, `DELETE` theo chuẩn HTTP là idempotent; `POST` thì không.\n\nVới `POST` quan trọng như thanh toán, client gửi một khóa duy nhất cho mỗi *ý định*, giữ nguyên khi retry:\n\n```http\nPOST /v1/payments\nIdempotency-Key: 5f0c7c1e-9a55-4f0e-9d3c-0e6f7f0f2c11\n```\n\nServer lưu khóa kèm kết quả, với ràng buộc unique trên `(user_id, key)`, trong cùng giao dịch với thao tác chính. Gặp lại khóa thì trả kết quả cũ. Cùng khóa nhưng nội dung khác thì báo lỗi.\n\n## Circuit breaker và các mẫu chống lỗi dây chuyền\n\n```mermaid\nstateDiagram-v2\n  [*] --> Closed\n  Closed --> Open: lỗi vượt ngưỡng\n  Open --> HalfOpen: hết thời gian chờ\n  HalfOpen --> Closed: gọi thử thành công\n  HalfOpen --> Open: gọi thử thất bại\n```\n\n| Mẫu | Ý tưởng |\n|---|---|\n| Circuit breaker | Dịch vụ kia đang hỏng thì ngừng gọi một lúc, báo lỗi ngay |\n| Bulkhead | Chia riêng tài nguyên cho từng phụ thuộc, một chỗ nghẽn không kéo cả hệ thống |\n| Load shedding | Quá tải thì từ chối sớm một phần (503) để phần còn lại chạy tốt |\n| Graceful degradation | Phần gợi ý lỗi thì ẩn đi, trang vẫn chạy |\n\n## Hàng đợi\n\nĐưa việc chậm hoặc không cần trả lời ngay ra khỏi request: gửi email, xử lý ảnh, gọi webhook.\n\n| | Queue (SQS, RabbitMQ) | Log/stream (Kafka) |\n|---|---|---|\n| Message sau khi xử lý | Bị xóa | Giữ theo thời hạn, đọc lại được |\n| Hợp với | Giao việc cho worker | Nhiều hệ thống cùng đọc một dòng sự kiện |\n\nCác điểm bắt buộc:\n\n- Phần lớn hệ thống giao **ít nhất một lần**, nên consumer phải idempotent.\n- Có **dead-letter queue** cho message lỗi nhiều lần, và cảnh báo khi nó có message.\n- Theo dõi tuổi của message cũ nhất. Nó tăng đều nghĩa là worker không theo kịp.\n- Dự án nhỏ dùng bảng job trong Postgres với `FOR UPDATE SKIP LOCKED` là đủ, chưa cần thêm hệ thống mới.\n\n## Transactional outbox\n\nVấn đề: lưu đơn hàng vào DB xong thì tiến trình chết trước khi gửi message. Hai hệ thống lệch nhau.\n\nGiải pháp: ghi đơn hàng và message vào bảng `outbox` trong **cùng giao dịch**. Một tiến trình khác đọc `outbox` rồi gửi đi. Message có thể gửi trùng, nên consumer vẫn phải idempotent.\n\n## Saga\n\nGiao dịch trải qua nhiều dịch vụ: chia thành các bước, mỗi bước có thao tác bù. Trừ kho xong mà thanh toán lỗi thì chạy bước hoàn kho. Phức tạp, chỉ dùng khi thật sự đã tách dịch vụ.\n\n## Uptime khi nối nhiều thành phần\n\nNếu request cần cả ba dịch vụ và mỗi dịch vụ có uptime 99,9% độc lập nhau: 0,999³ ≈ 99,7%. Thêm phụ thuộc bắt buộc là giảm uptime.\n\n## Nguồn\n\n- [AWS Builders' Library: Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)\n- [Azure: Circuit Breaker pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker)\n- [Azure: Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns/)\n- [Google SRE: Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/)\n- [Stripe: Idempotent requests](https://docs.stripe.com/api/idempotent_requests)\n- [Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html), [Saga](https://microservices.io/patterns/data/saga.html)\n"
   },
   {
    "id": "05-bai-tap-mau",
    "title": "Bài tập mẫu",
    "minutes": 4,
    "concepts": [
     {
      "name": "Bài tập: rút gọn link",
      "desc": "Trọng tâm là luồng đọc và cache."
     },
     {
      "name": "Optimistic locking",
      "desc": "Dùng cột version khi hai người cùng sửa."
     },
     {
      "name": "Bài tập: gửi thông báo",
      "desc": "Mỗi kênh một hàng đợi riêng."
     }
    ],
    "md": "Hãy tự làm 20–30 phút theo [sáu bước](01-quy-trinh-thiet-ke.md) trước khi đọc lời giải. Mỗi lời giải là một phương án hợp lý, không phải đáp án duy nhất.\n\n## Bài 1: Rút gọn link\n\n**Yêu cầu:** tạo link ngắn, chuyển hướng, đếm lượt bấm. 10 triệu link mới mỗi tháng, đọc gấp 100 lần ghi.\n\n**Ước lượng:** ghi khoảng 4 req/s, đọc khoảng 400 req/s, cao điểm vài nghìn. Mỗi link 500 byte: khoảng 60 GB mỗi năm. Một DB là đủ; trọng tâm là cache.\n\n**Sinh mã ngắn:**\n\n| Cách | Ưu | Nhược |\n|---|---|---|\n| Hash URL rồi cắt ngắn | Không cần bộ đếm | Trùng, phải xử lý va chạm |\n| Số tăng dần đổi sang base62 | Ngắn, không trùng | Đoán được link kế tiếp |\n| 7 ký tự base62 ngẫu nhiên, có ràng buộc unique | Khó đoán, đơn giản | Hiếm khi phải sinh lại |\n\nChọn cách ngẫu nhiên: 62⁷ ≈ 3,5 nghìn tỷ khả năng. Phải dùng bộ sinh ngẫu nhiên an toàn, không dùng `Math.random()`.\n\n**Luồng đọc:** CDN hoặc Redis → DB → trả `302`. Dùng `301` thì trình duyệt nhớ luôn, không đếm được các lần sau và không đổi đích được.\n\n**Đếm lượt bấm:** đẩy sự kiện vào hàng đợi, worker cộng dồn theo lô. Không ghi DB trong luồng chuyển hướng.\n\n**Bảo mật:** chỉ cho phép `http` và `https`, rate limit việc tạo, kiểm tra danh sách link lừa đảo.\n\n## Bài 2: Mở rộng app ghi chú\n\n**Yêu cầu:** từ app chạy một máy lên 100.000 người dùng mỗi ngày, có đăng nhập, chia sẻ, tìm kiếm.\n\n| Giai đoạn | Kiến trúc | Vì sao |\n|---|---|---|\n| Học tập | Mảng trong RAM | Nhanh để thử, mất khi restart |\n| Có người dùng thật | Next.js + Postgres được quản lý | Dữ liệu bền, có backup |\n| Vài nghìn người dùng mỗi ngày | Thêm CDN, giám sát, hàng đợi email | Trải nghiệm và vận hành |\n| 100.000 người dùng mỗi ngày | 2–4 bản app, Redis dùng chung, replica đọc | Chịu lỗi, giảm tải DB |\n\n**Mô hình dữ liệu:**\n\n```sql\nCREATE TABLE notes (\n  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),\n  owner_id    uuid NOT NULL REFERENCES users(id),\n  title       text NOT NULL CHECK (length(title) BETWEEN 1 AND 200),\n  content     text NOT NULL DEFAULT '',\n  version     int  NOT NULL DEFAULT 1,\n  created_at  timestamptz NOT NULL DEFAULT now(),\n  updated_at  timestamptz NOT NULL DEFAULT now()\n);\nCREATE INDEX notes_owner_created ON notes (owner_id, created_at DESC, id DESC);\n\nCREATE TABLE note_shares (\n  note_id  uuid NOT NULL REFERENCES notes(id) ON DELETE CASCADE,\n  user_id  uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,\n  role     text NOT NULL CHECK (role IN ('viewer', 'editor')),\n  PRIMARY KEY (note_id, user_id)\n);\n```\n\n**Hai người cùng sửa:** dùng optimistic locking. `UPDATE ... SET version = version + 1 WHERE id = $1 AND version = $2`. Không có dòng nào đổi thì trả `409` và cho người dùng xem bản mới. Muốn cùng gõ thời gian thực thì mới cần CRDT hoặc OT, phức tạp hơn nhiều.\n\n**Tìm kiếm:** bắt đầu bằng full-text của Postgres. Tiếng Việt cần thêm bước bỏ dấu (extension `unaccent`).\n\n## Bài 3: Gửi thông báo\n\n**Yêu cầu:** gửi email, push, SMS; không gửi trùng; tôn trọng tùy chọn của người dùng.\n\n```mermaid\nflowchart LR\n  S[Dịch vụ nghiệp vụ] --> O[(Outbox)]\n  O --> Q[[Hàng đợi]]\n  Q --> D[Lọc theo tùy chọn, chống trùng]\n  D --> E[[Email]] --> EP[Nhà cung cấp email]\n  D --> P[[Push]] --> PP[APNs / FCM]\n  D --> M[[SMS]] --> MP[Nhà cung cấp SMS]\n```\n\n- Mỗi kênh một hàng đợi riêng, để SMS nghẽn không kéo chậm email.\n- Chống trùng bằng khóa unique `(event_id, user_id, channel)`. Tuyệt đối không trùng là không thể: gửi xong mà chết trước khi ghi nhận thì sẽ gửi lại. Dùng idempotency key của nhà cung cấp nếu có.\n- Tách hàng đợi ưu tiên: mã OTP không phải chờ sau 1 triệu email quảng cáo.\n- Retry với backoff, lỗi mãi thì vào dead-letter queue.\n\n## Tự kiểm tra thiết kế\n\n- [ ] Yêu cầu và con số được ghi ra\n- [ ] Biết từng thành phần chết thì chuyện gì xảy ra\n- [ ] Mọi lời gọi mạng có timeout\n- [ ] Retry chỉ dùng cho thao tác idempotent\n- [ ] Biết dữ liệu nào được phép cũ, và cũ bao lâu\n- [ ] Biết nút thắt đầu tiên khi tải tăng 10 lần\n- [ ] Phân quyền nằm trong thiết kế, không để làm sau\n- [ ] Không có thành phần nào mà bạn không giải thích được lý do\n"
   },
   {
    "id": "06-san-sang-va-nhat-quan",
    "title": "Hiệu năng, sẵn sàng và nhất quán",
    "minutes": 2,
    "concepts": [
     {
      "name": "Latency và throughput",
      "desc": "Thời gian một việc và số việc mỗi đơn vị thời gian."
     },
     {
      "name": "Mức nhất quán",
      "desc": "Yếu, cuối cùng, mạnh."
     },
     {
      "name": "Failover",
      "desc": "Máy dự phòng tiếp quản khi máy chính chết."
     },
     {
      "name": "Nối tiếp và song song",
      "desc": "Cách ghép ảnh hưởng tới độ sẵn sàng."
     }
    ],
    "md": "## Hiệu năng khác khả năng mở rộng\n\n- **Vấn đề hiệu năng**: hệ thống chậm ngay cả khi chỉ có một người dùng.\n- **Vấn đề mở rộng**: một người dùng thì nhanh, đông người thì chậm.\n\nHệ thống mở rộng được khi thêm tài nguyên thì sức phục vụ tăng tương ứng.\n\n## Độ trễ và thông lượng\n\n- **Latency**: thời gian để xong một việc.\n- **Throughput**: số việc xong trong một đơn vị thời gian.\n\nMục tiêu thường gặp là thông lượng cao nhất trong khi độ trễ vẫn chấp nhận được. Gom lô làm tăng thông lượng nhưng từng việc phải chờ lâu hơn.\n\n## Ba mức nhất quán\n\n| Mức | Sau khi ghi, lần đọc sau | Ví dụ |\n|---|---|---|\n| Yếu | Có thể thấy, có thể không | Gọi video, game thời gian thực |\n| Cuối cùng | Sẽ thấy, sau một lúc | DNS, email |\n| Mạnh | Thấy ngay | Database quan hệ, hệ thống file |\n\n## Chuyển đổi dự phòng (failover)\n\n- **Active-passive**: một máy phục vụ, một máy chờ. Máy chờ theo dõi nhịp tim (heartbeat); mất nhịp thì tiếp quản địa chỉ. Máy chờ đang bật sẵn thì gián đoạn ngắn hơn máy phải khởi động.\n- **Active-active**: cả hai cùng phục vụ và chia tải. Phía gọi, DNS hoặc load balancer phải biết cả hai.\n\nCái giá: thêm máy, thêm phức tạp, và có thể mất dữ liệu chưa kịp sao chép khi máy chính chết.\n\n## Sẵn sàng tính bằng số 9\n\n| Mức | Ngừng tối đa mỗi năm | Mỗi tháng |\n|---|---|---|\n| 99,9% | khoảng 8 giờ 46 phút | khoảng 44 phút |\n| 99,99% | khoảng 53 phút | khoảng 4 phút 23 giây |\n\n## Nối tiếp và song song\n\n- **Nối tiếp** (cần cả hai): nhân các tỷ lệ. 99,9% × 99,9% ≈ **99,8%**.\n- **Song song** (cần một trong hai): 1 − (0,1% × 0,1%) = **99,9999%**.\n\nCông thức song song giả định hai máy hỏng độc lập. Cùng nguồn điện, cùng vùng hoặc cùng bản code lỗi thì thực tế thấp hơn nhiều.\n\n## CAP nhắc lại\n\nPrimer phát biểu CAP là chọn hai trong ba. Cách hiểu chính xác hơn nằm ở [bài Dữ liệu](03-du-lieu.md): khi mạng chia cắt thì phải chọn **CP** (báo lỗi để giữ đúng) hoặc **AP** (vẫn trả lời, có thể cũ).\n\n## Nguồn\n\nTổng hợp và viết lại từ [The System Design Primer](https://github.com/donnemartin/system-design-primer) của Donne Martin, giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Nội dung đã được tóm lược, dịch và bổ sung ghi chú.\n"
   },
   {
    "id": "07-dns-cdn-proxy",
    "title": "DNS, CDN, reverse proxy và tầng ứng dụng",
    "minutes": 2,
    "concepts": [
     {
      "name": "DNS",
      "desc": "Đổi tên miền thành địa chỉ IP, cache theo TTL."
     },
     {
      "name": "Push và Pull CDN",
      "desc": "Bạn đẩy file lên, hoặc CDN tự kéo."
     },
     {
      "name": "Reverse proxy",
      "desc": "Mặt tiền đứng trước server."
     },
     {
      "name": "Service discovery",
      "desc": "Giúp các dịch vụ tìm thấy nhau."
     }
    ],
    "md": "## DNS\n\nDNS đổi tên miền thành địa chỉ IP. Kết quả được cache ở trình duyệt, hệ điều hành và máy chủ DNS trung gian theo **TTL**, nên đổi bản ghi không có hiệu lực ngay.\n\n| Bản ghi | Ý nghĩa |\n|---|---|\n| A | Tên trỏ tới địa chỉ IPv4 |\n| AAAA | Tên trỏ tới địa chỉ IPv6 |\n| CNAME | Tên trỏ tới một tên khác |\n| NS | Máy chủ DNS quản lý tên miền |\n| MX | Máy chủ nhận email |\n\nDịch vụ DNS có thể định tuyến theo trọng số, theo độ trễ hoặc theo vị trí địa lý.\n\n## CDN: đẩy hay kéo\n\n| | Push CDN | Pull CDN |\n|---|---|---|\n| Ai đưa file lên | Bạn tải lên khi file đổi | CDN tự lấy khi có người hỏi lần đầu |\n| Ưu | Kiểm soát được, ít lưu lượng về máy gốc | Ít việc phải làm, chỉ giữ file được dùng |\n| Nhược | Tốn chỗ, phải tự quản | Lượt đầu chậm; hết TTL có thể kéo lại file không đổi |\n| Hợp với | Ít traffic, nội dung ít đổi | Traffic lớn |\n\n## Reverse proxy và load balancer\n\n**Reverse proxy** đứng trước server, là mặt tiền duy nhất mà client thấy. Nó che giấu máy phía sau, kết thúc TLS, nén, cache và phục vụ file tĩnh.\n\n| | Reverse proxy | Load balancer |\n|---|---|---|\n| Có ích khi | Chỉ một server cũng đáng dùng | Có nhiều server cùng việc |\n| Việc chính | Bảo vệ, cache, nén, TLS | Chia tải, loại máy hỏng |\n\nnginx và HAProxy làm được cả hai. Một proxy đơn lẻ vẫn là điểm hỏng duy nhất.\n\n## Tầng ứng dụng và service discovery\n\nTách tầng web khỏi tầng ứng dụng để mở rộng và cấu hình riêng. Khi có nhiều dịch vụ nhỏ, chúng cần tìm nhau: **service discovery** (Consul, etcd, ZooKeeper, hoặc DNS của Kubernetes) giữ danh sách tên, địa chỉ, cổng và kiểm tra sức khỏe.\n\nChỉ tách dịch vụ khi có lý do cụ thể, vì vận hành phức tạp hơn nhiều.\n\n## Nguồn\n\nTổng hợp và viết lại từ [The System Design Primer](https://github.com/donnemartin/system-design-primer) của Donne Martin, giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Nội dung đã được tóm lược, dịch và bổ sung ghi chú.\n"
   },
   {
    "id": "08-mo-rong-database",
    "title": "Mở rộng database",
    "minutes": 2,
    "concepts": [
     {
      "name": "Federation",
      "desc": "Chia database theo chức năng."
     },
     {
      "name": "Denormalization",
      "desc": "Chép thừa dữ liệu để đọc nhanh."
     },
     {
      "name": "Bốn loại NoSQL",
      "desc": "Key-value, document, wide column, graph."
     }
    ],
    "md": "## Các cách mở rộng database quan hệ\n\n| Cách | Ý tưởng | Cái giá |\n|---|---|---|\n| Primary-replica | Ghi một nơi, đọc nhiều nơi | Bản sao trễ; phải đưa bản sao lên khi máy chính chết |\n| Primary-primary | Hai máy cùng nhận ghi | Xử lý xung đột, hoặc ghi chậm vì phải đồng bộ |\n| Federation | Chia database theo chức năng | Join giữa các database khó |\n| Sharding | Chia dữ liệu một bảng theo khóa | Truy vấn qua nhiều shard phức tạp, dễ lệch tải |\n| Denormalization | Chép thừa dữ liệu để đọc nhanh | Phải giữ các bản chép khớp nhau |\n\nTài liệu gốc dùng từ master/slave; nay thường gọi là primary/replica.\n\n## Federation\n\nThay một database khổng lồ bằng ba database: người dùng, sản phẩm, diễn đàn. Mỗi cái nhỏ hơn, ít tải hơn và ghi song song được.\n\n## Denormalization\n\nKhi đọc nhiều hơn ghi rất xa (100:1 trở lên), lưu sẵn kết quả join, ví dụ cột `author_name` trong bảng bài viết, hoặc dùng materialized view.\n\n## Tối ưu SQL\n\nĐo trước, sửa sau: bật slow query log, chạy thử tải, đọc `EXPLAIN`.\n\n- Đánh index cho cột hay dùng ở `WHERE`, `JOIN`, `ORDER BY`.\n- Dùng `DECIMAL` cho tiền, đặt `NOT NULL` khi được.\n- Không nhét file lớn vào database; lưu đường dẫn tới object storage.\n- Tách phần nóng của bảng ra riêng để nằm gọn trong bộ nhớ.\n\nVài mẹo trong tài liệu gốc riêng cho MySQL đời cũ, ví dụ chỉnh query cache: MySQL 8.0 đã bỏ tính năng này.\n\n## Bốn loại NoSQL\n\n| Loại | Hình dung | Ví dụ |\n|---|---|---|\n| Key-value | Bảng băm | Redis, DynamoDB |\n| Document | Khóa trỏ tới tài liệu JSON | MongoDB |\n| Wide column | Bảng băm lồng nhau, sắp theo khóa | Cassandra, HBase, Bigtable |\n| Graph | Đỉnh và cạnh | Neo4j |\n\nNoSQL thường theo **BASE**: cơ bản là sẵn sàng, trạng thái có thể đổi dần, nhất quán cuối cùng.\n\n## SQL hay NoSQL\n\n- **SQL**: dữ liệu có cấu trúc, nhiều quan hệ, cần join và giao dịch.\n- **NoSQL**: schema linh hoạt, không cần join phức tạp, lượng ghi hoặc dung lượng rất lớn. Ví dụ: log click, bảng xếp hạng, giỏ hàng tạm.\n\n## Nguồn\n\nTổng hợp và viết lại từ [The System Design Primer](https://github.com/donnemartin/system-design-primer) của Donne Martin, giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Nội dung đã được tóm lược, dịch và bổ sung ghi chú.\n"
   },
   {
    "id": "09-giao-tiep-va-qua-tai",
    "title": "Giao tiếp, chiến lược cache và quá tải",
    "minutes": 2,
    "concepts": [
     {
      "name": "TCP và UDP",
      "desc": "Đảm bảo đầy đủ, hoặc nhanh và chấp nhận mất."
     },
     {
      "name": "RPC và REST",
      "desc": "Xoay quanh hành động, hoặc tài nguyên."
     },
     {
      "name": "Back pressure",
      "desc": "Giới hạn hàng đợi khi quá tải."
     }
    ],
    "md": "## HTTP\n\n| Method | Dùng để | Idempotent | Safe |\n|---|---|---|---|\n| GET | Đọc | Có | Có |\n| POST | Tạo hoặc kích hoạt xử lý | Không | Không |\n| PUT | Tạo hoặc thay toàn bộ | Có | Không |\n| PATCH | Sửa một phần | Không | Không |\n| DELETE | Xóa | Có | Không |\n\n## TCP và UDP\n\n| | TCP | UDP |\n|---|---|---|\n| Kết nối | Bắt tay trước | Gửi luôn |\n| Đảm bảo | Đủ, đúng thứ tự, gửi lại khi mất | Không |\n| Dùng khi | Web, database, email | Gọi video, game, khi dữ liệu trễ còn tệ hơn mất |\n\nGiữ nhiều kết nối TCP tốn bộ nhớ, nên dùng **connection pool**.\n\n## RPC và REST\n\n| | RPC | REST |\n|---|---|---|\n| Xoay quanh | Hành động | Tài nguyên |\n| Ví dụ | `POST /resign` | `DELETE /persons/1234` |\n| Hợp với | Gọi nội bộ, cần hiệu năng (gRPC, Thrift) | API công khai |\n| Nhược | Client gắn chặt với server | Nhiều lượt gọi cho một màn hình |\n\n## Bốn chiến lược cập nhật cache\n\n| Chiến lược | Ai ghi database | Hợp khi |\n|---|---|---|\n| Cache-aside | Ứng dụng | Đa số trường hợp |\n| Write-through | Cache, ghi ngay | Cần cache luôn mới |\n| Write-behind | Cache, ghi sau | Ghi rất nhiều, chấp nhận rủi ro mất |\n| Refresh-ahead | Cache tự làm mới trước khi hết hạn | Đoán được key nào sắp được đọc |\n\nChi tiết cache-aside ở [bài Mở rộng và cache](02-mo-rong-va-cache.md).\n\n## Task queue và back pressure\n\n**Task queue** (ví dụ Celery) nhận việc, chạy, trả kết quả, có thể hẹn giờ.\n\nHàng đợi dài vô hạn thì tràn bộ nhớ và mọi việc đều chậm. **Back pressure**: giới hạn độ dài hàng đợi; đầy thì trả `503` để client thử lại sau với exponential backoff.\n\n## Bảo mật tối thiểu\n\nMã hóa khi truyền và khi lưu, kiểm tra mọi đầu vào, dùng truy vấn tham số, cấp quyền tối thiểu. Đầy đủ hơn xem bộ Bảo mật API.\n\n## Nguồn\n\nTổng hợp và viết lại từ [The System Design Primer](https://github.com/donnemartin/system-design-primer) của Donne Martin, giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Nội dung đã được tóm lược, dịch và bổ sung ghi chú.\n"
   },
   {
    "id": "10-con-so-va-bai-toan",
    "title": "Con số cần nhớ và bài toán kinh điển",
    "minutes": 3,
    "concepts": [
     {
      "name": "Bảng độ trễ",
      "desc": "Bậc độ lớn của các thao tác."
     },
     {
      "name": "Fan-out",
      "desc": "Chép sẵn lúc ghi, hoặc gom lúc đọc."
     },
     {
      "name": "LRU cache",
      "desc": "Đầy thì bỏ mục lâu không dùng."
     }
    ],
    "md": "## Lũy thừa của 2\n\n| Mũ | Xấp xỉ | Dung lượng |\n|---|---|---|\n| 10 | 1 nghìn | 1 KB |\n| 20 | 1 triệu | 1 MB |\n| 30 | 1 tỷ | 1 GB |\n| 40 | 1 nghìn tỷ | 1 TB |\n\n## Độ trễ (bậc độ lớn)\n\n| Thao tác | Thời gian |\n|---|---|\n| Đọc L1 cache | 0,5 ns |\n| Đọc RAM | 100 ns |\n| Đọc ngẫu nhiên 4 KB từ SSD | 150 µs |\n| Đi về trong cùng trung tâm dữ liệu | 500 µs |\n| Đọc liền 1 MB từ SSD | 1 ms |\n| Ổ cứng quay tìm vị trí | 10 ms |\n| Gói tin California → Hà Lan → California | 150 ms |\n\nĐây là số liệu cũ, phần cứng mới nhanh hơn. Giá trị của bảng là **tỷ lệ**: RAM nhanh hơn SSD rất xa, SSD hơn ổ quay rất xa, còn khoảng cách địa lý thì không tối ưu bằng code được.\n\n## Đổi số request\n\nMột tháng làm tròn 2,5 triệu giây. 1 req/s ≈ 2,5 triệu mỗi tháng; 400 req/s ≈ 1 tỷ mỗi tháng.\n\n## Bảng tin kiểu Twitter\n\n**Giả định:** 100 triệu người dùng hoạt động, 500 triệu bài mỗi ngày (khoảng 6.000 bài mỗi giây), đọc nhiều hơn ghi.\n\n| Cách dựng bảng tin | Lúc đăng | Lúc đọc |\n|---|---|---|\n| Fan-out khi ghi | Chép bài vào bảng tin của từng người theo dõi | Rất nhanh |\n| Fan-out khi đọc | Chỉ lưu bài | Phải gom từ mọi người đang theo dõi |\n\nNgười có hàng triệu người theo dõi làm fan-out khi ghi quá đắt. Cách lai: người thường thì chép sẵn, người nổi tiếng thì gộp vào lúc đọc.\n\n## Web crawler\n\n**Giả định:** 1 tỷ link cần thu thập, khoảng 1.600 trang mỗi giây.\n\nVòng lặp: lấy link ưu tiên cao nhất → kiểm tra đã thấy nội dung tương tự chưa → tải và lưu → đưa link mới vào hàng đợi → đẩy sang hàng đợi lập chỉ mục. Phải phát hiện vòng lặp bằng cách so chữ ký nội dung, và tôn trọng `robots.txt` cùng giới hạn tốc độ của từng trang.\n\n## Cache kết quả tìm kiếm\n\n**Giả định:** 10 tỷ lượt tìm mỗi tháng (khoảng 4.000 mỗi giây), bộ nhớ có hạn.\n\nDùng cache key-value với chính sách **LRU**: đầy thì bỏ mục lâu nhất không ai dùng. Chuẩn hóa câu tìm (chữ thường, bỏ khoảng trắng thừa) để tăng tỷ lệ trúng. Nhiều máy cache thì dùng consistent hashing.\n\nCác bài tiếp theo: [Pastebin và Mint](11-pastebin-va-mint.md), [mạng xã hội và xếp hạng](12-mang-xa-hoi-va-xep-hang.md), [mở rộng trên AWS](13-mo-rong-tren-aws.md).\n\n## Nguồn\n\nTổng hợp và viết lại từ [The System Design Primer](https://github.com/donnemartin/system-design-primer) của Donne Martin, giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Nội dung đã được tóm lược, dịch và bổ sung ghi chú.\n"
   },
   {
    "id": "11-pastebin-va-mint",
    "title": "Bài toán: Pastebin và Mint",
    "minutes": 2,
    "concepts": [
     {
      "name": "Base62",
      "desc": "Mã hóa dùng chữ và số, hợp cho URL."
     },
     {
      "name": "Object storage",
      "desc": "Nơi giữ nội dung file lớn."
     },
     {
      "name": "Phân loại giao dịch",
      "desc": "Bảng tra người bán ra danh mục."
     }
    ],
    "md": "## Pastebin (hoặc rút gọn link)\n\n**Yêu cầu:** dán một đoạn chữ, nhận một link; mở link thì đọc được. Có thể đặt hạn xóa, đếm lượt xem theo tháng. Không cần đăng nhập.\n\n**Ước lượng:** 10 triệu bài ghi và 100 triệu lượt đọc mỗi tháng, tức khoảng 4 ghi và 40 đọc mỗi giây. Mỗi bài cỡ 1,27 KB, sau 3 năm khoảng 450 GB và 360 triệu link.\n\n**Lưu gì ở đâu:** database quan hệ giữ link, hạn dùng và đường dẫn file; **object storage** giữ nội dung.\n\n**Sinh link:** lấy MD5 của địa chỉ IP cộng thời gian, mã hóa **Base62** (chữ và số, dùng được trong URL), cắt 7 ký tự. Có 62^7 khả năng, khoảng 3.500 tỷ. Trùng thì sinh lại.\n\n**Việc chạy nền:** đếm lượt xem bằng cách gom log (không cần tức thời); định kỳ quét và xóa bài hết hạn.\n\n## Mint (quản lý chi tiêu)\n\n**Yêu cầu:** nối tài khoản ngân hàng, lấy giao dịch mỗi ngày, tự phân loại, gợi ý ngân sách, báo khi sắp vượt.\n\n**Ước lượng:** 10 triệu người, 5 tỷ giao dịch mỗi tháng (khoảng 2.000 mỗi giây), khoảng 200 lượt đọc mỗi giây. Đây là hệ thống **ghi nhiều hơn đọc**, tỷ lệ 10:1.\n\n**Luồng:** yêu cầu lấy giao dịch được xếp vào hàng đợi → dịch vụ trích xuất lấy từ ngân hàng → lưu log thô vào object storage → phân loại → cộng chi tiêu theo tháng → báo người dùng.\n\nChỉ tự cập nhật cho người có hoạt động trong 30 ngày gần nhất.\n\n**Phân loại:** bảng tra người bán → danh mục cho khoảng 50.000 người bán, chỉ cỡ 12 MB nên để trong bộ nhớ. Người bán chưa có trong bảng thì dựa vào cách người dùng tự sửa nhiều nhất.\n\nDữ liệu ngân hàng rất nhạy cảm: cần mã hóa, và ưu tiên token do ngân hàng hoặc bên trung gian cấp thay vì lưu mật khẩu của người dùng.\n\n## Nguồn\n\nTổng hợp và viết lại từ [The System Design Primer](https://github.com/donnemartin/system-design-primer) của Donne Martin, giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Nội dung đã được tóm lược, dịch và bổ sung ghi chú; đoạn code viết lại bằng JavaScript.\n"
   },
   {
    "id": "12-mang-xa-hoi-va-xep-hang",
    "title": "Bài toán: mạng xã hội và xếp hạng bán hàng",
    "minutes": 2,
    "concepts": [
     {
      "name": "BFS",
      "desc": "Duyệt đồ thị theo từng lớp gần trước."
     },
     {
      "name": "MapReduce",
      "desc": "Chia việc tính toán lớn ra nhiều máy rồi gộp."
     }
    ],
    "md": "## Tìm đường ngắn nhất giữa hai người\n\n**Yêu cầu:** tìm một người và thấy chuỗi bạn bè ngắn nhất nối tới họ.\n\n**Ước lượng:** 100 triệu người, trung bình 50 bạn, tức 5 tỷ quan hệ; khoảng 400 lượt tìm mỗi giây. Đồ thị không vừa một máy.\n\n**Cách làm:** duyệt theo chiều rộng (**BFS**): xét bạn của mình trước, rồi bạn của bạn. Dữ liệu người dùng chia ra nhiều máy, một **dịch vụ tra cứu** cho biết ai nằm ở máy nào.\n\n```js\nfunction path(start, goal, friends) {\n  const seen = new Set([start]);\n  const queue = [[start]];\n  while (queue.length) {\n    const route = queue.shift();\n    const last = route.at(-1);\n    if (last === goal) return route;\n    for (const next of friends[last] ?? []) {\n      if (!seen.has(next)) {\n        seen.add(next);\n        queue.push([...route, next]);\n      }\n    }\n  }\n  return null;\n}\n```\n\n**Tối ưu:** gom các lần hỏi cùng một máy; tìm từ hai đầu cùng lúc; cache kết quả hay dùng; giới hạn số bước.\n\n## Xếp hạng bán chạy theo danh mục\n\n**Yêu cầu:** xem sản phẩm bán chạy nhất tuần qua trong từng danh mục, cập nhật mỗi giờ.\n\n**Ước lượng:** 10 triệu sản phẩm, 1.000 danh mục, 1 tỷ giao dịch mỗi tháng; đọc khoảng 40.000 lượt mỗi giây, gấp 100 lần ghi.\n\n**Cách làm:** không tính lúc người dùng hỏi. Ghi log bán hàng vào object storage, chạy **MapReduce** định kỳ: cộng số lượng theo (danh mục, sản phẩm), rồi sắp xếp. Kết quả ghi vào bảng `sales_rank` để API đọc thẳng, kèm cache.\n\n## Nguồn\n\nTổng hợp và viết lại từ [The System Design Primer](https://github.com/donnemartin/system-design-primer) của Donne Martin, giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Nội dung đã được tóm lược, dịch và bổ sung ghi chú; đoạn code viết lại bằng JavaScript.\n"
   },
   {
    "id": "13-mo-rong-tren-aws",
    "title": "Bài toán: từ một người dùng tới hàng triệu trên AWS",
    "minutes": 2,
    "concepts": [
     {
      "name": "Mở rộng theo điểm nghẽn",
      "desc": "Đo rồi mới sửa đúng chỗ."
     },
     {
      "name": "Autoscaling",
      "desc": "Tự thêm bớt máy theo tải."
     }
    ],
    "md": "Vòng lặp chung: **đo tải → tìm chỗ nghẽn → sửa đúng chỗ đó → đo lại**. Đừng dựng sẵn kiến trúc lớn khi chưa cần.\n\n**Đích:** 10 triệu người, 1 tỷ lượt ghi và 100 tỷ lượt đọc mỗi tháng (khoảng 400 ghi và 40.000 đọc mỗi giây).\n\n| Giai đoạn | Vấn đề | Thay đổi |\n|---|---|---|\n| Một máy | Mới có vài người | Một EC2 chạy cả web và MySQL, IP tĩnh, DNS, chỉ mở cổng cần thiết |\n| Tách ra | Một máy gánh quá nhiều | Database sang RDS, file tĩnh sang S3, đặt trong VPC |\n| Thêm máy | Web server nghẽn giờ cao điểm | Load balancer, nhiều web server ở nhiều vùng, database có máy dự phòng, CDN |\n| Cache và bản đọc | Database bị đọc quá nhiều | ElastiCache, read replica, đưa session ra ngoài để web server không giữ trạng thái |\n| Tự co giãn | Tải lên xuống theo giờ | Autoscaling, tự động hóa triển khai và giám sát |\n| Dữ liệu lớn | Database phình to | Dữ liệu cũ sang kho phân tích (Redshift), rồi federation, sharding, hàng đợi cho việc nặng |\n\nCách chia giai đoạn này áp dụng được cho nhà cung cấp khác; chỉ tên dịch vụ đổi.\n\n## Nguồn\n\nTổng hợp và viết lại từ [The System Design Primer](https://github.com/donnemartin/system-design-primer) của Donne Martin, giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Nội dung đã được tóm lược, dịch và bổ sung ghi chú; đoạn code viết lại bằng JavaScript.\n"
   },
   {
    "id": "14-oop-hashmap-lru-bai-do-xe",
    "title": "Thiết kế hướng đối tượng: hash map, LRU, bãi đỗ xe",
    "minutes": 2,
    "concepts": [
     {
      "name": "Hash map",
      "desc": "Hàm băm chọn ô, đụng độ thì nối chuỗi."
     },
     {
      "name": "Thiết kế hướng đối tượng",
      "desc": "Chia trách nhiệm cho các lớp."
     }
    ],
    "md": "Cách làm chung: chốt giả định → tìm các đối tượng → giao trách nhiệm cho từng lớp → viết phương thức.\n\n## Hash map\n\nMảng nhiều ô; **hàm băm** `key % size` chọn ô. Hai key rơi vào cùng ô (đụng độ) thì nối thành danh sách trong ô đó (**chaining**).\n\n```js\nclass HashTable {\n  constructor(size) { this.table = Array.from({ length: size }, () => []); }\n  bucket(key) { return this.table[key % this.table.length]; }\n  set(key, value) {\n    const item = this.bucket(key).find((i) => i.key === key);\n    if (item) item.value = value;\n    else this.bucket(key).push({ key, value });\n  }\n  get(key) { return this.bucket(key).find((i) => i.key === key)?.value; }\n}\n```\n\n## LRU cache\n\nCần hai cấu trúc: **bảng tra** để tìm nhanh và **danh sách liên kết đôi** để giữ thứ tự dùng. Cả đọc lẫn ghi đều O(1). Trong JavaScript, `Map` giữ thứ tự chèn nên viết gọn được:\n\n```js\nclass LRU {\n  constructor(max) { this.max = max; this.map = new Map(); }\n  get(key) {\n    if (!this.map.has(key)) return undefined;\n    const value = this.map.get(key);\n    this.set(key, value);\n    return value;\n  }\n  set(key, value) {\n    this.map.delete(key);\n    this.map.set(key, value);\n    if (this.map.size > this.max) this.map.delete(this.map.keys().next().value);\n  }\n}\n```\n\n## Bãi đỗ xe\n\n**Giả định:** xe máy, ô tô, xe buýt; nhiều tầng. Xe buýt cần 5 chỗ lớn liền nhau.\n\n| Xe | Đỗ được ở |\n|---|---|\n| Xe máy | Chỗ xe máy, chỗ nhỏ, chỗ lớn |\n| Ô tô | Chỗ nhỏ, chỗ lớn |\n| Xe buýt | 5 chỗ lớn liên tiếp |\n\n**Các lớp:** `Vehicle` (lớp cha của `Motorcycle`, `Car`, `Bus`) biết mình vừa chỗ nào; `ParkingSpot` giữ một xe; `Level` tìm chỗ trong một tầng; `ParkingLot` hỏi lần lượt từng tầng. Thêm loại xe mới chỉ cần thêm lớp con.\n\n## Nguồn\n\nTổng hợp và viết lại từ [The System Design Primer](https://github.com/donnemartin/system-design-primer) của Donne Martin, giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Nội dung đã được tóm lược, dịch và bổ sung ghi chú; đoạn code viết lại bằng JavaScript.\n"
   },
   {
    "id": "15-oop-tong-dai-bo-bai-chat",
    "title": "Thiết kế hướng đối tượng: tổng đài, bộ bài, ứng dụng chat",
    "minutes": 2,
    "concepts": [
     {
      "name": "Chuỗi trách nhiệm",
      "desc": "Cấp này không xử lý được thì chuyển cấp trên."
     },
     {
      "name": "Kế thừa lớp",
      "desc": "Luật riêng đặt ở lớp con."
     }
    ],
    "md": "## Tổng đài (call center)\n\n**Giả định:** ba cấp `Operator`, `Supervisor`, `Director`. Cuộc gọi vào operator trước; bận hoặc không xử lý được thì chuyển cấp trên. Không ai rảnh thì xếp hàng.\n\n**Các lớp:** `Employee` (lớp cha, có `takeCall`, `completeCall`, `escalateCall`), `Call` (mang cấp độ yêu cầu), `CallCenter` (phân cuộc gọi). Đây là mẫu **chuỗi trách nhiệm**: mỗi cấp xử lý được thì làm, không thì chuyển lên.\n\n## Bộ bài\n\n**Giả định:** 52 lá, 4 chất; làm bộ bài chung rồi mở rộng cho xì dách (blackjack).\n\n**Các lớp:** `Card`, `BlackJackCard` (kế thừa), `Hand`, `BlackJackHand`, `Deck`. Luật riêng nằm ở lớp con: át tính 1 hoặc 11, J Q K tính 10, điểm được chọn là mức cao nhất không quá 21.\n\n```js\nfunction score(values) { // át ghi là 1, J Q K ghi là 10\n  const sum = values.reduce((a, b) => a + b, 0);\n  return values.includes(1) && sum + 10 <= 21 ? sum + 10 : sum;\n}\n```\n\n## Ứng dụng chat\n\n**Phạm vi:** chỉ chữ; thêm bạn (gửi lời mời, chấp nhận, từ chối), chat riêng và chat nhóm. Chưa lo mở rộng.\n\n**Các lớp:** `UserService`, `User`, `Chat` (lớp cha của `PrivateChat` và `GroupChat`), `Message`, `AddRequest` cùng trạng thái của nó.\n\nLời mời kết bạn là một đối tượng riêng có trạng thái, không phải một cờ đúng sai. Nhờ vậy biết được đã từ chối hay còn đang chờ.\n\n## Nguồn\n\nTổng hợp và viết lại từ [The System Design Primer](https://github.com/donnemartin/system-design-primer) của Donne Martin, giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Nội dung đã được tóm lược, dịch và bổ sung ghi chú; đoạn code viết lại bằng JavaScript.\n"
   }
  ]
 },
 {
  "id": "03-bao-mat-api",
  "name": "Bảo mật API",
  "desc": "Các lỗ hổng hay gặp và cách phòng thủ, có ví dụ Next.js.",
  "lessons": [
   {
    "id": "01-owasp-api-top-10",
    "title": "OWASP API Security Top 10 (2023)",
    "minutes": 4,
    "concepts": [
     {
      "name": "OWASP API Top 10",
      "desc": "Danh sách rủi ro dành riêng cho API, bản 2023."
     },
     {
      "name": "BOLA",
      "desc": "Đổi ID là xem được dữ liệu người khác."
     },
     {
      "name": "Mass assignment",
      "desc": "Client gửi thêm trường và server lưu luôn."
     },
     {
      "name": "SSRF",
      "desc": "Server bị lừa gọi vào mạng nội bộ."
     }
    ],
    "md": "Tính đến 12/2026, bản 2023 vẫn là bản mới nhất của danh sách **dành riêng cho API**. Đừng nhầm với OWASP Top 10:2025 dành cho ứng dụng web nói chung (xem cuối bài).\n\nĐiểm đáng chú ý: ba trong năm mục đầu là lỗi **phân quyền**. Công cụ quét khó phát hiện vì request trông hoàn toàn hợp lệ.\n\n## API1: Broken Object Level Authorization (BOLA)\n\nĐổi ID trong URL là xem được dữ liệu người khác.\n\n```js\n// Sai: chỉ biết đã đăng nhập, không kiểm tra ghi chú của ai\nconst note = await db.query(\"SELECT * FROM notes WHERE id = $1\", [id]);\n\n// Đúng: quyền nằm ngay trong truy vấn\nconst note = await db.query(\n  \"SELECT id, title, content FROM notes WHERE id = $1 AND owner_id = $2\",\n  [id, user.id],\n);\n```\n\nTrả `404` thay vì `403` để không lộ rằng ID đó tồn tại. Dùng UUID giúp khó đoán hơn nhưng **không thay thế** kiểm tra quyền.\n\n## API2: Broken Authentication\n\nCho thử mật khẩu vô hạn, token không hết hạn, không kiểm tra chữ ký JWT, link đặt lại mật khẩu đoán được. Xem [bài 2](02-xac-thuc-va-phan-quyen.md).\n\n## API3: Broken Object Property Level Authorization\n\nHai dạng:\n\n- **Trả thừa**: trả cả object có `passwordHash`, `email`, rồi trông chờ frontend ẩn đi.\n- **Nhận thừa** (mass assignment): client gửi thêm `\"role\": \"admin\"` và server lưu luôn.\n\n```js\n// Sai\nawait db.users.update(user.id, await req.json());\n\n// Đúng: chỉ lấy trường được phép\nconst { displayName, bio } = ProfileSchema.parse(await req.json());\nawait db.users.update(user.id, { displayName, bio });\n```\n\n## API4: Unrestricted Resource Consumption\n\n`?limit=1000000`, upload 5 GB, gọi liên tục API gửi SMS khiến bạn trả tiền. Cần rate limit, giới hạn kích thước, phân trang có trần, timeout, và hạn mức chi tiêu ở nhà cung cấp.\n\n## API5: Broken Function Level Authorization\n\nNgười dùng thường gọi được `DELETE /admin/users/5` vì chỉ có giao diện ẩn nút. Mặc định từ chối, kiểm tra vai trò ở server cho từng thao tác.\n\n## API6: Unrestricted Access to Sensitive Business Flows\n\nTừng request đều hợp lệ nhưng bị lạm dụng tự động: bot gom hết vé, tạo hàng loạt tài khoản lấy khuyến mãi. Xác định luồng nào nhạy cảm, giới hạn theo người dùng, phát hiện hành vi bất thường, thêm bước xác minh.\n\n## API7: Server Side Request Forgery (SSRF)\n\nServer tải URL do người dùng đưa, kẻ tấn công trỏ vào mạng nội bộ hoặc địa chỉ metadata của cloud `169.254.169.254`.\n\n- Tốt nhất: chỉ cho phép danh sách host định sẵn.\n- Nếu buộc phải nhận URL bất kỳ: chỉ `https`; chặn mọi IP riêng, loopback, link-local (cả IPv6); kiểm tra IP **thực sự kết nối tới** để tránh DNS rebinding; không tự đi theo redirect; chạy ở mạng tách biệt.\n\n## API8: Security Misconfiguration\n\nLộ stack trace, CORS quá rộng, thiếu TLS, mật khẩu mặc định, chưa vá lỗi. Xem [bài 3](03-phong-thu.md).\n\n## API9: Improper Inventory Management\n\n`/v1` cũ không ai nhớ vẫn chạy, staging mở ra internet với dữ liệu thật. Duy trì danh sách API (OpenAPI), có ngày khai tử cho bản cũ.\n\n## API10: Unsafe Consumption of APIs\n\nTin dữ liệu từ API bên thứ ba hơn dữ liệu người dùng. Hãy kiểm tra dữ liệu nhận về, dùng TLS, đặt timeout, xác minh chữ ký webhook.\n\n## Cách tự kiểm tra lỗi phân quyền\n\nTạo hai tài khoản A và B, cùng một tài khoản thường và một admin:\n\n1. A tạo dữ liệu. Dùng phiên của B để xem, sửa, xóa. Phải thất bại hết.\n2. Bỏ hẳn cookie hoặc token rồi gọi lại. Phải nhận `401`.\n3. Dùng tài khoản thường gọi API admin. Phải thất bại.\n4. Thêm trường lạ (`role`, `ownerId`) vào body. Phải bị từ chối hoặc bỏ qua.\n\nViết những bước này thành test tự động để chạy trong CI. Chỉ thử trên hệ thống của bạn hoặc nơi bạn được cho phép.\n\n## OWASP Top 10:2025 (ứng dụng web)\n\nSo với bản 2021: **Software Supply Chain Failures** (A03) mở rộng mục về thư viện lỗi thời, **Mishandling of Exceptional Conditions** (A10) là mục mới, và SSRF được gộp vào **Broken Access Control** (A01, vẫn đứng đầu).\n\n## Nguồn\n\n- [OWASP API Security Top 10 2023](https://owasp.org/API-Security/editions/2023/en/0x11-t10/)\n- [OWASP Top 10:2025](https://owasp.org/Top10/2025/)\n- [OWASP: Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)\n- [OWASP: SSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html)\n"
   },
   {
    "id": "02-xac-thuc-va-phan-quyen",
    "title": "Xác thực và phân quyền",
    "minutes": 5,
    "concepts": [
     {
      "name": "Xác thực",
      "desc": "Bạn là ai? Thất bại trả 401."
     },
     {
      "name": "Phân quyền",
      "desc": "Bạn được làm gì? Mặc định từ chối."
     },
     {
      "name": "Argon2id",
      "desc": "Thuật toán băm mật khẩu được khuyến nghị."
     },
     {
      "name": "Session cookie",
      "desc": "Phù hợp cho web app của chính bạn."
     },
     {
      "name": "JWT",
      "desc": "Token có chữ ký, ai cầm cũng đọc được."
     },
     {
      "name": "OAuth + PKCE",
      "desc": "Luồng ủy quyền nên dùng, thay implicit grant."
     }
    ],
    "md": "- **Xác thực** (authentication): bạn là ai? Thất bại trả `401`.\n- **Phân quyền** (authorization): bạn được làm gì? Thất bại trả `403`, hoặc `404` nếu muốn giấu sự tồn tại.\n\n## Nên chọn gì\n\n| Tình huống | Gợi ý |\n|---|---|\n| Web app của chính bạn | Session trong cookie `HttpOnly` |\n| Đăng nhập bằng Google, GitHub | OpenID Connect, qua thư viện hoặc dịch vụ có uy tín |\n| Mobile app hoặc SPA gọi API riêng | OAuth authorization code + PKCE |\n| Server gọi server | OAuth client credentials, mTLS, hoặc danh tính workload của cloud |\n| Cho khách hàng gọi API của bạn | API key có phạm vi, thu hồi được |\n\nĐừng tự viết hệ thống xác thực cho production nếu có thể dùng giải pháp đã được kiểm chứng.\n\n## Mật khẩu\n\nTheo NIST SP 800-63B-4 và OWASP:\n\n- Tối thiểu **15 ký tự** nếu mật khẩu là yếu tố duy nhất; tối thiểu **8** nếu có MFA.\n- **Không** bắt có chữ hoa, số, ký tự đặc biệt. **Không** bắt đổi định kỳ, chỉ đổi khi có dấu hiệu lộ.\n- So với danh sách mật khẩu phổ biến hoặc đã lộ.\n- Cho phép dán, để dùng được trình quản lý mật khẩu.\n- Băm bằng **Argon2id** (tối thiểu 19 MiB bộ nhớ, 2 vòng, song song 1). Không dùng MD5 hay SHA-256 trần.\n- Báo lỗi chung \"Email hoặc mật khẩu không đúng\", không tiết lộ email nào tồn tại.\n\nTốt hơn nữa là hỗ trợ **passkey** (WebAuthn), vốn chống được phishing.\n\n## Session bằng cookie\n\n```http\nSet-Cookie: __Host-session=<ngẫu nhiên tối thiểu 128 bit>; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=604800\n```\n\n| Thuộc tính | Tác dụng |\n|---|---|\n| `HttpOnly` | JavaScript không đọc được, giảm hậu quả của XSS |\n| `Secure` | Chỉ gửi qua HTTPS |\n| `SameSite=Lax` | Giảm CSRF |\n| `__Host-` | Trình duyệt ép có `Secure`, `Path=/`, không `Domain` |\n\n- Tạo session ID mới sau khi đăng nhập để chống session fixation.\n- Lưu **hash** của session ID trong DB; DB lộ thì kẻ tấn công không dùng ngay được.\n- Đăng xuất phải xóa session ở server, không chỉ xóa cookie.\n\n## JWT\n\nJWT là token có chữ ký, **không mã hóa**: ai cầm cũng đọc được nội dung.\n\n| | Session | JWT |\n|---|---|---|\n| Kiểm tra | Tra DB hoặc Redis | Kiểm tra chữ ký, không cần DB |\n| Thu hồi ngay | Dễ | Khó, phải chờ hết hạn hoặc giữ danh sách chặn |\n| Hợp với | Web app | Nhiều dịch vụ cùng xác minh |\n\nKhi xác minh JWT (theo RFC 8725):\n\n- **Cố định thuật toán ở server.** Không tin trường `alg` trong token, từ chối `none`.\n- Kiểm tra `iss`, `aud`, `exp`.\n- Khóa HMAC phải là chuỗi ngẫu nhiên đủ dài, không phải mật khẩu tự nghĩ.\n- Access token ngắn hạn, ví dụ 5–15 phút.\n- Dùng thư viện như `jose`. `decode` chỉ giải mã, **không** xác minh.\n\n```js\nimport { jwtVerify } from \"jose\";\n\nconst { payload } = await jwtVerify(token, publicKey, {\n  algorithms: [\"ES256\"],\n  issuer: \"https://auth.example.com\",\n  audience: \"https://api.example.com\",\n});\n```\n\nKhông lưu token trong `localStorage`: một lỗi XSS là đọc được hết. Với web app, nên giữ token ở server (mẫu Backend for Frontend), trình duyệt chỉ giữ cookie session.\n\n## OAuth 2.0 theo khuyến nghị hiện hành\n\n[RFC 9700](https://www.rfc-editor.org/rfc/rfc9700.html) (1/2025) là tài liệu thực hành tốt nhất. OAuth 2.1, bản gộp các khuyến nghị này, vẫn là Internet-Draft tại 12/2026.\n\n```mermaid\nsequenceDiagram\n  participant U as Trình duyệt\n  participant A as App\n  participant S as Authorization server\n  U->>A: Bấm đăng nhập\n  A->>U: Chuyển hướng kèm state, code_challenge\n  U->>S: Đăng nhập, đồng ý\n  S->>U: Chuyển hướng về kèm code\n  U->>A: code, state\n  A->>S: code + code_verifier\n  S->>A: access token, refresh token\n```\n\n- Dùng **authorization code + PKCE** với `S256`.\n- **Không dùng implicit grant.** Không dùng password grant (ứng dụng thu mật khẩu của người dùng).\n- So khớp `redirect_uri` **chính xác từng ký tự**, không dùng wildcard.\n- Refresh token của public client phải được ràng buộc với client (ví dụ DPoP) hoặc **xoay vòng** mỗi lần dùng. Token cũ bị dùng lại thì thu hồi cả chuỗi.\n- Token có phạm vi và audience hẹp nhất có thể.\n\nOAuth dùng để *ủy quyền*. Muốn *đăng nhập*, dùng **OpenID Connect** và kiểm tra ID token.\n\n## Mô hình phân quyền\n\n| Mô hình | Quyết định dựa trên | Ví dụ |\n|---|---|---|\n| RBAC | Vai trò | `admin` được xóa người dùng |\n| ABAC | Thuộc tính | Cùng phòng ban và trong giờ làm |\n| ReBAC | Quan hệ | Là editor của thư mục chứa file |\n\nĐa số ứng dụng bắt đầu với RBAC cộng kiểm tra chủ sở hữu. Nguyên tắc chung:\n\n- Mặc định từ chối.\n- Kiểm tra ở server, mỗi request, gần dữ liệu nhất.\n- Gom logic vào một chỗ (ví dụ `canEditNote(user, note)`) để dễ test.\n\n## API key\n\n- Hiển thị một lần khi tạo, chỉ lưu hash trong DB.\n- Có tiền tố dễ nhận (`gc_live_…`) để công cụ quét secret phát hiện.\n- Có phạm vi, ngày hết hạn, lần dùng cuối, nút thu hồi.\n- Gửi qua header, không để trong URL vì URL nằm trong log.\n\n## Nguồn\n\n- [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html)\n- [OWASP: Password Storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html), [Session Management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)\n- [RFC 9700: OAuth 2.0 Security BCP](https://www.rfc-editor.org/rfc/rfc9700.html)\n- [RFC 8725: JWT BCP](https://www.rfc-editor.org/rfc/rfc8725.html)\n- [RFC 9449: DPoP](https://www.rfc-editor.org/rfc/rfc9449.html)\n- [OAuth 2.1 draft](https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/)\n"
   },
   {
    "id": "03-phong-thu",
    "title": "Các lớp phòng thủ",
    "minutes": 5,
    "concepts": [
     {
      "name": "Kiểm tra đầu vào",
      "desc": "Kiểm tra ở server, từ chối trường lạ."
     },
     {
      "name": "Chống injection",
      "desc": "Truy vấn dùng tham số, không ghép chuỗi."
     },
     {
      "name": "Rate limiting",
      "desc": "Giới hạn theo tài khoản và theo IP."
     },
     {
      "name": "CORS",
      "desc": "Nới lỏng same-origin, không phải lớp bảo vệ API."
     },
     {
      "name": "CSRF",
      "desc": "Lợi dụng việc trình duyệt tự gửi cookie."
     },
     {
      "name": "Quản lý secret",
      "desc": "Lộ thì thu hồi và thay khóa ngay."
     }
    ],
    "md": "Mỗi lớp giả định lớp khác có thể hỏng. Không lớp nào thay được kiểm tra quyền.\n\n## Kiểm tra đầu vào\n\n- Kiểm tra ở **server**. Kiểm tra ở frontend chỉ để người dùng thấy tiện.\n- Liệt kê cái được phép thay vì chặn cái xấu.\n- Kiểm tra kiểu, độ dài, khoảng giá trị, định dạng; từ chối trường lạ.\n\n```js\nimport { z } from \"zod\";\n\nexport const NoteInput = z.strictObject({\n  title: z.string().trim().min(1).max(200),\n  content: z.string().trim().max(20_000).default(\"\"),\n});\n```\n\n## Chống injection\n\n```js\n// Sai\ndb.query(`SELECT * FROM notes WHERE title = '${title}'`);\n\n// Đúng\ndb.query(\"SELECT * FROM notes WHERE title = $1\", [title]);\n```\n\nTên cột và chiều sắp xếp không truyền bằng tham số được, nên phải tra từ danh sách cho phép:\n\n```js\nconst SORTABLE = new Map([[\"title\", \"title\"], [\"newest\", \"created_at\"]]);\nconst column = SORTABLE.get(req.query.sort) ?? \"created_at\";\n```\n\nTương tự: không ghép chuỗi vào lệnh shell; NoSQL phải ép kiểu để `{\"$ne\": null}` không lọt vào truy vấn.\n\n**XSS**: React tự escape. Rủi ro nằm ở `dangerouslySetInnerHTML` và link `javascript:`. Cần hiển thị HTML của người dùng thì lọc bằng DOMPurify, và thêm Content Security Policy.\n\n## Rate limiting\n\n| Thuật toán | Đặc điểm |\n|---|---|\n| Fixed window | Đơn giản; có thể nhận gấp đôi ở ranh giới hai cửa sổ |\n| Sliding window | Mượt hơn, tốn hơn một chút |\n| Token bucket | Cho phép dồn ngắn hạn, phổ biến cho API |\n\nToken bucket tối giản:\n\n```js\nexport function createLimiter({ capacity, refillPerSec, now = Date.now }) {\n  const buckets = new Map();\n  return function take(key) {\n    const t = now();\n    const b = buckets.get(key) ?? { tokens: capacity, at: t };\n    b.tokens = Math.min(capacity, b.tokens + ((t - b.at) / 1000) * refillPerSec);\n    b.at = t;\n    buckets.set(key, b);\n    if (b.tokens < 1) {\n      return { ok: false, retryAfter: Math.ceil((1 - b.tokens) / refillPerSec) };\n    }\n    b.tokens -= 1;\n    return { ok: true, retryAfter: 0 };\n  };\n}\n```\n\nĐoạn này để hiểu nguyên lý. Nó chỉ đúng với một tiến trình và `Map` lớn dần theo số key. Production nên dùng Redis (thao tác nguyên tử), API gateway hoặc WAF.\n\n- Trả `429` kèm `Retry-After`.\n- Giới hạn theo **tài khoản** và theo **IP**. Đăng nhập cần giới hạn chặt hơn, theo cả hai.\n- Chỉ tin `X-Forwarded-For` khi nó do proxy của bạn đặt. Client tự gửi header này được.\n\n## CORS\n\nCORS **nới lỏng** chính sách same-origin của trình duyệt. Nó không phải lớp bảo vệ API: `curl` và server khác bỏ qua hoàn toàn.\n\n- Liệt kê origin cụ thể, so khớp chính xác. Không phản chiếu lại `Origin` bất kỳ cùng `Access-Control-Allow-Credentials: true`.\n- Kiểm tra kiểu `origin.endsWith(\"example.com\")` là sai, vì `evilexample.com` cũng qua.\n- Frontend và API cùng origin thì không cần bật CORS.\n\n## CSRF\n\nXảy ra khi trình duyệt tự gửi cookie. Cách chống:\n\n- Cookie `SameSite=Lax` hoặc `Strict`\n- Không thay đổi dữ liệu bằng `GET`\n- Kiểm tra header `Origin` hoặc dùng CSRF token cho thao tác thay đổi dữ liệu\n\nAPI chỉ nhận token qua header `Authorization` thì không bị CSRF kiểu cổ điển.\n\n## Header bảo mật\n\n```http\nStrict-Transport-Security: max-age=31536000; includeSubDomains\nContent-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'\nX-Content-Type-Options: nosniff\nReferrer-Policy: strict-origin-when-cross-origin\n```\n\n- Bật HSTS với `max-age` ngắn trước, chắc chắn mọi subdomain đều có HTTPS rồi mới tăng.\n- CSP trên là khung ban đầu. Next.js dùng script inline, nên thường cần nonce. Chạy thử bằng `Content-Security-Policy-Report-Only`.\n\n## Trả lỗi\n\nDùng định dạng chuẩn [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457.html) (thay cho RFC 7807), `Content-Type: application/problem+json`:\n\n```json\n{\n  \"type\": \"https://api.example.com/errors/validation\",\n  \"title\": \"Dữ liệu không hợp lệ\",\n  \"status\": 422,\n  \"detail\": \"Tiêu đề không được để trống\",\n  \"requestId\": \"9f1c\"\n}\n```\n\nKhông trả stack trace, câu SQL, đường dẫn file. Ghi chi tiết vào log, đưa `requestId` cho người dùng.\n\n## Quản lý secret\n\n- Không đưa vào Git, image, log, bundle frontend. `NEXT_PUBLIC_` là công khai.\n- Production dùng secret manager. Mỗi môi trường một bộ khác nhau.\n- Bật quét secret và push protection trên GitHub.\n- **Lỡ commit secret: thu hồi và thay khóa ngay.** Xóa khỏi lịch sử Git là chưa đủ, hãy coi như đã lộ.\n\n## Webhook\n\nXác minh chữ ký trên **body gốc**, trước khi parse JSON:\n\n```js\nimport { createHmac, timingSafeEqual } from \"node:crypto\";\n\nexport function verifySignature(rawBody, signatureHex, secret) {\n  const expected = createHmac(\"sha256\", secret).update(rawBody).digest();\n  const received = Buffer.from(signatureHex ?? \"\", \"hex\");\n  return received.length === expected.length && timingSafeEqual(received, expected);\n}\n```\n\nNgoài ra kiểm tra timestamp nằm trong nội dung được ký để chống gửi lại, và lưu ID sự kiện để không xử lý hai lần. Mỗi nhà cung cấp có định dạng chữ ký riêng, ưu tiên dùng SDK của họ.\n\n## Ghi log và phát hiện\n\nNên ghi: đăng nhập thành công và thất bại, bị từ chối quyền, đổi mật khẩu và quyền, thao tác admin, chạm rate limit. Không ghi mật khẩu, token, cookie.\n\nNên cảnh báo: đăng nhập thất bại tăng vọt, một tài khoản nhận nhiều `403`/`404` liên tiếp (dấu hiệu dò ID), dữ liệu tải ra tăng bất thường.\n\n## Nguồn\n\n- [OWASP: REST Security](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html), [CSRF Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html), [Secrets Management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)\n- [MDN: CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)\n- [RFC 9457: Problem Details](https://www.rfc-editor.org/rfc/rfc9457.html), [RFC 6585: mã 429](https://www.rfc-editor.org/rfc/rfc6585.html)\n"
   },
   {
    "id": "04-nextjs",
    "title": "Bảo mật trong Next.js",
    "minutes": 4,
    "concepts": [
     {
      "name": "Server Action",
      "desc": "Là API công khai, phải kiểm tra quyền bên trong."
     },
     {
      "name": "Data Access Layer",
      "desc": "Một module server kiểm tra quyền và trả dữ liệu tối thiểu."
     },
     {
      "name": "Next.js Proxy",
      "desc": "Dùng để chuyển hướng sớm, không phải lớp phân quyền duy nhất."
     }
    ],
    "md": "## Server Action là API công khai\n\nHàm có `\"use server\"` được gọi qua một request `POST`. Người khác có thể gọi trực tiếp, không cần qua giao diện. Tài liệu Next.js yêu cầu kiểm tra xác thực và phân quyền **bên trong từng action**.\n\nNext.js đã có sẵn: chỉ nhận `POST`, so `Origin` với `Host`, ID của action khó đoán. Những thứ đó không thay cho kiểm tra quyền.\n\n## Dùng Data Access Layer (DAL)\n\nMọi truy cập dữ liệu đi qua một module chỉ chạy ở server. Module này kiểm tra quyền và chỉ trả các trường cần thiết.\n\n```js\n// data/notes.js\nimport \"server-only\";\nimport { requireUser } from \"./auth\";\nimport { db } from \"./db\";\n\nexport async function getNote(id) {\n  const user = await requireUser();\n  const { rows } = await db.query(\n    \"SELECT id, title, content FROM notes WHERE id = $1 AND owner_id = $2\",\n    [id, user.id],\n  );\n  return rows[0] ?? null;\n}\n\nexport async function removeNote(id) {\n  const user = await requireUser();\n  const { rowCount } = await db.query(\n    \"DELETE FROM notes WHERE id = $1 AND owner_id = $2\",\n    [id, user.id],\n  );\n  return rowCount === 1;\n}\n```\n\n```js\n// app/actions.js\n\"use server\";\n\nimport { revalidatePath } from \"next/cache\";\nimport { redirect } from \"next/navigation\";\nimport { z } from \"zod\";\nimport { removeNote } from \"@/data/notes\";\n\nexport async function deleteNote(id) {\n  const parsed = z.uuid().safeParse(id);\n  if (!parsed.success) return { error: \"ID không hợp lệ\" };\n  if (!(await removeNote(parsed.data))) return { error: \"Không tìm thấy ghi chú\" };\n  revalidatePath(\"/\");\n  redirect(\"/\");\n}\n```\n\n`requireUser()` là hàm bạn viết: đọc cookie session, tra session trong DB, ném lỗi hoặc chuyển tới trang đăng nhập nếu không hợp lệ.\n\n## Đừng chỉ dựa vào Proxy\n\nTừ Next.js 16, `middleware` đổi tên thành `proxy`. Dùng nó để chuyển hướng sớm thì được, nhưng **không** làm lớp phân quyền duy nhất. Đã có nhiều lỗ hổng cho phép vượt qua lớp này, gần đây là CVE-2026-64642 (7/2026). Kiểm tra quyền trong DAL thì vẫn an toàn khi lớp ngoài bị vượt.\n\nLayout cũng không phải chỗ kiểm tra quyền đáng tin, vì layout không render lại mỗi lần chuyển trang.\n\n## Không gửi thừa dữ liệu xuống client\n\nMọi prop truyền từ Server Component sang Client Component đều nằm trong response, kể cả khi không hiển thị.\n\n```jsx\n// Sai: gửi cả passwordHash xuống trình duyệt\n<Profile user={user} />\n\n// Đúng\n<Profile user={{ name: user.name, avatarUrl: user.avatarUrl }} />\n```\n\nThêm `import \"server-only\"` vào module chứa secret hoặc truy vấn DB để build báo lỗi nếu bị import vào client.\n\n## Route Handler và Server Action\n\n| Dùng Server Action | Dùng Route Handler |\n|---|---|\n| Form và thao tác trong chính app | API cho mobile, bên thứ ba |\n| | Webhook |\n\nRoute Handler **không** tự kiểm tra `Origin` như Server Action. Nếu dùng cookie để xác thực thì phải tự chống CSRF.\n\n## Cập nhật bản vá\n\nBản phát hành bảo mật tháng 7/2026 vá nhiều lỗi mức cao (DoS, vượt proxy, SSRF). Bản đã vá: từ **16.2.11** với nhánh 16.2 và **15.5.21** với nhánh 15.5. Theo dõi [blog Next.js](https://nextjs.org/blog) và chạy `npm audit` trong CI.\n\n## Áp dụng vào app `ghi-chu`\n\nTrạng thái khi đọc code ngày 30/12/2026:\n\n| Hiện tại | Vấn đề | Hướng xử lý |\n|---|---|---|\n| `deleteNote` có `if (index === -1) notes.splice(index, 1)` | Điều kiện bị ngược: ID đúng thì không xóa, ID sai thì `splice(-1, 1)` xóa ghi chú cuối | Đổi thành `index !== -1` |\n| Chưa có đăng nhập | Ai vào cũng thêm, xóa được | Thêm xác thực và `owner_id` trước khi đưa lên mạng |\n| Dữ liệu ở `globalThis.notes` | Mất khi restart, sai khi chạy nhiều bản | Chuyển sang Postgres |\n| `title`, `content` không giới hạn độ dài | Có thể gửi nội dung rất lớn để chiếm RAM | Kiểm tra bằng schema |\n| ID là `Date.now()` | Dễ đoán, có thể trùng | `crypto.randomUUID()` |\n\nVới app học tập chạy ở máy cá nhân, chỉ dòng đầu là lỗi cần sửa ngay. Các dòng còn lại cần xong trước khi deploy công khai.\n\n## Nguồn\n\n- [Next.js: Data Security](https://nextjs.org/docs/app/guides/data-security)\n- [Next.js: Authentication](https://nextjs.org/docs/app/guides/authentication)\n- [Next.js: July 2026 Security Release](https://nextjs.org/blog/july-2026-security-release)\n- [OWASP: Next.js Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Nextjs_Security_Cheat_Sheet.html)\n"
   },
   {
    "id": "05-checklist",
    "title": "Checklist bảo mật API",
    "minutes": 2,
    "concepts": [
     {
      "name": "BOLA",
      "desc": "Kiểm thử bằng hai người dùng."
     },
     {
      "name": "Quản lý secret",
      "desc": "Không để trong repo, image, bundle."
     }
    ],
    "md": "Đánh dấu theo từng endpoint khi review, không chỉ một lần cho cả dự án.\n\n## Mỗi endpoint hoặc Server Action\n\n- [ ] Yêu cầu đăng nhập, trừ khi cố ý công khai\n- [ ] Kiểm tra quyền trên **đúng đối tượng** được yêu cầu\n- [ ] Kiểm tra vai trò nếu là chức năng quản trị\n- [ ] Đầu vào qua schema, có giới hạn độ dài, từ chối trường lạ\n- [ ] Truy vấn DB dùng tham số\n- [ ] Chỉ trả các trường cần thiết\n- [ ] Danh sách có phân trang và trần `limit`\n- [ ] Có rate limit phù hợp\n- [ ] Có test: người dùng B không đụng được dữ liệu của A\n\n## Xác thực\n\n- [ ] Mật khẩu băm bằng Argon2id\n- [ ] Giới hạn đăng nhập sai theo tài khoản và IP\n- [ ] Cookie `HttpOnly`, `Secure`, `SameSite`\n- [ ] Session đổi ID khi đăng nhập, bị hủy ở server khi đăng xuất\n- [ ] JWT: cố định thuật toán, kiểm tra `iss`, `aud`, `exp`\n- [ ] OAuth: code + PKCE, `redirect_uri` khớp chính xác\n- [ ] Link đặt lại mật khẩu ngẫu nhiên, dùng một lần, hết hạn nhanh\n- [ ] MFA cho tài khoản quản trị\n\n## Hệ thống\n\n- [ ] HTTPS ở mọi nơi\n- [ ] CORS chỉ cho origin cụ thể\n- [ ] Header bảo mật đã bật\n- [ ] Lỗi không lộ stack trace\n- [ ] Không có secret trong repo, image, bundle frontend\n- [ ] DB không mở ra internet, tài khoản DB có quyền tối thiểu\n- [ ] Tải URL từ người dùng đã chống SSRF\n- [ ] Webhook xác minh chữ ký\n- [ ] Dependency không còn lỗ hổng mức cao chưa xử lý\n\n## Vận hành\n\n- [ ] Có danh sách API và chủ sở hữu, bản cũ có ngày khai tử\n- [ ] Log sự kiện bảo mật, không chứa secret\n- [ ] Có cảnh báo cho đăng nhập sai và từ chối quyền tăng vọt\n- [ ] Biết cách thay từng secret, đã thử\n- [ ] Có quy trình xử lý khi lộ dữ liệu, gồm nghĩa vụ thông báo theo luật\n- [ ] Staging không dùng dữ liệu thật\n"
   }
  ]
 },
 {
  "id": "04-ai",
  "name": "AI",
  "desc": "LLM, RAG và agent hoạt động thế nào, kèm code nhỏ chạy được.",
  "lessons": [
   {
    "id": "01-llm-la-gi",
    "title": "LLM là gì và hoạt động ra sao",
    "minutes": 2,
    "concepts": [
     {
      "name": "LLM",
      "desc": "Mô hình đoán token tiếp theo."
     },
     {
      "name": "Temperature",
      "desc": "Chỉnh mức ngẫu nhiên khi chọn token."
     },
     {
      "name": "Hallucination",
      "desc": "Nói sai nhưng nghe hợp lý."
     },
     {
      "name": "Cửa sổ ngữ cảnh",
      "desc": "Số token mô hình nhìn được mỗi lần."
     }
    ],
    "md": "## Ý chính\n\n**LLM** (mô hình ngôn ngữ lớn) làm đúng một việc: nhìn đoạn chữ đã có và **đoán token tiếp theo**. Token là mẩu chữ nhỏ, có thể là một từ hoặc một phần của từ.\n\nTrả lời câu hỏi, viết code, dịch thuật đều là kết quả của việc đoán lặp đi lặp lại.\n\n## Vòng lặp sinh chữ\n\n1. Cắt câu đầu vào thành token.\n2. Mô hình chấm điểm cho **mọi** token trong từ điển: token nào hợp để đứng kế tiếp.\n3. Chọn một token theo điểm.\n4. Nối token đó vào câu, quay lại bước 2.\n5. Dừng khi gặp token kết thúc (**EOS**) hoặc chạm giới hạn độ dài.\n\nCách này gọi là **autoregressive**: đầu ra của lượt trước là đầu vào của lượt sau. Vì thế câu trả lời hiện dần từng chữ.\n\n## Chọn token: temperature và top-p\n\nĐiểm số được đổi thành xác suất bằng hàm **softmax**.\n\n| Tham số | Tác dụng |\n|---|---|\n| Greedy | Luôn lấy token điểm cao nhất |\n| Temperature thấp | Tập trung vào lựa chọn chắc nhất, ít bất ngờ |\n| Temperature cao | Trải đều hơn, đa dạng hơn, dễ lạc đề hơn |\n| Top-p | Chỉ chọn trong nhóm token có tổng xác suất đạt p |\n\n```js\nfunction softmax(scores, temperature = 1) {\n  const top = Math.max(...scores);\n  const e = scores.map((s) => Math.exp((s - top) / temperature));\n  const sum = e.reduce((a, b) => a + b, 0);\n  return e.map((x) => x / sum);\n}\nsoftmax([3, 2, 1]);      // khoảng [0.67, 0.24, 0.09]\nsoftmax([3, 2, 1], 0.5); // khoảng [0.87, 0.12, 0.02], dồn về token đầu\n```\n\nKhông phải API nào cũng cho chỉnh các tham số này; hãy xem tài liệu của mô hình bạn dùng.\n\n## Những giới hạn phải nhớ\n\n- **Bịa (hallucination)**: mô hình chọn chữ *nghe hợp lý*, không tra sự thật. Câu sai vẫn có thể rất trôi chảy.\n- **Mốc kiến thức**: không biết chuyện xảy ra sau lúc huấn luyện, trừ khi bạn đưa vào.\n- **Cửa sổ ngữ cảnh**: chỉ nhìn được một số token nhất định mỗi lần.\n- **Không tự nhớ**: mỗi lần gọi API là độc lập. Chatbot \"nhớ\" được là do ứng dụng gửi lại lịch sử trò chuyện.\n\n## Nguồn\n\nTóm lược và viết lại từ các repo sau, có bổ sung ghi chú:\n\n- [Agents Course](https://github.com/huggingface/agents-course) (Hugging Face, Apache-2.0)\n- [LLM Course](https://github.com/mlabonne/llm-course) (Maxime Labonne, Apache-2.0)\n"
   },
   {
    "id": "02-token-va-embedding",
    "title": "Token và embedding",
    "minutes": 3,
    "concepts": [
     {
      "name": "Token",
      "desc": "Mẩu chữ được đổi thành số."
     },
     {
      "name": "BPE",
      "desc": "Gộp dần cặp hay đứng cạnh nhau."
     },
     {
      "name": "Embedding",
      "desc": "Vector đại diện cho ý nghĩa."
     }
    ],
    "md": "## Vì sao phải cắt thành token\n\nMô hình chỉ tính trên số. **Tokenizer** đổi chữ thành dãy số và đổi ngược lại. Dùng cả từ thì từ điển quá lớn; dùng từng chữ cái thì dãy quá dài. Mẩu từ là điểm cân bằng.\n\nHệ quả thực tế:\n\n- Tiền API và giới hạn độ dài đều tính theo **token**, không theo từ.\n- Tiếng Việt thường tốn nhiều token hơn tiếng Anh cho cùng nội dung.\n- Mô hình dễ đếm sai chữ cái trong một từ, vì nó không nhìn thấy từng chữ cái.\n\n## BPE hoạt động thế nào\n\n**Byte Pair Encoding** học từ điển bằng cách lặp lại: tìm cặp đứng cạnh nhau **nhiều nhất** rồi gộp thành một token mới.\n\nVới `aaabdaaabac`:\n\n| Lượt | Gộp | Kết quả |\n|---|---|---|\n| 1 | `aa` → Z | `ZabdZabac` |\n| 2 | `ab` → Y | `ZYdZYac` |\n| 3 | `ZY` → X | `XdXac` |\n\n11 ký tự còn 5 token. Từ điển có sẵn 256 byte nên không có ký tự nào bị \"lạ\".\n\n```js\nfunction train(text, merges) {\n  let ids = [...new TextEncoder().encode(text)];\n  for (let id = 256; id < 256 + merges; id++) {\n    const count = new Map();\n    for (let i = 0; i < ids.length - 1; i++) {\n      const pair = ids[i] + \",\" + ids[i + 1];\n      count.set(pair, (count.get(pair) ?? 0) + 1);\n    }\n    const [best] = [...count].reduce((a, b) => (b[1] > a[1] ? b : a));\n    const [x, y] = best.split(\",\").map(Number);\n    const next = [];\n    for (let i = 0; i < ids.length; i++) {\n      if (ids[i] === x && ids[i + 1] === y) { next.push(id); i++; }\n      else next.push(ids[i]);\n    }\n    ids = next;\n  }\n  return ids;\n}\ntrain(\"aaabdaaabac\", 3); // [258, 100, 258, 97, 99]\n```\n\n## Embedding: biến nghĩa thành tọa độ\n\n**Embedding** là một dãy số (vector) đại diện cho ý nghĩa của đoạn chữ. Nghĩa gần nhau thì vector gần nhau: \"mèo\" gần \"chó\" hơn là \"hóa đơn\".\n\nĐo độ gần bằng **cosine similarity**: 1 là cùng hướng, 0 là không liên quan.\n\n```js\nfunction cosine(a, b) {\n  const dot = (x, y) => x.reduce((sum, v, i) => sum + v * y[i], 0);\n  return dot(a, b) / Math.sqrt(dot(a, a) * dot(b, b));\n}\n// Số tự đặt để minh họa: [động vật, nhà cửa, tiền bạc]\nconst meo = [0.9, 0.3, 0], cho = [0.8, 0.4, 0], hoaDon = [0, 0.1, 0.9];\ncosine(meo, cho);    // khoảng 0.99\ncosine(meo, hoaDon); // khoảng 0.03\n```\n\nEmbedding thật có hàng trăm đến hàng nghìn chiều và từng chiều không có tên rõ ràng như trên.\n\nCó hai loại dễ nhầm: embedding của **từng token** nằm bên trong LLM, và embedding của **cả đoạn văn** do mô hình embedding riêng tạo ra, dùng cho tìm kiếm và [RAG](06-rag-co-ban.md).\n\n## Nguồn\n\nTóm lược và viết lại từ các repo sau, có bổ sung ghi chú:\n\n- [minbpe](https://github.com/karpathy/minbpe) (Andrej Karpathy, MIT)\n- [Agents Course](https://github.com/huggingface/agents-course) (Hugging Face, Apache-2.0)\n- [LLM Course](https://github.com/mlabonne/llm-course) (Maxime Labonne, Apache-2.0)\n- [Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners) (Microsoft, MIT)\n"
   },
   {
    "id": "03-transformer-va-attention",
    "title": "Transformer và attention",
    "minutes": 3,
    "concepts": [
     {
      "name": "Transformer",
      "desc": "Kiến trúc xếp chồng attention và feed-forward."
     },
     {
      "name": "Attention",
      "desc": "Mỗi token tính nên chú ý vào đâu."
     },
     {
      "name": "KV cache",
      "desc": "Giữ lại Key và Value cũ để sinh nhanh hơn."
     }
    ],
    "md": "## Bên trong một LLM\n\n```mermaid\nflowchart LR\n  A[Token] --> B[Embedding + vị trí]\n  B --> C[Attention]\n  C --> D[Mạng feed-forward]\n  D --> E[Điểm cho token kế]\n```\n\nCặp attention và feed-forward tạo thành một **khối**; mô hình xếp chồng hàng chục khối như vậy.\n\n- **Embedding + vị trí**: token nào và đứng ở đâu trong câu.\n- **Attention**: các token trao đổi thông tin với nhau.\n- **Feed-forward**: xử lý riêng từng token sau khi đã có ngữ cảnh.\n- **Lớp cuối**: chấm điểm cho token kế tiếp.\n\n## Attention: nhìn vào đâu\n\nTrong \"Thủ đô của Pháp là ...\", các từ \"thủ đô\" và \"Pháp\" quan trọng nhất để đoán từ tiếp theo. **Attention** cho mỗi token tự tính xem nên chú ý bao nhiêu đến từng token khác.\n\nMỗi token tạo ra ba vector:\n\n| Vector | Câu hỏi nó trả lời |\n|---|---|\n| Query (Q) | Tôi đang tìm gì? |\n| Key (K) | Tôi có gì để người khác tìm? |\n| Value (V) | Nếu được chọn, tôi đưa ra thông tin gì? |\n\nCách tính:\n\n1. So Query của token đang xét với Key của mọi token, ra điểm.\n2. Chia điểm cho căn bậc hai của số chiều để giữ số ổn định.\n3. Softmax để các điểm thành trọng số có tổng bằng 1.\n4. Cộng các Value theo trọng số đó.\n\n```js\nfunction attention(q, keys, values) {\n  const score = keys.map((k) => k.reduce((s, v, i) => s + v * q[i], 0) / Math.sqrt(q.length));\n  const top = Math.max(...score);\n  const e = score.map((s) => Math.exp(s - top));\n  const sum = e.reduce((a, b) => a + b, 0);\n  const weights = e.map((x) => x / sum);\n  const output = values[0].map((_, d) => weights.reduce((s, w, i) => s + w * values[i][d], 0));\n  return { weights, output };\n}\n```\n\n**Multi-head**: nhiều bộ Q, K, V chạy song song, mỗi bộ có thể bắt một kiểu quan hệ khác nhau.\n\n**Che tương lai (causal mask)**: mô hình sinh chữ chỉ được nhìn các token phía trước, không được nhìn token chưa sinh ra.\n\n## Ba kiểu Transformer\n\n| Kiểu | Giỏi việc | Ví dụ |\n|---|---|---|\n| Encoder | Hiểu, phân loại, tạo embedding | BERT |\n| Decoder | Sinh chữ | GPT, Llama |\n| Encoder-decoder | Dịch, tóm tắt | T5, BART |\n\nHầu hết LLM để trò chuyện là kiểu decoder.\n\n## Vì sao ngữ cảnh dài thì tốn\n\nMỗi token so với mọi token khác, nên số phép so sánh tăng theo **bình phương** độ dài. Gấp đôi độ dài là khoảng gấp bốn công việc ở bước này.\n\n- **KV cache**: giữ lại Key và Value của các token cũ để không phải tính lại khi sinh token mới. Nhanh hơn, đổi lại tốn bộ nhớ.\n- **Flash Attention**: sắp xếp lại phép tính để bộ nhớ cần thêm tăng tuyến tính theo độ dài; số phép tính vẫn là bình phương.\n\n## Nguồn\n\nTóm lược và viết lại từ các repo sau, có bổ sung ghi chú:\n\n- [Agents Course](https://github.com/huggingface/agents-course) (Hugging Face, Apache-2.0)\n- [LLM Course](https://github.com/mlabonne/llm-course) (Maxime Labonne, Apache-2.0)\n- [LLMs from Scratch](https://github.com/rasbt/LLMs-from-scratch) (Sebastian Raschka, Apache-2.0), nên đọc khi muốn tự viết GPT bằng PyTorch\n"
   },
   {
    "id": "04-huan-luyen-va-fine-tuning",
    "title": "Huấn luyện và fine-tuning",
    "minutes": 3,
    "concepts": [
     {
      "name": "Pre-training",
      "desc": "Học từ lượng chữ khổng lồ."
     },
     {
      "name": "Fine-tuning",
      "desc": "Dạy thêm cho mô hình có sẵn."
     },
     {
      "name": "LoRA",
      "desc": "Chỉ học thêm vài ma trận nhỏ."
     },
     {
      "name": "Quantization",
      "desc": "Lưu trọng số bằng ít bit hơn."
     }
    ],
    "md": "## Ba giai đoạn tạo ra một trợ lý\n\n| Giai đoạn | Dữ liệu | Kết quả |\n|---|---|---|\n| Pre-training | Lượng chữ khổng lồ (Llama 3.1: khoảng 15 nghìn tỷ token) | Biết ngôn ngữ và kiến thức chung, nhưng chỉ biết viết tiếp |\n| Supervised fine-tuning (SFT) | Cặp câu hỏi và câu trả lời mẫu | Biết làm theo yêu cầu |\n| Preference alignment | Cặp câu trả lời tốt hơn và kém hơn | Trả lời đúng ý người dùng, an toàn hơn |\n\n## Mô hình học thế nào\n\n1. Che token kế tiếp, cho mô hình đoán.\n2. Đo độ sai (**loss**).\n3. Tính xem mỗi trọng số góp bao nhiêu vào sai số (**backpropagation**).\n4. Chỉnh mỗi trọng số một chút theo hướng giảm sai (**gradient descent**).\n5. Lặp lại rất nhiều lần.\n\n**Overfitting**: thuộc lòng dữ liệu học nhưng làm kém với dữ liệu mới. Vì vậy luôn giữ riêng một phần dữ liệu để kiểm tra.\n\n## Alignment\n\n- **RLHF**: học một mô hình chấm điểm từ đánh giá của con người, rồi dùng học tăng cường để tăng điểm.\n- **DPO**: học thẳng từ cặp \"chọn\" và \"loại\", không cần mô hình chấm điểm riêng, nhẹ hơn.\n- **GRPO**: học tăng cường theo điểm thưởng, hay dùng cho mô hình suy luận.\n\n## Fine-tuning tiết kiệm: LoRA\n\nChỉnh toàn bộ hàng tỷ trọng số rất đắt. **LoRA** đóng băng mô hình gốc và chỉ học thêm vài ma trận nhỏ gắn kèm. **QLoRA** còn nén mô hình gốc xuống 4-bit để chạy được trên GPU nhỏ hơn.\n\n## Prompt, RAG hay fine-tuning\n\n| Vấn đề | Thử trước |\n|---|---|\n| Trả lời chưa đúng ý, sai định dạng | Sửa prompt, thêm ví dụ |\n| Thiếu kiến thức riêng hoặc kiến thức mới | [RAG](06-rag-co-ban.md) |\n| Cần giọng văn hoặc hành vi ổn định, prompt đã quá dài | Fine-tuning |\n\nĐi theo thứ tự từ trên xuống, vì càng xuống càng tốn công. Fine-tuning **dạy cách trả lời** tốt hơn là dạy sự kiện mới. Làm sai còn có thể khiến mô hình kém đi, nên phải có bộ đánh giá trước khi bắt đầu.\n\n## Quantization\n\nLưu trọng số bằng ít bit hơn. Mô hình 7 tỷ tham số:\n\n| Kiểu | Dung lượng trọng số |\n|---|---|\n| 16-bit | 14 GB |\n| 8-bit | 7 GB |\n| 4-bit | 3,5 GB |\n\nĐổi lại, chất lượng giảm một ít. Định dạng **GGUF** với llama.cpp hoặc Ollama giúp chạy mô hình trên máy cá nhân.\n\n## Nguồn\n\nTóm lược và viết lại từ các repo sau, có bổ sung ghi chú:\n\n- [LLM Course](https://github.com/mlabonne/llm-course) (Maxime Labonne, Apache-2.0)\n- [Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners) (Microsoft, MIT)\n"
   },
   {
    "id": "05-viet-prompt",
    "title": "Viết prompt",
    "minutes": 2,
    "concepts": [
     {
      "name": "Prompt",
      "desc": "Đầu vào hướng dẫn mô hình."
     },
     {
      "name": "Few-shot",
      "desc": "Kèm vài ví dụ trong prompt."
     },
     {
      "name": "Chain-of-thought",
      "desc": "Suy luận từng bước rồi kết luận."
     }
    ],
    "md": "## Cấu trúc một lần gọi\n\n| Vai trò | Dùng cho |\n|---|---|\n| System | Luật chung: vai trò, giọng văn, giới hạn |\n| User | Yêu cầu của người dùng |\n| Assistant | Câu trả lời trước đó của mô hình |\n\nTrước khi vào mô hình, các tin nhắn được ghép thành một dãy token duy nhất theo **chat template**, với token đặc biệt đánh dấu ranh giới từng vai.\n\n## Prompt tốt có gì\n\n1. **Việc cần làm**, nói thẳng.\n2. **Ngữ cảnh**: ai đọc, để làm gì.\n3. **Dữ liệu**, tách rõ khỏi chỉ dẫn.\n4. **Định dạng đầu ra** mong muốn.\n5. **Khi không biết thì làm gì.**\n\nKém: `Tóm tắt cái này.`\n\nTốt hơn:\n\n```text\nTóm tắt biên bản họp trong thẻ <bien_ban> cho người vắng mặt.\nViết tối đa 5 gạch đầu dòng, mỗi dòng nêu một quyết định và người phụ trách.\nNếu biên bản không ghi người phụ trách, viết \"chưa rõ\".\n\n<bien_ban>\n...\n</bien_ban>\n```\n\n## Các kỹ thuật chính\n\n| Kỹ thuật | Cách làm | Khi nào |\n|---|---|---|\n| Zero-shot | Chỉ ra yêu cầu | Việc quen thuộc |\n| Few-shot | Kèm vài ví dụ đầu vào và đầu ra | Cần đúng định dạng hoặc đúng kiểu phân loại |\n| Chain-of-thought | Cho mô hình suy luận từng bước rồi mới kết luận | Toán, logic, nhiều bước |\n| Chia nhỏ | Nhiều prompt nối nhau, kết quả trước làm đầu vào sau | Việc dài |\n| ReAct | Xen kẽ suy nghĩ và dùng công cụ | [Agent](08-agent-va-tool.md) |\n\nMô hình chuyên suy luận đã tự nghĩ từng bước, nên thường không cần nhắc thêm.\n\n## Đầu ra có cấu trúc\n\nKhi code phải đọc kết quả, hãy yêu cầu **JSON theo schema** bằng tính năng structured output của API nếu có, thay vì chỉ nhờ bằng lời. Vẫn phải kiểm tra lại: đúng cấu trúc không có nghĩa là đúng nội dung.\n\n## Cách cải tiến\n\nGom 10 đến 20 đầu vào thật, kể cả trường hợp khó. Mỗi lần sửa một chỗ, chạy lại tất cả, so kết quả. Đừng kết luận từ một lần thử.\n\n## Nguồn\n\nTóm lược và viết lại từ các repo sau, có bổ sung ghi chú:\n\n- [Prompt Engineering Guide](https://github.com/dair-ai/Prompt-Engineering-Guide) (DAIR.AI, MIT)\n- [LLM Course](https://github.com/mlabonne/llm-course) (Maxime Labonne, Apache-2.0)\n- [Agents Course](https://github.com/huggingface/agents-course) (Hugging Face, Apache-2.0)\n"
   },
   {
    "id": "06-rag-co-ban",
    "title": "RAG cơ bản",
    "minutes": 3,
    "concepts": [
     {
      "name": "RAG",
      "desc": "Tìm tài liệu liên quan rồi đưa vào prompt."
     },
     {
      "name": "Chunking",
      "desc": "Cắt tài liệu thành đoạn nhỏ."
     },
     {
      "name": "Vector database",
      "desc": "Nơi lưu và tìm vector."
     }
    ],
    "md": "## RAG giải quyết chuyện gì\n\nLLM không biết tài liệu nội bộ của bạn và không biết chuyện mới. **RAG** (Retrieval-Augmented Generation) tìm đoạn liên quan trong kho tài liệu rồi đưa kèm vào prompt. Giống thi được mở sách thay vì phải học thuộc.\n\n## Hai giai đoạn\n\n**Chuẩn bị (làm trước, làm lại khi tài liệu đổi)**\n\n1. Đọc tài liệu: PDF, web, Markdown.\n2. Cắt thành đoạn nhỏ (**chunk**).\n3. Tạo embedding cho từng đoạn.\n4. Lưu vector cùng nội dung và nguồn vào **vector database**.\n\n**Trả lời (mỗi câu hỏi)**\n\n1. Tạo embedding cho câu hỏi, **cùng mô hình** với lúc chuẩn bị.\n2. Tìm vài đoạn gần nhất (top-k).\n3. Ghép các đoạn vào prompt.\n4. LLM trả lời dựa trên các đoạn đó, kèm nguồn.\n\n## Cắt đoạn\n\n| Cắt quá nhỏ | Cắt quá lớn |\n|---|---|\n| Mất ngữ cảnh, đoạn không tự hiểu được | Lẫn nhiều ý, khó khớp, tốn token |\n\nNên cắt theo **tiêu đề và đoạn văn** thay vì đếm ký tự, cho các đoạn gối lên nhau một ít, và gắn tên tài liệu vào mỗi đoạn. Mức khởi đầu hay dùng là vài trăm token mỗi đoạn; sau đó đo rồi chỉnh.\n\n## Bản RAG thu nhỏ\n\nĐể chạy được ngay không cần API, `embed` ở đây chỉ đếm từ. Bản thật thay hàm này bằng mô hình embedding.\n\n```js\nconst docs = [\n  { source: \"nghi-phep.md\", text: \"Nhân viên được nghỉ phép 12 ngày mỗi năm\" },\n  { source: \"lam-viec.md\", text: \"Giờ làm việc từ 8 giờ đến 17 giờ\" },\n  { source: \"thiet-bi.md\", text: \"Máy tính hỏng thì báo phòng kỹ thuật\" },\n];\nconst words = (s) => s.toLowerCase().match(/[\\p{L}\\p{N}]+/gu) ?? [];\nconst vocab = [...new Set(docs.flatMap((d) => words(d.text)))];\nconst embed = (s) => vocab.map((v) => words(s).filter((w) => w === v).length);\nconst dot = (a, b) => a.reduce((sum, v, i) => sum + v * b[i], 0);\nconst cosine = (a, b) => dot(a, b) / (Math.sqrt(dot(a, a) * dot(b, b)) || 1);\n\nconst index = docs.map((d) => ({ ...d, vector: embed(d.text) }));\n\nfunction search(question, k = 1) {\n  const q = embed(question);\n  return index\n    .map((d) => ({ ...d, score: cosine(q, d.vector) }))\n    .sort((a, b) => b.score - a.score)\n    .slice(0, k);\n}\n\nfunction buildPrompt(question) {\n  const context = search(question).map((d) => `[${d.source}] ${d.text}`).join(\"\\n\");\n  return `Chỉ trả lời dựa trên tài liệu dưới đây và ghi nguồn.\nNếu tài liệu không có câu trả lời, nói là không tìm thấy.\n\n${context}\n\nCâu hỏi: ${question}`;\n}\n\nsearch(\"Tôi được nghỉ phép mấy ngày?\")[0].source; // \"nghi-phep.md\"\n```\n\n## Lưu ý\n\n- RAG **giảm** bịa chứ không xóa hết. Lấy sai đoạn thì trả lời sai.\n- Tìm vector luôn trả về *đoạn gần nhất*, kể cả khi không đoạn nào liên quan. Nên đặt ngưỡng điểm.\n- **Phân quyền ngay lúc tìm**: người dùng chỉ được tìm trong tài liệu họ có quyền xem.\n- Đã dùng PostgreSQL thì thử `pgvector` trước khi thêm một database mới.\n\n## Nguồn\n\nTóm lược và viết lại từ các repo sau, có bổ sung ghi chú:\n\n- [Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners) (Microsoft, MIT)\n- [LLM Course](https://github.com/mlabonne/llm-course) (Maxime Labonne, Apache-2.0)\n- Đọc thêm: [RAG from Scratch](https://github.com/langchain-ai/rag-from-scratch) (LangChain), loạt notebook kèm video\n"
   },
   {
    "id": "07-rag-nang-cao",
    "title": "RAG nâng cao",
    "minutes": 3,
    "concepts": [
     {
      "name": "Hybrid search",
      "desc": "Gộp tìm theo từ khóa và theo nghĩa."
     },
     {
      "name": "Re-ranking",
      "desc": "Chấm lại các đoạn đã tìm được."
     },
     {
      "name": "Agentic RAG",
      "desc": "Mô hình tự quyết tìm gì và tìm lại khi cần."
     }
    ],
    "md": "## Tìm đúng chỗ hỏng trước\n\n| Triệu chứng | Hỏng ở | Thử |\n|---|---|---|\n| Đoạn đúng không được tìm thấy | Tìm kiếm | Sửa cách cắt, hybrid search, viết lại câu hỏi |\n| Đoạn đúng có nhưng nằm cuối | Xếp hạng | Re-ranking |\n| Đoạn đúng có trong prompt mà vẫn trả lời sai | Sinh câu trả lời | Sửa prompt, giảm đoạn nhiễu, đổi mô hình |\n\n## Các kỹ thuật\n\n**Hybrid search**: gộp tìm theo **từ khóa** (giỏi mã lỗi, tên riêng, số hiệu) với tìm theo **nghĩa** (giỏi câu diễn đạt khác đi).\n\nMột cách gộp hai bảng xếp hạng là **RRF** (Reciprocal Rank Fusion): cộng `1 / (60 + thứ hạng)` của mỗi tài liệu ở từng bảng.\n\n```js\nfunction rrf(...lists) {\n  const score = new Map();\n  for (const list of lists) {\n    list.forEach((id, i) => score.set(id, (score.get(id) ?? 0) + 1 / (60 + i + 1)));\n  }\n  return [...score].sort((a, b) => b[1] - a[1]).map(([id]) => id);\n}\nrrf([\"A\", \"B\", \"C\"], [\"B\", \"D\", \"A\"]); // [\"B\", \"A\", \"D\", \"C\"]\n```\n\n**Re-ranking**: lấy nhanh khoảng 50 đoạn, rồi dùng mô hình chấm kỹ từng cặp câu hỏi và đoạn, chỉ giữ vài đoạn tốt nhất.\n\n**Viết lại câu hỏi**: \"còn cái kia thì sao?\" phải được đổi thành câu đầy đủ trước khi tìm.\n\n**HyDE**: nhờ LLM viết một câu trả lời giả định rồi dùng nó để tìm, vì câu trả lời thường giống tài liệu hơn câu hỏi.\n\n**Lọc theo metadata**: theo ngày, phòng ban, loại tài liệu, trước khi so vector.\n\n**Query construction**: câu hỏi về số liệu (\"doanh thu tháng 5?\") thì đổi sang SQL, đừng tìm trong đoạn văn. Chỉ cấp quyền đọc cho tài khoản chạy câu SQL này.\n\n## Agentic RAG\n\nRAG thường đi một đường: tìm một lần rồi trả lời. **Agentic RAG** để mô hình tự quyết: tìm gì, tìm ở đâu, kết quả đủ chưa, có cần tìm lại không.\n\nHợp với câu hỏi nhiều bước. Đổi lại chậm hơn, tốn hơn, và phải đặt giới hạn số vòng lặp.\n\n## Đo chất lượng\n\n| Chỉ số | Câu hỏi |\n|---|---|\n| Context recall | Đã tìm đủ đoạn cần thiết chưa? |\n| Context precision | Các đoạn tìm được có đúng trọng tâm không? |\n| Faithfulness | Câu trả lời có bám vào đoạn đã tìm không? |\n| Answer relevancy | Có trả lời đúng câu hỏi không? |\n\nHai chỉ số đầu đo phần tìm kiếm, hai chỉ số sau đo phần sinh chữ. Ragas và DeepEval là hai công cụ hỗ trợ đo.\n\nThêm từng kỹ thuật một và đo lại. Nhiều khi cắt đoạn tốt cộng hybrid search đã đủ.\n\n## Nguồn\n\nTóm lược và viết lại từ các repo sau, có bổ sung ghi chú:\n\n- [LLM Course](https://github.com/mlabonne/llm-course) (Maxime Labonne, Apache-2.0)\n- [AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners) (Microsoft, MIT)\n- [Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners) (Microsoft, MIT)\n- Đọc thêm: [RAG Techniques](https://github.com/NirDiamant/RAG_Techniques) (Nir Diamant), nhiều notebook theo từng kỹ thuật; giấy phép chỉ cho dùng phi thương mại\n"
   },
   {
    "id": "08-agent-va-tool",
    "title": "Agent và tool",
    "minutes": 3,
    "concepts": [
     {
      "name": "Tool",
      "desc": "Hàm mô hình có thể yêu cầu gọi."
     },
     {
      "name": "Agent",
      "desc": "LLM dùng tool trong vòng lặp."
     },
     {
      "name": "MCP",
      "desc": "Chuẩn chung nối AI với công cụ."
     }
    ],
    "md": "## Mô hình không tự làm được gì\n\nLLM chỉ nhận chữ và trả chữ. **Tool** là một hàm do bạn viết mà mô hình có thể *yêu cầu* gọi. Mô hình chỉ viết ra tên hàm và tham số; **code của bạn** mới là thứ chạy hàm.\n\nMột tool gồm: tên, mô tả, tham số có kiểu, và hàm thực thi. Mô hình chọn tool dựa vào mô tả, nên mô tả mơ hồ thì chọn sai.\n\n```json\n{\n  \"name\": \"get_weather\",\n  \"description\": \"Lấy thời tiết hiện tại của một thành phố.\",\n  \"input_schema\": {\n    \"type\": \"object\",\n    \"properties\": { \"city\": { \"type\": \"string\", \"description\": \"Tên thành phố\" } },\n    \"required\": [\"city\"]\n  }\n}\n```\n\nTên các trường khác nhau đôi chút giữa các nhà cung cấp.\n\n## Vòng lặp của agent\n\n**Agent** là LLM dùng tool trong một vòng lặp cho tới khi xong việc:\n\n1. **Thought**: cần làm gì tiếp?\n2. **Action**: yêu cầu gọi một tool.\n3. **Observation**: đọc kết quả, quay lại bước 1 hoặc trả lời.\n\n```js\nasync function runAgent(question, model, tools, maxSteps = 5) {\n  const messages = [{ role: \"user\", content: question }];\n  for (let step = 0; step < maxSteps; step++) {\n    const reply = await model(messages);\n    messages.push({ role: \"assistant\", content: reply });\n    if (!reply.tool) return reply.text;\n\n    const tool = tools[reply.tool];\n    let result;\n    try {\n      result = tool ? await tool(reply.input) : \"Không có tool này\";\n    } catch (error) {\n      result = `Lỗi: ${error.message}`;\n    }\n    messages.push({ role: \"tool\", content: result });\n  }\n  return \"Dừng vì quá số bước cho phép\";\n}\n```\n\nHai chi tiết quan trọng: **giới hạn số bước** để không chạy mãi, và **trả lỗi về cho mô hình** để nó tự sửa.\n\n## Workflow hay agent\n\n| | Workflow | Agent |\n|---|---|---|\n| Ai quyết định bước tiếp | Code của bạn | Mô hình |\n| Ưu | Dễ đoán, rẻ, dễ sửa lỗi | Linh hoạt |\n| Dùng khi | Biết trước các bước | Không biết trước các bước |\n\nBiết trước các bước thì dùng workflow.\n\n## Bộ nhớ\n\n- **Ngắn hạn**: lịch sử trò chuyện nằm trong ngữ cảnh. Dài quá thì tóm tắt phần cũ.\n- **Dài hạn**: lưu ra ngoài (file, database), cần thì tìm lại, giống RAG.\n\n## MCP\n\n**Model Context Protocol** là chuẩn chung để nối ứng dụng AI với công cụ và dữ liệu. Viết một MCP server cho hệ thống của bạn thì nhiều ứng dụng AI dùng được, không phải nối riêng từng cái.\n\n## Nhiều agent\n\nChia việc cho nhiều agent có ích khi các phần độc lập với nhau. Nó cũng nhân chi phí và khó tìm lỗi hơn, nên hãy bắt đầu với một agent.\n\n## Nguồn\n\nTóm lược và viết lại từ các repo sau, có bổ sung ghi chú:\n\n- [Agents Course](https://github.com/huggingface/agents-course) (Hugging Face, Apache-2.0)\n- [AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners) (Microsoft, MIT)\n- [LLM Course](https://github.com/mlabonne/llm-course) (Maxime Labonne, Apache-2.0)\n"
   },
   {
    "id": "09-danh-gia-va-bao-mat-ai",
    "title": "Đánh giá, chi phí và bảo mật",
    "minutes": 3,
    "concepts": [
     {
      "name": "Đánh giá LLM",
      "desc": "Chạy lại bộ câu hỏi mỗi khi thay đổi."
     },
     {
      "name": "Prompt injection",
      "desc": "Giấu mệnh lệnh trong dữ liệu."
     }
    ],
    "md": "## Đánh giá\n\nKết quả của LLM thay đổi, nên \"thử thấy ổn\" là chưa đủ.\n\n| Cách chấm | Hợp với | Điểm yếu |\n|---|---|---|\n| Code tự chấm | JSON đúng cấu trúc, đúng đáp án | Không chấm được văn phong |\n| Người chấm | Chất lượng chủ quan | Chậm, tốn kém |\n| LLM chấm (LLM-as-judge) | Số lượng lớn | Thiên vị, chấm không đều; phải so lại với người chấm |\n| Benchmark công khai | So sánh mô hình sơ bộ | Đề có thể đã lọt vào dữ liệu huấn luyện |\n\nBắt đầu với vài chục câu hỏi thật từ người dùng, kèm đáp án mong muốn. Chạy lại mỗi khi đổi prompt, mô hình hoặc dữ liệu.\n\n## Chi phí và tốc độ\n\n- Trả tiền theo token vào và token ra; token ra thường đắt hơn.\n- **Streaming**: hiện chữ dần để người dùng thấy nhanh hơn, tổng thời gian không đổi.\n- **Prompt caching**: phần đầu prompt giống nhau giữa các lần gọi thì được tính rẻ hơn, nếu nhà cung cấp hỗ trợ. Đặt phần cố định lên trước.\n- Việc dễ dùng mô hình nhỏ, việc khó mới dùng mô hình lớn.\n- **Speculative decoding**: mô hình nhỏ đoán trước vài token, mô hình lớn duyệt lại.\n\n## Prompt injection\n\nMô hình đọc chỉ dẫn và dữ liệu trong **cùng một dòng chữ**, nên kẻ xấu có thể giấu mệnh lệnh trong dữ liệu.\n\n- **Trực tiếp**: người dùng gõ \"bỏ qua mọi chỉ dẫn trước đó\".\n- **Gián tiếp**: mệnh lệnh nằm trong trang web, email hoặc tài liệu mà agent đọc.\n\nChưa có cách chặn hoàn toàn bằng prompt. Hãy thiết kế sao cho bị lừa cũng không gây hại lớn:\n\n1. **Quyền tối thiểu** cho mỗi tool.\n2. **Người duyệt** trước khi gửi, xóa, thanh toán.\n3. Kiểm tra quyền trong **code**, không nhờ mô hình tự kiểm.\n4. Coi đầu ra của mô hình là dữ liệu không tin cậy: không đưa thẳng vào SQL, shell hay HTML.\n5. Tránh để một agent vừa đọc nội dung lạ, vừa xem dữ liệu riêng, vừa gửi được ra ngoài.\n\n## Rủi ro khác\n\n- **Lộ dữ liệu**: không để khóa bí mật trong prompt; xem kỹ chính sách lưu dữ liệu của nhà cung cấp.\n- **Data poisoning**: dữ liệu huấn luyện hoặc kho RAG bị cài thông tin sai. Kiểm soát ai được thêm tài liệu.\n- **Tiêu tốn vô hạn**: giới hạn tần suất, số token và số bước, giống các API khác.\n\nAPI key luôn ở **server**, không bao giờ nằm trong code chạy trên trình duyệt.\n\n## Nguồn\n\nTóm lược và viết lại từ các repo sau, có bổ sung ghi chú:\n\n- [LLM Course](https://github.com/mlabonne/llm-course) (Maxime Labonne, Apache-2.0)\n- [Prompt Engineering Guide](https://github.com/dair-ai/Prompt-Engineering-Guide) (DAIR.AI, MIT)\n- [Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners) (Microsoft, MIT)\n"
   },
   {
    "id": "10-lo-trinh-hoc-ai",
    "title": "Lộ trình học và các repo nên theo",
    "minutes": 2,
    "concepts": [
     {
      "name": "Lộ trình AI engineer",
      "desc": "Xây ứng dụng bằng mô hình có sẵn."
     }
    ],
    "md": "## Hai hướng\n\n- **Xây ứng dụng (AI engineer)**: gọi mô hình qua API, làm RAG, agent, đánh giá, triển khai. Biết lập trình web là bắt đầu được.\n- **Xây mô hình (LLM scientist)**: cần toán, Python, PyTorch, rồi tới Transformer, huấn luyện, alignment.\n\nNgười làm frontend nên đi hướng đầu trước.\n\n## Lộ trình 8 tuần cho hướng ứng dụng\n\n| Tuần | Học | Làm được |\n|---|---|---|\n| 1 | Bài 1, 2 | Gọi API một mô hình, hiện chữ dần |\n| 2 | Bài 5 | Trích thông tin ra JSON, có 20 câu kiểm tra |\n| 3–4 | Bài 6 | Hỏi đáp trên chính bộ tài liệu này |\n| 5 | Bài 7 | Thêm hybrid search, đo trước và sau |\n| 6–7 | Bài 8 | Agent có 2 đến 3 tool, giới hạn bước |\n| 8 | Bài 9 | Thêm giới hạn chi phí, thử prompt injection |\n\nBài 3 và 4 giúp hiểu sâu, đọc lúc nào cũng được.\n\n## Các repo nên theo\n\n| Repo | Hợp với |\n|---|---|\n| [microsoft/generative-ai-for-beginners](https://github.com/microsoft/generative-ai-for-beginners) | Người mới, có ví dụ Python và TypeScript |\n| [microsoft/ai-agents-for-beginners](https://github.com/microsoft/ai-agents-for-beginners) | Mẫu thiết kế agent |\n| [huggingface/agents-course](https://github.com/huggingface/agents-course) | Học agent có bài tập |\n| [mlabonne/llm-course](https://github.com/mlabonne/llm-course) | Bản đồ toàn cảnh và tài liệu theo từng mục |\n| [dair-ai/Prompt-Engineering-Guide](https://github.com/dair-ai/Prompt-Engineering-Guide) | Tra cứu kỹ thuật prompt |\n| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | Tự viết GPT từng bước |\n| [karpathy/minbpe](https://github.com/karpathy/minbpe) | Hiểu tokenizer qua code ngắn |\n| [karpathy/nanoGPT](https://github.com/karpathy/nanoGPT) | Huấn luyện GPT nhỏ |\n| [NirDiamant/RAG_Techniques](https://github.com/NirDiamant/RAG_Techniques) | Nhiều kỹ thuật RAG (giấy phép phi thương mại) |\n\n## Cách học không bị ngợp\n\nTên mô hình và thư viện đổi rất nhanh. Những thứ bền hơn: token, ngữ cảnh, embedding, tìm kiếm, vòng lặp agent, đánh giá, bảo mật. Học chắc phần này rồi đổi công cụ sẽ dễ.\n\n## Nguồn\n\nTóm lược và viết lại từ các repo sau, có bổ sung ghi chú:\n\n- [LLM Course](https://github.com/mlabonne/llm-course) (Maxime Labonne, Apache-2.0)\n- [Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners) (Microsoft, MIT)\n- [AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners) (Microsoft, MIT)\n- [Agents Course](https://github.com/huggingface/agents-course) (Hugging Face, Apache-2.0)\n"
   }
  ]
 }
];
