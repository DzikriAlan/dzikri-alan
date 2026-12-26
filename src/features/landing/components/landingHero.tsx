"use client";

// 1. Import External Library
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useTranslation } from "next-i18next";

// 5. Import Reusable Component
import { Button } from "@/components/ui/button";
import ShaderBackdrop from "@/shared/components/ShaderBackdrop";

const link = "text-brand underline underline-offset-4";

export default function LandingHero() {
  const { t } = useTranslation("common");
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, reduced ? 1 : 0]);
  const words = t("hero.title").split(" ");

  return (
    <section ref={ref} id="home" className="relative scroll-mt-28 overflow-hidden">
      <ShaderBackdrop />
      <motion.div style={{ y, opacity }} className="relative z-10 flex min-h-screen flex-col justify-between gap-12 px-6 py-16 sm:px-10 lg:px-16 lg:py-20 xl:px-24">
        <span className="inline-flex items-center gap-2 self-start rounded-full border border-surface-border bg-neutral-900/80 px-4 py-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-brand" />
          </span>
          <span className="text-xs font-medium text-foreground">{t("hero.badge")}</span>
        </span>

        <div>
          <h1 aria-label={t("hero.title")} className="max-w-6xl text-5xl font-thin leading-[0.95] tracking-tight text-foreground sm:text-7xl lg:text-8xl xl:text-9xl">
            {words.map((word, i) => (
              <span key={`${word}-${i}`} aria-hidden="true" className="mr-[0.22em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%", rotate: 8 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ delay: 1.3 + i * 0.08, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, duration: 0.8 }}>
            <p className="mt-6 max-w-md text-base text-neutral-200 sm:text-lg">{t("hero.subtitle")}</p>
            <Button asChild className="mt-8 rounded-full">
              <a href="#overview">{t("hero.cta")}</a>
            </Button>
          </motion.div>
        </div>

        <p className="text-sm text-neutral-200">
          {t("hero.findMe")}{" "}
          <a href="https://github.com/DzikriAlan" target="_blank" rel="noopener noreferrer" className={link}>GitHub</a>{" "}
          {t("hero.and")}{" "}
          <a href="https://www.linkedin.com/in/dzikri-alan/" target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a>.
          <br />
          {t("hero.download")}{" "}
          <a href="/resume.pdf" download="Dzikri-Alan-Fullstack-Developer.pdf" target="_blank" rel="noopener noreferrer" className={link}>
            {t("hero.resume")}
          </a>{" "}
          {t("hero.resumeSize")}
        </p>
      </motion.div>
    </section>
  );
}
