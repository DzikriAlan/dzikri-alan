// Cost Control: budgets as rings that fill, costs orbiting them, and a tilted dashboard whose rows lift.
// White paper with the app's teal in one corner and coral in the other. No figures: the real ones are the client's.
import { arrow, clamp, el, film, icon, into, io, letters, mix, out, pop, put, see, seg, show, stage } from "./lib.js";

const INK = "#1d3b42", TEAL = "#17a2b8", CORAL = "#ff6b5e";
const TONE = { ink: INK, from: "#0e8ea3", to: "#2cc4c0" };
const SHADOW = "0 2px 6px #0b5a6814, 0 28px 64px -20px #0f7f9447";
const FILL = "linear-gradient(140deg, #35c6cf, #128da2)";
let serial = 0;

/** Teal and coral light drifting in from two corners. */
function glow(parent) {
  const a = el(parent, "", { left: "-35%", top: "-70%", width: "110%", height: "130%", background: "radial-gradient(closest-side, #a5e8eecc, #d6f6f780 55%, transparent)" }), b = el(parent, "", { right: "-35%", bottom: "-75%", width: "105%", height: "130%", background: "radial-gradient(closest-side, #ffc9c099, #ffe6e066 55%, transparent)" });
  return (t) => { const s = Math.sin((t / 10) * Math.PI * 2), c = Math.cos((t / 10) * Math.PI * 2); a.style.transform = `translate(${s * 6}%, ${c * 5}%)`; b.style.transform = `translate(${c * 6}%, ${s * 5}%)`; };
}
/** A budget ring with an icon inside; `fill(k)` draws it. */
function ring(parent, size, glyph, stops = ["#2cc4c0", "#0e8ea3"], width = 9) {
  const id = `r${serial++}`, node = el(parent, "", { width: `${size}px`, height: `${size}px` }, `<svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" stroke-width="${width}" stroke-linecap="round" style="transform:rotate(-90deg);display:block"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${stops[0]}"/><stop offset="1" stop-color="${stops[1]}"/></linearGradient></defs><circle cx="50" cy="50" r="42" stroke="#e3f1f4"/><circle cx="50" cy="50" r="42" stroke="url(#${id})" pathLength="1" stroke-dasharray="1.2"/></svg><div style="inset:0;display:grid;place-items:center;color:${stops[1]}">${glyph ? icon(glyph, size * 0.34) : ""}</div>`), arc = node.querySelectorAll("circle")[1];
  return Object.assign(node, { fill: (k) => { arc.style.strokeDashoffset = 1.2 - clamp(k) * 1; arc.style.opacity = k > 0.01 ? 1 : 0; } });
}
const card = (parent, w, h, style = {}) => el(parent, "", { width: `${w}px`, height: `${h}px`, borderRadius: "28px", background: "#fff", border: "1.5px solid #d9eef2", boxShadow: SHADOW, ...style });
const bar = (parent, x, y, w, h, color = "#dcebef") => el(parent, "", { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px`, borderRadius: "99px", background: color, transformOrigin: "0 50%" });
/** A line chart that draws itself. */
function chart(parent, x, y, w, h) {
  const P = [[0, 0.82], [0.17, 0.6], [0.33, 0.68], [0.5, 0.36], [0.67, 0.46], [0.84, 0.18], [1, 0.1]].map(([a, b]) => [a * w, b * h]), d = P.map(([a, b], i) => { if (!i) return `M${a} ${b}`; const m = (P[i - 1][0] + a) / 2; return `C${m} ${P[i - 1][1]} ${m} ${b} ${a} ${b}`; }).join(""), id = `r${serial++}`;
  const node = el(parent, "", { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` }, `<svg width="${w}" height="${h}" fill="none" style="overflow:visible"><defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="#35c6cf55"/><stop offset="1" stop-color="#35c6cf00"/></linearGradient></defs>${[0.25, 0.5, 0.75, 1].map((r) => `<path d="M0 ${r * h}H${w}" stroke="#e6f1f3" stroke-width="2"/>`).join("")}<path d="${d}V${h}H0Z" fill="url(#${id})"/><path d="${d}" stroke="${TEAL}" stroke-width="6" stroke-linecap="round" pathLength="1" stroke-dasharray="1"/><circle cx="${w}" cy="${h * 0.1}" r="10" fill="#fff" stroke="${TEAL}" stroke-width="6"/></svg>`), all = node.querySelectorAll("path"), dot = node.querySelector("circle");
  return (k) => { all[5].style.strokeDashoffset = 1 - clamp(k); all[5].style.opacity = k > 0.01 ? 1 : 0; all[4].style.opacity = clamp(k * 1.6 - 0.6); dot.style.opacity = clamp((k - 0.94) / 0.06); };
}
/** The app's own sign-in card, without the client's logo. `scale` sizes everything. */
function login(parent, scale = 1) {
  const z = (n) => `${n * scale}px`, node = el(parent, "", { width: z(480), height: z(400) }, `<div style="left:0;right:0;top:0;text-align:center;font-size:${z(58)};letter-spacing:0;color:#495057"><b style="font-weight:500">COST</b>CONTROL</div>`);
  const fields = [["user", "Username"], ["lock", "Password"]].map(([g, s], i) => { const f = el(node, "", { left: 0, top: z(100 + i * 86), width: z(480), height: z(64), display: "flex", borderRadius: z(9), background: "#fff", border: "2px solid #ced9de", overflow: "hidden", fontSize: z(28) }, `<div style="position:static;width:${z(66)};background:#eef3f5;border-right:2px solid #ced9de;display:grid;place-items:center;color:#495057">${icon(g, 28 * scale)}</div><span style="padding-left:${z(20)};line-height:${z(60)}"></span>`); return { f, text: f.lastElementChild, name: s }; });
  const key = el(node, "", { left: z(165), top: z(290), width: z(150), height: z(70), borderRadius: z(10), background: TEAL, color: "#fff", display: "grid", placeItems: "center", fontSize: z(28), boxShadow: `0 ${z(16)} ${z(30)} -${z(12)} #17a2b8aa` }, "LOGIN");
  node.key = key;
  node.type = (a, b, t) => [a, b].forEach((k, i) => { const { f, text, name } = fields[i], n = Math.round(clamp(k) * 8), on = k > 0 && k < 1; text.innerHTML = (n ? "•".repeat(n) : on ? "" : name) + (on ? `<i style="display:inline-block;width:2px;height:1.1em;margin-left:3px;vertical-align:-0.2em;background:${INK};opacity:${t % 0.5 < 0.3 ? 1 : 0}"></i>` : ""); text.style.color = n ? INK : "#9aa7ad"; f.style.borderColor = on ? "#80bdff" : "#ced9de"; });
  return node;
}
/** The dashboard: a chart, then rows of budgets. Nothing in it is readable data. */
function dashboard(parent, w, h) {
  const node = card(parent, w, h, { borderRadius: "30px", transformStyle: "preserve-3d" });
  ["chart", "sheet", "folder", "users"].forEach((g, i) => el(node, "", { left: "26px", top: `${34 + i * 74}px`, width: "54px", height: "54px", borderRadius: "16px", display: "grid", placeItems: "center", background: i ? "none" : FILL, color: i ? "#a9c3ca" : "#fff" }, icon(g, 28)));
  const main = card(node, w * 0.52, 230, { left: "110px", top: "34px", boxShadow: "none" }), draw = chart(main, 32, 40, w * 0.52 - 70, 150), side = card(node, w * 0.48 - 170, 230, { left: `${w * 0.52 + 134}px`, top: "34px", boxShadow: "none" }), total = ring(side, 170, "chart"); Object.assign(total.style, { left: `${(w * 0.48 - 173) / 2 - 85}px`, top: "28px" });
  const rows = [0, 1, 2, 3].map((i) => { const r = card(node, w - 146, 88, { left: "110px", top: `${290 + i * 104}px`, borderRadius: "22px", boxShadow: "none" }), g = ring(r, 60, "", i === 1 ? ["#ff9d7e", CORAL] : undefined, 13); Object.assign(g.style, { left: "20px", top: "12px" }); bar(r, 104, 26, 170 + i * 22, 14, "#c4dbe1"); bar(r, 104, 50, 110, 10); bar(r, w * 0.44, 37, w * 0.3, 14, "#e6f1f3"); return { r, g, b: bar(r, w * 0.44, 37, w * 0.3, 14, i === 1 ? "linear-gradient(90deg, #ff9d7e, #ff6b5e)" : "linear-gradient(90deg, #2cc4c0, #17a2b8)"), part: [0.62, 0.9, 0.44, 0.7][i] }; });
  node.play = (t, a, lift = 0) => { draw((t - a) / 1); total.fill(seg(t, a + 0.1, a + 1.1, out) * 0.68); rows.forEach(({ r, g, b, part }, i) => { const k = seg(t, a + 0.15 + i * 0.12, a + 0.65 + i * 0.12, out), grow = seg(t, a + 0.4 + i * 0.12, a + 1.2 + i * 0.12, out); r.style.opacity = k; const up = i === 1 ? lift : 0; r.style.transform = `translate3d(0, ${(1 - k) * 60}px, ${up * 70}px)`; r.style.boxShadow = up ? `0 ${up * 40}px ${up * 60}px -20px #0f7f9466` : "none"; g.fill(grow * part); b.style.transform = `scaleX(${grow * part})`; }); };
  return node;
}

const SCENES = {
  flow(w) {
    const light = glow(stage);
    // A budget, drawn as a ring; the sentence opens beside it.
    const first = card(stage, 300, 300), r1 = ring(first, 210, "chart"); Object.assign(r1.style, { left: "43px", top: "43px" }); const beside = el(stage, "", { left: "560px", top: "240px", width: "600px", height: "240px" }), a1 = letters(beside, "Every project", 10, 86, TONE), a2 = letters(beside, "has a *budget*", 116, 86, TONE);
    // Costs arriving from every side.
    const hub = ring(stage, 210, "chart"), spots = ["briefcase", "users", "file", "monitor", "folder", "sheet"].map((g, i) => el(stage, "", { width: "96px", height: "96px", margin: "-48px", left: 0, top: 0, borderRadius: "50%", background: "#fff", color: i % 2 ? CORAL : TEAL, boxShadow: SHADOW, display: "grid", placeItems: "center" }, icon(g, 42))), many = letters(stage, "and *a lot of costs*", 588, 72, { ...TONE, from: "#f2574a", to: "#ff9d7e" });
    const door = login(stage, 1.12); Object.assign(door.style, { left: `${w / 2 - 269}px`, top: "146px" }); const point = arrow(stage);
    const view = el(stage, "full", { perspective: "1500px" }), board = dashboard(view, 1040, 730); Object.assign(board.style, { left: "120px", top: "170px" }); const see1 = letters(stage, "See it all *at a glance*", 48, 76, TONE);
    const mark = ring(stage, 170, "check"), name = letters(stage, "Cost *Control*", 288, 128, TONE), tag = letters(stage, "Every cost, in one place.", 446, 42, { ...TONE, weight: 400 });
    return (t) => {
      light(t);
      const slide = seg(t, 0.35, 0.95), leave = seg(t, 1.95, 2.35), s1 = mix(mix(1.15, 1, slide), 0.7, leave); see(first, t < 2.4 ? 1 - seg(t, 2.05, 2.3) : 0); first.style.transform = `translate(${mix(mix(490, 190, slide), 490, leave)}px, ${mix(210, 140, leave)}px) scale(${s1})`; r1.fill(mix(0.12, 0.81, seg(t, -0.3, 1.2, out))); a1(t, 0.6, 2.05, 0.02); a2(t, 0.8, 2.05, 0.02);

      const on = show(t, 2.1, 4.35, 0.2), pull = seg(t, 3.95, 4.3, into); see(hub, on); put(hub, w / 2 - 105, 185, mix(1, 0.7, pull) * (1 + Math.sin(clamp((t - 2.9) / 0.3) * Math.PI) * 0.06)); hub.fill(mix(0.3, 0.95, seg(t, 2.3, 3.8, io)));
      spots.forEach((s, i) => { const k = seg(t, 2.2 + i * 0.1, 2.8 + i * 0.1, pop), v = (i / 6) * Math.PI * 2 + t * 0.55, d = mix(2.4, 1, k) * (1 - pull); see(s, on * clamp(k * 1.5)); put(s, w / 2 + Math.cos(v) * 330 * d, 290 + Math.sin(v) * 196 * d, mix(0.4, [1, 0.8, 1.1, 0.85, 1, 0.75][i], k)); }); many(t, 2.55, 4.2, 0.022);

      const up = seg(t, 4.25, 4.7, pop), go = seg(t, 5.95, 6.25, into), tap = seg(t, 5.75, 5.84) - seg(t, 5.86, 6); see(door, up > 0 && go < 1 ? clamp(up * 2) * (1 - go) : 0); door.style.transform = `translateY(${(1 - up) * 120}px) scale(${1 + go * 0.5})`; door.type((t - 4.6) / 0.42, (t - 5.05) / 0.42, t); door.key.style.transform = `scale(${1 - tap * 0.08})`;
      point(mix(1080, 650, seg(t, 5.05, 5.65)), mix(690, 520, seg(t, 5.05, 5.65)), tap, show(t, 5, 6.15, 0.12));

      const rise = seg(t, 6.05, 6.75, out), drop = seg(t, 7.95, 8.3, into), pan = seg(t, 6.05, 8.3); see(board, rise > 0 && drop < 1 ? 1 - drop : 0); board.style.transform = `translateY(${(1 - rise) * 620 + drop * 260 - pan * 60}px) rotateX(${mix(58, 44, rise)}deg) rotateZ(${mix(-24, -13, pan)}deg)`; board.play(t, 6.35, seg(t, 7.1, 7.45, pop)); see1(t, 6.4, 8.15, 0.02);

      const m = seg(t, 8.15, 8.6, pop); see(mark, m > 0 ? 1 : 0); put(mark, w / 2 - 85, 98, m); mark.fill(seg(t, 8.2, 9, out)); name(t, 8.35, 11, 0.035); tag(t, 8.75, 11, 0.012);
    };
  },
  title(w) {
    const light = glow(stage), G = ["pen", "search", "check"], big = G.map((g, i) => { const r = ring(stage, 240, g, i === 1 ? ["#ff9d7e", CORAL] : undefined); Object.assign(r.style, { left: `${w / 2 - 120}px`, top: "130px" }); return r; }), words = ["*Plan* it.", "*Track* it.", "*Control* it."].map((s, i) => letters(stage, s, 424, 108, i === 1 ? { ...TONE, from: "#f2574a", to: "#ff9d7e" } : TONE));
    return (t) => { light(t); [0, 3.1, 6.3].forEach((a, i) => { const b = [3.1, 6.3, 11][i], k = i ? seg(t, a, a + 0.5, pop) : seg(t, 0.05, 0.5, pop), off = seg(t, b - 0.25, b, into); see(big[i], t < a ? 0 : 1 - off); big[i].style.transform = `scale(${mix(0.5, 1, k) * (1 - off * 0.3)}) rotate(${(1 - k) * -90}deg)`; big[i].fill(seg(t, a + 0.1, a + 1.7) * [0.34, 0.72, 1][i]); words[i](t, a + 0.2, b, 0.04); }); };
  },
  focus(w) {
    const light = glow(stage), head = letters(stage, "One *sign in*", 84, 88, TONE), door = login(stage, 1.15), point = arrow(stage), next = letters(stage, "*Everything* in view", 84, 80, TONE); Object.assign(door.style, { left: `${w / 2 - 276}px`, top: "262px" });
    const flash = el(stage, "", { left: `${w / 2 - 86}px`, top: "596px", width: "172px", height: "80px", borderRadius: "12px", background: TEAL }), a = card(stage, 660, 250, { left: "70px", top: "232px" }), draw = chart(a, 44, 44, 566, 160), b = ["users", "folder", "sheet"].map((g, i) => { const c = card(stage, 206, 206, { left: `${70 + i * 227}px`, top: "504px" }), r = ring(c, 142, g, i === 1 ? ["#ff9d7e", CORAL] : undefined); Object.assign(r.style, { left: "30px", top: "30px" }); return { c, r }; });
    return (t) => {
      light(t); head(t, 0.05, 4.35, 0.04); next(t, 4.6, 11, 0.03);
      const up = seg(t, 0, 0.6, pop), tap = seg(t, 3.95, 4.05) - seg(t, 4.07, 4.22), go = seg(t, 4.15, 4.6); see(door, 1 - clamp(go * 2)); door.style.transform = `translateY(${(1 - up) * 120}px)`; door.type((t - 1) / 0.9, (t - 2.1) / 0.9, t); door.key.style.transform = `scale(${1 - tap * 0.08})`; point(mix(760, 415, seg(t, 3, 3.8)), mix(760, 648, seg(t, 3, 3.8)), tap, show(t, 2.95, 4.6, 0.12));
      see(flash, go > 0 && go < 1 ? 1 - seg(t, 4.4, 4.6) : 0); flash.style.transform = `translateY(${-go * 280}px) scale(${mix(1, 3.8, go)}, ${mix(1, 3.1, go)})`;
      const k = seg(t, 4.35, 4.85, pop); see(a, clamp(k * 1.5)); a.style.transform = `scale(${mix(0.6, 1, k)})`; draw((t - 4.7) / 1.3); b.forEach(({ c, r }, i) => { const q = seg(t, 4.7 + i * 0.12, 5.2 + i * 0.12, pop); see(c, clamp(q * 1.5)); c.style.transform = `translateY(${(1 - q) * 120}px)`; r.fill(seg(t, 5 + i * 0.12, 6.2 + i * 0.12, out) * [0.74, 0.92, 0.5][i]); });
    };
  },
  list() {
    const light = glow(stage), head = letters(stage, "Every cost, *in view*", 92, 78, TONE), view = el(stage, "full", { perspective: "1400px" }), board = dashboard(view, 860, 720); Object.assign(board.style, { left: "50px", top: "232px" }); const point = arrow(stage);
    return (t) => { light(t); head(t, 0.05, 11, 0.03); const up = seg(t, 0, 0.9, out), pan = seg(t, 1, 9.6); board.style.transform = `translateY(${(1 - up) * 480 - pan * 130}px) rotateX(${mix(56, 40, up)}deg) rotateZ(${mix(-16, 9, pan)}deg)`; board.play(t, 0.5, seg(t, 3.2, 3.6, pop) * (1 - seg(t, 7, 7.4))); point(mix(980, 590, seg(t, 2.2, 3.1)), mix(700, 470, seg(t, 2.2, 3.1)), 0, show(t, 2.15, 7, 0.15)); };
  },
  press(w) {
    const light = glow(stage), a = letters(stage, "One *login*", 216, 74, TONE), b = letters(stage, "Full *control*", 216, 74, TONE), rings = [0, 1, 2].map((i) => { const r = ring(stage, 300 + i * 90, "", i === 1 ? ["#ffb39c", CORAL] : undefined, [5, 4, 3.2][i]); Object.assign(r.style, { left: `${w / 2 - 150 - i * 45}px`, top: `${290 - i * 45}px` }); return r; });
    const key = el(stage, "", { left: `${w / 2 - 105}px`, top: "392px", width: "210px", height: "96px", borderRadius: "16px", background: TEAL, color: "#fff", display: "grid", placeItems: "center", fontSize: "40px", boxShadow: "0 26px 50px -16px #17a2b8b0" }), said = [el(key, "", {}, "LOGIN"), el(key, "", {}, icon("check", 56))], point = arrow(stage);
    return (t) => { light(t); a(t, 0.05, 2.5, 0.04); b(t, 2.7, 11, 0.04); const tap = seg(t, 2.05, 2.15) - seg(t, 2.18, 2.4), done = seg(t, 2.25, 2.7, pop); key.style.transform = `scale(${seg(t, 0.1, 0.55, pop) * (1 - tap * 0.1)})`; key.style.borderRadius = `${mix(16, 48, clamp(done))}px`; key.style.width = `${mix(210, 96, clamp(done))}px`; key.style.left = `${w / 2 - mix(210, 96, clamp(done)) / 2}px`; see(said[0], 1 - clamp(done * 2)); see(said[1], clamp(done * 2 - 1)); rings.slice(0, 1).forEach((r) => { see(r, clamp(done * 2)); r.style.transform = `scale(${mix(0.4, 0.82, done)}) rotate(${t * 20}deg)`; r.fill(seg(t, 2.4, 3.6) * 0.98); }); rings.slice(1).forEach((r) => see(r, 0)); point(mix(700, 420, seg(t, 1.2, 1.95)), mix(760, 450, seg(t, 1.2, 1.95)), tap, show(t, 1.15, 2.7, 0.12)); };
  },
};

film(SCENES, "#fcfefe");
