const app = document.getElementById("app");
const topics = window.CONTENT;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// Tiến độ lưu trong trình duyệt này
const KEY = "hoc-da-xong";
let done = new Set();
try { done = new Set(JSON.parse(localStorage.getItem(KEY) ?? "[]")); } catch {}
const saveDone = () => { try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch {} };
const keyOf = (t, l) => `${t.id}/${l.id}`;
const examplesOf = (t, l) => window.EXAMPLES[keyOf(t, l)] ?? [];
const countDone = (t) => t.lessons.filter((l) => done.has(keyOf(t, l))).length;

function home() {
  document.title = "Góc học tập";
  app.innerHTML = `
    <h1>Chọn chủ đề</h1>
    <p class="lead">Mỗi chủ đề có danh sách bài học, đi từ cơ bản đến checklist áp dụng.</p>
    <ul class="list topics">${topics.map((t) => `
      <li><a class="row" href="#/${t.id}">
        <div><strong>${esc(t.name)}</strong><p>${esc(t.desc)}</p></div>
        <span class="meta">${countDone(t)}/${t.lessons.length} bài đã học</span>
      </a></li>`).join("")}</ul>`;
}

function topicPage(t) {
  document.title = t.name;
  app.innerHTML = `
    <a class="back" href="#/">← Tất cả chủ đề</a>
    <h1>${esc(t.name)}</h1>
    <p class="lead">${esc(t.desc)}</p>
    <ol class="list">${t.lessons.map((l, i) => `
      <li><a class="row" href="#/${keyOf(t, l)}">
        <div><strong>${i + 1}. ${esc(l.title)}</strong>
          <p>${esc(l.concepts.map((c) => c.name).join(", "))}</p></div>
        <span class="meta">${done.has(keyOf(t, l)) ? '<span class="done">✓ Đã học</span>' : `${l.minutes} phút đọc`}<br>${examplesOf(t, l).length} ví dụ 3D</span>
      </a></li>`).join("")}</ol>`;
}

function lessonPage(t, l) {
  const i = t.lessons.indexOf(l);
  const next = t.lessons[i + 1];
  document.title = `${l.title} | ${t.name}`;
  app.innerHTML = `
    <div class="reader">
      <nav class="side" aria-label="Các bài trong chủ đề"><ol></ol></nav>
      <article>
        <a class="back" href="#/${t.id}">← Danh sách bài ${esc(t.name)}</a>
        <h1>${esc(l.title)}</h1>
        <details class="concepts"><summary>${l.concepts.length} khái niệm chính trong bài</summary>
          <dl>${l.concepts.map((c) => `<dt>${esc(c.name)}</dt><dd>${esc(c.desc)}</dd>`).join("")}</dl></details>
        <section class="demo" aria-labelledby="demo-title"></section>
        <div class="md">${marked.parse(l.md)}</div>
        <div class="foot"><button type="button"></button>
          ${next ? `<a href="#/${keyOf(t, next)}">Bài tiếp: ${esc(next.title)} →</a>` : `<a href="#/">Chọn chủ đề khác →</a>`}</div>
      </article>
    </div>`;

  showExamples(examplesOf(t, l));

  const key = keyOf(t, l);
  const button = app.querySelector(".foot button");
  const refresh = () => {
    button.textContent = done.has(key) ? "✓ Đã học (bấm để bỏ)" : "Đánh dấu đã học";
    button.setAttribute("aria-pressed", done.has(key));
    app.querySelector(".side ol").innerHTML = t.lessons.map((x, n) => `
      <li><a href="#/${keyOf(t, x)}" ${x === l ? 'aria-current="page"' : ""}>${n + 1}. ${esc(x.title)}${done.has(keyOf(t, x)) ? ' <span class="done">✓</span>' : ""}</a></li>`).join("");
  };
  button.onclick = () => { done.has(key) ? done.delete(key) : done.add(key); saveDone(); refresh(); };
  refresh();
  polish(t);
}

let autoplay;
function showExamples(list, pick = 0) {
  clearTimeout(autoplay);
  const box = app.querySelector(".demo");
  if (!list.length) return box.remove();
  const e = list[pick];
  box.innerHTML = `
    <h2 id="demo-title">Ví dụ minh họa 3D</h2>
    ${list.length > 1 ? `<div class="picks">${list.map((x, i) => `<button type="button" aria-pressed="${i === pick}">${esc(x.title)}</button>`).join("")}</div>` : `<h3>${esc(e.title)}</h3>`}
    <p>${esc(e.intro)}</p>
    <div class="stage" aria-hidden="true"></div>
    <div class="controls">
      <button type="button" data-do="prev">← Trước</button>
      <button type="button" data-do="next">Tiếp →</button>
      <button type="button" data-do="auto" aria-pressed="false">Tự chạy</button>
      <button type="button" data-do="replay">Phát lại</button>
    </div>
    <ol class="steps">${e.steps.map((x) => `<li><button type="button">${esc(x.text)}</button></li>`).join("")}</ol>
    <p class="lesson"><b>Rút ra:</b> ${esc(e.lesson)}</p>
    <p class="note">Chấm tròn chạy trên đường là request hoặc dữ liệu. Hình và số liệu chỉ để minh họa.</p>`;

  box.querySelectorAll(".picks button").forEach((b, i) => {
    b.onclick = () => { showExamples(list, i); app.querySelectorAll(".picks button")[i].focus({ preventScroll: true }); };
  });
  let has3d = true;
  try { Viewer.mount(box.querySelector(".stage"), e); }
  catch (err) {
    console.error(err);
    has3d = false;
    box.querySelector(".stage").textContent = "Trình duyệt này không vẽ được 3D. Bạn vẫn xem được từng bước bên dưới.";
  }

  const steps = [...box.querySelectorAll(".steps button")];
  const act = (name) => box.querySelector(`[data-do="${name}"]`);
  let at = 0, running = false;
  const go = (i) => {
    at = i;
    if (has3d) Viewer.step(i);
    steps.forEach((b, k) => k === i ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"));
    act("prev").disabled = i === 0;
    act("next").disabled = i === steps.length - 1;
    clearTimeout(autoplay);
    if (running) autoplay = setTimeout(() => (i < steps.length - 1 ? go(i + 1) : setRunning(false)), Math.max(6000, has3d ? Viewer.duration() : 0));
  };
  const setRunning = (on) => {
    running = on;
    act("auto").textContent = on ? "Dừng" : "Tự chạy";
    act("auto").setAttribute("aria-pressed", on);
    clearTimeout(autoplay);
  };
  steps.forEach((b, i) => { b.onclick = () => { setRunning(false); go(i); }; });
  act("prev").onclick = () => { setRunning(false); go(at - 1); };
  act("next").onclick = () => { setRunning(false); go(at + 1); };
  act("auto").onclick = () => { setRunning(!running); if (running) go(at === steps.length - 1 ? 0 : at); };
  act("replay").onclick = () => has3d && Viewer.replay();
  go(0);
}

function polish(t) {
  for (const a of app.querySelectorAll(".md a")) {
    const href = a.getAttribute("href");
    if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
    else if (href.endsWith(".md")) a.href = `#/${t.id}/${href.slice(0, -3)}`;
  }
  for (const table of app.querySelectorAll(".md table")) {
    const box = document.createElement("div");
    box.className = "scroll";
    table.replaceWith(box);
    box.append(table);
  }
  const diagrams = [...app.querySelectorAll("code.language-mermaid")].map((code) => {
    const pre = code.parentElement;
    pre.className = "mermaid";
    pre.textContent = code.textContent;
    return pre;
  });
  if (diagrams.length) drawDiagrams(diagrams);
}

let mermaidReady;
async function drawDiagrams(nodes) {
  mermaidReady ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "vendor/mermaid.min.js";
    s.onload = resolve;
    s.onerror = reject;
    document.head.append(s);
  });
  await mermaidReady;
  mermaid.initialize({ startOnLoad: false, theme: "neutral" });
  await mermaid.run({ nodes: nodes.filter((n) => n.isConnected) });
}

function route() {
  clearTimeout(autoplay);
  const [topicId, lessonId] = location.hash.replace(/^#\/?/, "").split("/");
  const t = topics.find((x) => x.id === topicId);
  const l = t?.lessons.find((x) => x.id === lessonId);
  if (l) lessonPage(t, l);
  else if (t) topicPage(t);
  else home();
  scrollTo(0, 0);
}
addEventListener("hashchange", () => { route(); app.focus({ preventScroll: true }); });
route();
