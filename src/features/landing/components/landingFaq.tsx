"use client";

// 1. Import External Library
import { useState } from "react";
import { Plus } from "lucide-react";
import { useTranslation } from "next-i18next";

// 5. Import Reusable Component
import Reveal from "@/shared/components/Reveal";

export default function LandingFaq() {
  // 8. State
  const { t } = useTranslation("common");
  const items = t("faq.items", { returnObjects: true }) as { question: string; answer: string }[];
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-paper px-5 pb-24 pt-14 text-neutral-950 sm:px-10 sm:pb-32">
      <Reveal className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_2.2fr]">
        <p className="text-xs font-semibold uppercase tracking-widest">{t("faq.eyebrow")} /</p>
        <div className="border-b border-neutral-950/20">
          {items.map((faq, index) => {
            const open = active === index;

            return (
              <div key={faq.question} className="border-t border-neutral-950/20">
                <button
                  type="button"
                  onClick={() => setActive(open ? null : index)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left text-xl tracking-tight sm:text-2xl"
                >
                  {faq.question}
                  <Plus className={`size-5 shrink-0 transition-transform duration-500 ${open ? "rotate-45" : ""}`} />
                </button>
                <div className={`grid transition-all duration-500 ease-smooth ${open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
