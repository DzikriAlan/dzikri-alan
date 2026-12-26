import { Crop, cursor, delay, over, Skeleton, type Box, type Scene, type Theme } from "./kit";
import s from "./motion.module.css";

type Size = readonly [number, number];

interface Product {
  theme: Theme;
  items: string[];
  cta: string;
  /** Where the action leads. */
  after: string;
  /** How the details come in: stacked rows, popping chips, or one at a time. */
  list: "rows" | "chips" | "ticker";
  /** Each project tells its own story with its own pixels, so the three differ in more than their words. */
  flow: React.ReactNode;
  title: React.ReactNode;
  focus: React.ReactNode;
}

const canvas = (children: React.ReactNode) => <div className={s.canvas}>{children}</div>;
const frame = (width: string, children: React.ReactNode, style?: React.CSSProperties) => (
  <div className={s.canvas}>
    <div className={s.frame} style={{ width, ...style }}>
      {children}
    </div>
  </div>
);

// ---- Media Monitoring: the dashboard is built from left to right ----
const MEDMON = "/work/medmon.webp";
const MEDMON_SIZE: Size = [1351, 607];
// Crops start right of the sidebar and stop before the avatar, so the address bar and avatar never show.
const MEDMON_CARDS: Box = [360, 70, 890, 115];
const MEDMON_CHART: Box = [360, 272, 890, 330];
const MEDMON_HEAD: Box = [362, 8, 300, 42];

// ---- LSP: the camera moves from the banner to the menu ----
const LSP = "/work/lsp.webp";
const LSP_SIZE: Size = [1350, 604];
const LSP_FULL: Box = [20, 0, 1320, 604];
const LSP_HERO: Box = [20, 78, 1310, 526];
const LSP_MENU: Box = [282, 16, 106, 26];

// ---- Sipadatasih: the photo lights up, then the menu is pressed ----
const LURAH = "/work/lurah.webp";
const LURAH_SIZE: Size = [1345, 615];
const LURAH_FULL: Box = [0, 0, 1345, 615];
const LURAH_TEXT: Box = [300, 185, 720, 270];
const LURAH_MENU: Box = [750, 24, 128, 26];

// ---- Cost Control: only the login card exists, so the story is the login ----
const COST = "/work/cost.webp";
const COST_SIZE: Size = [1363, 665];
const COST_CARD: Box = [498, 175, 370, 320];
const COST_LOGO: Box = [578, 180, 215, 150];
const COST_USER: Box = [542, 344, 320, 36];
const COST_PASS: Box = [542, 398, 320, 36];
const COST_LOGIN: Box = [649, 451, 68, 38];

// ---- Casetudy: the hero's own pieces, with the document cards rising ----
export const CASETUDY = "/work/casetudy.webp";
export const CASETUDY_SIZE: Size = [3392, 1878];
export const CASETUDY_FULL: Box = [0, 0, 3392, 1878];
export const CASETUDY_HEAD: Box = [869, 520, 1646, 290];
export const CASETUDY_BUTTONS: Box = [1209, 1077, 967, 112];
const CASETUDY_EXPLORE: Box = [1209, 1077, 480, 112];
export const CASETUDY_CARDS: Box[] = [
  [237, 1264, 928, 614],
  [1212, 1264, 961, 614],
  [2223, 1264, 925, 614],
];

const PRODUCTS: Record<string, Product> = {
  "media-monitoring": {
    theme: { bg: "#f5f7fe", ink: "#1f2a4d", accent: "#4d77e0", on: "#ffffff", soft: "#e8eefc", line: "#d5dff7" },
    items: ["News 2.7rb", "Twitter (X) 210", "Tiktok 71"],
    cta: "All Channel",
    after: "Overview",
    list: "chips",
    flow: canvas(
      <div className={s.stack}>
        <Crop src={MEDMON} size={MEDMON_SIZE} box={MEDMON_CARDS} width="30em" className={s.wipe}>
          <span className={s.hot} style={over(MEDMON_CARDS, [362, 72, 124, 108])}>
            {cursor(s.tap)}
          </span>
        </Crop>
        <Crop src={MEDMON} size={MEDMON_SIZE} box={MEDMON_CHART} width="30em" className={s.wipeUp} />
      </div>,
    ),
    title: canvas(
      <>
        <span className={`${s.mark} ${s.rise}`} style={{ marginBottom: "1.2em" }}>Topic</span>
        <Crop src={MEDMON} size={MEDMON_SIZE} box={MEDMON_HEAD} width="20em" className={s.pop} />
      </>,
    ),
    focus: frame("34em", <Crop src={MEDMON} size={MEDMON_SIZE} box={MEDMON_CHART} width="100%" className={s.pan} style={{ "--ox": "20%", "--oy": "70%" } as React.CSSProperties} />),
  },
  "lsp-exam-system": {
    theme: { bg: "#f4f9fd", ink: "#12324a", accent: "#006fa8", on: "#ffffff", soft: "#fff4cc", line: "#cfe4f1" },
    items: ["Profile", "Uji Kompetensi", "Kegiatan"],
    cta: "Uji Kompetensi",
    after: "Uji Kompetensi",
    list: "ticker",
    flow: canvas(
      <>
        <div className={s.frame} style={{ width: "32em" }}>
          <Crop src={LSP} size={LSP_SIZE} box={LSP_FULL} width="100%" className={s.camera}>
            <span className={s.hot} style={over(LSP_FULL, LSP_MENU)}>
              {cursor(s.tap)}
            </span>
          </Crop>
        </div>
        <p className={s.goesLate}>→ Uji Kompetensi</p>
      </>,
    ),
    title: canvas(<Crop src={LSP} size={LSP_SIZE} box={LSP_HERO} width="30em" className={s.pop} />),
    focus: frame("34em", <Crop src={LSP} size={LSP_SIZE} box={LSP_FULL} width="100%" className={s.pan} style={{ "--ox": "25%", "--oy": "5%" } as React.CSSProperties} />),
  },
  "cost-control-app": {
    theme: { bg: "#f1fafb", ink: "#16353a", accent: "#17a2b8", on: "#ffffff", soft: "#e2f5f8", line: "#c6e8ee" },
    items: ["Username", "Password", "LOGIN"],
    cta: "LOGIN",
    after: "Dashboard",
    list: "ticker",
    flow: canvas(
      <>
        <div className={s.cardOut}>
          <Crop src={COST} size={COST_SIZE} box={COST_CARD} width="20em">
            {[COST_USER, COST_PASS].map((field, i) => (
              <span key={i} className={s.cover2} style={over(COST_CARD, field)}>
                <span className={s.dots} style={{ marginLeft: 0, ...delay(i * 1.2) }}>••••••••</span>
              </span>
            ))}
            <span className={s.hot} style={over(COST_CARD, COST_LOGIN)}>
              {cursor(s.tap)}
            </span>
            <span className={s.flash} style={over(COST_CARD, COST_LOGIN)} />
          </Crop>
        </div>
        <div className={`${s.act} ${s.actResult}`}>
          <div className={s.box}>
            <p className={s.label}>Dashboard</p>
            <Skeleton widths={[92, 100, 76, 100, 58]} />
          </div>
        </div>
      </>,
    ),
    title: canvas(<Crop src={COST} size={COST_SIZE} box={COST_LOGO} width="11em" className={s.pop} />),
    focus: frame("20em", <Crop src={COST} size={COST_SIZE} box={COST_CARD} width="80%" className={s.pan} style={{ margin: "1em auto" }} />, { background: "var(--soft)" }),
  },
  sipadatasih: {
    theme: { bg: "#fffbea", ink: "#2b2614", accent: "#ffc60d", on: "#121212", soft: "#fff3c4", line: "#f4e3a1" },
    items: ["Kelurahan Telaga Asih", "Kecamatan Cikarang Barat", "Kabupaten Bekasi"],
    cta: "PELAYANAN",
    after: "Pelayanan",
    list: "rows",
    flow: frame(
      "32em",
      <>
        <Crop src={LURAH} size={LURAH_SIZE} box={LURAH_FULL} width="100%" className={s.dim}>
          <span className={s.hot} style={over(LURAH_FULL, LURAH_MENU)}>
            {cursor(s.tap)}
          </span>
        </Crop>
        <div className={s.over}>
          <div className={s.panel}>
            <p className={s.label}>Pelayanan</p>
            <Skeleton widths={[100, 100, 52]} />
          </div>
        </div>
      </>,
    ),
    title: canvas(<Crop src={LURAH} size={LURAH_SIZE} box={LURAH_TEXT} width="24em" className={s.pop} />),
    focus: frame("34em", <Crop src={LURAH} size={LURAH_SIZE} box={LURAH_FULL} width="100%" className={s.pan} style={{ "--ox": "70%", "--oy": "40%" } as React.CSSProperties} />),
  },
  casetudy: {
    theme: { bg: "#fff8f5", ink: "#2a1a14", accent: "#ea5d31", on: "#ffffff", soft: "#ffece5", line: "#f7cdbe" },
    items: ["Understand UX", "Real-World Practice", "Explore Case Studies"],
    cta: "Explore Case Studies",
    after: "Case Studies",
    list: "chips",
    flow: canvas(
      <div className={s.stack}>
        <Crop src={CASETUDY} size={CASETUDY_SIZE} box={CASETUDY_HEAD} width="26em" className={s.rise} />
        <Crop src={CASETUDY} size={CASETUDY_SIZE} box={CASETUDY_BUTTONS} width="15em" className={s.rise} style={delay(0.4)}>
          <span className={s.hot} style={over(CASETUDY_BUTTONS, CASETUDY_EXPLORE)}>
            {cursor(s.tap)}
          </span>
        </Crop>
        <div className={s.row3}>
          {CASETUDY_CARDS.map((box, i) => (
            <Crop key={i} src={CASETUDY} size={CASETUDY_SIZE} box={box} width="8.4em" className={s.cardUp} style={delay(i * 0.35)} />
          ))}
        </div>
      </div>,
    ),
    title: canvas(<Crop src={CASETUDY} size={CASETUDY_SIZE} box={CASETUDY_HEAD} width="28em" className={s.pop} />),
    focus: frame("34em", <Crop src={CASETUDY} size={CASETUDY_SIZE} box={CASETUDY_FULL} width="100%" className={s.pan} style={{ "--ox": "50%", "--oy": "30%" } as React.CSSProperties} />),
  },
};

function list({ items, list: kind }: Product): React.ReactNode {
  if (kind === "chips") {
    return (
      <div className={s.canvas} style={{ fontSize: "min(3.2cqw, 6cqh)" }}>
        <div className={s.chips}>
          {items.map((item, i) => (
            <span key={item} className={s.chip} style={delay(i * 0.3)}>{item}</span>
          ))}
        </div>
      </div>
    );
  }
  if (kind === "ticker") {
    return (
      <div className={s.canvas} style={{ fontSize: "min(3.2cqw, 6cqh)" }}>
        <div className={s.tickBox}>
          {items.map((item, i) => (
            <span key={item} className={s.tick} style={delay(i * 3.3)}>{item}</span>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className={s.canvas} style={{ fontSize: "min(3.2cqw, 6cqh)" }}>
      {items.map((item, i) => (
        <div key={item} className={`${s.card} ${s.row}`} style={delay(i * 0.25)}>
          <span style={{ fontSize: "0.95em" }}>{item}</span>
        </div>
      ))}
      <span className={s.picker} />
    </div>
  );
}

function scenes(product: Product): Record<Scene, React.ReactNode> {
  const { cta, after } = product;
  return {
    flow: product.flow,
    title: product.title,
    focus: product.focus,
    list: list(product),
    press: (
      <div className={`${s.canvas} ${s.close}`}>
        <span className={s.button}>
          {cta}
          {cursor(s.tap)}
        </span>
        <p className={s.goes} style={delay(2)}>→ {after}</p>
      </div>
    ),
  };
}

export const productScenes = Object.fromEntries(
  Object.entries(PRODUCTS).map(([slug, product]) => [slug, { theme: product.theme, scenes: scenes(product) }]),
);
