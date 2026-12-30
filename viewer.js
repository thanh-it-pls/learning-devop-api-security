// Vẽ một ví dụ trong examples.js thành hình isometric (SVG + nhãn HTML), chạy theo từng bước.
window.Viewer = (() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#2b2620";
  const STATE = { ok: "#c3dc9d", warn: "#f4cd7e", bad: "#eea093", new: "#b3cbef", off: "#e8e1d5" };
  const BASE = { server: "#d9d3e6", db: "#d3c6ea", box: "#ecd9b8", queue: "#c9dbe6", doc: "#fdf9f1", wall: "#e6c3b0", layer: "#d9d3e6", tank: "#b9d3ee", ext: "#e6d3e8", laptop: "#cfd6dd" };
  const PEOPLE = ["#b7c9ea", "#f0c090", "#c3dc9d", "#cdbdea"];
  const MOVE = 1.5, GAP = 0.35, REST = 1.1; // giây

  let box, current, stepIndex = 0, clock, frame, seen = true, nodes, svg, layer, flowLayer, packets = [], u = 30;

  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    parent?.append(e);
    return e;
  };
  const shade = (hex, f) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * f).toString(16).padStart(2, "0")).join("");

  // Phép chiếu isometric: (x sang phải-dưới, y lên trên, z sang trái-dưới)
  const iso = (x, y, z) => [(x - z) * 0.866 * u, (x + z) * 0.5 * u - y * u];
  const poly = (g, pts, fill, extra = {}) => el("polygon", { points: pts.map((p) => iso(...p).join(",")).join(" "), fill, ...extra }, g);
  const line = (g, a, b, extra = {}) => {
    const [x1, y1] = iso(...a), [x2, y2] = iso(...b);
    return el("line", { x1, y1, x2, y2, ...extra }, g);
  };

  // Khối hộp: tâm (cx, cz), đáy y, rộng w, sâu d, cao h
  function prism(g, color, w, d, h, cx = 0, y = 0, cz = 0) {
    const x0 = cx - w / 2, x1 = cx + w / 2, z0 = cz - d / 2, z1 = cz + d / 2, t = y + h;
    poly(g, [[x0, y, z1], [x1, y, z1], [x1, t, z1], [x0, t, z1]], shade(color, 0.9));
    poly(g, [[x1, y, z0], [x1, y, z1], [x1, t, z1], [x1, t, z0]], shade(color, 0.8));
    poly(g, [[x0, t, z0], [x1, t, z0], [x1, t, z1], [x0, t, z1]], color);
  }

  function cylinder(g, color, r, h, y = 0, extra = {}) {
    const rx = r * 1.22 * u, ry = r * 0.707 * u, top = -(y + h) * u, bottom = -y * u;
    el("path", { d: `M ${-rx} ${top} V ${bottom} A ${rx} ${ry} 0 0 0 ${rx} ${bottom} V ${top} Z`, fill: shade(color, 0.86), ...extra }, g);
    el("ellipse", { cx: 0, cy: top, rx, ry, fill: color, ...extra }, g);
  }

  function person(g, color, x, z, hat) {
    const [px, py] = iso(x, 0.12, z), s = u / 30;
    el("rect", { x: px - 10 * s, y: py - 30 * s, width: 20 * s, height: 30 * s, rx: 10 * s, fill: color }, g);
    el("circle", { cx: px, cy: py - 39 * s, r: 9.5 * s, fill: "#fdf6ea" }, g);
    if (hat) {
      el("path", { d: `M ${px - 14 * s} ${py - 44 * s} H ${px + 14 * s} M ${px - 8 * s} ${py - 44 * s} V ${py - 54 * s} H ${px + 8 * s} V ${py - 44 * s}`, fill: INK, "stroke-width": 3 * s }, g);
    }
  }

  // Vẽ phần thân của một khối, trả về chiều cao để đặt mũi tên
  function body(g, kind, color, level) {
    switch (kind) {
      case "user": person(g, color, 0, 0); return 1.7;
      case "thief": person(g, "#6d6478", 0, 0, true); return 1.9;
      case "db":
        for (let i = 0; i < 3; i++) cylinder(g, color, 0.72, 0.46, 0.1 + i * 0.52);
        return 1.65;
      case "tank": {
        const h = Math.max(0.03, level) * 1.8;
        cylinder(g, "#ffffff", 0.74, 1.9, 0.1, { "fill-opacity": 0.35 });
        cylinder(g, color, 0.7, h, 0.1);
        el("ellipse", { cx: 0, cy: -2 * u, rx: 0.74 * 1.22 * u, ry: 0.74 * 0.707 * u, fill: "none" }, g);
        return 1.9;
      }
      case "laptop":
        prism(g, color, 1.1, 1.5, 0.14, 0.15, 0.1);
        prism(g, color, 0.14, 1.5, 1.05, -0.45, 0.24);
        poly(g, [[-0.375, 0.36, -0.62], [-0.375, 0.36, 0.62], [-0.375, 1.17, 0.62], [-0.375, 1.17, -0.62]], "#fdf9f1");
        return 1.3;
      case "queue":
        prism(g, "#fdf9f1", 2, 1, 0.14, 0, 0.1);
        for (let i = 0; i < 4; i++) prism(g, color, 0.3, 0.8, 0.6, -0.72 + i * 0.48, 0.24);
        return 0.9;
      case "doc":
        prism(g, color, 0.16, 1.15, 1.5, 0, 0.1);
        for (let i = 0; i < 4; i++) line(g, [0.09, 1.3 - i * 0.27, -0.4], [0.09, 1.3 - i * 0.27, i === 3 ? 0 : 0.4]);
        return 1.6;
      case "wall":
        prism(g, color, 0.34, 1.8, 1.7, 0, 0.1);
        for (let i = 1; i < 4; i++) line(g, [0.17, 0.1 + i * 0.425, -0.9], [0.17, 0.1 + i * 0.425, 0.9]);
        return 1.8;
      case "layer":
        prism(g, color, 3, 1.9, 0.45);
        return 0.45;
      case "ext":
        el("path", { d: "M -30 0 C -48 0 -48 -28 -28 -28 C -30 -52 8 -60 16 -38 C 36 -48 52 -22 36 -12 C 46 -2 34 0 26 0 Z", fill: color, transform: `translate(0 ${-0.45 * u}) scale(${u / 30})` }, g);
        return 1.8;
      case "box":
        prism(g, color, 1.35, 1.35, 0.95, 0, 0.1);
        prism(g, color, 1.45, 1.45, 0.2, 0, 1.05);
        return 1.3;
      default: // server
        prism(g, color, 1.35, 1.35, 1.6, 0, 0.1);
        for (let i = 0; i < 3; i++) {
          line(g, [-0.45, 1.35 - i * 0.4, 0.68], [0.45, 1.35 - i * 0.4, 0.68], { "stroke-width": 3 });
          line(g, [0.68, 1.35 - i * 0.4, -0.45], [0.68, 1.35 - i * 0.4, -0.2], { "stroke-width": 3 });
        }
        return 1.7;
    }
  }

  function draw3d(node, state = {}) {
    const kind = state.kind ?? "normal", g = node.g;
    g.replaceChildren();
    const color = STATE[kind] ?? (node.kind === "user" ? PEOPLE[node.index % PEOPLE.length] : BASE[node.kind] ?? BASE.server);
    g.classList.toggle("off", kind === "off");
    if (node.kind !== "layer") {
      const tile = kind === "normal" ? "#fdf9f1" : shade(STATE[kind], 1);
      prism(g, tile, 2, 2, 0.1, 0, -0.02);
    }
    node.h = body(g, node.kind, color, state.level ?? 1);
    node.sub.textContent = state.text ?? node.text ?? "";
    node.tag.dataset.state = kind;
  }

  function build() {
    const W = box.clientWidth, narrow = W < 560;
    box.lastWidth = W;
    const list = current.nodes, span = (vals) => [Math.min(...vals), Math.max(...vals)];
    const stacked = list.some((n) => n.kind === "layer");
    const [x0, x1] = span(list.map((n) => n.x)), [z0, z1] = span(list.map((n) => n.z));

    // Màn rộng: luồng đi từ trái sang phải, dốc nhẹ lên. Màn hẹp: đi từ trên xuống.
    const side = narrow ? 68 : 80;
    let place;
    if (stacked) {
      u = narrow ? 26 : 36;
      place = () => [0, 0];
    } else if (narrow) {
      const across = z1 > z0 ? Math.min(180, (W - side * 2) / (z1 - z0)) : 0;
      u = across && across * 0.7 < 100 ? 19 : 23;
      // Chỉ giãn theo những cặp khối thật sự nằm trên dưới nhau
      const need = list.flatMap((a) => list.filter((b) => b.x > a.x && Math.abs(b.z - a.z) < 0.9).map((b) => (132 - (b.z - a.z) * 14) / (b.x - a.x)));
      const down = Math.max(128, ...need);
      place = (n) => [(n.z - (z0 + z1) / 2) * across, n.x * down + n.z * 14];
    } else {
      const along = x1 > x0 ? Math.min(210, (W - side * 2) / (x1 - x0)) : 0;
      u = along && along < 165 ? 25 : 30;
      // Khoảng cách giữa hai hàng đủ để nhãn của khối trên không đè khối dưới
      const gaps = list.flatMap((a) => list.filter((b) => a.x === b.x && b.z > a.z).map((b) => b.z - a.z));
      const row = Math.max(150, gaps.length ? 146 / Math.min(...gaps) : 0);
      place = (n) => [(n.x - (x0 + x1) / 2) * along, n.z * row - n.x * along * 0.14];
    }

    box.replaceChildren();
    svg = el("svg", {}, box);
    const defs = el("defs", {}, svg);
    const grid = el("pattern", { id: "grid", width: 41.6, height: 24, patternUnits: "userSpaceOnUse" }, defs);
    el("path", { d: "M0 0 L41.6 24 M0 24 L41.6 0", class: "gridline" }, grid);
    const marker = el("marker", { id: "arrow", viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 9, markerHeight: 9, markerUnits: "userSpaceOnUse", orient: "auto-start-reverse" }, defs);
    el("path", { d: "M0 0 L10 5 L0 10 Z", fill: INK }, marker);
    el("rect", { width: "100%", height: "100%", fill: "url(#grid)" }, svg);
    const world = el("g", {}, svg);
    flowLayer = el("g", {}, world);
    layer = el("g", {}, world);
    const dots = el("g", {}, world);
    const tags = document.createElement("div");
    tags.className = "labels";
    box.append(tags);

    nodes = new Map(list.map((n, index) => {
      const [x, y] = place(n);
      const tag = document.createElement("div"), name = document.createElement("b"), sub = document.createElement("span");
      tag.className = n.kind === "layer" ? "tag beside" : "tag";
      name.textContent = n.label;
      tag.append(name, sub);
      tags.append(tag);
      const lift = n.kind === "layer" ? (n.y ?? 0) * (narrow ? 0.82 : 0.56) * u : 0;
      return [n.id, { ...n, text: n.sub, index, px: x, py: y - lift, tag, sub }];
    }));
    // Vẽ từ xa đến gần (lớp chồng: từ dưới lên)
    const order = [...nodes.values()].sort((a, b) => (stacked ? b.py - a.py : a.py - b.py));
    for (const n of order) n.g = el("g", { class: "node", transform: `translate(${n.px} ${n.py})` }, layer);
    for (const n of order) draw3d(n);

    // Khối cùng hàng đứng sát nhau thì thu hẹp nhãn cho khỏi chạm
    for (const a of nodes.values()) {
      const near = [...nodes.values()].filter((b) => b !== a && Math.abs(b.py - a.py) < 60 && !stacked).map((b) => Math.abs(b.px - a.px));
      const gap = Math.min(...near);
      if (gap < 120) Object.assign(a.tag.style, { maxWidth: gap - 6 + "px", padding: "2px 4px" });
    }

    // Khung vừa khít hình, chừa chỗ cho nhãn
    const all = [...nodes.values()];
    const [minX, maxX] = span(all.map((n) => n.px)), [minY, maxY] = span(all.map((n) => n.py));
    const top = stacked ? u * 2 + 30 : u * 2.4 + 46, bottom = stacked ? u * 1.6 + 20 : u + (narrow ? 78 : 58);
    const H = Math.round(Math.max(stacked ? 260 : 300, maxY - minY + top + bottom));
    const dx = stacked ? W * (narrow ? 0.27 : 0.4) : W / 2 - (minX + maxX) / 2;
    const dy = (H - (maxY - minY) - top - bottom) / 2 + top - minY;
    world.setAttribute("transform", `translate(${dx} ${dy})`);
    box.style.height = H + "px";
    svg.setAttribute("width", W);
    svg.setAttribute("height", H);

    for (const n of all) {
      n.sx = n.px + dx;
      n.sy = n.py + dy;
      if (n.kind === "layer") {
        const [cx, cy] = iso(1.5, 0.22, -0.95);
        Object.assign(n.tag.style, { left: n.sx + cx + 10 + "px", top: n.sy + cy + "px" });
      } else {
        Object.assign(n.tag.style, { left: n.sx + "px", top: n.sy + u + 2 + "px" });
      }
    }
    svg.dots = dots;
    svg.tags = tags;
    svg.offset = [dx, dy];
    step(stepIndex);
  }

  const anchor = (n) => [n.px, n.py - n.h * 0.5 * u];

  function step(i) {
    stepIndex = i;
    const s = current.steps[i];
    for (const n of nodes.values()) draw3d(n, s.state[n.id]);

    // Đường nối: mờ cho mọi đường trong ví dụ, đậm cho đường đang chạy
    flowLayer.replaceChildren();
    const ends = (f) => {
      const a = anchor(nodes.get(f.from)), b = anchor(nodes.get(f.to));
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, cut = Math.min(u * 1.35, len * 0.3);
      const d = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
      return [[a[0] + d[0] * cut, a[1] + d[1] * cut], [b[0] - d[0] * cut, b[1] - d[1] * cut]];
    };
    const drawn = new Set();
    const link = (f, cls) => {
      const key = [f.from, f.to].sort().join();
      if (drawn.has(key)) return;
      drawn.add(key);
      const [a, b] = ends(f);
      el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: cls, ...(cls === "live" ? { "marker-end": "url(#arrow)" } : {}) }, flowLayer);
    };
    s.flows.forEach((f) => link(f, "live"));
    current.steps.flatMap((x) => x.flows).forEach((f) => link(f, "idle"));

    for (const p of packets) { p.dots.forEach((d) => d.remove()); p.pill.remove(); }
    let start = 0;
    packets = s.flows.map((f, k) => {
      if (k && !f.together) start += MOVE + GAP;
      const [a, b] = ends(f);
      const dots = [0, 1, 2].map((n) => el("circle", { r: 6 - n, class: "dot" }, svg.dots));
      const pill = document.createElement("div");
      pill.className = "packet";
      pill.textContent = (f.blocked ? "✕ " : "") + f.label;
      svg.tags.append(pill);
      return { ...f, a, b, dots, pill, start };
    });
    clock = performance.now();
    loop();
  }

  function paint(now) {
    const total = (packets.at(-1)?.start ?? 0) + MOVE + REST;
    const t = still.matches ? 0 : ((now - clock) / 1000) % total;
    const [dx, dy] = svg.offset;
    for (const p of packets) {
      const raw = still.matches ? 0.5 : (t - p.start) / MOVE;
      const on = raw >= 0 && raw <= (p.blocked ? 1.5 : 1.12);
      p.pill.hidden = !on || !p.label;
      const hit = p.blocked && raw > 0.85;
      p.dots.forEach((dot, n) => {
        const k = Math.max(0, Math.min(raw - n * 0.11, 1)), e = k * k * (3 - 2 * k) * (p.blocked ? 0.8 : 1);
        const x = p.a[0] + (p.b[0] - p.a[0]) * e, y = p.a[1] + (p.b[1] - p.a[1]) * e;
        dot.setAttribute("cx", x);
        dot.setAttribute("cy", y);
        dot.style.display = on && raw - n * 0.11 >= 0 ? "" : "none";
        dot.classList.toggle("hit", hit);
        if (!n) Object.assign(p.pill.style, { left: x + dx + "px", top: y + dy - 10 + "px" });
      });
      p.pill.classList.toggle("hit", hit);
    }
  }

  function loop() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame((now) => {
      if (!box?.isConnected) return;
      paint(now);
      if (seen && !still.matches) loop();
    });
  }

  const resize = new ResizeObserver(() => { if (box?.isConnected && box.clientWidth !== box.lastWidth) build(); });
  const view = new IntersectionObserver((e) => { seen = e.at(-1).isIntersecting; if (seen && box?.isConnected) loop(); });

  return {
    mount(target, example) {
      box = target;
      current = example;
      stepIndex = 0;
      packets = [];
      build();
      resize.disconnect();
      view.disconnect();
      resize.observe(box);
      view.observe(box);
    },
    step,
    replay: () => step(stepIndex),
    duration: () => ((packets.at(-1)?.start ?? 0) + MOVE + REST) * 1000,
  };
})();
