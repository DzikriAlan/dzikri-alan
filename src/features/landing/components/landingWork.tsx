// 1. Import External Library
import { useTranslation } from "next-i18next";

// 5. Import Feature Components
import LandingProjects from "./landingProjects";
import Reveal from "@/shared/components/Reveal";

export default function LandingWork() {
  const { t } = useTranslation("common");

  return (
    <section id="work" className="scroll-mt-20 py-20">
      <Reveal className="mx-auto mb-4 grid max-w-7xl gap-6 px-5 sm:px-10 lg:grid-cols-[1fr_2.2fr]">
        <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">{t("work.eyebrow")}</p>
        <div>
          <h2 className="font-serif text-6xl leading-none text-foreground sm:text-8xl">{t("work.title")}</h2>
          <p className="mt-6 max-w-xl text-lg text-neutral-300">{t("work.description")}</p>
        </div>
      </Reveal>

      <LandingProjects />
    </section>
  );
}
