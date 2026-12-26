"use client";

// 1. Import External Library
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";
import { useTranslation } from "next-i18next";

import { createGlQuad } from "@/shared/lib/glQuad";

// 7. Static Data
import { landingProjects } from "../static/landingData";

type Project = (typeof landingProjects)[number];

interface ProjectText {
  category: string;
  description: string;
}

interface CardProps {
  readonly project: Project;
  readonly text: ProjectText;
  readonly index: number;
}

function CardBody({ project, text, index }: CardProps) {
  return (
    <>
      <div className="relative aspect-[2/1] overflow-hidden rounded-xl border border-surface-border bg-neutral-900">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(min-width: 768px) 60vw, 100vw"
          className="object-contain transition duration-700 ease-smooth group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>
      <div className="mt-5 flex gap-4">
        <span className="font-mono text-sm text-brand">{String(index + 1).padStart(2, "0")}</span>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-300">{text.category}</p>
          <h3 className="mt-1 text-2xl text-foreground sm:text-4xl">{project.title}</h3>
          <p className="mt-2 max-w-lg text-sm text-neutral-300">{text.description}</p>
          <p className="mt-2 text-xs text-brand">{project.tags.join(" · ")}</p>
        </div>
      </div>
    </>
  );
}

/** One card on a curved wall: it turns away as it leaves the centre of the screen. */
function WallCard({ x, bend, ...props }: CardProps & { x: MotionValue<number>; bend: MotionValue<number> }) {
  const ref = useRef<HTMLElement>(null);
  const rotateY = useTransform(x, () => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return 0;
    const off = (rect.left + rect.width / 2) / window.innerWidth - 0.5;
    return Math.max(-1, Math.min(1, off)) * -22;
  });

  return (
    <article ref={ref} className="group w-[min(58vw,860px)] shrink-0 [perspective:1400px]">
      <motion.div style={{ rotateY, skewY: bend }}>
        <CardBody {...props} />
      </motion.div>
    </article>
  );
}

/** Vertical scroll drives a horizontal track while the section stays pinned. */
function Gallery({ texts }: { readonly texts: ProjectText[] }) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (p) => -p * distance);
  const velocity = useSpring(useVelocity(x), { stiffness: 200, damping: 40 });
  const bend = useTransform(velocity, [-3000, 3000], [-3, 3]);

  useEffect(() => {
    const measure = () => setDistance((track.current?.scrollWidth ?? 0) - window.innerWidth);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <div ref={section} style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex w-max gap-12 px-[8vw]">
          {landingProjects.map((project, index) => (
            <WallCard key={project.title} project={project} text={texts[index]} index={index} x={x} bend={bend} />
          ))}
        </motion.div>
        <motion.div style={{ scaleX: scrollYProgress }} className="mx-[8vw] mt-10 h-px origin-left bg-brand" />
      </div>
    </div>
  );
}

const liquid = `
  uniform sampler2D uFrom, uTo;
  uniform float uMix, uTime;
  void main() {
    float wobble = sin(vUv.y * 14. + uTime * 4.) * cos(vUv.x * 9. + uTime * 3.);
    float force = sin(uMix * 3.14159);
    vec2 shift = vec2(wobble, wobble * 0.6) * (force * 0.08 + 0.004);
    vec4 from = texture2D(uFrom, vUv + shift * uMix);
    vec4 to = texture2D(uTo, vUv - shift * (1. - uMix));
    gl_FragColor = mix(from, to, smoothstep(0., 1., uMix + wobble * 0.2 * force));
  }
`;

/** Floating preview that melts from one screenshot into the next. */
function LiquidPreview({ active, previous }: { readonly active: number; readonly previous: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const quad = useRef<ReturnType<typeof createGlQuad>>(null);
  const images = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    quad.current = createGlQuad(ref.current!, liquid);
    images.current = landingProjects.map((project) => {
      const image = new window.Image();
      image.src = project.image;
      return image;
    });
  }, []);

  useEffect(() => {
    let frame = 0;
    let start = 0;
    let loaded = false;
    const tick = (now: number) => {
      const from = images.current[previous];
      const to = images.current[active];
      const gl = quad.current;
      if (gl && from?.complete && to?.complete) {
        if (!loaded) {
          gl.texture("uFrom", 0, from);
          gl.texture("uTo", 1, to);
          loaded = true;
          start = now;
        }
        gl.set("uMix", Math.min((now - start) / 700, 1));
        gl.set("uTime", now / 1000);
        gl.draw();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, previous]);

  return <canvas ref={ref} width={1120} height={560} className="w-full rounded-xl border border-surface-border shadow-card" />;
}

/** Big title index; the preview follows the mouse. */
function List({ texts }: { readonly texts: ProjectText[] }) {
  const [{ active, previous }, setPick] = useState({ active: 0, previous: 0 });
  const [open, setOpen] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 24 });
  const sy = useSpring(y, { stiffness: 180, damping: 24 });

  const pick = (index: number) => {
    setOpen(true);
    setPick((s) => (s.active === index ? s : { active: index, previous: s.active }));
  };

  return (
    <div
      className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 xl:px-20"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(Math.min(e.clientX - rect.left + 160, rect.width - 580));
        y.set(e.clientY - rect.top - 140);
      }}
      onPointerLeave={() => setOpen(false)}
    >
      <ul>
        {landingProjects.map((project, index) => (
          <li
            key={project.title}
            tabIndex={0}
            onPointerEnter={() => pick(index)}
            onFocus={(e) => {
              x.set(e.currentTarget.offsetWidth - 560);
              y.set(e.currentTarget.offsetTop - 100);
              pick(index);
            }}
            onBlur={() => setOpen(false)}
            className={`group border-b border-surface-border py-6 transition-opacity duration-300 ${
              open && active !== index ? "opacity-30" : ""
            }`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 transition-transform duration-500 ease-smooth group-hover:translate-x-4 motion-reduce:transform-none">
              <h3 className="text-4xl font-thin text-foreground sm:text-6xl">{project.title}</h3>
              <p className="font-mono text-xs uppercase tracking-widest text-brand">{texts[index].category}</p>
            </div>
            <p className="mt-2 max-w-md text-sm text-neutral-300">{texts[index].description}</p>
            <div className="relative mt-4 aspect-[2/1] overflow-hidden rounded-xl border border-surface-border lg:hidden">
              <Image src={project.image} alt={project.title} fill sizes="100vw" className="object-contain" />
            </div>
          </li>
        ))}
      </ul>

      <motion.div
        aria-hidden="true"
        style={{ x: sx, y: sy }}
        animate={{ opacity: open ? 1 : 0, scale: open ? 1 : 0.85 }}
        className="pointer-events-none absolute left-0 top-0 z-10 hidden w-[560px] lg:block"
      >
        <LiquidPreview active={active} previous={previous} />
      </motion.div>
    </div>
  );
}

export default function LandingProjects() {
  const { t } = useTranslation("common");
  const texts = t("work.projects", { returnObjects: true }) as ProjectText[];
  const reduced = useReducedMotion();
  const [view, setView] = useState<"gallery" | "list">("gallery");
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const update = () => setWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <div className="mt-24">
      <div role="group" className="mx-auto mb-6 flex max-w-7xl gap-2 px-6 sm:px-8 lg:px-12 xl:px-20">
        {(["gallery", "list"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={view === key}
            onClick={() => setView(key)}
            className={`rounded-full border px-5 py-2 text-sm transition-colors ${
              view === key ? "border-brand bg-brand text-neutral-950" : "border-surface-border text-neutral-300 hover:text-foreground"
            }`}
          >
            {t(`work.view.${key}`)}
          </button>
        ))}
      </div>

      {view === "list" ? (
        <List texts={texts} />
      ) : wide && !reduced ? (
        <Gallery texts={texts} />
      ) : (
        <div className="space-y-14 px-6 sm:px-8">
          {landingProjects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group"
            >
              <CardBody project={project} text={texts[index]} index={index} />
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
