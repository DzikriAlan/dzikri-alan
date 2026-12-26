"use client";

// 1. Import External Library
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "next-i18next";

// 7. Static Data
import { landingTestimonials } from "../static/landingData";

/** One big line per person on a solid brand block; the full note opens on demand. */
export default function LandingTestimonial() {
  // 8. State
  const { t } = useTranslation("common");
  const notes = t("testimonials", { returnObjects: true }) as { quote: string; highlight: string }[];
  const [active, setActive] = useState(0);
  const [full, setFull] = useState(false);
  const words = notes[active].highlight.split(" ");

  return (
    <section className="bg-brand px-5 py-24 text-neutral-950 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-xs font-semibold uppercase tracking-widest">{t("testimonialHeading")}</h2>

        <blockquote aria-live="polite" className="mt-10 min-h-[5lh] text-4xl leading-[1.08] tracking-tight sm:min-h-[3lh] sm:text-6xl lg:text-7xl">
          {/* Re-keyed per person so the words rise again on every switch. */}
          <motion.p key={active} initial="hidden" whileInView="shown" viewport={{ once: true }} transition={{ staggerChildren: 0.04 }}>
            {words.map((word, index) => (
              <span key={index} className="mr-[0.25em] inline-block overflow-hidden pb-[0.08em] align-top">
                <motion.span
                  className="inline-block"
                  variants={{ hidden: { y: "110%" }, shown: { y: 0 } }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </motion.p>
        </blockquote>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          {landingTestimonials.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              className={`flex items-center gap-3 rounded-full border border-neutral-950/30 py-2 pl-2 pr-5 text-left transition-colors ${
                index === active ? "bg-neutral-950 text-neutral-50" : "hover:border-neutral-950"
              }`}
            >
              <span className="relative size-11 shrink-0 overflow-hidden rounded-full">
                <Image src={item.avatar} alt="" fill sizes="44px" className="object-cover" />
              </span>
              <span>
                <span className="block text-sm font-semibold">{item.name}</span>
                <span className="block text-xs opacity-70">{item.role}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-6 text-sm font-medium">
          <button type="button" aria-expanded={full} onClick={() => setFull((value) => !value)} className="underline underline-offset-4">
            {t(full ? "testimonialLess" : "testimonialMore")}
          </button>
          <a href={landingTestimonials[active].linkedinUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            LinkedIn
          </a>
        </div>

        <AnimatePresence initial={false}>
          {full && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <p className="max-w-3xl whitespace-pre-line pt-6 text-lg leading-relaxed">{notes[active].quote}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
