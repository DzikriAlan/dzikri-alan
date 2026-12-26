// 1. Import External Library
import { useTranslation } from "next-i18next";

// 5. Import Feature Components
import LandingProjects from "./landingProjects";

export default function LandingWork() {
  const { t } = useTranslation("common");

  return (
    <section id="work" className="scroll-mt-28 py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 xl:px-20">
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-brand">{t("work.eyebrow")}</p>
        <h2 className="text-4xl font-normal text-foreground sm:text-5xl">{t("work.title")}</h2>
        <p className="mt-6 max-w-md text-neutral-300">{t("work.description")}</p>
      </div>

      <LandingProjects />
    </section>
  );
}
