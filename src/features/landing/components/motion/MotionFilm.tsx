import { useEffect, useRef } from "react";
import Image from "next/image";
import { useInView, useReducedMotion } from "framer-motion";

/** flow: the whole story; title: the brand; focus: the screen up close; list and press: details of it. */
export type Scene = "flow" | "title" | "focus" | "list" | "press";

/** The film of each project, by slug; scripts/motion/<film>.js renders it. */
const FILMS: Record<string, string> = {
  "media-monitoring": "medmon",
  "ai-search": "aisearch",
  "lsp-exam-system": "lsp",
  "cost-control-app": "cost",
  sipadatasih: "sipadatasih",
  casetudy: "casetudy",
};

export const projectFilm = (slug: string, scene: Scene) => `${FILMS[slug]}-${scene}`;

/** Puts films in the browser cache before their player exists, so a row that opens on hover plays at once. */
export async function preloadFilms(scenes: readonly Scene[]) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const slugs = Object.keys(FILMS);
  for (const scene of scenes) for (const slug of slugs) new window.Image().src = `/work/motion/${projectFilm(slug, scene)}.webp`;
  // Posters for every scene, but only the first scene's film: the rest are small and start behind their poster.
  // One at a time, so a slow connection is not split between all of them.
  for (const slug of slugs) await fetch(`/work/motion/${projectFilm(slug, scenes[0])}.mp4`).then((file) => file.blob()).catch(() => {});
}

interface MotionFilmProps {
  /** File name in public/work/motion, without its extension. */
  readonly name: string;
  readonly label: string;
  /** The screenshot, shown instead of the loop when the visitor asks for reduced motion. */
  readonly still: string;
}

/**
 * A pre-rendered loop that fills its positioned parent. The poster is the video's own first frame, so something
 * is on screen at once and the switch to motion cannot be seen. Loading starts two screens early, and playback
 * stops when it is far away.
 */
export default function MotionFilm({ name, label, still }: MotionFilmProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const near = useInView(ref, { margin: "200% 0px" });

  useEffect(() => {
    // Autoplay can be refused, for example in iOS low power mode. The poster then stays.
    if (near) ref.current?.play().catch(() => {});
    else ref.current?.pause();
  }, [near]);

  if (reduced) return <Image src={still} alt={label} fill sizes="60vw" className="object-cover" />;

  return (
    <video
      ref={ref}
      src={`/work/motion/${name}.mp4`}
      poster={`/work/motion/${name}.webp`}
      role="img"
      aria-label={label}
      preload="none"
      muted
      loop
      playsInline
      disablePictureInPicture
      className="absolute inset-0 h-full w-full bg-white object-cover"
    />
  );
}
