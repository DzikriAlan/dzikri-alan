import { FileSpreadsheet, FileText, Folder, History, Search, SendHorizontal } from "lucide-react";

import { cursor, delay, Skeleton, Words, type Scene, type Theme } from "./kit";
import s from "./motion.module.css";

export const aiSearchTheme: Theme = { bg: "#fffaf7", ink: "#2b3350", accent: "#e8601f", on: "#ffffff", soft: "#fff5ef", line: "#f6cdb2" };

// Every string below is visible in the AI Search screenshot; nothing is made up.
const QUERY = "Peraturan WFH Terbaru";
const SUGGESTIONS = [
  "Peraturan Karyawan Terbaru",
  "Perubahan Peraturan dan Kebijakan Perusahaan",
  "Peraturan Karyawan Tetap 2025",
];
const FILES = [
  [FileText, "-10em", "-1em"],
  [Folder, "-7em", "3em"],
  [FileSpreadsheet, "9em", "-1.5em"],
  [FileText, "7em", "3em"],
  [Folder, "-5em", "-3em"],
] as const;

function SearchRow({ typed, hint, send = "" }: { readonly typed: string; readonly hint?: string; readonly send?: string }) {
  return (
    <div className={s.row}>
      <span className={s.plus}>+</span>
      <span className={s.placeholder}>
        {hint && <span className={hint} style={{ position: "absolute", left: "0.3em" }}>Search or ask a question...</span>}
        <span className={`${s.typed} ${typed}`} style={{ color: "#2b3350" }}>{QUERY}</span>
      </span>
      <span className={`${s.send} ${send}`}>
        <SendHorizontal size="1em" />
      </span>
    </div>
  );
}

export const aiSearchScenes: Record<Scene, React.ReactNode> = {
  flow: (
    <div className={s.canvas}>
      <div className={`${s.act} ${s.actTitle}`}>
        <Words text="Find Data, Analyze Faster" />
      </div>
      <div className={`${s.act} ${s.actSearch}`}>
        <div className={s.box}>
          <SearchRow typed={s.flowTyped} hint={s.flowHint} send={s.flowSend} />
          <div className={`${s.line} ${s.flowList}`}>
            <p className={s.label}>Recent searches</p>
            <p className={s.item} style={delay(0.15)}>
              <History size="1.2em" /> {QUERY}
            </p>
            <p className={s.label} style={delay(0.3)}>Try asking or searching</p>
            {SUGGESTIONS.map((item, i) => (
              <p key={item} className={s.item} style={delay(0.45 + i * 0.15)}>
                <Search size="1.2em" /> {item}
              </p>
            ))}
          </div>
          {cursor(s.flowCursor)}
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
  title: (
    <div className={s.canvas}>
      <span className={`${s.crop} ${s.brand}`} />
      <Words text="Find Data, Analyze Faster, Make Smarter Decisions!" />
    </div>
  ),
  focus: (
    <div className={s.canvas}>
      <div className={s.gather}>
        <span className={`${s.crop} ${s.art}`} />
        {FILES.map(([Icon, x, y], i) => (
          <Icon key={i} className={s.file} style={{ "--x": x, "--y": y, ...delay(i * 0.15) } as React.CSSProperties} />
        ))}
        <div className={`${s.box} ${s.ask}`}>
          <SearchRow typed="" />
        </div>
        <div className={`${s.panel} ${s.answer}`} style={{ width: "100%", textAlign: "left" }}>
          <p className={s.label}>Results</p>
          <Skeleton widths={[92, 70]} />
        </div>
      </div>
    </div>
  ),
  list: (
    <div className={s.canvas} style={{ fontSize: "min(3.2cqw, 6cqh)" }}>
      {SUGGESTIONS.map((item, i) => (
        <div key={item} className={`${s.card} ${s.row}`} style={delay(i * 0.25)}>
          <Search size="1.1em" color="#e8601f" />
          <span style={{ fontSize: "0.95em" }}>{item}</span>
        </div>
      ))}
      <span className={s.picker} />
    </div>
  ),
  press: (
    <div className={`${s.canvas} ${s.close}`}>
      <div style={{ position: "relative" }}>
        <span className={s.ring} />
        <span className={s.ring} style={delay(0.35)} />
        <div className={s.big}>
          <SendHorizontal className={s.fly} />
        </div>
        {cursor(s.pointer)}
      </div>
      <p className={s.goes}>→ Results</p>
    </div>
  ),
};
