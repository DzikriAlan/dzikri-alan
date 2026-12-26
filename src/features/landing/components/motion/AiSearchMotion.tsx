"use client";

import { useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { MousePointer2, Pause, Play, RotateCcw, Search, SendHorizontal, History } from "lucide-react";

import s from "./aiSearchMotion.module.css";

export type Scene = "flow" | "title" | "type" | "suggest" | "send" | "formats";

// Every string below is visible in the AI Search screenshot; nothing is made up.
const QUERY = "Peraturan WFH Terbaru";
const SUGGESTIONS = [
  "Peraturan Karyawan Terbaru",
  "Perubahan Peraturan dan Kebijakan Perusahaan",
  "Peraturan Karyawan Tetap 2025",
];

const control = "flex size-8 items-center justify-center rounded-full bg-neutral-950/60 text-white";
const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });
const cursor = (className: string) => <MousePointer2 className={`${s.cursor} ${className}`} fill="#2b3350" color="#fff" />;

function Words({ text }: { readonly text: string }) {
  return (
    <div className={s.words}>
      {text.split(" ").map((word, i) => (
        <span key={i} style={delay(i * 0.14)}>
          {word}
        </span>
      ))}
    </div>
  );
}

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

const SCENES: Record<Scene, React.ReactNode> = {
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
          {[92, 100, 76, 100, 58].map((width, i) => (
            <span key={i} className={s.skeleton} style={{ width: `${width}%` }} />
          ))}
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
  type: (
    <div className={`${s.canvas} ${s.close}`}>
      <div className={`${s.box} ${s.zoomBox}`} style={{ width: "19em" }}>
        <SearchRow typed={s.typeA} />
      </div>
    </div>
  ),
  suggest: (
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
  send: (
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
  formats: (
    <div className={s.canvas}>
      <span className={`${s.crop} ${s.art}`} />
      {[
        ["PDF", "-14em", "-6em"],
        ["DOC", "13em", "-7em"],
        ["XLS", "-15em", "4em"],
        ["CSV", "14em", "3em"],
        ["TXT", "0em", "-9em"],
      ].map(([label, x, y], i) => (
        <span key={label} className={s.chip} style={{ "--x": x, "--y": y, ...delay(i * 0.3) } as React.CSSProperties}>
          {label}
        </span>
      ))}
      <p className={s.caption}>Insights from multiple data formats</p>
    </div>
  ),
};

/** One looping scene that fills its positioned parent. */
export default function AiSearchMotion({ scene, controls = false }: { readonly scene: Scene; readonly controls?: boolean }) {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [run, setRun] = useState(0);

  if (reduced) return <Image src="/work/aisearch.webp" alt="AI Search" fill sizes="60vw" className="object-cover" />;

  return (
    <div className={`${s.stage} ${paused ? s.paused : ""}`}>
      <span className={s.glow} aria-hidden="true" />
      {/* Re-keying restarts every CSS animation from zero. */}
      <div key={run} aria-hidden="true">{SCENES[scene]}</div>
      {controls && (
        <div className="absolute bottom-2 right-2 z-10 flex gap-1">
          <button
            type="button"
            aria-label="Replay animation"
            onClick={() => {
              setRun((value) => value + 1);
              setPaused(false);
            }}
            className={control}
          >
            <RotateCcw className="size-3.5" />
          </button>
          <button type="button" aria-pressed={paused} aria-label={paused ? "Play animation" : "Pause animation"} onClick={() => setPaused((value) => !value)} className={control}>
            {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
          </button>
        </div>
      )}
    </div>
  );
}
