import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { MousePointer2 } from "lucide-react";

import s from "./motion.module.css";

/** flow: the whole story; title: the brand; focus: the screen up close; list and press: details of it. */
export type Scene = "flow" | "title" | "focus" | "list" | "press";

export interface Theme {
  bg: string;
  ink: string;
  accent: string;
  /** Text on the accent. */
  on: string;
  soft: string;
  line: string;
}

export const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

export const cursor = (className: string) => <MousePointer2 className={`${s.cursor} ${className}`} fill="#2b3350" color="#fff" />;

export function Words({ text }: { readonly text: string }) {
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

export function Skeleton({ widths }: { readonly widths: number[] }) {
  return widths.map((width, i) => <span key={i} className={s.skeleton} style={{ width: `${width}%` }} />);
}

interface StageProps {
  readonly theme: Theme;
  readonly label: string;
  /** The screenshot, shown instead of the loop when the visitor asks for reduced motion. */
  readonly still: string;
  readonly children: React.ReactNode;
}

/** Fills its positioned parent with a looping scene in the product's colours. */
export function Stage({ theme, label, still, children }: StageProps) {
  const reduced = useReducedMotion();

  if (reduced) return <Image src={still} alt={label} fill sizes="60vw" className="object-cover" />;

  const vars = {
    "--bg": theme.bg,
    "--ink": theme.ink,
    "--accent": theme.accent,
    "--on": theme.on,
    "--soft": theme.soft,
    "--line": theme.line,
  } as React.CSSProperties;

  return (
    <div role="img" aria-label={label} className={s.stage} style={vars}>
      <span className={s.glow} aria-hidden="true" />
      <div aria-hidden="true">{children}</div>
    </div>
  );
}
