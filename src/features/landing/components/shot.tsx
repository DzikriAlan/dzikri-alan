import Image from "next/image";
import { motion } from "framer-motion";

import MotionFilm, { projectFilm, type Scene } from "./motion/MotionFilm";

interface ShotProps {
  readonly src: string;
  readonly alt?: string;
  /** 1 shows the screen; higher values frame a detail of it. */
  readonly zoom?: number;
  readonly origin?: string;
  readonly delay?: number;
  readonly className?: string;
  /** Play this project's motion scene instead of the screenshot. */
  readonly motionScene?: { slug: string; scene: Scene };
}

/** A screenshot (or a close-up of one) that wipes into view. */
export default function Shot({ src, alt = "", zoom = 1, origin = "50% 50%", delay = 0, className = "", motionScene }: ShotProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 48, clipPath: "inset(35% 0% 0% 0% round 12px)" }}
      whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 12px)" }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden rounded-xl bg-black/30 ${className}`}
    >
      {motionScene ? (
        <MotionFilm name={projectFilm(motionScene.slug, motionScene.scene)} label={motionScene.slug.replace(/-/g, " ")} still={src} />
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
