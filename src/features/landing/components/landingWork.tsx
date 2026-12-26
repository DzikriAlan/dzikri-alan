// 1. Import External Library
import Image, { type StaticImageData } from "next/image";
import { useTranslation } from "next-i18next";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, type MotionValue } from "framer-motion";

// 7. Static Data
import { landingExperience, landingProjects } from "../static/landingData";

interface Row {
  key: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  image: string | StaticImageData;
  isMyWork: boolean;
}

interface ExperienceText {
  role: string;
  description: string;
}

interface ProjectText {
  category: string;
  description: string;
}

interface ProjectCardProps {
  readonly project: (typeof landingProjects)[number];
  readonly text: ProjectText;
  readonly bend: MotionValue<number>;
  readonly offset: boolean;
}

function ProjectCard({ project, text, bend, offset }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`group ${offset ? "md:mt-24" : ""}`}
    >
      {/* The frame skews with scroll speed, so fast scrolling visibly bends the grid. */}
      <motion.div style={{ skewY: bend }} className="relative aspect-[4/3] overflow-hidden rounded-xl border border-surface-border bg-neutral-900">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-700 ease-smooth group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </motion.div>
      <div className="mt-4 border-b border-surface-border pb-4 transition-colors duration-500 group-hover:border-brand">
        <p className="font-mono text-xs uppercase tracking-widest text-brand">{text.category}</p>
        <h3 className="mt-1 text-2xl text-foreground">{project.title}</h3>
        <p className="mt-2 text-sm text-neutral-300">{text.description}</p>
        <p className="mt-2 text-xs text-neutral-300">{project.tags.join(" · ")}</p>
      </div>
    </motion.article>
  );
}

export default function LandingWork() {
  const { t } = useTranslation("common");
  const experienceText = t("work.experience", {
    returnObjects: true,
  }) as ExperienceText[];
  const projectText = t("work.projects", { returnObjects: true }) as ProjectText[];

  const rows: Row[] = landingExperience.map((exp, index) => ({
    key: exp.company,
    category: exp.period,
    title: exp.company,
    description: experienceText[index].description,
    tags: [experienceText[index].role],
    image: exp.image,
    isMyWork: !exp.isCompany,
  }));

  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 200, damping: 40 });
  const bend = useTransform(velocity, [-2500, 2500], reduced ? [0, 0] : [-4, 4]);

  return (
    <section id="work" className="scroll-mt-28 py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 xl:px-20">
        <p className="mb-2 font-mono text-sm font-medium uppercase tracking-widest text-brand">
          {t("work.eyebrow")}
        </p>
        <h2 className="text-4xl font-normal text-foreground sm:text-5xl">
          {t("work.title")}
        </h2>
        <p className="mt-6 max-w-md text-neutral-300">{t("work.description")}</p>

        <div className="relative mt-16">
          {rows.map((row, index) => (
            <div
              key={row.key}
              style={{ zIndex: index + 1, top: "96px" }}
              className="sticky mb-6 grid overflow-hidden rounded-2xl border border-surface-border bg-black shadow-card md:grid-cols-2"
            >
              <div className="flex flex-col justify-between gap-6 p-8 sm:p-10 lg:p-12">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-mono text-sm uppercase tracking-widest text-brand">
                    {row.category}
                  </p>
                  {row.isMyWork && (
                    <span className="rounded-full border border-brand/40 bg-brand/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-brand">
                      {t("work.myWorkLabel")}
                    </span>
                  )}
                </div>

                <div>
                  <p className="text-xl font-semibold text-foreground sm:text-2xl">
                    {row.title}
                  </p>
                  <p className="mt-3 max-w-md text-neutral-300">
                    {row.description}
                  </p>
                  <p className="mt-4 text-sm text-brand">
                    {row.tags.join(" · ")}
                  </p>
                </div>
              </div>

              <div className="relative flex min-h-[280px] items-center justify-center bg-neutral-950 p-10 md:min-h-[360px]">
                <div className="relative aspect-video w-full max-w-md">
                  {/* Stacked photo effect: two tilted decoy frames peeking out behind the real image. */}
                  <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-6 overflow-hidden rounded-xl border border-surface-border bg-neutral-900 opacity-80">
                    <Image src={row.image} alt="" fill className="object-cover" />
                  </div>
                  <div className="absolute inset-0 -translate-x-2 translate-y-2 -rotate-3 overflow-hidden rounded-xl border border-surface-border bg-neutral-900 opacity-90">
                    <Image src={row.image} alt="" fill className="object-cover" />
                  </div>
                  <div className="absolute inset-0 overflow-hidden rounded-xl border border-surface-border shadow-card">
                    <Image src={row.image} alt={row.title} fill className="object-cover" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 grid gap-x-8 gap-y-16 md:grid-cols-2">
          {landingProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} text={projectText[index]} bend={bend} offset={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
