// Shared pieces for the project films. Every scene is a function of time, so render.mjs can capture it.
const clamp = (x) => Math.min(1, Math.max(0, x));
const io = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
const out = (x) => 1 - (1 - x) ** 4;
const into = (x) => x ** 3;
const pop = (x) => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2; // overshoots a little, then settles
const seg = (t, a, b, ease = io) => ease(clamp((t - a) / (b - a)));
const mix = (a, b, k) => a + (b - a) * k;
const show = (t, a, b, fade = 0.2) => clamp((t - a) / fade) * (1 - clamp((t - b + fade) / fade));

const stage = document.getElementById("stage");
function el(parent, className = "", style = {}, html = "") {
  const node = document.createElement("div");
  node.className = className; Object.assign(node.style, style); node.innerHTML = html; parent.append(node);
  return node;
}
const put = (node, x, y, scale = 1, turn = 0) => { node.style.transform = `translate(${x}px, ${y}px) rotate(${turn}deg) scale(${scale})`; };
const see = (node, k) => { node.style.opacity = k; node.style.visibility = k > 0.001 ? "visible" : "hidden"; };

const ICONS = {
  layers: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83zM2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
  news: "M15 18h-5M18 14h-8M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2M10 6h8v4h-8z",
  twitter: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
  music: "M12 18a4 4 0 1 1-8 0a4 4 0 1 1 8 0M12 18V2l7 4",
  instagram: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01",
  facebook: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
  search: "M21 21l-4.34-4.34M19 11a8 8 0 1 1-16 0a8 8 0 1 1 16 0",
  file: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7zM14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8",
  folder: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z",
  sheet: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7zM14 2v4a2 2 0 0 0 2 2h4M8 13h2M14 13h2M8 17h2M14 17h2",
  history: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5M12 7v5l4 2",
  send: "M3.71 3.05a.5.5 0 0 0-.68.63l2.84 7.63a2 2 0 0 1 0 1.4l-2.84 7.62a.5.5 0 0 0 .68.63l18-8.5a.5.5 0 0 0 0-.9zM6 12h16",
  user: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M16 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0",
  clipboard: "M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 14l2 2 4-4",
  pen: "M21.17 6.81a1 1 0 0 0-3.98-3.98L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5zM15 5l4 4",
  monitor: "M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 21h8M12 17v4",
  briefcase: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16M4 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",
  check: "M20 6L9 17l-5-5",
  lock: "M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4",
  book: "M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  camera: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3zM15 13a3 3 0 1 1-6 0a3 3 0 1 1 6 0",
  home: "M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 21v-8h6v8",
  server: "M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2zM6 6h.01M6 18h.01",
  database: "M21 5c0 1.66-4 3-9 3S3 6.66 3 5s4-3 9-3 9 1.34 9 3zM3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5M3 12c0 1.66 4 3 9 3s9-1.34 9-3",
  zap: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
  branch: "M6 3v12M21 6a3 3 0 1 1-6 0a3 3 0 1 1 6 0M9 18a3 3 0 1 1-6 0a3 3 0 1 1 6 0M18 9a9 9 0 0 1-9 9",
  box: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16zM3.3 7l8.7 5 8.7-5M12 22V12",
  cross: "M18 6L6 18M6 6l12 12",
  bell: "M10.27 21a2 2 0 0 0 3.46 0M3.26 15.33A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.67C19.41 13.96 18 12.5 18 8A6 6 0 0 0 6 8c0 4.5-1.41 5.96-2.74 7.33",
  spark: "M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.13-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.13a.5.5 0 0 1 .96 0l1.58 6.13a2 2 0 0 0 1.44 1.44l6.13 1.58a.5.5 0 0 1 0 .96l-6.13 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.13a.5.5 0 0 1-.96 0z",
  chart: "M3 3v16a2 2 0 0 0 2 2h16M8 17v-5M13 17V7M18 17v-8",
};
const icon = (name, size) => `<svg style="flex:none;display:block" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${ICONS[name]}"/></svg>`;
/** A sentence that arrives word by word; `*word*` is the coloured one. */
function line(parent, words, top, size) {
  const row = el(parent, "line", { top: `${top}px`, fontSize: `${size}px`, gap: "0.25em" });
  const spans = words.split(" ").map((word) => { const s = document.createElement("span"); s.textContent = word.replaceAll("*", "").replaceAll("_", " "); if (word.startsWith("*")) s.className = "key"; row.append(s); return s; });
  return (t, a, b, step = 0.09) => {
    const gone = seg(t, b - 0.25, b, into);
    see(row, t < a ? 0 : 1 - gone); row.style.transform = `translateY(${gone * -30}px)`;
    spans.forEach((s, i) => { const k = seg(t, a + i * step, a + i * step + 0.4, out); s.style.opacity = k; s.style.transform = `translateY(${(1 - k) * 34}px)`; });
  };
}
/** Typed text with a caret; `*` marks where the coloured word starts. */
function typed(parent, words, top, size) {
  const row = el(parent, "line", { top: `${top}px`, fontSize: `${size}px`, whiteSpace: "pre" }, '<span></span><span class="key"></span><div class="caret"></div>');
  const [plain, key, caret] = row.children, at = words.indexOf("*"), all = words.replace("*", "");
  return (t, a, b, off) => {
    const n = Math.round(clamp((t - a) / (b - a)) * all.length);
    plain.textContent = all.slice(0, at < 0 ? n : Math.min(n, at)); key.textContent = at < 0 ? "" : all.slice(at, Math.max(at, n));
    caret.style.opacity = t < b + 0.1 || t % 0.7 < 0.4 ? 1 : 0;
    const gone = seg(t, off - 0.25, off, into); see(row, t < a - 0.15 ? 0 : 1 - gone); row.style.transform = `translateY(${gone * -30}px)`;
  };
}
/** The hand cursor; its fingertip sits on (x, y). */
function hand(parent, size = 74) {
  const node = el(parent, "", { left: 0, top: 0, zIndex: 50, filter: "drop-shadow(0 8px 9px #1b2a5a55)" }, `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="#fff" stroke="#23283a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path d="M6 14V4a2 2 0 0 1 4 0v5a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v1a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82z"/><path fill="none" d="M10 9v2.5M14 10v1.5M18 11v1"/></svg>`);
  return (x, y, press, k) => { node.style.transform = `translate(${x - size / 3}px, ${y - size * 0.09}px) scale(${1 - press * 0.16}) rotate(${-6 + press * -4}deg)`; node.style.transformOrigin = "33% 9%"; see(node, k); };
}

/** An arrow cursor, with an optional name tag; its tip sits on (x, y). */
function arrow(parent, fill = "#fff", stroke = "#2b3350", tag = "") {
  const node = el(parent, "", { left: 0, top: 0, zIndex: 50, filter: "drop-shadow(0 6px 8px #2b335040)", transformOrigin: "0 0" }, `<svg style="display:block" width="46" height="46" viewBox="0 0 24 24" fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"><path d="M4 4l6.6 16.2a.5.5 0 0 0 .95-.05L13.4 13.4l6.75-1.85a.5.5 0 0 0 .05-.95z"/></svg>${tag && `<div style="left:38px;top:36px;padding:9px 18px;border-radius:12px;background:${fill};color:#fff;font-size:22px;font-weight:500;white-space:nowrap">${tag}</div>`}`);
  return (x, y, press, k) => { node.style.transform = `translate(${x - 7}px, ${y - 7}px) scale(${1 - press * 0.18})`; see(node, k); };
}
/** A sentence revealed letter by letter. `*word*` runs from one accent colour to the other. */
function letters(parent, words, top, size, { ink, from, to, weight = 500, tumble = false }) {
  const row = el(parent, "line", { top: `${top}px`, fontSize: `${size}px`, fontWeight: weight, whiteSpace: "pre" }), all = [];
  let key = false;
  for (const ch of words) {
    if (ch === "*") { key = !key; continue; }
    const s = document.createElement("span"); s.textContent = ch; if (ch === " ") s.style.width = "0.26em"; row.append(s); all.push({ s, key });
  }
  const keys = all.filter((l) => l.key);
  all.forEach(({ s, key: k }) => { s.style.color = k ? `color-mix(in srgb, ${to} ${(keys.findIndex((l) => l.s === s) / Math.max(1, keys.length - 1)) * 100}%, ${from})` : ink; });
  return (t, a, b, step = 0.028) => {
    const gone = seg(t, b - 0.25, b, into); see(row, t < a ? 0 : 1 - gone);
    all.forEach(({ s }, i) => {
      const k = seg(t, a + i * step, a + i * step + (tumble ? 0.5 : 0.35), tumble ? pop : out), r = Math.sin(i * 7.3);
      s.style.opacity = clamp(k * 2); s.style.transform = tumble ? `translate(${(1 - k) * r * 60}px, ${(1 - k) * -90 - gone * 40}px) rotate(${(1 - k) * r * 80}deg)` : `translateY(${(1 - k) * 22 - gone * 26}px)`;
      if (!tumble) s.style.filter = k < 1 ? `blur(${(1 - k) * 6}px)` : "";
    });
  };
}
const rule = (parent, x, y, w, h, color = "#d9d3d1") => el(parent, "", { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px`, borderRadius: "99px", background: color, transformOrigin: "0 50%" });
/** One of the Casetudy hero's three documents: a checklist, an open book, or a page. `u` is its width. */
function doc(parent, kind, u) {
  const node = el(parent, "", { width: `${u}px`, height: `${u * 0.72}px`, borderRadius: `${u * 0.045}px`, background: "#fff", boxShadow: "0 2px 6px #7a2a0f14, 0 28px 60px -20px #c2481e4a", overflow: "hidden" }), at = (x, y, w, h, c) => rule(node, x * u, y * u, w * u, h * u, c); node.ticks = [];
  if (kind === 0) { at(0.08, 0.08, 0.2, 0.024, "#ece7e5"); at(0.08, 0.135, 0.58, 0.032, "#cbc4c1"); at(0.08, 0.25, 0.28, 0.028, "#ea5d31"); [0.35, 0.46, 0.57].forEach((y) => { const b = el(node, "", { left: `${0.08 * u}px`, top: `${y * u}px`, width: `${0.065 * u}px`, height: `${0.065 * u}px`, borderRadius: `${0.016 * u}px`, background: "#fdeae3", border: `${0.007 * u}px solid #ea5d31`, color: "#ea5d31", display: "grid", placeItems: "center" }, icon("check", 0.045 * u)); node.ticks.push(b.firstElementChild); at(0.18, y + 0.024, 0.62 - y * 0.3, 0.017); }); }
  if (kind === 1) { el(node, "", { left: "50%", top: 0, bottom: 0, width: "3px", marginLeft: "-1.5px", background: "#cdd3e6" }); [0.06, 0.55].forEach((x, i) => { at(x, 0.07, 0.24, 0.022, "#cbc4c1"); at(x, 0.135, 0.38, 0.03, "#ea5d31"); [0.24, 0.29, 0.34, 0.41, 0.46, 0.51, 0.58].forEach((y, j) => at(x, y, [0.38, 0.35, 0.28, 0.38, 0.33, 0.37, 0.2][(j + i) % 7], 0.014)); }); el(node, "", { right: `${0.06 * u}px`, top: 0, width: `${0.09 * u}px`, height: `${0.12 * u}px`, background: "linear-gradient(#f3a184, #ea5d31)", clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%)" }); }
  if (kind === 2) { at(0.08, 0.08, 0.16, 0.022, "#cbc4c1"); at(0.08, 0.14, 0.56, 0.036, "#ea5d31"); at(0.08, 0.2, 0.4, 0.036, "#f6b79f"); [0.31, 0.36, 0.41].forEach((y, i) => at(0.08, y, [0.82, 0.76, 0.8][i], 0.015)); el(node, "", { left: `${0.08 * u}px`, top: `${0.48 * u}px`, width: `${0.84 * u}px`, height: `${0.2 * u}px`, borderRadius: `${0.03 * u}px`, background: "linear-gradient(120deg, #ffe1d6, #ffc3ad)" }); }
  return node;
}
/** Hands the scenes to render.mjs. `paper` is the colour the loop dips to. */
function film(scenes, paper = "#fdfdff") {
  window.scene = async (name, w, h) => {
    stage.replaceChildren(); stage.style.background = paper;
    await Promise.all([400, 500, 600].map((weight) => document.fonts.load(`${weight} 20px Saans`)));
    const pose = scenes[name](w, h), dip = el(stage, "full", { background: paper, zIndex: 99 });
    window.pose = (t) => { pose(t); dip.style.opacity = Math.max(name === "flow" ? 0 : 1 - clamp(t / 0.2), clamp((t - 9.75) / 0.2)); return new Promise((done) => requestAnimationFrame(() => done())); };
  };
}

export { arrow, clamp, doc, el, film, hand, icon, into, io, letters, line, mix, out, pop, put, see, seg, show, stage, typed };
