// AI Search: a question becomes a bubble, the answer writes itself, and files from everywhere gather in one box.
// White paper with the product's orange rising from a corner. Interface text comes from the product's own screen.
import { arrow, clamp, el, film, icon, into, io, letters, mix, out, pop, put, see, seg, show, stage } from "./lib.js";

const INK = "#2b3350", ORANGE = "#e8601f";
const TONE = { ink: INK, from: "#e2531a", to: "#ff9f4d" };
const QUERY = "Peraturan WFH Terbaru", HINT = "Search or ask a question...";
const TRY = ["Peraturan Karyawan Terbaru", "Perubahan Peraturan dan Kebijakan Perusahaan", "Peraturan Karyawan Tetap 2025"];
const SHADOW = "0 2px 6px #8a3a1212, 0 26px 60px -18px #d9652a4d";
const FIRE = "linear-gradient(140deg, #ff9f4d, #e8551b)";

/** The glow from the corner, slowly breathing. */
function dawn(parent) {
  const a = el(parent, "", { right: "-35%", bottom: "-75%", width: "120%", height: "130%", background: "radial-gradient(closest-side, #ffb27acc, #ffd9bf80 55%, transparent)" }), b = el(parent, "", { left: "-30%", bottom: "-70%", width: "90%", height: "110%", background: "radial-gradient(closest-side, #ffe3b8b0, transparent)" });
  return (t, power = 1) => { const s = Math.sin((t / 10) * Math.PI * 2), c = Math.cos((t / 10) * Math.PI * 2); a.style.opacity = power; b.style.opacity = power; a.style.transform = `translate(${s * 5}%, ${c * 5}%)`; b.style.transform = `translate(${c * 6}%, ${s * 4}%)`; };
}
const orb = (parent, size) => el(parent, "", { width: `${size}px`, height: `${size}px`, borderRadius: "50%", background: "radial-gradient(circle at 32% 28%, #ffd2a8, #ff8a3d 45%, #dd4a14)", boxShadow: `0 ${size * 0.2}px ${size * 0.6}px -${size * 0.1}px #e8601f99` });
/** The product's search box, as on its own screen: cream, a peach outline, a plus and a paper plane. `bare` is the row alone. */
function ask(parent, w, size, bare = false) {
  const box = el(parent, "", { width: `${w}px`, height: `${size * 2.7}px`, padding: `0 ${size * 0.8}px`, display: "flex", alignItems: "center", gap: `${size * 0.6}px`, borderRadius: `${size * 1.15}px`, background: bare ? "none" : "#fff5ef", border: bare ? "none" : "2px solid #f7c3a2", boxShadow: bare ? "none" : SHADOW, fontSize: `${size}px`, letterSpacing: "-0.03em", whiteSpace: "nowrap" }, `<div style="position:static;width:${size * 1.15}px;height:${size * 1.15}px;border-radius:50%;background:${ORANGE};color:#fff;display:grid;place-items:center;font-weight:500;flex:none">+</div><span style="flex:1"></span><div class="plane" style="position:static;flex:none">${icon("send", size * 1.15)}</div>`);
  const [, words, send] = box.children;
  box.type = (k, t, press = 0, value = QUERY) => {
    const n = Math.round(clamp(k) * value.length), bar = `<i style="display:inline-block;width:2px;height:1.1em;margin:0 2px;vertical-align:-0.2em;background:${ORANGE};opacity:${(k > 0 && k < 1) || t % 0.7 < 0.4 ? 1 : 0}"></i>`;
    words.innerHTML = n ? value.slice(0, n) + bar : bar + HINT; words.style.color = n ? INK : "#e39a6f";
    send.style.color = n ? ORANGE : "#f7c3a2"; send.style.transform = `scale(${1 - press * 0.2})`;
  };
  return box;
}
/** Results, as the lines of an answer being written. */
function answer(parent, w, size, rows) {
  const box = el(parent, "", { width: `${w}px`, fontSize: `${size}px` }, `<div style="position:static;color:${ORANGE};font-weight:500;margin-bottom:${size * 0.8}px">Results</div>`);
  const bars = rows.map((r) => { const b = el(box, "", { width: `${r}%`, height: `${size * 0.62}px`, borderRadius: "99px", background: "linear-gradient(90deg, #ffc9a3, #ffe6d5)", transformOrigin: "0 50%" }); b.style.position = "relative"; b.style.marginBottom = `${size * 0.62}px`; return b; });
  return (t, a) => { see(box, clamp((t - a) / 0.25)); bars.forEach((b, i) => { b.style.transform = `scaleX(${seg(t, a + 0.15 + i * 0.13, a + 0.6 + i * 0.13, out)})`; }); };
}
/** A file, as a small page with its icon. */
const page = (parent, kind, w) => el(parent, "", { width: `${w}px`, height: `${w * 1.2}px`, borderRadius: `${w * 0.14}px`, background: "#fff", border: "1.5px solid #fbe0cf", boxShadow: SHADOW, padding: `${w * 0.14}px` }, `<div style="position:static;width:${w * 0.42}px;height:${w * 0.42}px;border-radius:${w * 0.11}px;display:grid;place-items:center;color:#fff;background:${{ file: FIRE, folder: "linear-gradient(140deg, #51607f, #2b3350)", sheet: "linear-gradient(140deg, #ffcf6b, #f5a524)" }[kind]}">${icon(kind, w * 0.25)}</div>${[86, 100, 62].map((r) => `<div style="position:static;height:${w * 0.055}px;width:${r}%;margin-top:${w * 0.09}px;border-radius:9px;background:#f3e4da"></div>`).join("")}`);
const chip = (parent, words, size, glyph = "search") => el(parent, "pill", { gap: `${size * 0.5}px`, padding: `${size * 0.62}px ${size}px`, fontSize: `${size}px`, letterSpacing: "-0.02em", color: INK, background: "#fff", border: "1.5px solid #f8d5bf", boxShadow: "0 10px 26px -12px #d9652a66" }, `<span style="color:${ORANGE}">${icon(glyph, size)}</span>${words}`);

const SCENES = {
  flow(w, h) {
    const glow = dawn(stage), one = letters(stage, "Every answer starts with a *question*", 316, 70, TONE);
    // The question, sent; the answer, written.
    const bubble = el(stage, "", { left: `${w / 2 - 330}px`, top: `${h / 2 - 54}px`, width: "660px", height: "108px", borderRadius: "34px", display: "grid", placeItems: "center", background: "#fff", border: "1.5px solid #f8d5bf", boxShadow: SHADOW, fontSize: "48px", letterSpacing: "-0.035em", color: INK }, QUERY), dot = orb(stage, 54), body = el(stage, "", { left: "250px", top: "330px" }), write = answer(body, 780, 30, [96, 100, 82, 58]);
    // One kind of file, stretched into three.
    const three = ["file", "folder", "sheet"].map((k) => page(stage, k, 200)), frame = el(stage, "", { border: `2.5px solid ${ORANGE}`, borderRadius: "10px" }), corners = [0, 1, 2, 3].map(() => el(stage, "", { width: "14px", height: "14px", margin: "-7px", background: "#fff", border: `2.5px solid ${ORANGE}`, borderRadius: "3px" })), many = letters(stage, "From *every format*", 96, 64, TONE);
    // Files from everywhere, then gathered.
    const spots = [[120, 70, 150], [420, 30, 120], [890, 40, 140], [1090, 190, 130], [70, 420, 140], [330, 520, 128], [760, 530, 150], [1050, 470, 124]].map(([x, y, s], i) => ({ x, y, s, node: page(stage, ["file", "sheet", "folder"][i % 3], s) }));
    const box = ask(stage, 720, 34); Object.assign(box.style, { left: `${w / 2 - 360}px`, top: `${h / 2 - 46}px` });
    const place = letters(stage, "One place to *ask*", 196, 76, TONE);
    const big = orb(stage, 150), name = letters(stage, "AI *Search*", 262, 132, { ...TONE, weight: 500 }), tag = ["Find data.", "Analyze faster.", "Make smarter decisions."].map((s, i) => el(stage, "", { top: "432px", left: `${[222, 398, 652][i]}px`, fontSize: "38px", letterSpacing: "-0.03em", whiteSpace: "nowrap", color: INK }, s)), point = arrow(stage);
    return (t) => {
      glow(t); one(t, -0.35, 1.65);
      const k = seg(t, 1.6, 1.95, out), sent = seg(t, 2.4, 2.85), quit = seg(t, 4.05, 4.3, into), tap = seg(t, 2.28, 2.36) - seg(t, 2.38, 2.5);
      see(bubble, k * (1 - quit)); bubble.style.transform = `translate(${sent * 210}px, ${(1 - k) * 40 - sent * 160 - quit * 50}px) scale(${mix(0.92, 1, k) * mix(1, 0.74, sent)})`;
      see(dot, seg(t, 1.85, 2.1) * (1 - quit)); put(dot, mix(w / 2 + 250, 250, sent), mix(h / 2 + 28, 250, sent) - quit * 50, seg(t, 1.85, 2.2, pop) * (1 - tap * 0.25) * (1 + Math.sin(t * 9) * 0.05 * sent), 0);
      write(t, 2.85); body.style.opacity = 1 - quit; body.style.transform = `translateY(${-quit * 50}px)`;

      const on = show(t, 4.2, 5.8, 0.16), a = seg(t, 4.2, 4.5, pop), pull = seg(t, 4.55, 5.1), width = mix(224, 712, pull), left = w / 2 - width / 2;
      three.forEach((p, i) => { see(p, on * (i ? clamp(pull * 3 - i * 0.6) : 1)); put(p, left + 12 + Math.min(i * 244, Math.max(0, width - 224)), 268, a); });
      see(frame, on); Object.assign(frame.style, { left: `${left}px`, top: "254px", width: `${width}px`, height: "268px" });
      corners.forEach((c, i) => { see(c, on); put(c, i % 2 ? left + width : left, i > 1 ? 522 : 254); });
      many(t, 4.5, 5.8);

      const gather = seg(t, 7.3, 7.95), into1 = clamp((t - 7.75) / 0.2);
      spots.forEach(({ x, y, s, node }, i) => { const c = seg(t, 5.65 + i * 0.05, 6.35 + i * 0.05, out); see(node, t > 5.6 && t < 8 ? clamp(c * 2) * (1 - into1) : 0); const px = mix(mix(w / 2 - s / 2, x, c), w / 2 - s / 2, gather), py = mix(mix(h / 2 - s / 2, y, c), h / 2 - s / 2, gather); put(node, px, py + Math.sin(t * 2 + i * 1.9) * 8 * (1 - gather), mix(mix(0.3, 1, c), 0.25, gather), Math.sin(i * 5.1) * 9 * (1 - gather) + Math.sin(t * 1.5 + i) * 2); });
      const b = seg(t, 5.75, 6.15, pop), shut = seg(t, 7.8, 8.1, io); see(box, t > 5.7 && t < 8.12 ? 1 - clamp((t - 7.98) / 0.12) : 0); box.type(0, t); box.style.transform = `scale(${mix(0.6, 1, b) * mix(1, 0.2, shut)}, ${mix(0.6, 1, b) * mix(1, 0.9, shut)})`;
      place(t, 6.0, 7.75);
      const g = seg(t, 7.9, 8.3, pop), lift = seg(t, 8.3, 8.75); see(big, g > 0 ? 1 : 0); put(big, w / 2 - 75, mix(h / 2 - 75, 92, lift), g * mix(1, 0.82, lift)); name(t, 8.4, 11, 0.04);
      tag.forEach((s, i) => { const q = seg(t, 8.75 + i * 0.14, 9.1 + i * 0.14, out); see(s, q); s.style.transform = `translateY(${(1 - q) * 24}px)`; });
      if (t < 4) point(mix(1100, 905, seg(t, 1.75, 2.25)), mix(700, 420, seg(t, 1.75, 2.25)), tap, show(t, 1.75, 2.9, 0.12)); else point(w / 2 + width / 2 + 6, 530, 0, show(t, 4.35, 5.6, 0.12));
    };
  },
  title(w) {
    const glow = dawn(stage), ball = orb(stage, 170), marks = ["search", "send", "check"].map((g) => el(ball, "full", { display: "grid", placeItems: "center", color: "#fff" }, icon(g, 84)));
    const lines = ["Find *data.*", "Analyze *faster.*", "Make smarter *decisions.*"].map((s, i) => letters(stage, s, 410, [104, 96, 66][i], TONE));
    return (t) => {
      glow(t);
      const at = [0.1, 3, 5.9, 10.2], n = t < at[1] ? 0 : t < at[2] ? 1 : 2, q = t - at[n];
      lines.forEach((l, i) => l(t, at[i] + (i ? 0.15 : 0), i < 2 ? at[i + 1] : 11, 0.035));
      const hop = Math.sin(clamp(q / 0.65) * Math.PI), land = Math.sin(clamp((q - 0.62) / 0.3) * Math.PI);
      ball.style.transform = `translate(${w / 2 - 85}px, ${190 - hop * 90 + Math.sin(t * 2) * 5}px) rotate(${n * 360 + seg(t, at[n], at[n] + 0.65) * 360}deg) scale(${1 + land * 0.12}, ${1 - land * 0.14})`; see(ball, 1);
      marks.forEach((m, i) => see(m, i === n ? clamp((q - 0.25) / 0.15) : i === n - 1 ? 1 - clamp((q - 0.1) / 0.15) : 0));
    };
  },
  focus() {
    const glow = dawn(stage), head = letters(stage, "Just *ask*", 82, 92, TONE), sheet = el(stage, "", { left: "70px", top: "232px", width: "660px", borderRadius: "46px", overflow: "hidden", background: "#fff5ef", border: "2px solid #f7c3a2", boxShadow: SHADOW });
    const box = ask(sheet, 656, 31, true), rule = el(sheet, "", { left: "26px", top: "84px", width: "604px", height: "2.5px", background: "#f7c3a2" });
    const rows = [["Recent searches"], [QUERY, "history"], ["Try asking or searching"], ...TRY.map((s) => [s, "search"])].map(([s, g], i) => el(sheet, "", { left: "14px", top: `${[106, 140, 202, 236, 290, 344][i]}px`, width: "628px", height: g ? "50px" : "30px", padding: "0 14px", display: "flex", alignItems: "center", gap: "14px", borderRadius: "16px", fontSize: g ? "25px" : "20px", color: g ? INK : ORANGE, letterSpacing: "-0.02em", whiteSpace: "nowrap" }, `${g ? `<span style="color:#7d7f8c">${icon(g, 24)}</span>` : ""}${s}`));
    // Results land on the page under the box, never inside it.
    const found = el(stage, "", { left: "84px", top: "356px", fontSize: "28px", fontWeight: 500, color: ORANGE, letterSpacing: "-0.02em" }, "Results"), hits = [[TRY[0], "file"], [TRY[2], "sheet"], [QUERY, "folder"]].map(([s, g], i) => { const c = el(stage, "", { left: "70px", top: `${406 + i * 112}px`, width: "660px", height: "98px", borderRadius: "26px", background: "#fff", border: "1.5px solid #f8d5bf", boxShadow: "0 14px 34px -18px #d9652a66", padding: "0 22px", display: "flex", alignItems: "center", gap: "20px", fontSize: "28px", letterSpacing: "-0.025em", color: INK, whiteSpace: "nowrap" }, `<div style="position:static;flex:none;width:56px;height:56px;border-radius:16px;display:grid;place-items:center;color:#fff;background:${{ file: FIRE, folder: "linear-gradient(140deg, #51607f, #2b3350)", sheet: "linear-gradient(140deg, #ffcf6b, #f5a524)" }[g]}">${icon(g, 30)}</div>${s}`); return c; }), point = arrow(stage);
    return (t) => {
      glow(t); head(t, 0.05, 11, 0.05);
      const up = seg(t, 0, 0.8, out), hover = seg(t, 2.7, 2.9), tap = seg(t, 3.15, 3.25) - seg(t, 3.27, 3.42), send = seg(t, 4.85, 4.95) - seg(t, 4.97, 5.15), shut = seg(t, 5.0, 5.5);
      sheet.style.height = `${mix(414, 88, shut)}px`; sheet.style.transform = `translateY(${(1 - up) * 440}px)`; rule.style.opacity = 1 - shut;
      rows.forEach((r, i) => { const k = seg(t, 0.7 + i * 0.1, 1.15 + i * 0.1, out); r.style.opacity = k * (1 - clamp(shut * 1.6)); r.style.transform = `translateX(${(1 - k) * -40}px) scale(${i === 3 ? 1 - tap * 0.03 : 1})`; if (i === 3) r.style.background = `rgba(255, 178, 122, ${hover * 0.45})`; });
      box.type((t - 3.35) / 0.8, t, send, TRY[0]);
      const f = seg(t, 5.35, 5.7, out); see(found, f); found.style.transform = `translateY(${(1 - f) * 20}px)`;
      hits.forEach((c, i) => { const k = seg(t, 5.5 + i * 0.14, 6 + i * 0.14, pop); see(c, clamp(k * 1.6)); c.style.transform = `translateY(${(1 - k) * 110}px) scale(${mix(0.92, 1, k)})`; });
      const a = seg(t, 1.9, 2.8), b = seg(t, 4.15, 4.8); point(mix(mix(820, 330, a), 690, b), mix(mix(760, 500, a), 282, b), tap + send, show(t, 1.85, 5.6, 0.15));
    };
  },
  list(w) {
    const glow = dawn(stage), head = letters(stage, "Ask it *your way*", 96, 78, TONE), view = el(stage, "full", { perspective: "1100px" }), wall = el(view, "full flat", { transformStyle: "preserve-3d" });
    const words = [QUERY, ...TRY], rows = [0, 1, 2, 3].map((r) => { const row = el(wall, "", { left: 0, top: `${250 + r * 104}px`, display: "flex", gap: "22px" }); for (let c = 0; c < 9; c++) { const i = (r + c) % 4, n = chip(row, words[i], 34, i ? "search" : "history"); n.style.position = "relative"; } return row; });
    const pick = ask(stage, 700, 34); Object.assign(pick.style, { left: `${w / 2 - 350}px`, top: "372px" });
    return (t) => {
      glow(t); head(t, 0.05, 11, 0.035);
      const back = seg(t, 5.4, 6.1), k = seg(t, 5.7, 6.2, pop);
      wall.style.transform = `rotateX(16deg) rotateZ(-7deg) translateY(${(1 - seg(t, 0, 0.9, out)) * 340}px) scale(${mix(1, 0.92, back)})`; wall.style.opacity = mix(1, 0.28, back); wall.style.filter = `blur(${back * 5}px)`;
      rows.forEach((row, r) => { row.style.transform = `translateX(${(r % 2 ? -1500 : -260) + (r % 2 ? 1 : -1) * (t * 62 + 40)}px)`; });
      see(pick, k > 0 ? 1 : 0); pick.style.transform = `scale(${k})`; pick.type((t - 6.2) / 1.3, t);
    };
  },
  press(w) {
    const glow = dawn(stage), a = letters(stage, "Press *send*", 214, 68, TONE), b = letters(stage, "Get *results*", 214, 68, TONE);
    const files = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => page(stage, ["file", "sheet", "folder"][i % 3], 104)), wave = [0, 1].map(() => el(stage, "", { left: `${w / 2 - 80}px`, top: "340px", width: "160px", height: "160px", borderRadius: "46px", border: `4px solid ${ORANGE}` }));
    const key = el(stage, "", { left: `${w / 2 - 80}px`, top: "340px", width: "160px", height: "160px", borderRadius: "46px", display: "grid", placeItems: "center", color: "#fff", background: FIRE, boxShadow: "0 34px 60px -18px #e8601faa, inset 0 3px 0 #ffffff66" }, icon("send", 74));
    const sheet = el(stage, "", { left: `${w / 2 - 260}px`, top: "318px", width: "520px", height: "250px", borderRadius: "30px", background: "#fff", border: "1.5px solid #f8d5bf", boxShadow: SHADOW }), body = el(sheet, "", { left: "34px", top: "30px" }), write = answer(body, 452, 27, [100, 88, 96, 60]), point = arrow(stage);
    return (t) => {
      glow(t); a(t, 0.05, 2.3, 0.04); b(t, 4.1, 11, 0.04);
      const tap = seg(t, 2, 2.12) - seg(t, 2.16, 2.4), burst = seg(t, 2.12, 2.9, out), suck = seg(t, 3.3, 3.95, into), open = seg(t, 3.85, 4.4, pop);
      see(key, open > 0 ? 0 : 1); key.style.transform = `scale(${seg(t, 0.1, 0.6, pop) * (1 - tap * 0.14) * (1 + seg(t, 3.6, 3.9, into) * 0.2)})`;
      wave.forEach((v, i) => { const k = clamp((t - 2.12 - i * 0.2) / 0.8); see(v, k > 0 ? (1 - k) * 0.7 : 0); v.style.transform = `scale(${1 + k * 1.5})`; });
      files.forEach((f, i) => { const r = (i / 8) * Math.PI * 2 + 0.4 + t * 0.35, d = burst * (1 - suck); see(f, burst > 0 && suck < 1 ? clamp(burst * 3) : 0); put(f, w / 2 - 52 + Math.cos(r) * 235 * d, 358 + Math.sin(r) * 150 * d, mix(0.3, 0.9, d), Math.sin(i * 4) * 14 * d); });
      see(sheet, open > 0 ? 1 : 0); sheet.style.transform = `scale(${mix(0.35, 1, open)}, ${mix(0.6, 1, open)})`; write(t, 4.35);
      const come = seg(t, 1.1, 1.85), quit = seg(t, 2.6, 3.2, into); point(mix(720, 426, come) + quit * 300, mix(760, 440, come) + quit * 300, tap, show(t, 1.05, 3.1, 0.12));
    };
  },
};

film(SCENES, "#fffdfb");
