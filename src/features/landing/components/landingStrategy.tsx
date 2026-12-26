"use client";

// 1. Import External Library
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useTranslation } from "next-i18next";

interface WordProps {
  readonly children: string;
  readonly progress: MotionValue<number>;
  readonly index: number;
  readonly totalWords: number;
}

function Word({ children, progress, index, totalWords }: WordProps) {
  const start = index / totalWords;
  const end = start + 1 / totalWords;
  const color = useTransform(progress, [start, end], ["#5E5E5E", "#FAFAFA"]);

  return (
    <motion.span style={{ color }} className="mr-[0.3em] inline-block">
      {children}
    </motion.span>
  );
}

export default function LandingStrategy() {
  // 8. State
  const { t } = useTranslation("common");
  const paragraphs = t("strategy.paragraphs", { returnObjects: true }) as string[];
  const containerRef = useRef<HTMLDivElement>(null);

  // 9. Effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "start 0.25"],
  });

  let wordCursor = 0;
  const wordParagraphs = paragraphs.map((paragraph) =>
    paragraph.split(" ").map((word) => ({ word, index: wordCursor++ })),
  );
  const totalWords = wordCursor;

  return (
    <section id="overview" className="scroll-mt-28 px-5 py-24 sm:px-10 sm:py-40">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_2.2fr]">
        <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">{t("strategy.eyebrow")}</p>

        <div ref={containerRef} className="space-y-8">
          {wordParagraphs.map((words) => (
            <p
              key={words[0].word + words[0].index}
              className="flex flex-wrap text-2xl leading-snug tracking-tight sm:text-3xl lg:text-[2.6rem]"
            >
              {words.map(({ word, index }) => (
                <Word key={index} progress={scrollYProgress} index={index} totalWords={totalWords}>
                  {word}
                </Word>
              ))}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
