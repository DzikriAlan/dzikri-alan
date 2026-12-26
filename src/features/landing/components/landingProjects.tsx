"use client";

// 1. Import External Library
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "next-i18next";

// 5. Import Feature Components
import Shot from "./shot";

// 7. Static Data
import { caseStudies, type ProjectText } from "../static/caseStudies";

export default function LandingProjects() {
  const { t } = useTranslation("common");
  const texts = t("work.projects", { returnObjects: true }) as ProjectText[];
  const [open, setOpen] = useState(-1);

  return (
    <div onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(-1)} className="mt-24 border-b border-white/15">
      {caseStudies.map((study, index) => {
        const isOpen = open === index;
        // Pilot: AI Search plays motion scenes built from its screenshot.
        const motionPilot = study.slug === "ai-search";
        return (
          <article
            key={study.slug}
            // Pointer move, not enter: rows shifting under a still cursor must not reopen others.
            onPointerMove={(e) => e.pointerType === "mouse" && setOpen(index)}
            style={{ backgroundColor: isOpen ? study.color : "transparent" }}
            className="border-t border-white/15 py-10 transition-colors duration-500 sm:py-12"
          >
            <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 xl:px-20">
            <div className="grid gap-5 md:grid-cols-[1fr_1.5fr_220px] md:gap-10">
              <div className="flex flex-col items-start justify-between gap-6">
                <h3 className="text-[28px] font-medium leading-snug text-white">
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(index)} onFocus={() => setOpen(index)} className="text-left">
                    {study.title}
                  </button>
                </h3>
                {isOpen && (
                  <Link href={`/work/${study.slug}`} className="group flex w-full max-w-[280px] items-center justify-between border-b border-white pb-3 text-[17px] text-white">
                    {t("work.case.view")}
                    <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-2" />
                  </Link>
                )}
              </div>
              <p className="max-w-md text-lg leading-[1.5] text-white">{texts[index].description}</p>
              <ul className="text-xs font-semibold uppercase leading-[1.7] tracking-[0.03em] text-white">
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
                    <Shot src={study.image} scene={motionPilot ? "flow" : undefined} delay={0.15} className="aspect-[16/9]" />
                    <Shot src={study.image} scene={motionPilot ? "title" : undefined} zoom={1.7} origin="0% 0%" delay={0.25} className="hidden aspect-[4/3] md:block" />
                    <Shot src={study.image} scene={motionPilot ? "suggest" : undefined} zoom={1.9} origin="50% 65%" delay={0.35} className="hidden aspect-[4/3] md:block" />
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
