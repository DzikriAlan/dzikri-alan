"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/** Ring that trails the native cursor and grows over links. Mouse devices only. */
export default function CursorRing() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 350, damping: 30 });
  const sy = useSpring(y, { stiffness: 350, damping: 30 });
  const [hover, setHover] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    setEnabled(window.matchMedia("(pointer: fine)").matches);
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHover(Boolean((e.target as Element).closest?.("a,button")));
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  if (!enabled || reduced) return null;

  return (
    <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[90] mix-blend-difference">
      <motion.div animate={{ scale: hover ? 2.2 : 1 }} className="-ml-4 -mt-4 size-8 rounded-full border border-neutral-50" />
    </motion.div>
  );
}
