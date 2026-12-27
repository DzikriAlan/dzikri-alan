// LSP Exam System: steps drawn as a branching path, tasks carried across a board, then a ring of diamonds.
// Flat, bright shapes in the banner's yellow, blue and red. Movement is playful: letters tumble, shapes pop.
import { arrow, clamp, el, film, icon, into, io, letters, mix, out, pop, put, see, seg, show, stage } from "./lib.js";

const INK = "#12324a", BLUE = "#0a84c6", YELLOW = "#ffc20e", RED = "#ef3340", SKY = "#8fd3f7";
const TONE = { ink: INK, from: BLUE, to: "#23a9ea", weight: 600, tumble: true };
const RISE = { ...TONE, tumble: false };
const SOFT = "0 2px 5px #12324a12, 0 22px 50px -18px #12324a40";

/** A diamond from the banner, holding an icon; it is centred on where it is put. */
function gem(parent, size, color, glyph, ink = "#fff") {
  const node = el(parent, "", { left: 0, top: 0, width: `${size}px`, height: `${size}px`, margin: `${-size / 2}px` }, `<div style="inset:${size * 0.14}px;border-radius:${size * 0.13}px;background:${color};transform:rotate(45deg)"></div>${glyph ? `<div style="inset:0;display:grid;place-items:center;color:${ink}">${icon(glyph, size * 0.4)}</div>` : ""}`);
  node.at = (x, y, s = 1, turn = 0) => { see(node, s > 0.001 ? 1 : 0); put(node, x, y, s, turn); };
  return node;
}
/** Lines that draw themselves; `paths` are SVG paths. */
function wires(parent, w, h, paths, width = 4) {
  const box = el(parent, "full", {}, `<svg width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${paths.map((d) => `<path d="${d}" pathLength="1" stroke-dasharray="1"/>`).join("")}</svg>`), all = [...box.querySelectorAll("path")];
  return Object.assign(box, { draw: (i, k) => { all[i].style.strokeDashoffset = 1 - clamp(k); all[i].style.opacity = k > 0.001 ? 1 : 0; } });
}
/** Small marks that flick outwards around a point. */
function sparks(parent, n, reach) {
  const all = Array.from({ length: n }, (_, i) => el(parent, "", { width: "7px", height: "30px", margin: "-15px -3.5px", borderRadius: "9px", background: [YELLOW, BLUE, RED, INK][i % 4] }));
  return (x, y, k) => all.forEach((s, i) => { const a = (i / n) * 360 + 14; see(s, k > 0 && k < 1 ? 1 : 0); s.style.transform = `translate(${x}px, ${y}px) rotate(${a}deg) translateY(${-reach * (0.6 + out(k) * 0.6)}px) scaleY(${Math.sin(k * Math.PI)})`; });
}
/** An exam form: ruled lines with boxes to tick. */
function form(parent, w, h, rows, color = BLUE) {
  const card = el(parent, "", { width: `${w}px`, height: `${h}px`, borderRadius: `${w * 0.06}px`, background: "#fff", border: `3px solid ${color}`, boxShadow: SOFT }), step = h / (rows + 0.6), size = Math.min(step * 0.52, w * 0.12);
  const ticks = Array.from({ length: rows }, (_, i) => {
    const y = step * (i + 0.42), b = el(card, "", { left: `${w * 0.08}px`, top: `${y}px`, width: `${size}px`, height: `${size}px`, borderRadius: `${size * 0.26}px`, border: `2.5px solid ${INK}33` }), f = el(b, "", { inset: "-2.5px", borderRadius: `${size * 0.26}px`, background: color, color: "#fff", display: "grid", placeItems: "center" }, icon("check", size * 0.7));
    [0.62, 0.42].forEach((r, j) => el(card, "", { left: `${w * 0.08 + size * 1.5}px`, top: `${y + size * (j ? 0.62 : 0.12)}px`, width: `${(w * 0.84 - size * 1.5) * (j ? r + ((i * 37) % 20) / 100 : r + 0.3)}px`, height: `${size * 0.2}px`, borderRadius: "9px", background: j ? "#e4edf3" : "#c9d9e4" }));
    return f;
  });
  return Object.assign(card, { tick: (i, k) => { ticks[i].style.transform = `scale(${pop(clamp(k))})`; see(ticks[i], k > 0 ? 1 : 0); } });
}

const SCENES = {
  flow(w, h) {
    const one = letters(stage, "An exam is more than a *test*", 316, 78, TONE), bits = sparks(stage, 12, 60);
    // The path to it, branching.
    const tree = el(stage, "full"), X = [200, 420, 640, 860, 1080], GLYPHS = ["file", "pen", "clipboard", "briefcase", "monitor"], COLORS = [YELLOW, RED, BLUE, YELLOW, RED];
    const lines = wires(tree, w, h, ["M640 -400V230", ...X.map((x) => (x === 640 ? "M640 330V450" : `M640 330V372Q640 390 ${x < 640 ? 622 : 658} 390H${x < 640 ? x + 18 : x - 18}Q${x} 390 ${x} 408V450`))]), root = gem(tree, 210, BLUE, "user"), leaves = X.map((_, i) => gem(tree, 140, COLORS[i], GLYPHS[i], COLORS[i] === YELLOW ? INK : "#fff")), lots = letters(stage, "It’s forms. *Lots of forms.*", 64, 72, { ...TONE, from: "#e8202e", to: "#ff6a4d" });
    // A board with three columns; one form travels across it.
    const board = el(stage, "full"), cols = ["Apply", "Forms", "Uji Kompetensi"].map((s, i) => el(board, "", { left: `${130 + i * 350}px`, top: "196px", width: "320px", height: "620px", borderRadius: "24px", background: ["#fff0b8", "#ffe0dc", "#d6eefb"][i], padding: "20px 26px", fontSize: "30px", fontWeight: 600, letterSpacing: "-0.03em", color: INK }, s)), rest = [0, 1, 2].map((i) => form(cols[i], 268, 176, 3, [YELLOW, RED, BLUE][i])); rest.forEach((r) => Object.assign(r.style, { left: "26px", top: "278px", opacity: 0.55 }));
    const sheet = form(board, 268, 176, 3), flow = letters(stage, "Now it’s *one clear flow*", 64, 76, TONE), point = arrow(stage, RED, "#fff", "Candidate");
    // Done, and everything bursts.
    const done = el(stage, "", { left: `${w / 2 - 270}px`, top: `${h / 2 - 90}px`, width: "540px", height: "180px", borderRadius: "48px", background: BLUE, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: "26px", fontSize: "60px", fontWeight: 600, letterSpacing: "-0.04em", whiteSpace: "nowrap" }, `${icon("check", 78)}Submitted`);
    const bang = Array.from({ length: 16 }, (_, i) => gem(stage, 60 + (i % 4) * 26, [YELLOW, RED, SKY, BLUE][i % 4]));
    const ring = [[20, 318, 118, YELLOW, 1], [22, 424, 150, RED, -1], [24, 548, 176, SKY, 1], [26, 690, 200, BLUE, -1]].map(([n, r, s, c, d]) => ({ n, r, d, all: Array.from({ length: n }, () => gem(stage, s, c)) }));
    const name = letters(stage, "LSP *Exam System*", 268, 112, TONE), tag = letters(stage, "From application to exam.", 412, 44, { ...RISE, weight: 400 });
    return (t) => {
      stage.style.background = t < 1.75 ? "#fff" : t < 4.45 ? "#eef7fc" : "#fff";
      one(t, -0.5, 1.75, 0.02); bits(1140, 318, clamp((t - 0.55) / 0.6));

      const on = show(t, 1.7, 4.5, 0.12), zoom = seg(t, 2.35, 2.95); see(tree, on); tree.style.transformOrigin = "640px 270px";
      tree.style.transform = `translateY(${mix(90, 40, zoom)}px) scale(${mix(1.7, 1, zoom)})`;
      lines.draw(0, seg(t, 1.7, 2.1) * (1 - zoom)); // the way in is gone before the sentence lands there X.forEach((_, i) => lines.draw(i + 1, seg(t, 2.75 + Math.abs(i - 2) * 0.06, 3.2 + Math.abs(i - 2) * 0.06)));
      root.at(640, 270, seg(t, 1.95, 2.4, pop), Math.sin(t * 3) * 3);
      leaves.forEach((g, i) => { const k = seg(t, 3.05 + i * 0.07, 3.5 + i * 0.07, pop); g.at(X[i], 500, k * (1 + Math.sin(clamp((t - 3.7 - i * 0.07) / 0.35) * Math.PI) * 0.16), (1 - k) * -180); }); lots(t, 2.5, 4.4, 0.02);

      const up = seg(t, 4.35, 4.95, out), gone = seg(t, 7.0, 7.25, into); see(board, up > 0 && gone < 1 ? 1 : 0); board.style.transform = `translateY(${(1 - up) * 560 + gone * 560}px)`;
      cols.forEach((c, i) => { c.style.transform = `translateY(${(1 - seg(t, 4.4 + i * 0.08, 5 + i * 0.08, pop)) * 160}px)`; }); flow(t, 4.55, 7.1, 0.022);
      const a = seg(t, 5.3, 5.75), b = seg(t, 6.1, 6.55), carry = Math.sin(a * Math.PI) + Math.sin(b * Math.PI), sx = 156 + (a + b) * 350, sy = 278 - carry * 34;
      sheet.style.transform = `translate(${sx}px, ${sy}px) rotate(${carry * 7}deg) scale(${1 + carry * 0.05})`; sheet.style.zIndex = 5; [5.05, 5.85, 6.65].forEach((s, i) => sheet.tick(i, (t - s) / 0.25));
      const grab = seg(t, 5.15, 5.25) - seg(t, 5.75, 5.85) + seg(t, 6, 6.1) - seg(t, 6.55, 6.65); point(sx + mix(420, 190, seg(t, 4.7, 5.15)), sy + mix(420, 120, seg(t, 4.7, 5.15)), grab, show(t, 4.7, 7, 0.12));

      const d = seg(t, 7.0, 7.35, pop), fade = seg(t, 7.95, 8.2, into); see(done, d > 0 && fade < 1 ? 1 : 0); done.style.transform = `scale(${d * (1 - fade)}) rotate(${(1 - d) * -8}deg)`;
      bang.forEach((g, i) => { const k = clamp((t - 7.05) / 1.05), r = (i / 16) * Math.PI * 2 + 0.2, far = out(k) * (330 + (i % 3) * 120); g.at(w / 2 + Math.cos(r) * far * 1.35, h / 2 + Math.sin(r) * far * 0.8 + k * k * 120, k > 0 && k < 1 ? Math.min(1, (1 - k) * 2.4) : 0, k * 300 * (i % 2 ? 1 : -1)); });
      ring.forEach(({ n, r, d: dir, all }, j) => { const k = seg(t, 7.95 + j * 0.05, 8.7 + j * 0.05, out); all.forEach((g, i) => { const v = (i / n) * Math.PI * 2 + dir * (t - 8) * 0.22; g.at(w / 2 + Math.cos(v) * r * k * 1.72, h / 2 + Math.sin(v) * r * k, k, (v * 180) / Math.PI); }); });
      name(t, 8.35, 11, 0.022); tag(t, 8.75, 11, 0.012);
    };
  },
  title(w, h) {
    const line = wires(stage, w, h, [`M-20 260H${w + 20}`], 5), words = ["*Apply.*", "Fill the *forms.*", "Take the *exam.*"].map((s, i) => letters(stage, s, 404, [124, 92, 92][i], TONE)), G = ["user", "clipboard", "monitor"], C = [YELLOW, RED, BLUE], gems = G.map((g, i) => gem(stage, 250, C[i], g, i ? "#fff" : INK)), bits = sparks(stage, 14, 130), washes = ["#fff6d6", "#ffeceb", "#e6f5fd"];
    return (t) => {
      const at = [0, 3, 6], n = t < 3 ? 0 : t < 6 ? 1 : 2, q = t - at[n];
      stage.style.background = `color-mix(in srgb, ${washes[n]} ${clamp(q / 0.3) * 100}%, ${washes[Math.max(0, n - 1)]})`; line.draw(0, seg(t, 0, 0.8));
      words.forEach((l, i) => l(t, at[i] + 0.3, i < 2 ? at[i + 1] : 11, 0.035));
      gems.forEach((g, i) => { const come = i ? seg(t, at[i], at[i] + 0.6, pop) : seg(t, 0.15, 0.7, pop), go = i < 2 ? seg(t, at[i + 1], at[i + 1] + 0.45, into) : 0; g.at(w / 2 + (i ? (1 - come) * 620 : 0) - go * 700, 260, t < at[i] ? 0 : i ? 1 : come, (1 - come) * (i ? 220 : -120) - go * 220 + Math.sin(t * 2.4) * 3); });
      bits(w / 2, 260, clamp((q - 0.6) / 0.55));
    };
  },
  focus() {
    const head = letters(stage, "Every form, *in order*", 92, 72, TONE), back = [2, 1].map((i) => { const f = form(stage, 520, 470, 5, i === 2 ? YELLOW : RED); return f; }), card = form(stage, 520, 470, 5), badge = gem(stage, 150, YELLOW, "check", INK), bits = sparks(stage, 14, 80), point = arrow(stage, RED, "#fff");
    return (t) => {
      stage.style.background = "#eaf6fd"; head(t, 0.05, 11, 0.025);
      const up = seg(t, 0, 0.7, pop), fan = seg(t, 0.6, 1.2, pop);
      back.forEach((f, i) => { f.style.transform = `translate(140px, ${244 + (1 - up) * 560}px) rotate(${[-7, 6][i] * fan}deg)`; });
      card.style.transform = `translate(140px, ${244 + (1 - up) * 560}px)`;
      const s = [1.5, 2.3, 3.1, 3.9, 4.7]; s.forEach((v, i) => card.tick(i, (t - v) / 0.28));
      const n = s.filter((v) => t >= v - 0.45).length, prev = Math.max(0, n - 1), k = n ? seg(t, s[prev] - 0.45, s[prev] - 0.05) : 0, y = (i) => 244 + (470 / 5.6) * (i + 0.42) + 24;
      const tap = s.reduce((sum, v) => sum + seg(t, v - 0.06, v + 0.02) - seg(t, v + 0.04, v + 0.16), 0), quit = seg(t, 5.2, 5.8, into); point(206 + quit * 420, (n < 2 ? mix(820, y(0), k) : mix(y(prev - 1), y(prev), k)) + quit * 300, tap, show(t, 1.05, 5.75, 0.12));
      badge.at(640, 262, seg(t, 5.2, 5.7, pop), (1 - seg(t, 5.2, 5.7)) * -200 + Math.sin(t * 3) * 5); bits(640, 262, clamp((t - 5.45) / 0.6));
    };
  },
  list(w, h) {
    const head = letters(stage, "Two fields. *One exam.*", 92, 70, TONE), lines = wires(stage, w, h, ["M480 360V410Q480 430 460 430H280Q260 430 260 450V500", "M480 360V410Q480 430 500 430H680Q700 430 700 450V500"]), root = el(stage, "", { left: "300px", top: "270px", width: "360px", height: "92px", borderRadius: "26px", background: BLUE, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", fontSize: "40px", fontWeight: 600, letterSpacing: "-0.035em", whiteSpace: "nowrap" }, "Uji Kompetensi");
    const kids = [["Teknologi Informasi<br>Komunikasi", "monitor", YELLOW, INK], ["Bisnis<br>Manajemen", "briefcase", RED, "#fff"]].map(([s, g, c, ink], i) => { const n = el(stage, "", { left: `${[84, 524][i]}px`, top: "496px", width: "352px", height: "122px", borderRadius: "26px", background: "#fff", border: `3px solid ${c}`, boxShadow: SOFT, paddingLeft: "118px", display: "flex", alignItems: "center", fontSize: "25px", lineHeight: "1.2", fontWeight: 600, letterSpacing: "-0.025em", color: INK }, `<span>${s}</span>`), d = gem(n, 108, c, g, ink); return { n, d }; }), pulse = [0, 1].map(() => gem(stage, 34, YELLOW));
    return (t) => {
      stage.style.background = "#fff8e0"; head(t, 0.05, 11, 0.025);
      const a = seg(t, 0.4, 0.9, pop); see(root, a > 0 ? 1 : 0); const beat = [3, 5, 7].reduce((s, v) => s + Math.sin(clamp((t - v) / 0.35) * Math.PI), 0); root.style.transform = `scale(${a + beat * 0.07})`;
      kids.forEach(({ n, d }, i) => { lines.draw(i, seg(t, 1, 1.5)); const k = seg(t, 1.35 + i * 0.12, 1.85 + i * 0.12, pop), hit = [3, 5, 7].reduce((s, v) => s + Math.sin(clamp((t - v - 0.85) / 0.35) * Math.PI), 0); see(n, k > 0 ? 1 : 0); n.style.transform = `scale(${k + hit * 0.06})`; d.at(60, 58, k, (1 - k) * -180 + hit * 14);
        const v = [3, 5, 7].map((s) => (t - s) / 0.85).find((x) => x >= 0 && x <= 1), e = v === undefined ? 0 : io(v), dir = i ? 1 : -1, len = e * 360; const [x, y] = len < 70 ? [480, 360 + len] : len < 290 ? [480 + dir * (len - 70), 430] : [480 + dir * 220, 430 + (len - 290)]; pulse[i].at(x, y, v === undefined ? 0 : 1, e * 180); });
    };
  },
  press(w) {
    const ring = [[12, 250, 120, YELLOW, 1], [18, 356, 130, RED, -1], [24, 474, 136, SKY, 1], [30, 600, 140, BLUE, -1]].map(([n, r, s, c, d]) => ({ n, r, d, all: Array.from({ length: n }, () => gem(stage, s, c)) }));
    const a = letters(stage, "Ready?", 232, 84, TONE), b = letters(stage, "*Go for it.*", 232, 84, TONE), key = el(stage, "", { left: `${w / 2 - 210}px`, top: "372px", width: "420px", height: "118px", borderRadius: "34px", background: BLUE, color: "#fff", display: "grid", placeItems: "center", fontSize: "48px", fontWeight: 600, letterSpacing: "-0.035em", boxShadow: "0 12px 0 #066699" }, "Uji Kompetensi"), bits = sparks(stage, 16, 250), point = arrow(stage, RED, "#fff", "Candidate");
    return (t) => {
      stage.style.background = "#fff";
      a(t, 0.05, 2.7, 0.05); b(t, 2.75, 11, 0.04);
      const tap = seg(t, 2.35, 2.45) - seg(t, 2.52, 2.7), k = seg(t, 0.2, 0.7, pop); key.style.transform = `translateY(${tap * 12}px) scale(${k})`; key.style.boxShadow = `0 ${12 - tap * 12}px 0 #066699`; bits(w / 2, 431, clamp((t - 2.5) / 0.6));
      const back = seg(t, 9.1, 9.7, into); ring.forEach(({ n, r, d, all }, j) => { const g = seg(t, 2.55 + j * 0.1, 3.3 + j * 0.1, pop) * (1 - back); all.forEach((x, i) => { const v = (i / n) * Math.PI * 2 + d * t * 0.16; x.at(w / 2 + Math.cos(v) * r * (0.4 + g * 0.72) * 1.16, 400 + Math.sin(v) * r * (0.4 + g * 0.72) * 1.0, g, (v * 180) / Math.PI); }); });
      const come = seg(t, 1.4, 2.2), quit = seg(t, 3, 3.6, into); point(mix(700, 500, come) + quit * 200, mix(840, 440, come) + quit * 400, tap, show(t, 1.35, 3.6, 0.12));
    };
  },
};

film(SCENES, "#ffffff");
