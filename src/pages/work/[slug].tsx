// 1. Import External Library
import type { GetStaticPaths, GetStaticProps, NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";

// 5. Import Feature Components
import Shot from "@/features/landing/components/shot";
import type { Scene } from "@/features/landing/components/motion/AiSearchMotion";
import CursorRing from "@/shared/components/CursorRing";
import Navbar from "@/shared/components/Navbar";

// 7. Static Data
import { caseStudies, type ProjectText } from "@/features/landing/static/caseStudies";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const label = "mb-3 text-xs uppercase text-white/60";

const CaseStudyPage: NextPage<{ slug: string }> = ({ slug }) => {
  const { t } = useTranslation("common");
  const texts = t("work.projects", { returnObjects: true }) as ProjectText[];
  const study = caseStudies.find((item) => item.slug === slug)!;
  const next = caseStudies[(study.index + 1) % caseStudies.length];
  const text = texts[study.index];
  const { image } = study;
  const details = t("work.study", { returnObjects: true }) as { context: string; role: string; process: string[]; result: string }[];
  const detail = details[study.index];
  // Pilot: AI Search shows a motion scene in every frame.
  const scene = (name: Scene) => (study.slug === "ai-search" ? { scene: name, controls: true } : {});

  return (
    <MotionConfig reducedMotion="user">
      <Head>
        <title>{`${study.title} | DzikriAlan`}</title>
        <meta name="description" content={text.description} />
      </Head>
      <CursorRing />
      <Navbar />
      {/* key: restart the entrance animations when moving to the next study. */}
      <main key={study.slug} className="min-h-screen overflow-hidden bg-neutral-950 text-neutral-50">
        <header className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-between gap-16 px-6 pb-10 pt-32">
          {/* Slowly turning ring in the project's own colour. */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[38%] -ml-[30vmin] -mt-[30vmin] size-[60vmin] animate-[spin_14s_linear_infinite] rounded-full blur-[2px] motion-reduce:animate-none"
            style={{
              background: `conic-gradient(from 0deg, ${study.color}, #f0d9d6, ${study.color}, #121212, ${study.color})`,
              mask: "radial-gradient(farthest-side, transparent 62%, #000 64%, #000 96%, transparent)",
              WebkitMask: "radial-gradient(farthest-side, transparent 62%, #000 64%, #000 96%, transparent)",
            }}
          />
          <h1 className="relative uppercase leading-[0.95]">
            <motion.span {...rise(0.1)} className="block font-serif text-5xl italic sm:text-7xl">
              {t("work.case.projects")}/
            </motion.span>
            <motion.span {...rise(0.2)} className="block max-w-3xl text-5xl tracking-tight sm:text-7xl">
              {study.title}
            </motion.span>
            <motion.span {...rise(0.35)} className="mt-10 block text-right font-serif text-4xl italic sm:text-6xl">
              {text.category}
            </motion.span>
          </h1>
          <motion.div {...rise(0.45)} className="relative grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
            <div>
              <p className={label}>{t("work.case.overview")}</p>
              <p className="max-w-md text-2xl leading-snug">{text.description}</p>
            </div>
            <div>
              <p className={label}>{t("work.case.stack")}</p>
              <ul className="leading-snug">
                {study.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <Link href="/#work" className="mt-8 inline-block rounded-full bg-white/10 px-6 py-3 text-sm transition-colors hover:bg-white/20">
                {t("work.case.back")}
              </Link>
            </div>
            <div>
              <p className={label}>{t("work.case.category")}</p>
              <p>{text.category}</p>
            </div>
          </motion.div>
        </header>

        <section className="mx-auto max-w-6xl space-y-px px-6 pt-24">
          {(["context", "role"] as const).map((key) => (
            <div key={key} className="grid gap-4 border-t border-white/15 py-10 md:grid-cols-[1fr_2.4fr]">
              <h2 className="text-xs uppercase text-white/60">{t(`work.case.${key}`)}</h2>
              <p className="max-w-2xl text-2xl leading-snug">{detail[key]}</p>
            </div>
          ))}
          <div className="grid gap-4 border-t border-white/15 py-10 md:grid-cols-[1fr_2.4fr]">
            <h2 className="text-xs uppercase text-white/60">{t("work.case.process")}</h2>
            <ol className="max-w-2xl space-y-6">
              {detail.process.map((step, i) => (
                <li key={step} className="flex gap-5 text-lg">
                  <span className="font-serif text-2xl italic text-brand">0{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <div className="grid gap-4 border-t border-white/15 py-10 md:grid-cols-[1fr_2.4fr]">
            <h2 className="text-xs uppercase text-white/60">{t("work.case.result")}</h2>
            <p className="max-w-2xl text-2xl leading-snug">{detail.result}</p>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-sm uppercase">{t("work.case.explorations")}</h2>
            <p className="mt-2 text-sm text-neutral-200">{t("work.case.explorationsText")}</p>
          </div>
        </section>

        {/* Mosaic built from the product screen and close-ups of it. */}
        <section className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-6 py-20 md:grid-cols-12 md:gap-6">
          <Shot {...scene("flow")} src={image} alt={study.title} className="col-span-2 aspect-[16/9] md:col-span-7 md:col-start-2" />
          <Shot {...scene("title")} src={image} zoom={2.2} origin="0% 0%" delay={0.1} className="aspect-square md:col-span-3" />
          <Shot {...scene("type")} src={image} zoom={1.8} origin="50% 45%" className="aspect-square md:col-span-4" />
          <Shot {...scene("suggest")} src={image} zoom={1.5} origin="50% 75%" delay={0.1} className="col-span-2 aspect-[16/10] md:col-span-5" />
          <Shot {...scene("send")} src={image} zoom={2} origin="50% 60%" delay={0.2} className="col-span-2 aspect-[2/1] md:col-span-3 md:aspect-[3/4]" />
        </section>

        <section className="px-6 pb-24 sm:px-12">
          <Shot {...scene("formats")} src={image} alt={study.title} className="mx-auto aspect-[2/1] max-w-7xl" />
        </section>

        <Link href={`/work/${next.slug}`} className="group block border-t border-white/25 px-6 py-20 sm:px-12">
          <p className={label}>{t("work.case.next")}</p>
          <p className="font-serif text-5xl transition-transform duration-500 group-hover:translate-x-4 sm:text-8xl">{next.title}</p>
        </Link>
      </main>
    </MotionConfig>
  );
};

export const getStaticPaths: GetStaticPaths = ({ locales = ["en"] }) => ({
  paths: locales.flatMap((locale) => caseStudies.map(({ slug }) => ({ params: { slug }, locale }))),
  fallback: false,
});

export const getStaticProps: GetStaticProps = async ({ locale, params }) => ({
  props: {
    slug: params!.slug,
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
  },
});

export default CaseStudyPage;
