// Gộp tài liệu trong ../tai-lieu và khái niệm trong notes/ thành content.js.
// Chạy lại sau khi sửa tài liệu: node hoc3d-out/build.mjs
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";

const docs = new URL("../tai-lieu/", import.meta.url);
const topics = [
  { id: "01-devops", name: "DevOps", desc: "Đưa code từ máy bạn lên production và giữ cho nó chạy ổn định." },
  { id: "02-system-design", name: "System Design", desc: "Thiết kế hệ thống chịu được tải, lỗi và dữ liệu lớn dần." },
  { id: "03-bao-mat-api", name: "Bảo mật API", desc: "Các lỗ hổng hay gặp và cách phòng thủ, có ví dụ Next.js." },
  { id: "04-ai", name: "AI", desc: "LLM, RAG, agent hoạt động thế nào, và cách viết CLAUDE.md, skill." },
  { id: "05-po-cx", name: "PO và CX", desc: "Làm Product Owner, rồi tiến lên phụ trách trải nghiệm khách hàng." },
];

for (const topic of topics) {
  const dir = new URL(`${topic.id}/`, docs);
  topic.lessons = readdirSync(dir).filter((f) => f.endsWith(".md")).sort().map((file) => {
    const md = readFileSync(new URL(file, dir), "utf8");
    const id = file.slice(0, -3);
    const note = new URL(`notes/${id}.json`, import.meta.url);
    const concepts = existsSync(note) ? JSON.parse(readFileSync(note, "utf8")).concepts : [];
    return {
      id,
      title: md.match(/^# (?:\d+\. )?(.+)$/m)?.[1] ?? id,
      minutes: Math.max(1, Math.round(md.split(/\s+/).length / 180)),
      concepts: concepts.map(({ name, desc }) => ({ name, desc })),
      md: md.replace(/^# .+\n+/, ""),
    };
  });
}

writeFileSync(new URL("content.js", import.meta.url), `window.CONTENT = ${JSON.stringify(topics, null, 1)};\n`);
console.log(topics.map((t) => `${t.name}: ${t.lessons.length} bài`).join(", "));
