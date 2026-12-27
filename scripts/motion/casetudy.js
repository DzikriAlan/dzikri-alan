// Casetudy: words that do what they say, a picture slipped into a sentence, and a wall of case studies.
// The page's own orange on cream. Cards, buttons and phrases come from its hero.
import { arrow, clamp, doc, el, film, into, letters, mix, out, pop, put, see, seg, show, stage } from "./lib.js";

const INK = "#33201a", ORANGE = "#ea5d31";
const TONE = { ink: INK, from: "#e2491b", to: "#ff9466", weight: 500 };
const SHADOW = "0 2px 6px #7a2a0f14, 0 28px 60px -20px #c2481e4a";
const dots = (c) => `radial-gradient(${c} 2px, transparent 2.6px) 0 0 / 34px 34px`;

const button = (parent, words, size, full = true) => el(parent, "", { height: `${size * 2.3}px`, padding: `0 ${size * 1.3}px`, display: "grid", placeItems: "center", borderRadius: `${size * 0.4}px`, background: full ? "#fff" : "none", border: full ? "none" : "2.5px solid #fff", color: full ? "#d94a1e" : "#fff", fontSize: `${size}px`, fontWeight: 500, letterSpacing: "-0.025em", whiteSpace: "nowrap", boxShadow: full ? "0 14px 30px -12px #8a2a0880" : "none" }, words);
/** A wall of documents, columns sliding opposite ways. */
function wall(parent, u, cols, rows, gap = 28) {
  const box = el(parent, "", {}), all = Array.from({ length: cols }, (_, c) => { const col = el(box, "", { left: `${c * (u + gap)}px`, top: 0 }); for (let r = 0; r < rows; r++) { const d = doc(col, (c + r * 2) % 3, u); d.style.top = `${r * (u * 0.72 + gap)}px`; } return col; });
  return Object.assign(box, { slide: (t, speed = 46) => all.forEach((c, i) => { c.style.transform = `translateY(${i % 2 ? -260 + t * speed : -40 - t * speed}px)`; }) });
}
/** Two words with a picture that opens between them. */
function insert(parent, before, after, top, size, kind) {
  const row = el(parent, "line", { top: `${top}px`, fontSize: `${size}px`, fontWeight: 500, color: INK, whiteSpace: "pre" }), a = document.createElement("span"), gap = document.createElement("span"), b = document.createElement("span"); a.textContent = before; b.textContent = after; b.style.color = ORANGE; gap.style.height = `${size * 1.5}px`; row.append(a, gap, b); const u = size * 2, pic = doc(gap, kind, u); Object.assign(pic.style, { left: "50%", top: "50%", margin: `${-u * 0.36}px ${-u / 2}px` });
  return (t, x, open, y) => { const k = seg(t, x, x + 0.4, out), o = seg(t, open, open + 0.5, pop), gone = seg(t, y - 0.25, y, into); see(row, t < x ? 0 : 1 - gone); row.style.transform = `translateY(${gone * -30}px)`; a.style.opacity = b.style.opacity = k; a.style.transform = `translateX(${(1 - k) * -60}px)`; b.style.transform = `translateX(${(1 - k) * 60}px)`; gap.style.width = `${mix(size * 0.26, u + size * 0.5, o)}px`; pic.style.transform = `scale(${o}) rotate(${mix(-14, -3, o)}deg)`; };
}
/** "Read it.": a marker runs under the words. */
function marked(parent, words, top, size, W) {
  const row = el(parent, "", { left: `calc(50% - ${W / 2}px)`, top: `${top - size * 0.05}px`, width: `${W}px`, height: `${size * 1.25}px`, borderRadius: `${size * 0.14}px`, background: "linear-gradient(90deg, #ffb497, #ffd3c2)", transformOrigin: "0 50%" }), text = letters(parent, words, top, size, TONE);
  return (t, a, b) => { const k = seg(t, a + 0.25, a + 0.7), gone = seg(t, b - 0.25, b, into); see(row, k > 0 ? 1 - gone : 0); row.style.transform = `scaleX(${k}) rotate(-1.2deg)`; text(t, a, b, 0.02); };
}
/** "Break it down.": the words fall apart into blocks and settle in a staircase. */
function steps(parent, words, cx, top, size) {
  const all = words.map((s, i) => el(parent, "", { padding: `${size * 0.14}px ${size * 0.34}px`, borderRadius: `${size * 0.24}px`, background: [ORANGE, "#fff", "#ffd3c2"][i % 3], color: i % 3 ? INK : "#fff", fontSize: `${size}px`, fontWeight: 500, letterSpacing: "-0.04em", whiteSpace: "nowrap", boxShadow: SHADOW }, s));
  return (t, a, b) => all.forEach((n, i) => { const k = seg(t, a + i * 0.12, a + 0.45 + i * 0.12, pop), gone = seg(t, b - 0.25, b, into); see(n, k > 0 ? clamp(k * 2) * (1 - gone) : 0); n.style.transform = `translate(${cx + (i - (all.length - 1) / 2) * size * 1.5}px, ${top + i * size * 1.42 - (1 - k) * 200}px) translateX(-50%) rotate(${(1 - k) * 30 + [-3, 2, -2][i % 3]}deg)`; });
}

const SCENES = {
  flow(w, h) {
    const one = insert(stage, "Learn from", "real work", 306, 98, 1), read = marked(stage, "Read it.", 296, 128, 470), down = steps(stage, ["Break", "it", "down."], w / 2, 166, 92);
    const field = el(stage, "full", { background: `${dots("#ffffff30")}, ${ORANGE}` }), view = el(field, "full", { perspective: "1500px" }), many = wall(view, 330, 6, 5); Object.assign(many.style, { left: "-380px", top: "-220px" }); const band = el(field, "", { left: `${w / 2 - 400}px`, top: "272px", width: "800px", height: "176px", borderRadius: "44px", background: "#fff", boxShadow: "0 40px 90px -20px #6d1f0499" }), step = letters(band, "Clear, *step by step*", 42, 78, TONE);
    // The hero, as it stands on the site.
    const hero = el(stage, "full", { background: `${dots("#ffffff30")}, ${ORANGE}` }), h1 = el(hero, "line", { top: "104px", fontSize: "82px", fontWeight: 500, color: "#fff" }, "Understand UX Through"), h2 = el(hero, "line", { top: "192px", fontSize: "82px", fontWeight: 500, color: "#fff" }, "Real-World Practice"), go = button(hero, "Explore Case Studies", 29), up = button(hero, "Upload Case Study", 29, false), trio = [0, 1, 2].map((k) => doc(hero, k, 370)), point = arrow(stage);
    Object.assign(go.style, { left: "322px", top: "328px" }); Object.assign(up.style, { left: "672px", top: "328px" });
    const paper = el(stage, "", { left: `${w / 2 - 60}px`, top: `${h / 2 - 60}px`, width: "120px", height: "120px", borderRadius: "50%", background: "#fff8f4" }), petals = [0, 1, 2, 3].map((i) => el(stage, "", { left: `${w / 2 - 74 + (i % 2) * 76}px`, top: `${106 + (i > 1 ? 76 : 0)}px`, width: "72px", height: "72px", borderRadius: ["50% 50% 12px 50%", "50% 50% 50% 12px", "50% 12px 50% 50%", "12px 50% 50% 50%"][i], background: i === 0 || i === 3 ? ORANGE : "#ff9466" })), name = letters(stage, "Case*tudy*", 292, 140, TONE), tag = letters(stage, "Understand UX through real-world practice.", 462, 40, { ...TONE, weight: 400 });
    return (t) => {
      one(t, -0.4, 0.45, 1.95); read(t, 1.95, 3.1); down(t, 3.05, 4.35);
      const c = seg(t, 4.2, 4.65), f = t > 4.2 && t < 6.35; see(field, f ? 1 : 0); field.style.clipPath = `circle(${c * 760}px at 50% 50%)`; many.slide(t - 4.2, 80); many.style.transform = `rotateX(14deg) rotateZ(${mix(-12, -7, seg(t, 4.2, 6.3))}deg) scale(${mix(1.25, 1, seg(t, 4.2, 5.2, out))})`; const b = seg(t, 4.65, 5.1, pop); see(band, b > 0 ? 1 : 0); band.style.transform = `scale(${mix(0.4, 1, b)})`; step(t, 4.8, 11, 0.022);

      const on = seg(t, 6.05, 6.35); see(hero, t > 6.05 && t < 8.35 ? on : 0); [h1, h2, go, up].forEach((n, i) => { const k = seg(t, 6.15 + i * 0.08, 6.6 + i * 0.08, out); n.style.opacity = k; n.style.transform = `translateY(${(1 - k) * 50}px)`; });
      const tap = seg(t, 7.35, 7.44) - seg(t, 7.47, 7.6), burst = seg(t, 7.45, 7.95, out); go.style.transform += ` scale(${1 - tap * 0.06})`; trio.forEach((d, i) => { const k = seg(t, 6.35 + i * 0.1, 6.95 + i * 0.1, pop); put(d, 55 + i * 400, mix(760, [490, 520, 490][i], k) - burst * 40, 1 + burst * 0.03, [5, 0, -5][i] * (1 - burst * 0.5)); }); point(mix(960, 540, seg(t, 6.7, 7.25)), mix(690, 372, seg(t, 6.7, 7.25)), tap, show(t, 6.65, 7.95, 0.12));

      const p = seg(t, 7.95, 8.4); see(paper, p > 0 ? 1 : 0); paper.style.transform = `scale(${p * 14})`; petals.forEach((n, i) => { const k = seg(t, 8.25 + i * 0.07, 8.7 + i * 0.07, pop); see(n, k > 0 ? 1 : 0); n.style.transform = `translate(${(1 - k) * (i % 2 ? 260 : -260)}px, ${(1 - k) * (i > 1 ? 200 : -200)}px) rotate(${(1 - k) * 180}deg) scale(${k})`; }); name(t, 8.45, 11, 0.035); tag(t, 8.8, 11, 0.009);
    };
  },
  title(w) {
    const read = marked(stage, "Read it.", 278, 132, 480), down = steps(stage, ["Break", "it", "down."], w / 2, 156, 94), use = letters(stage, "*Use it.*", 270, 150, TONE), pics = [0, 1, 2].map((k) => doc(stage, k, 230));
    return (t) => { read(t, 0.05, 3.1); down(t, 3.2, 6.4); use(t, 6.5, 11, 0.06); pics.forEach((p, i) => { const k = seg(t, 6.7 + i * 0.12, 7.25 + i * 0.12, pop); see(p, k > 0 ? 1 : 0); put(p, w / 2 - 115 + (i - 1) * 215 * k, [470, 485, 470][i] + (1 - k) * 260 + Math.sin(t * 2 + i) * 5, k, (i - 1) * 7); }); };
  },
  focus() {
    const head = letters(stage, "Real work, *up close*", 88, 78, TONE), pile = [1, 2, 0].map((k) => doc(stage, k, 620)), glass = el(stage, "", { width: "220px", height: "220px", margin: "-110px", left: 0, top: 0, borderRadius: "50%", border: `10px solid ${ORANGE}`, boxShadow: "0 30px 60px -16px #a83a1499", overflow: "hidden", background: "#fff" }), inner = doc(glass, 0, 620), stick = el(stage, "", { left: 0, top: 0, width: "24px", height: "120px", borderRadius: "14px", background: ORANGE, transformOrigin: "50% 0" });
    inner.style.boxShadow = "none"; stage.insertBefore(stick, glass);
    return (t) => {
      stage.style.background = "#fff3ed"; head(t, 0.05, 11, 0.03); pile.forEach((p, i) => { const k = seg(t, i * 0.12, 0.6 + i * 0.12, pop); see(p, clamp(k * 2)); put(p, 90, 230 + (1 - k) * 420, 1, [-7, 5, 0][i] * k); });
      const S = [1.6, 3.4, 5], i = t < 3.2 ? 0 : t < 4.8 ? 1 : 2, Y = [0.382, 0.492, 0.602].map((y) => 230 + y * 620), k = seg(t, 1, 1.5), m = i ? seg(t, S[i] - 0.4, S[i]) : 1, off = seg(t, 6.6, 7.2, into); S.forEach((s, j) => [pile[2], inner].forEach((d) => { const q = seg(t, s + 0.15, s + 0.45, pop); d.ticks[j].style.transform = `scale(${q})`; }));
      const x = 90 + 0.2 * 620 + (1 - k) * 700 + off * 700, y = i ? mix(Y[i - 1], Y[i], m) : Y[0]; see(glass, k > 0 && off < 1 ? 1 : 0); see(stick, k > 0 && off < 1 ? 1 : 0); put(glass, x, y); stick.style.transform = `translate(${x - 12}px, ${y}px) rotate(-45deg) translateY(104px)`; inner.style.transformOrigin = "0 0"; inner.style.transform = `translate(${100 - (x - 90) * 1.6}px, ${100 - (y - 230) * 1.6}px) scale(1.6)`;
    };
  },
  list(w) {
    const field = el(stage, "full", { background: `${dots("#ffffff30")}, ${ORANGE}` }), view = el(field, "full", { perspective: "1400px" }), many = wall(view, 290, 6, 6, 24); Object.assign(many.style, { left: "-430px", top: "-240px" }); const band = el(field, "", { left: `${w / 2 - 330}px`, top: "270px", width: "660px", height: "180px", borderRadius: "44px", background: "#fff", boxShadow: "0 40px 90px -20px #6d1f0499" }), words = ["*Problems*", "*Decisions*", "*Products*"].map((s) => letters(band, s, 36, 92, TONE));
    return (t) => { many.slide(t, 34); many.style.transform = `rotateX(14deg) rotateZ(${mix(-12, -5, t / 10)}deg) scale(${mix(1.2, 1, seg(t, 0, 1.2, out))})`; const at = [0.2, 3.3, 6.4]; words.forEach((l, i) => l(t, at[i], [3.3, 6.4, 11][i], 0.03)); const hit = at.slice(1).reduce((s, v) => s + Math.sin(clamp((t - v) / 0.35) * Math.PI), 0); band.style.transform = `scale(${mix(0.5, 1, seg(t, 0, 0.45, pop)) + hit * 0.05})`; };
  },
  press(w) {
    const field = el(stage, "full", { background: `${dots("#ffffff30")}, ${ORANGE}` }), a = letters(field, "Learn *UX*", 216, 84, { ink: "#fff", from: "#ffe0d4", to: "#ffe0d4", weight: 500 }), b = letters(field, "*from real work*", 222, 68, { ink: "#fff", from: "#fff", to: "#ffe0d4", weight: 500 }), docs = Array.from({ length: 8 }, (_, i) => doc(field, i % 3, 210)), key = button(field, "Explore Case Studies", 36), point = arrow(stage);
    Object.assign(key.style, { left: `${w / 2 - 216}px`, width: "432px", padding: 0, top: "392px", height: "100px", zIndex: 5 });
    return (t) => { a(t, 0.05, 2.5, 0.04); b(t, 2.7, 11, 0.03); const tap = seg(t, 2.05, 2.15) - seg(t, 2.2, 2.4); key.style.transform = `scale(${seg(t, 0.1, 0.55, pop) * (1 - tap * 0.08)})`; const back = seg(t, 9.1, 9.6, into); docs.forEach((d, i) => { const k = seg(t, 2.2 + i * 0.05, 3 + i * 0.05, out) * (1 - back), v = ((i + 0.5) / 8) * Math.PI * 2 + Math.sin(t * 1.2) * 0.04; see(d, k > 0.02 ? clamp(k * 3) : 0); put(d, w / 2 - 105 + Math.cos(v) * 420 * k, 356 + Math.sin(v) * 330 * k, mix(0.3, 1, k), Math.sin(i * 5) * 12 * k); }); point(mix(720, 470, seg(t, 1.2, 1.95)), mix(780, 456, seg(t, 1.2, 1.95)), tap, show(t, 1.15, 2.9, 0.12)); };
  },
};

film(SCENES, "#fff8f4");
