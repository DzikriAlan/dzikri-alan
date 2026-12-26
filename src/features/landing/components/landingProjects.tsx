"use client";

// 1. Import External Library
import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useTranslation } from "next-i18next";

// 7. Static Data
import { landingProjects, landingSkills } from "../static/landingData";

interface ProjectText {
  category: string;
  description: string;
}

// One deep tint per project, in landingProjects order. All keep white text readable.
const TINTS = ["#13235c", "#2a1457", "#06382f", "#4a1533", "#3d2607", "#0b3348", "#23390c", "#44150f"];
const tile = "relative overflow-hidden rounded-xl border border-white/10 bg-black/30";
const reveal = {
  hidden: { opacity: 0, y: 70, clipPath: "inset(30% 0 0 0 round 12px)" },
  shown: { opacity: 1, y: 0, clipPath: "inset(0% 0 0 0 round 12px)" },
};

interface RowProps {
  readonly project: (typeof landingProjects)[number];
  readonly text: ProjectText;
  readonly tint: string;
}

function Row({ project, text, tint }: RowProps) {
  const ref = useRef<HTMLElement>(null);
  // Tinted while the row crosses the middle of the screen.
  const current = useInView(ref, { margin: "-45% 0px -45% 0px" });
  const icons = landingSkills.filter((skill) => project.tags.includes(skill.label));

  return (
    <article
      ref={ref}
      style={{ backgroundColor: current ? tint : "transparent" }}
      className="group border-t border-surface-border transition-colors duration-700"
    >
      <div className="px-6 py-10 sm:px-10 lg:px-12">
        <div className="grid gap-4 md:grid-cols-[1fr_1.4fr_0.8fr] md:gap-10">
          <h3 className="text-3xl text-foreground sm:text-4xl">{project.title}</h3>
          <p className="max-w-md text-lg leading-relaxed text-neutral-100 sm:text-xl">{text.description}</p>
          <ul className="text-xs font-semibold uppercase leading-relaxed tracking-wide text-neutral-100 md:justify-self-end">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
            <li className="mt-4">{text.category}</li>
          </ul>
        </div>

        <motion.div
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.12 }}
          className="mt-8 grid gap-4 md:grid-cols-[1.85fr_1fr_1fr]"
        >
          <motion.div variants={reveal} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className={`${tile} aspect-[2/1] self-start`}>
            <Image src={project.image} alt={project.title} fill sizes="(min-width: 768px) 48vw, 100vw" className="object-cover object-top transition-transform duration-1000 ease-smooth group-hover:scale-105 motion-reduce:transform-none" />
          </motion.div>
          {/* Close-up of the same screenshot, slowly panning on hover. */}
          <motion.div variants={reveal} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className={`${tile} hidden aspect-[4/3] md:block`}>
            <Image src={project.image} alt="" fill sizes="60vw" className="scale-[2.2] object-cover transition-all duration-[4000ms] ease-out [object-position:20%_30%] [transform-origin:25%_30%] group-hover:[transform-origin:70%_60%] motion-reduce:transition-none" />
          </motion.div>
          <motion.div variants={reveal} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className={`${tile} hidden aspect-[4/3] items-center justify-center md:flex`}>
            <span aria-hidden="true" className="absolute size-40 animate-[spin_18s_linear_infinite] rounded-full border border-dashed border-white/30 motion-reduce:animate-none" />
            <span aria-hidden="true" className="absolute size-56 animate-[spin_30s_linear_infinite_reverse] rounded-full border border-white/10 border-t-brand motion-reduce:animate-none" />
            <span className="relative flex gap-3">
              {icons.length > 0 ? (
                icons.map((skill) => (
                  <span key={skill.label} className="relative size-9">
                    <Image src={skill.icon} alt="" fill className="object-contain" />
                  </span>
                ))
              ) : (
                <span className="font-mono text-sm uppercase text-neutral-100">{project.tags[0]}</span>
              )}
            </span>
          </motion.div>
        </motion.div>
      </div>
    </article>
  );
}

export default function LandingProjects() {
  const { t } = useTranslation("common");
  const texts = t("work.projects", { returnObjects: true }) as ProjectText[];

  return (
    <div className="mt-24 border-b border-surface-border">
      {landingProjects.map((project, index) => (
        <Row key={project.title} project={project} text={texts[index]} tint={TINTS[index % TINTS.length]} />
      ))}
    </div>
  );
}
