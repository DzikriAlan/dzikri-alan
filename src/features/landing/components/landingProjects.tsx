"use client";

// 1. Import External Library
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "next-i18next";

// 5. Import Feature Components
import { preloadFilms } from "./motion/MotionFilm";
import Shot from "./shot";

// 7. Static Data
import { caseStudies, type ProjectText } from "../static/caseStudies";

// The scenes a row shows; phones show only the first.
const ROW_SCENES = ["flow", "title", "list"] as const;
// Phones and tablets have no hover, so rows follow the scroll, and a tap opens or closes one.
const TOUCH_QUERY = "(max-width: 767px), (hover: none)";

export default function LandingProjects() {
  const { t } = useTranslation("common");
  const texts = t("work.projects", { returnObjects: true }) as ProjectText[];
  const [open, setOpen] = useState<number[]>([]);
  const list = useRef<HTMLDivElement>(null);
  const near = useInView(list, { once: true, margin: "100% 0px" });

  useEffect(() => {
    if (near) preloadFilms(window.matchMedia("(min-width: 768px)").matches ? ROW_SCENES : ["flow"]);
  }, [near]);

  useEffect(() => {
    if (!window.matchMedia(TOUCH_QUERY).matches) return;
    const rows = Array.from(list.current?.children ?? []);
    // Only the row crossing the middle of the screen is open; it closes once scrolled past.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = rows.indexOf(entry.target);
          setOpen((current) => (entry.isIntersecting ? [index] : current.filter((item) => item !== index)));
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  const handleClick = (index: number, byPointer: boolean) => {
    // A mouse user already has the row open from hovering it.
    if (byPointer && !window.matchMedia(TOUCH_QUERY).matches) return setOpen([index]);
    setOpen((current) => (current.includes(index) ? current.filter((item) => item !== index) : [...current, index]));
  };

  return (
    <div ref={list} onPointerLeave={(e) => e.pointerType === "mouse" && setOpen([])} className="mt-24 border-b border-white/15">
      {caseStudies.map((study, index) => {
        const isOpen = open.includes(index);
        return (
          <article
            key={study.slug}
            // Pointer move, not enter: rows shifting under a still cursor must not reopen others.
            onPointerMove={(e) => e.pointerType === "mouse" && !(open.length === 1 && isOpen) && setOpen([index])}
            style={isOpen ? { backgroundColor: study.color, color: study.ink } : { color: "#ffffff" }}
            className="border-t border-white/15 py-10 transition-colors duration-500 sm:py-12"
          >
            <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 xl:px-20">
            {/* The title button handles keyboards; its click bubbles here like any other tap. */}
            <div onClick={(e) => handleClick(index, e.detail > 0)} className="grid cursor-pointer gap-5 md:grid-cols-[1fr_1.5fr_220px] md:gap-10">
              <div className="flex flex-col items-start justify-between gap-6">
                <h3 className="text-[28px] font-medium leading-snug">
                  <button type="button" aria-expanded={isOpen} className="text-left">
                    {study.title}
                  </button>
                </h3>
                {isOpen && (
                  <Link href={`/work/${study.slug}`} className="group flex w-full max-w-[280px] items-center justify-between border-b border-current pb-3 text-[17px]">
                    {t("work.case.view")}
                    <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-2" />
                  </Link>
                )}
              </div>
              <p className="max-w-md text-lg leading-[1.5]">{texts[index].description}</p>
              <ul className="text-xs font-semibold uppercase leading-[1.7] tracking-[0.03em]">
                {study.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
                <li className="mt-6">{texts[index].category}</li>
              </ul>
            </div>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
                  className="overflow-hidden"
                >
                  <Link href={`/work/${study.slug}`} tabIndex={-1} aria-hidden="true" className="grid gap-5 pt-10 md:grid-cols-[1.85fr_1fr_1fr]">
                    <Shot src={study.image} motionScene={{ slug: study.slug, scene: "flow" }} delay={0.15} className="aspect-[16/9]" />
                    <Shot src={study.image} motionScene={{ slug: study.slug, scene: "title" }} delay={0.25} className="hidden aspect-[4/3] md:block" />
                    <Shot src={study.image} motionScene={{ slug: study.slug, scene: "list" }} delay={0.35} className="hidden aspect-[4/3] md:block" />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
            </div>
          </article>
        );
      })}
    </div>
  );
}
