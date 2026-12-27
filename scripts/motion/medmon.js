// Media Monitoring as a short, bright product ad: one sentence at a time with one coloured word, big friendly
// shapes, a hand that clicks, then the real interface.
import { clamp, el, film, hand, icon, into, io, line, mix, out, pop, put, see, seg, show, stage, typed } from "./lib.js";

const CHANNELS = [
  ["layers", "All Channel", "3.0rb", "linear-gradient(140deg, #6d95ff, #3f63e6)"],
  ["news", "News", "2.7rb", "linear-gradient(140deg, #ffc64a, #ff9d1c)"],
  ["twitter", "Twitter (X)", "210", "linear-gradient(140deg, #5cc6ff, #1d9bf0)"],
  ["music", "Tiktok", "71", "linear-gradient(140deg, #3b3f52, #14161f)"],
  ["instagram", "Instagram", "27", "linear-gradient(200deg, #a53fe0, #f0407c 55%, #ffb03a)"],
  ["facebook", "Facebook", "24", "linear-gradient(140deg, #4f97ff, #1467e8)"],
];

/* ---------- parts ---------- */
/** White paper with slow, soft colour drifting behind it. */
function air(parent) {
  const blobs = [["#a9c6ff", -10, 45, 70], ["#e9cdfb", 60, -30, 62], ["#bfeaff", 55, 60, 70]].map(([color, x, y, size]) => el(parent, "", { left: `${x}%`, top: `${y}%`, width: `${size}%`, height: `${size * 1.3}%`, background: `radial-gradient(closest-side, ${color}, transparent)` }));
  return (t, power) => blobs.forEach((b, i) => { const a = (t / 10) * Math.PI * 2 + i * 2.1; b.style.opacity = power; b.style.transform = `translate(${Math.cos(a) * 9}%, ${Math.sin(a) * 9}%)`; });
}
const tile = (parent, i, size) => el(parent, "tile", { width: `${size}px`, height: `${size}px`, borderRadius: `${size * 0.27}px`, background: CHANNELS[i][3], boxShadow: `0 ${size * 0.16}px ${size * 0.4}px -${size * 0.1}px #27408a66` }, icon(CHANNELS[i][0], size * 0.54));
function searchBox(parent, width, height, hint) {
  const size = height * 0.42;
  const box = el(parent, "pill", { width: `${width}px`, height: `${height}px`, padding: `0 ${height * 0.4}px`, gap: `${size * 0.5}px`, fontSize: `${size}px`, letterSpacing: "-0.03em", background: "linear-gradient(100deg, #eef3ff, #f8f4ff)", boxShadow: "inset 0 0 0 2px #fff, 0 22px 60px -14px #5b7fe055" }, `<div style="position:static;color:#7a86a8">${icon("search", size)}</div><span></span><div class="caret" style="position:static;margin-left:${-size * 0.42}px"></div>`);
  const [, words, caret] = box.children;
  box.type = (value, k, t) => { const n = Math.round(clamp(k) * value.length); words.textContent = n ? value.slice(0, n) : hint; words.className = n ? "key" : ""; words.style.color = n ? "" : "#9aa3bd"; caret.style.opacity = (k > 0 && k < 1) || t % 0.7 < 0.4 ? 1 : 0; caret.style.visibility = n ? "visible" : "hidden"; };
  return box;
}

// The screenshot ends halfway down its chart. Points inside it are measured from it; those below its edge follow
// the visible slopes and the card totals (3.0rb and 2.7rb).
const SERIES = [["#f4a582", [185, 160, 483, 350, 265, 468, 805]], ["#10c98f", [200, 190, 560, 398, 293, 503, 857]]];
/** The whole Data Movement chart, drawn from left to right. */
function chart(parent, x, y, w, h, size) {
  const left = size * 2.8, right = w - size * 0.8, top = size * 2.7, bottom = h - size * 0.7;
  const X = (i) => left + size + ((right - left - size * 1.6) * i) / 6, Y = (v) => bottom - (v / 920) * (bottom - top);
  const path = (days) => days.map((v, i) => `${i ? "L" : "M"}${X(i)} ${Y(v)}`).join("");
  const id = `c${document.querySelectorAll("svg").length}`;
  const box = el(parent, "", { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` }, `
    <svg width="${w}" height="${h}" style="overflow:visible;display:block" font-size="${size * 0.85}" fill="#8a93ab">
      <defs><clipPath id="${id}"><rect x="0" y="-50" width="0" height="${h + 100}"/></clipPath>
      <linearGradient id="${id}f" x2="0" y2="1"><stop stop-color="#10c98f" stop-opacity=".24"/><stop offset="1" stop-color="#10c98f" stop-opacity="0"/></linearGradient></defs>
      <text x="0" y="${size}" font-size="${size * 1.15}" font-weight="500" fill="#333a4d">Data Movement</text>
      ${[["All", SERIES[1][0], size * 6.2], ["News", SERIES[0][0], size * 3.2]].map(([name, color, off]) => `<circle cx="${w - off}" cy="${size * 0.7}" r="${size * 0.3}" fill="${color}"/><text x="${w - off + size * 0.6}" y="${size}" fill="#333a4d">${name}</text>`).join("")}
      ${[0, 250, 500, 750].map((v) => `<path d="M${left} ${Y(v)}H${right}" stroke="#e6eaf4" stroke-width="2"/><text x="${left - size * 0.6}" y="${Y(v) + size * 0.3}" text-anchor="end">${v}</text>`).join("")}
      <g clip-path="url(#${id})"><path d="${path(SERIES[1][1])}L${X(6)} ${Y(0)}L${X(0)} ${Y(0)}Z" fill="url(#${id}f)"/>
      ${SERIES.map(([color, days]) => `<path d="${path(days)}" fill="none" stroke="${color}" stroke-width="${size * 0.22}" stroke-linejoin="round" stroke-linecap="round"/>${days.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="${size * 0.24}" fill="${color}"/>`).join("")}`).join("")}</g>
    </svg>`);
  const dot = el(box, "", { left: 0, top: 0, width: `${size}px`, height: `${size}px`, margin: `${-size / 2}px`, borderRadius: "50%", background: "#10c98f", border: `${size * 0.2}px solid #fff`, boxShadow: "0 4px 14px #0a7f5a88" });
  const clip = box.querySelector("rect");
  return (k, end = 0) => {
    const p = clamp(k) * 6, i = Math.min(5, Math.floor(p)), days = SERIES[1][1];
    const px = mix(X(i), X(i + 1), p - i), py = mix(Y(days[i]), Y(days[i + 1]), p - i);
    clip.setAttribute("width", k > 0 ? px + size * (k >= 1 ? 0.4 : 0) : 0); dot.style.transform = `translate(${px}px, ${py}px) scale(${1 + end * 0.7})`; dot.style.opacity = k > 0 ? 1 : 0;
  };
}
const face = (i, big) => `<span>${CHANNELS[i][1]}</span><div style="position:static;display:flex;align-items:center;gap:.4em;margin-top:.55em;font-size:${big}em;font-weight:500">${icon(CHANNELS[i][0], "1em")}${CHANNELS[i][2]}</div>`;
/** A channel card; `lit` turns it into the product's selected, blue state. */
function card(parent, i, w, h, size, base = "#f3f6fd") {
  const node = el(parent, "card", { width: `${w}px`, height: `${h}px`, padding: `${size * 0.85}px`, fontSize: `${size}px`, letterSpacing: "-0.02em" }, face(i, 1.4));
  return Object.assign(node, { lit: (k) => { node.style.background = `color-mix(in srgb, #4d77e0 ${k * 100}%, ${base})`; node.style.color = `color-mix(in srgb, #ffffff ${k * 100}%, #333a4d)`; node.style.boxShadow = `0 ${k * 16}px ${k * 34}px -10px #4d77e0${k > 0.02 ? "99" : "00"}, 0 10px 26px -12px #3a5bd055`; } });
}

/* ---------- scenes ---------- */
const SCENES = {
  flow(w, h) {
    const sky = air(stage);
    // 1. One question, and the channel in it keeps changing.
    const ask = el(stage, "line", { top: `${h / 2 - 58}px`, fontSize: "84px" });
    el(ask, "", {}, "What is");
    const slot = el(ask, "", { height: "116px", margin: "0 26px" });
    el(ask, "", {}, "saying?");
    const names = CHANNELS.slice(1).map(([, name], i) => { const n = el(slot, "pill", { left: 0, top: 0, height: "116px", gap: "20px" }); const icn = tile(n, i + 1, 92); icn.style.position = "relative"; const s = document.createElement("span"); s.className = "key"; s.textContent = name; n.append(s); return n; });
    let widths;
    // 2. The topic is typed, close up, while the channels gather around it.
    const zoom = el(stage, "full"), box = searchBox(zoom, 760, 128, "Search Saved Topics"); Object.assign(box.style, { left: `${(w - 760) / 2}px`, top: `${(h - 128) / 2}px` });
    const around = [[150, 120, 128, -10], [1010, 96, 104, 9], [90, 478, 92, 8], [1050, 500, 140, -8], [620, 560, 96, 6]].map(([x, y, s, r], i) => ({ x, y, r, s, node: tile(stage, i + 1, s) }));
    // 3. The box becomes one big blue button.
    const wash = el(stage, "full", { background: "linear-gradient(120deg, #cfe0ff, #e7dcff)" }), go = el(stage, "pill", { left: `${w / 2 - 390}px`, top: `${h / 2 - 115}px`, width: "780px", height: "230px", justifyContent: "center", color: "#fff", fontSize: "104px", letterSpacing: "-0.04em", background: "linear-gradient(100deg, #3557e0, #4d8bff 60%, #7fb4ff)", boxShadow: "0 50px 100px -20px #3557e088, inset 0 3px 0 #ffffff55" }, "Listening…");
    const waves = [0, 1].map(() => el(stage, "", { left: `${w / 2 - 390}px`, top: `${h / 2 - 115}px`, width: "780px", height: "230px", borderRadius: "999px", border: "5px solid #4d8bff" }));
    // 4. The product.
    const view = el(stage, "full", { perspective: "1600px" }), sheet = el(view, "sheet", { left: "140px", top: "160px", width: "1000px", height: "520px" });
    const cards = CHANNELS.map((_, i) => { const c = card(sheet, i, 148, 100, 18); Object.assign(c.style, { left: `${28 + i * 159}px`, top: "28px" }); return c; });
    const draw = chart(sheet, 32, 158, 936, 338, 20), claim = line(stage, "Every channel in *one_view*", 48, 72);
    // 5. Shapes sweep through and leave the name.
    const bars = [["#4d77e0", 0], ["#ff9d1c", 1], ["#1d9bf0", 2], ["#f0407c", 3], ["#a9c6ff", 4]].map(([color, i]) => el(stage, "", { left: 0, top: `${i * 144 + 12}px`, width: `${760 + (i % 3) * 160}px`, height: "120px", borderRadius: "999px", background: `linear-gradient(90deg, ${color}00, ${color} 45%)` }));
    const name = line(stage, "Media *Monitoring*", 268, 124), under = line(stage, "Know what people are talking about.", 424, 42), point = hand(stage);
    return (t) => {
      sky(t, 0.25 + 0.75 * seg(t, 2, 3) - 0.35 * seg(t, 8.3, 9));
      widths ??= names.map((n) => n.offsetWidth);
      const beat = t / 0.46, n = Math.min(4, Math.floor(beat)), q = clamp((beat - n) / 0.5);
      see(ask, 1 - seg(t, 2.3, 2.5)); ask.style.transform = `scale(${1 + seg(t, 2.2, 2.5, into) * 0.5})`;
      slot.style.width = `${n ? mix(widths[n - 1], widths[n], out(q)) : widths[0]}px`;
      names.forEach((node, i) => { const inn = i === n ? (n ? pop(q) : 1) : 0, gone = i === n - 1 ? out(q) : 0; see(node, i === n ? clamp(q * 2 + (n ? 0 : 1)) : i === n - 1 ? 1 - clamp(q * 4) : 0); node.style.transform = `translateY(${i === n ? (1 - inn) * 80 : gone * -80}px)`; });

      const near = seg(t, 2.35, 2.6, out), pull = seg(t, 3.05, 3.6), click = seg(t, 4.12, 4.22) - seg(t, 4.24, 4.4);
      see(zoom, near * (1 - clamp((t - 4.42) / 0.12)));
      box.type("Imigrasi", (t - 2.5) / 0.75, t); zoom.style.transform = `translateX(${mix(420, 0, pull)}px) scale(${mix(2.5, 1, pull) * (1 - click * 0.05)})`;
      around.forEach(({ x, y, r, s, node }, i) => { const k = seg(t, 3.15 + i * 0.07, 3.7 + i * 0.07, pop), pull2 = seg(t, 4.3, 4.6, into); see(node, k > 0 && t < 4.6 ? 1 : 0); put(node, mix(x, w / 2 - s / 2, pull2), mix(y, h / 2 - s / 2, pull2) + Math.sin(t * 2.4 + i * 1.7) * 9, k * (1 - pull2 * 0.7), r + Math.sin(t * 1.8 + i) * 4); });

      const on = show(t, 4.4, 5.62, 0.14), grow = seg(t, 4.4, 4.95, pop); see(wash, on); see(go, on);
      go.style.transform = `perspective(1100px) rotateY(${mix(-24, 10, seg(t, 4.4, 5.6))}deg) rotateX(${mix(14, -4, seg(t, 4.4, 5.6))}deg) scale(${mix(0.6, 1, grow) + seg(t, 5.35, 5.62, into) * 0.8})`;
      waves.forEach((v, i) => { const k = clamp((t - 4.65 - i * 0.3) / 0.75); see(v, on * (1 - k) * (k > 0 ? 0.6 : 0)); v.style.transform = `scale(${1 + k * 0.5}, ${1 + k * 1.3})`; });

      const up = seg(t, 5.5, 6.25, out), away = seg(t, 8.15, 8.45, into); see(view, clamp((t - 5.5) / 0.15) * (1 - away));
      sheet.style.transform = `translateY(${(1 - up) * 520}px) rotateX(${(1 - up) * 38}deg) rotateY(${mix(-10, 0, seg(t, 5.5, 7))}deg) scale(${mix(0.9, 0.97, seg(t, 5.5, 8.3))})`;
      cards.forEach((c, i) => { const k = seg(t, 5.72 + i * 0.06, 6.2 + i * 0.06, pop); c.style.transform = `translateY(${(1 - k) * 60}px) scale(${mix(0.7, 1, k)})`; c.style.opacity = clamp(k * 1.5); c.lit(i ? 0 : seg(t, 6.75, 6.95)); });
      draw((t - 6.35) / 1.15, seg(t, 7.5, 7.7, out) - seg(t, 7.7, 8)); claim(t, 5.85, 8.4);

      bars.forEach((v, i) => { const k = clamp((t - 8.1 - (i % 3) * 0.07) / 0.75); see(v, k > 0 && k < 1 ? 1 : 0); v.style.transform = `translateX(${mix(-1200, w + 100, io(k))}px)`; });
      name(t, 8.68, 11, 0.1); under(t, 8.9, 11, 0.04);
      const press = click + seg(t, 6.68, 6.78) - seg(t, 6.8, 6.95), first = seg(t, 3.55, 4.05), second = seg(t, 6.1, 6.6), quit = seg(t, 7, 7.5);
      if (t < 5) point(mix(1180, 860, first), mix(760, 372, first), press, show(t, 3.5, 4.45, 0.1)); else point(mix(620, 232, second) - quit * 200, mix(760, 236, second) + quit * 560, press, show(t, 6.05, 7.5, 0.1));
    };
  },
  title(w, h) {
    const sky = air(stage), one = typed(stage, "Let’s pick a *topic", 300, 82), zoom = el(stage, "full"), box = searchBox(zoom, 620, 116, "Search Saved Topics"); Object.assign(box.style, { left: `${(w - 620) / 2}px`, top: `${(h - 116) / 2}px` });
    const chips = [1, 2, 3, 4, 5].map((i) => tile(stage, i, 84)), sheet = el(stage, "sheet pill", { left: `${w / 2 - 320}px`, top: "290px", width: "640px", height: "140px", justifyContent: "center", fontSize: "62px", letterSpacing: "-0.04em", whiteSpace: "pre", borderRadius: "36px" }, 'Overview <span class="key">“Imigrasi”</span>'), claim = line(stage, "Here’s the whole *picture*", 176, 50), point = hand(stage);
    return (t) => {
      sky(t, 0.3 + 0.7 * seg(t, 2, 3)); one(t, 0.1, 1.5, 2.4);
      const k = seg(t, 2.35, 2.9, pop), click = seg(t, 5.05, 5.15) - seg(t, 5.18, 5.35), turn = seg(t, 5.25, 5.75);
      see(zoom, t > 2.35 && turn < 0.5 ? 1 : 0); zoom.style.transform = `perspective(1200px) scale(${mix(0.6, 1, k) - click * 0.05}) rotateX(${turn * 180}deg)`; box.type("Imigrasi", (t - 3.1) / 1, t);
      see(sheet, turn >= 0.5 ? 1 : 0); sheet.style.transform = `perspective(1200px) rotateX(${(turn - 1) * 180}deg) scale(${1 + Math.sin(clamp((t - 5.6) / 0.5) * Math.PI) * 0.05})`;
      claim(t, 5.9, 11);
      chips.forEach((c, i) => { const j = seg(t, 6.1 + i * 0.09, 6.65 + i * 0.09, pop); see(c, j > 0 ? 1 : 0); put(c, w / 2 - 42 + (i - 2) * 108, 490 + (1 - j) * 120 + Math.sin(t * 2.2 + i) * 6, j, Math.sin(t * 1.7 + i * 2) * 5); });
      const come = seg(t, 4.35, 4.95); point(mix(900, 660, come), mix(760, 378, come) + seg(t, 5.4, 5.9) * 420, click, show(t, 4.3, 5.9, 0.12));
    };
  },
  focus(w) {
    const sky = air(stage), claim = line(stage, "See the moment it *peaks*", 92, 64), view = el(stage, "full", { perspective: "1500px" }), sheet = el(view, "sheet", { left: "48px", top: "216px", width: `${w - 96}px`, height: "490px" }), draw = chart(sheet, 36, 38, w - 168, 416, 26);
    return (t) => {
      sky(t, 1); claim(t, 0.05, 11, 0.1);
      const up = seg(t, 0, 0.9, out); sheet.style.transform = `translateY(${(1 - up) * 380}px) rotateX(${(1 - up) * 30}deg) rotateY(${mix(-14, 4, seg(t, 0.3, 7))}deg) scale(0.97)`;
      const beat = seg(t, 5, 5.25, out) - seg(t, 5.25, 5.7) + seg(t, 6.4, 6.65, out) - seg(t, 6.65, 7.1); draw((t - 1.2) / 3.8, beat);
    };
  },
  list(w) {
    const sky = air(stage), a = typed(stage, "Every channel, *counted", 84, 66), wrap = el(stage, "full", { WebkitMaskImage: "linear-gradient(transparent 22%, #000 40%, #000 80%, transparent 99%)" });
    const rows = Array.from({ length: 9 }, (_, i) => { const c = 1 + ((i + 3) % 5), row = el(wrap, "sheet", { left: `${w / 2 - 310}px`, top: 0, width: "620px", height: "124px", padding: "0 30px", display: "flex", alignItems: "center", gap: "24px", fontSize: "42px", letterSpacing: "-0.035em" }), icn = tile(row, c, 72); icn.style.position = "relative"; row.insertAdjacentHTML("beforeend", `<span style="flex:1">${CHANNELS[c][1]}</span><b class="key" style="font-weight:500">${CHANNELS[c][2]}</b>`); return row; });
    return (t) => {
      sky(t, 0.9); a(t, 0.1, 1.5, 11);
      const at = 2 + [1.9, 3.3, 4.7, 6.1].reduce((sum, s) => sum + seg(t, s, s + 0.6, pop), 0), rise = seg(t, 0.2, 1, out);
      rows.forEach((row, i) => { const d = i - at, near = clamp(1 - Math.abs(d)); row.style.transform = `translateY(${374 + d * 142 + (1 - rise) * 420}px) scale(${mix(0.86, 1.06, near)})`; row.style.opacity = mix(0.55, 1, near); row.style.zIndex = near > 0.5 ? 2 : 1; });
    };
  },
  press(w) {
    const sky = air(stage), a = line(stage, "One tap.", 214, 68), b = line(stage, "*Every_channel.*", 214, 68), view = el(stage, "full");
    const cards = CHANNELS.map((_, i) => { const c = card(view, i, 176, 112, 22, "#ffffff"); c.style.left = `${w / 2 - 280 + (i % 3) * 192}px`; c.style.top = `${318 + Math.floor(i / 3) * 126}px`; return c; }), ring = el(view, "", { left: `${w / 2 - 280}px`, top: "318px", width: "176px", height: "112px", borderRadius: "18px", border: "5px solid #4d8bff" }), point = hand(stage, 84);
    return (t) => {
      sky(t, 1); a(t, 0.05, 3, 0.12); b(t, 3, 11);
      const click = seg(t, 2.5, 2.62) - seg(t, 2.66, 2.85), k = clamp((t - 2.65) / 0.8);
      cards.forEach((c, i) => { const x = i % 3, y = Math.floor(i / 3), s = 2.6 + Math.hypot(x, y) * 0.24, inn = seg(t, i * 0.06, 0.55 + i * 0.06, pop), hop = i ? Math.sin(clamp((t - s) / 0.45) * Math.PI) : 0; c.style.transform = `translateY(${(1 - inn) * 90 - hop * 20}px) scale(${mix(0.7, 1, inn) + hop * 0.06 - (i ? 0 : click * 0.09)})`; c.style.opacity = clamp(inn * 1.4); c.lit(seg(t, s, s + 0.2)); if (i) c.style.zIndex = hop > 0 ? 2 : 1; });
      see(ring, k > 0 ? (1 - k) * 0.7 : 0); ring.style.transform = `scale(${1 + k * 0.9})`;
      const come = seg(t, 1.5, 2.35), quit = seg(t, 3.6, 4.4, into); point(mix(690, 262, come) + quit * 60, mix(840, 380, come) + quit * 480, click, show(t, 1.45, 4.4, 0.12));
    };
  },
};

film(SCENES);
