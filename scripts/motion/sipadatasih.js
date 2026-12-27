// Sipadatasih: the village office's services as floating blocks that stack into one tower, then a request sent online.
// Bright sky and the building's yellow. Menu names and the page itself are the real ones; the crest is cropped out.
import { arrow, clamp, el, film, icon, into, letters, mix, out, pop, put, see, seg, show, stage } from "./lib.js";

const INK = "#2f2a18", YELLOW = "#ffc60d", BLUE = "#4aa8ea";
const TONE = { ink: INK, from: "#e89a00", to: "#ffc21a" }, COOL = { ink: INK, from: "#2589d6", to: "#5cc0f5" };
const SHADOW = "0 2px 6px #6a50001a, 0 28px 60px -20px #8a6a0045";
const MENU = [["Tentang", "home"], ["Pelayanan", "file"], ["Penduduk", "users"], ["Artikel", "news"], ["Kegiatan", "camera"]];
const SKIN = { yellow: ["#ffd24a", "#f0ae00", "#d99700", "#5a4300"], white: ["#ffffff", "#f1e7c8", "#e3d5ab", "#e09a00"], blue: ["#8fd0fb", "#4aa8ea", "#2f8fd4", "#ffffff"] };

/** Soft clouds of sky blue and yellow. */
function sky(parent) {
  const all = [["-25%", "-45%", "#bfe4ffcc"], ["55%", "-60%", "#ffe9a3cc"], ["-30%", "55%", "#ffeeb8b0"], ["50%", "50%", "#c9e9ffcc"]].map(([left, top, c]) => el(parent, "", { left, top, width: "85%", height: "110%", background: `radial-gradient(closest-side, ${c}, transparent)` }));
  return (t) => all.forEach((c, i) => { const v = (t / 10) * Math.PI * 2 + i * 1.7; c.style.transform = `translate(${Math.sin(v) * 7}%, ${Math.cos(v) * 6}%)`; });
}
/** An isometric block, centred on its top face. */
function slab(parent, w, skin, glyph, depth = 0.13) {
  const [top, left, right, mark] = SKIN[skin], q = w / 4, d = w * depth, r = w * 0.05;
  const svg = `<svg width="${w}" height="${w / 2 + d}" style="overflow:visible;display:block;filter:drop-shadow(0 ${w * 0.09}px ${w * 0.08}px #8a6a0030)" stroke-linejoin="round" stroke-width="${r}"><path d="M${r / 2} ${q}L${w / 2} ${w / 2 - r / 2}V${w / 2 + d - r / 2}L${r / 2} ${q + d}Z" fill="${left}" stroke="${left}"/><path d="M${w - r / 2} ${q}L${w / 2} ${w / 2 - r / 2}V${w / 2 + d - r / 2}L${w - r / 2} ${q + d}Z" fill="${right}" stroke="${right}"/><path d="M${w / 2} ${r / 2}L${w - r} ${q}L${w / 2} ${w / 2 - r / 2}L${r} ${q}Z" fill="${top}" stroke="${top}"/></svg>`;
  const node = el(parent, "", { left: `${-w / 2}px`, top: `${-q}px`, width: `${w}px`, height: `${w / 2 + d}px` }, `${svg}${glyph ? `<div style="left:${w / 2 - w * 0.16}px;top:${q - w * 0.16}px;color:${mark};transform:${glyph === "check" ? "scaleY(.62)" : "scaleY(.5) rotate(45deg)"}">${icon(glyph, w * 0.32)}</div>` : ""}`);
  node.at = (x, y, s = 1) => { see(node, s > 0.001 ? 1 : 0); node.style.transformOrigin = `50% ${q}px`; put(node, x, y, s); };
  return node;
}
const label = (parent, words, size, style = {}) => el(parent, "pill", { padding: `${size * 0.42}px ${size * 0.85}px`, background: "#fff", color: INK, fontSize: `${size}px`, fontWeight: 500, letterSpacing: "-0.025em", boxShadow: SHADOW, ...style }, words);
/** A letter from the office: lines, and a round stamp. */
function letter(parent, w) {
  const h = w * 1.3, node = el(parent, "", { width: `${w}px`, height: `${h}px`, borderRadius: `${w * 0.08}px`, background: "#fff", border: "1.5px solid #f3e6b6", boxShadow: SHADOW });
  [[0.3, 0.12, 0.4, YELLOW], [0.14, 0.28, 0.72], [0.14, 0.37, 0.64], [0.14, 0.46, 0.72], [0.14, 0.55, 0.46]].forEach(([x, y, k, c = "#ece6d2"]) => el(node, "", { left: `${x * w}px`, top: `${y * h}px`, width: `${k * w}px`, height: `${w * 0.05}px`, borderRadius: "9px", background: c }));
  node.stamp = el(node, "", { right: `${w * 0.12}px`, bottom: `${w * 0.12}px`, width: `${w * 0.3}px`, height: `${w * 0.3}px`, borderRadius: "50%", border: `${w * 0.022}px solid ${BLUE}`, color: BLUE, display: "grid", placeItems: "center" }, icon("check", w * 0.16));
  return node;
}
/** The site's own front page in a window; `w` wide. */
const site = (parent, w) => el(parent, "", { width: `${w}px`, height: `${w * 0.49}px`, borderRadius: `${w * 0.022}px`, overflow: "hidden", border: `${w * 0.008}px solid #fff`, boxShadow: SHADOW, background: `url(/public/work/lurah.webp) 100% 40% / 107% auto`, filter: "brightness(1.14)" });
/** A request form: fields fill in, then the button is pressed. */
function form(parent, w) {
  const node = el(parent, "", { width: `${w}px`, height: `${w * 0.98}px`, borderRadius: `${w * 0.06}px`, background: "#fff", border: "1.5px solid #f6e6a8", boxShadow: SHADOW }, `<div style="left:${w * 0.08}px;top:${w * 0.07}px;font-size:${w * 0.066}px;font-weight:500;letter-spacing:-.03em;color:${INK};white-space:nowrap">Document request</div>`);
  const fields = [0, 1, 2].map((i) => { const f = el(node, "", { left: `${w * 0.08}px`, top: `${w * (0.21 + i * 0.18)}px`, width: `${w * 0.84}px`, height: `${w * 0.135}px`, borderRadius: `${w * 0.035}px`, background: "#fffaf0", border: "2px solid #f3e6b6" }); el(f, "", { left: `${w * 0.035}px`, top: `${w * 0.036}px`, color: "#d99700" }, icon(["user", "file", "pen"][i], w * 0.056)); return { f, b: el(f, "", { left: `${w * 0.13}px`, top: `${w * 0.053}px`, width: `${w * [0.42, 0.56, 0.48][i]}px`, height: `${w * 0.026}px`, borderRadius: "99px", background: "#cfc39b", transformOrigin: "0 50%" }) }; });
  node.key = el(node, "", { left: `${w * 0.08}px`, top: `${w * 0.77}px`, width: `${w * 0.84}px`, height: `${w * 0.14}px`, borderRadius: `${w * 0.045}px`, background: YELLOW, color: INK, display: "grid", placeItems: "center", fontSize: `${w * 0.055}px`, fontWeight: 500 }, "Submit");
  node.play = (t, a, step = 0.3) => fields.forEach(({ f, b }, i) => { const k = seg(t, a + i * step, a + i * step + step * 1.1, out); b.style.transform = `scaleX(${k})`; b.style.opacity = k > 0 ? 1 : 0; f.style.borderColor = k > 0 && k < 1 ? YELLOW : "#f3e6b6"; });
  return node;
}

const SCENES = {
  flow(w) {
    const air = sky(stage), one = letters(stage, "Need an official *letter?*", 306, 88, TONE), papers = [[130, 70, 150, -12], [1010, 60, 160, 10], [70, 470, 160, 9], [1050, 480, 150, -9], [560, 540, 140, 5], [600, 24, 130, -6]].map(([x, y, s, r]) => ({ x, y, r, node: letter(stage, s) }));
    // Every part of the site is a block; they stack into one.
    const base = slab(stage, 330, "yellow", "", 0.2), blocks = MENU.map(([, g], i) => slab(stage, 230, i === 1 ? "yellow" : i % 2 ? "blue" : "white", g)), names = MENU.map(([s]) => label(stage, s, 28)), X = [230, 440, 650, 860, 1070], stack = letters(stage, "All in *one place*", 62, 80, TONE);
    const view = el(stage, "full", { perspective: "1600px" }), page = site(view, 980), menu = el(page, "", { left: "545px", top: "12px", width: "118px", height: "38px", borderRadius: "10px", border: `3px solid ${YELLOW}` }), sheet = form(stage, 420), ask = letters(stage, "Request it *online*", 50, 80, COOL), point = arrow(stage);
    const mail = letter(stage, 300), sent = letters(stage, "*Done.*", 556, 96, COOL);
    const mark = MENU.slice(0, 3).map((_, i) => slab(stage, 170, ["blue", "white", "yellow"][i], i === 2 ? "file" : "")), name = letters(stage, "Sipada*tasih*", 326, 128, TONE), tag = letters(stage, "Sistem Pelayanan Administrasi Digital Terintegrasi", 484, 36, { ...TONE, weight: 400 });
    return (t) => {
      air(t); one(t, -0.45, 1.85, 0.022);
      const suck = seg(t, 1.6, 2.1, into); papers.forEach(({ x, y, r, node }, i) => { const k = seg(t, -0.2 + i * 0.07, 0.5 + i * 0.07, pop); see(node, t < 2.12 ? clamp(k * 2) : 0); put(node, mix(x, w / 2 - 70, suck), mix(y + Math.sin(t * 2 + i) * 9, 330, suck), mix(0.5, 1, k) * (1 - suck * 0.9), r + Math.sin(t * 1.4 + i) * 3); });

      const gather = seg(t, 3.15, 3.8), away = seg(t, 4.45, 4.75, into);
      base.at(w / 2, mix(900, 556, seg(t, 2.85, 3.4, pop)) + away * 500, t > 2.8 && away < 1 ? 1 : 0);
      blocks.forEach((b, i) => { const k = seg(t, 1.95 + i * 0.09, 2.55 + i * 0.09, pop), go = seg(t, 3.15 + (4 - i) * 0.09, 3.6 + (4 - i) * 0.09), y = 390 + (i % 2 ? 90 : -20) + Math.sin(t * 2.4 + i) * 8 * (1 - go), end = 512 - (4 - i) * 60; b.at(mix(X[i], w / 2, go), mix(mix(y + 420, y, k), end - Math.sin(clamp((t - 4.05 + i * 0.03) / 0.3) * Math.PI) * 14, go) + away * 500, k > 0 && away < 1 ? 1 : 0); b.style.zIndex = 5 - i; see(names[i], clamp(k * 2) * (1 - clamp(gather * 4))); names[i].style.transform = `translate(${X[i]}px, ${y + 90}px) translateX(-50%)`; }); stack(t, 3.3, 4.65, 0.025);

      const up = seg(t, 4.55, 5.15, out), off = seg(t, 6.95, 7.25, into), push = seg(t, 5.65, 6.1); see(page, up > 0 && off < 1 ? 1 - off : 0); page.style.left = "150px"; page.style.top = "180px"; page.style.transform = `translate(${-push * 130}px, ${(1 - up) * 600 + off * 100}px) rotateX(${mix(52, 26, up)}deg) rotateZ(${mix(-18, -7, up)}deg) scale(${mix(1, 0.92, push)})`;
      const tap = seg(t, 5.5, 5.58) - seg(t, 5.6, 5.74), tap2 = seg(t, 6.75, 6.83) - seg(t, 6.85, 7); see(menu, show(t, 5.35, 5.95, 0.1)); ask(t, 4.8, 7.1, 0.025);
      const s = seg(t, 5.65, 6.1, pop); see(sheet, s > 0 ? clamp(s * 2) * (1 - off) : 0); sheet.style.transform = `translate(${780 + (1 - s) * 80}px, ${218 + off * -40}px) scale(${mix(0.7, 1, s) * (1 - off * 0.2)}) rotate(${(1 - s) * 6}deg)`; sheet.play(t, 5.95, 0.2); sheet.key.style.transform = `scale(${1 - tap2 * 0.05})`;
      const m = seg(t, 4.95, 5.45), n = seg(t, 5.9, 6.65); point(mix(mix(1000, 726, m), 1010, n), mix(mix(700, 214, m), 582, n), tap + tap2, show(t, 4.9, 7.1, 0.12));

      const l = seg(t, 7.05, 7.5, pop), fly = seg(t, 7.98, 8.3, into); see(mail, l > 0 && fly < 1 ? 1 - fly : 0); put(mail, w / 2 - 150, mix(420, 130, l) - fly * 420, mix(0.4, 1, l), (1 - l) * 14 + fly * 12); const st = seg(t, 7.45, 7.65, into); see(mail.stamp, st); mail.stamp.style.transform = `scale(${mix(3, 1, st)}) rotate(-12deg)`; sent(t, 7.45, 8.2, 0.03);

      mark.forEach((b, i) => { const k = seg(t, 8.15 + i * 0.12, 8.6 + i * 0.12, pop); b.at(w / 2, mix(-160, 238 - i * 44, k), k > 0 ? 1 : 0); }); name(t, 8.45, 11, 0.03); tag(t, 8.8, 11, 0.008);
    };
  },
  title(w) {
    const air = sky(stage), blocks = [["blue", "search"], ["white", "pen"], ["yellow", "check"]].map(([c, g]) => slab(stage, 270, c, g)), words = [["*Open* it.", COOL], ["*Ask* for it.", TONE], ["*Get* it.", TONE]].map(([s, c]) => letters(stage, s, 456, 108, c));
    return (t) => { air(t); const at = [0, 3.1, 6.2]; blocks.forEach((b, i) => { const k = i ? seg(t, at[i], at[i] + 0.55, into) : seg(t, 0, 0.45, into), hit = at.slice(i + (i ? 0 : 1)).reduce((s, v) => s + Math.sin(clamp((t - v - 0.53) / 0.35) * Math.PI), 0); b.style.zIndex = i; b.at(w / 2, mix(-260, 330 - i * 62, k) + hit * (12 - i * 3) + Math.sin(t * 2) * 4, t >= at[i] ? 1 : 0); }); words.forEach((l, i) => l(t, at[i] + 0.4, [3.2, 6.3, 11][i], 0.035)); };
  },
  focus(w) {
    const air = sky(stage), a = letters(stage, "Ask from *home*", 82, 84, TONE), b = letters(stage, "*Request sent*", 82, 84, COOL), sheet = form(stage, 520), mail = letter(stage, 340), point = arrow(stage);
    return (t) => {
      air(t); a(t, 0.05, 5.1, 0.035); b(t, 5.35, 11, 0.035);
      const up = seg(t, 0, 0.6, pop), off = seg(t, 5, 5.45, into), tap = seg(t, 4.6, 4.7) - seg(t, 4.72, 4.88); see(sheet, off < 1 ? 1 - off : 0); sheet.style.transform = `translate(${w / 2 - 260}px, ${226 + (1 - up) * 200}px) scale(${1 - off * 0.6})`; sheet.play(t, 1, 0.85); sheet.key.style.transform = `scale(${1 - tap * 0.05})`; point(mix(760, 440, seg(t, 3.5, 4.4)), mix(780, 664, seg(t, 3.5, 4.4)), tap, show(t, 3.45, 5.1, 0.12));
      const k = seg(t, 5.3, 5.85, pop), st = seg(t, 6.1, 6.32, into); see(mail, clamp(k * 2)); put(mail, w / 2 - 170, 240 + (1 - k) * 60 + Math.sin(t * 2) * 6, mix(0.4, 1, k), (1 - k) * -14 + Math.sin(t * 1.5) * 1.5 + Math.sin(clamp((t - 6.3) / 0.3) * Math.PI) * 3); see(mail.stamp, st); mail.stamp.style.transform = `scale(${mix(3.2, 1, st)}) rotate(-12deg)`;
    };
  },
  list() {
    const air = sky(stage), head = letters(stage, "One site, *all of it*", 90, 80, TONE), base = slab(stage, 300, "yellow", "", 0.18), blocks = MENU.map(([, g], i) => slab(stage, 220, i === 1 ? "yellow" : i % 2 ? "blue" : "white", g)), names = MENU.map(([s]) => label(stage, s, 32)), rods = MENU.map(() => el(stage, "", { height: "3px", background: "#e2c35a", transformOrigin: "0 50%" }));
    return (t) => { air(t); head(t, 0.05, 11, 0.03); const open = seg(t, 1.5, 2.3, pop) * (1 - seg(t, 8.3, 8.9)); base.at(330, 596, seg(t, 0, 0.45, pop)); blocks.forEach((b, i) => { const up = 4 - i, k = seg(t, 0.25 + up * 0.14, 0.75 + up * 0.14, into), y = 560 - up * mix(38, 74, open) + Math.sin(t * 2 + i) * 4 * open; b.style.zIndex = 10 - i; b.at(330, mix(-160, y, k), k > 0 ? 1 : 0); const q = clamp(open * 1.6 - i * 0.12), lit = show(t, 2.8 + i * 1.05, 3.85 + i * 1.05, 0.2); Object.assign(rods[i].style, { left: "446px", top: `${y}px`, width: "88px", transform: `scaleX(${clamp(q)})`, opacity: clamp(q * 2) }); see(names[i], clamp(q * 1.5 - 0.5)); names[i].style.transform = `translate(${540 + lit * 14}px, ${y - 32}px) scale(${1 + lit * 0.12})`; names[i].style.transformOrigin = "0 50%"; names[i].style.background = `color-mix(in srgb, ${YELLOW} ${lit * 100}%, #fff)`; }); };
  },
  press(w) {
    const air = sky(stage), a = letters(stage, "Need a *letter?*", 218, 76, TONE), b = letters(stage, "It’s *online.*", 218, 76, COOL), papers = Array.from({ length: 8 }, () => letter(stage, 110)), key = el(stage, "", { left: `${w / 2 - 170}px`, top: "390px", width: "340px", height: "108px", borderRadius: "32px", background: YELLOW, color: INK, display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", fontSize: "42px", fontWeight: 500, letterSpacing: "-0.03em" }, `${icon("file", 40)}Pelayanan`), point = arrow(stage);
    return (t) => { air(t); a(t, 0.05, 2.5, 0.035); b(t, 2.75, 11, 0.035); const tap = seg(t, 2.05, 2.15) - seg(t, 2.2, 2.4); key.style.transform = `translateY(${tap * 12}px) scale(${seg(t, 0.1, 0.55, pop)})`; key.style.boxShadow = `0 ${12 - tap * 12}px 0 #dfa200, 0 34px 50px -20px #b9860080`; key.style.zIndex = 5; papers.forEach((p, i) => { const k = seg(t, 2.2 + i * 0.05, 3 + i * 0.05, out), v = ((i + 0.5) / 8) * Math.PI * 2 + Math.sin(t * 1.2) * 0.04, back = seg(t, 9, 9.6, into), d = k * (1 - back); see(p, d > 0.02 ? clamp(d * 3) : 0); put(p, w / 2 - 55 + Math.cos(v) * 320 * d, 360 + Math.sin(v) * 335 * d, mix(0.3, 1, d), Math.sin(i * 4) * 16 * d + Math.sin(t * 2 + i) * 4); }); point(mix(720, 450, seg(t, 1.2, 1.95)), mix(780, 456, seg(t, 1.2, 1.95)), tap, show(t, 1.15, 2.9, 0.12)); };
  },
};

film(SCENES, "#fffefa");
