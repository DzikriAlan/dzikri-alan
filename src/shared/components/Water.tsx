import { useEffect, useId, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";

const RIPPLE_SCALE = 90;

/** The first time it scrolls into view, content surfaces from broken water and settles sharp. */
export default function Water({ children, className }: { readonly children: React.ReactNode; readonly className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const map = useRef<SVGFEDisplacementMapElement>(null);
  const id = `water-${useId().replace(/:/g, "")}`;
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const reduced = useReducedMotion();
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(RIPPLE_SCALE, 0, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (scale) => map.current?.setAttribute("scale", String(scale)),
      onComplete: () => setSettled(true),
    });
    return () => controls.stop();
  }, [inView, reduced]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={{ opacity: inView || reduced ? 1 : 0 }}
      transition={{ duration: reduced ? 0 : 0.8 }}
      className={className}
    >
      {/* The filter comes off once settled, so the text is left crisp. */}
      <div style={settled || reduced ? undefined : { filter: `url(#${id})` }}>{children}</div>
      {!settled && (
        <svg aria-hidden="true" className="absolute size-0">
          <filter id={id} x="-20%" y="-40%" width="140%" height="180%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.07" numOctaves={2} result="noise" />
            <feDisplacementMap ref={map} in="SourceGraphic" in2="noise" scale={RIPPLE_SCALE} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      )}
    </motion.div>
  );
}
