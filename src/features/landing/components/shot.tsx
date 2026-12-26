import Image from "next/image";
import { motion } from "framer-motion";

import AiSearchMotion, { type Scene } from "./motion/AiSearchMotion";

interface ShotProps {
  readonly src: string;
  readonly alt?: string;
  /** 1 shows the screen; higher values frame a detail of it. */
  readonly zoom?: number;
  readonly origin?: string;
  readonly delay?: number;
  readonly className?: string;
  /** Play a motion scene instead of the still (AI Search pilot). */
  readonly scene?: Scene;
  readonly controls?: boolean;
}

/** A screenshot (or a close-up of one) that wipes into view. */
export default function Shot({ src, alt = "", zoom = 1, origin = "50% 50%", delay = 0, className = "", scene, controls }: ShotProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 48, clipPath: "inset(35% 0% 0% 0% round 12px)" }}
      whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 12px)" }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden rounded-xl bg-black/30 ${className}`}
    >
      {scene ? (
        <AiSearchMotion scene={scene} controls={controls} />
      ) : (
        <div className="absolute inset-0" style={{ transform: `scale(${zoom})`, transformOrigin: origin }}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes={zoom > 1 ? "100vw" : "(min-width: 768px) 60vw, 100vw"}
            className="object-cover"
            style={{ objectPosition: origin }}
          />
        </div>
      )}
    </motion.div>
  );
}
