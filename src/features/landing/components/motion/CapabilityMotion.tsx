import { Database, FileInput, Server } from "lucide-react";

import { aiSearchTheme } from "./aiSearch";
import { cursor, delay, Skeleton, Stage, type Theme } from "./kit";
import s from "./motion.module.css";

export type Capability = "interfaces" | "backend" | "ai";

const piece = (x: string, y: string, seconds: number) => ({ "--x": x, "--y": y, ...delay(seconds) }) as React.CSSProperties;

const SCENES: Record<Capability, { theme: Theme; label: string; still: string; content: React.ReactNode }> = {
  // Casetudy's own screen assembling itself.
  interfaces: {
    theme: { bg: "#fff8f5", ink: "#2a1a14", accent: "#ea5d31", on: "#ffffff", soft: "#ffece5", line: "#f7cdbe" },
    label: "Interface pieces assembling and being dragged",
    still: "/work/casetudy.webp",
    content: (
      <div className={s.canvas}>
        <div className={s.panel}>
          <p className={`${s.heading} ${s.assemble}`} style={piece("-8em", "-4em", 0)}>Understand UX Through Real-World Practice</p>
          <span className={`${s.mark} ${s.assemble}`} style={{ ...piece("9em", "1em", 0.25), marginTop: "0.8em" }}>Explore Case Studies</span>
          <div className={`${s.block} ${s.assemble}`} style={{ ...piece("-6em", "5em", 0.5), marginTop: "0.8em" }} />
          <div className={s.drag} style={{ marginTop: "0.8em" }}>{cursor(s.tap)}</div>
          <svg className={s.curve} viewBox="0 0 200 40" preserveAspectRatio="none">
            <path pathLength="1" d="M0 38 C 90 38 70 2 200 2" />
          </svg>
        </div>
      </div>
    ),
  },
  backend: {
    theme: { bg: "#f4f9fd", ink: "#12324a", accent: "#006fa8", on: "#ffffff", soft: "#e3f1fa", line: "#cfe4f1" },
    label: "Data flowing from a form to an API and a database",
    still: "/work/lsp.webp",
    content: (
      <div className={s.canvas}>
        <div className={s.pipe}>
          {[
            [FileInput, "Form"],
            [Server, "API"],
            [Database, "Database"],
          ].map(([Icon, name], i) => {
            const Node = Icon as typeof Database;
            return (
              <div key={name as string} style={{ display: "contents" }}>
                {i > 0 && (
                  <span className={s.wire}>
                    <span style={delay((i - 1) * 1.25)} />
                  </span>
                )}
                <div className={s.node} style={delay(i * 1.25)}>
                  <Node />
                  {name as string}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    ),
  },
  ai: {
    theme: aiSearchTheme,
    label: "A question being typed and answered line by line",
    still: "/work/aisearch.webp",
    content: (
      <div className={s.canvas}>
        <div className={s.box}>
          <span className={`${s.typed} ${s.typeA}`}>Peraturan WFH Terbaru</span>
          <div className={s.line}>
            {[100, 88, 95, 60].map((width, i) => (
              <div key={width} className={s.form} style={{ ...delay(i * 0.35), border: 0, margin: 0 }}>
                <Skeleton widths={[width]} />
              </div>
            ))}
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
