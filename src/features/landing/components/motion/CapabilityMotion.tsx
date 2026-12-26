import { CheckCircle2, Database, FileInput, History, Search, SendHorizontal, Server, ShieldCheck, Zap } from "lucide-react";

import { aiSearchTheme } from "./aiSearch";
import { Crop, cursor, delay, Skeleton, Stage, Words, type Theme } from "./kit";
import s from "./motion.module.css";
import { CASETUDY, CASETUDY_BUTTONS, CASETUDY_CARDS, CASETUDY_HEAD, CASETUDY_SIZE } from "./screens";

export type Capability = "interfaces" | "backend" | "ai";

const piece = (x: string, y: string, seconds: number) => ({ "--x": x, "--y": y, ...delay(seconds) }) as React.CSSProperties;

// Pieces of the Casetudy hero, in the screenshot's own pixels.
const NAV = [53, 59, 3279, 132] as const;
const PILL = [1459, 349, 466, 72] as const;

const SUGGESTIONS = ["Peraturan Karyawan Terbaru", "Perubahan Peraturan dan Kebijakan Perusahaan", "Peraturan Karyawan Tetap 2025"];

/** Write lane and read lane of a generic system. The labels are generic, not any client's. */
const LANES: { tag: string; nodes: [React.ElementType, string][]; read?: boolean }[] = [
  { tag: "POST /records", nodes: [[FileInput, "Form"], [ShieldCheck, "Auth"], [Server, "API"], [Database, "Database"]] },
  { tag: "200 OK", read: true, nodes: [[Database, "Database"], [Zap, "Cache"], [Server, "API"], [CheckCircle2, "Response"]] },
];

const SCENES: Record<Capability, { theme: Theme; label: string; still: string; content: React.ReactNode }> = {
  // Casetudy's own hero assembling itself from its real pieces.
  interfaces: {
    theme: { bg: "#ea5d31", ink: "#ffffff", accent: "#ffffff", on: "#ea5d31", soft: "#f07b55", line: "#f59a7c" },
    label: "Casetudy's hero assembling itself piece by piece",
    still: "/work/casetudy.webp",
    content: (
      <div className={s.canvas}>
        <div className={s.stack} style={{ gap: "0.6em" }}>
          <Crop src={CASETUDY} size={CASETUDY_SIZE} box={NAV} width="34em" className={s.assemble} style={piece("0em", "-6em", 0)} />
          <Crop src={CASETUDY} size={CASETUDY_SIZE} box={PILL} width="8em" className={s.assemble} style={piece("-8em", "2em", 0.25)} />
          <Crop src={CASETUDY} size={CASETUDY_SIZE} box={CASETUDY_HEAD} width="24em" className={s.assemble} style={piece("8em", "2em", 0.5)} />
          <Crop src={CASETUDY} size={CASETUDY_SIZE} box={CASETUDY_BUTTONS} width="14em" className={s.assemble} style={piece("0em", "5em", 0.75)} />
          <div className={s.row3} style={{ position: "relative" }}>
            {CASETUDY_CARDS.map((box, i) => (
              <Crop
                key={i}
                src={CASETUDY}
                size={CASETUDY_SIZE}
                box={box}
                width="9em"
                className={i === 1 ? s.nudge : s.cardUp}
                style={i === 1 ? undefined : delay(1 + i * 0.3)}
              >
                {i === 1 && cursor(s.tap)}
              </Crop>
            ))}
          </div>
          <svg className={s.curve} viewBox="0 0 200 40" preserveAspectRatio="none" style={{ height: "2.2em" }}>
            <path pathLength="1" d="M0 38 C 90 38 70 2 200 2" />
          </svg>
        </div>
      </div>
    ),
  },
  backend: {
    theme: { bg: "#f4f9fd", ink: "#12324a", accent: "#006fa8", on: "#ffffff", soft: "#e3f1fa", line: "#cfe4f1" },
    label: "A request written to a database and read back through a cache",
    still: "/work/lsp.webp",
    content: (
      <div className={s.canvas}>
        <div className={s.lanes}>
          {LANES.map(({ tag, nodes, read }) => (
            <div key={tag} className={s.lane}>
              <span className={s.tag} style={delay(read ? 5 : 0)}>{tag}</span>
              {nodes.map(([Icon, name], i) => (
                <div key={name} style={{ display: "contents" }}>
                  {i > 0 && <span className={s.wire} />}
                  <div className={s.node} style={delay((read ? 5 : 0) + i * 0.8)}>
                    <Icon />
                    {name}
                  </div>
                </div>
              ))}
              <span className={`${s.packet} ${read ? s.packetRead : ""}`} />
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // Only what the AI Search screenshot shows: pick a suggestion, send it, get Results.
  ai: {
    theme: aiSearchTheme,
    label: "A suggestion picked from the list and sent",
    still: "/work/aisearch.webp",
    content: (
      <div className={s.canvas}>
        <div className={`${s.act} ${s.actTitle}`}>
          <Words text="Find Data, Analyze Faster, Make Smarter Decisions!" />
        </div>
        <div className={`${s.act} ${s.actSearch}`}>
          <div className={s.box} style={{ width: "30em" }}>
            <div className={s.row}>
              <span className={s.plus}>+</span>
              <span className={s.placeholder}>
                <span className={s.pickHint}>Search or ask a question...</span>
                <span className={`${s.typed} ${s.pickTyped}`} style={{ color: "#2b3350" }}>{SUGGESTIONS[1]}</span>
              </span>
              <span className={`${s.send} ${s.flowSend}`} style={{ position: "relative" }}>
                <SendHorizontal size="1em" />
                {cursor(s.sendCursor)}
              </span>
            </div>
            <div className={s.line}>
              <p className={s.label}>Recent searches</p>
              <p className={s.item}>
                <History size="1.2em" /> Peraturan WFH Terbaru
              </p>
              <p className={s.label}>Try asking or searching</p>
              {SUGGESTIONS.map((item, i) => (
                <p key={item} className={`${s.item} ${i === 1 ? s.pickRow : ""}`}>
                  {i === 1 && <span className={s.pickBar} />}
                  <Search size="1.2em" /> {item}
                  {i === 1 && cursor(s.pickCursor)}
                </p>
              ))}
            </div>
          </div>
        </div>
        <div className={`${s.act} ${s.actResult}`}>
          <div className={s.box}>
            <p className={s.label}>Results</p>
            <Skeleton widths={[92, 100, 76, 100, 58]} />
          </div>
        </div>
      </div>
    ),
  },
};

export default function CapabilityMotion({ capability }: { readonly capability: Capability }) {
  const { theme, label, still, content } = SCENES[capability];
  return (
    <Stage theme={theme} label={label} still={still}>
      {content}
    </Stage>
  );
}
