// 1. Import External Library
import type { GetStaticPaths, GetStaticProps, NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";

// 5. Import Feature Components
import Shot from "@/features/landing/components/shot";
import CursorRing from "@/shared/components/CursorRing";
import LanguageToggle from "@/shared/components/LanguageToggle";

// 7. Static Data
import { caseStudies, type ProjectText } from "@/features/landing/static/caseStudies";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const label = "mb-5 font-mono text-xs uppercase tracking-widest text-white/70";

const CaseStudyPage: NextPage<{ slug: string }> = ({ slug }) => {
  const { t } = useTranslation("common");
  const texts = t("work.projects", { returnObjects: true }) as ProjectText[];
  const study = caseStudies.find((item) => item.slug === slug)!;
  const next = caseStudies[(study.index + 1) % caseStudies.length];
  const text = texts[study.index];
  const { image } = study;

  return (
    <MotionConfig reducedMotion="user">
      <Head>
        <title>{`${study.title} | DzikriAlan`}</title>
        <meta name="description" content={text.description} />
      </Head>
      <CursorRing />
      <LanguageToggle />
      {/* key: restart the entrance animations when moving to the next study. */}
      <main key={study.slug} style={{ backgroundColor: study.color }} className="min-h-screen text-white">
        <header className="px-6 pt-8 sm:px-12">
          <Link href="/#work" className="inline-block rounded-full border border-white/60 px-5 py-2 text-xs uppercase tracking-wide">
            {t("work.case.back")}
          </Link>
          <motion.h1 {...rise(0.1)} className="mt-24 font-serif text-6xl leading-[0.95] sm:text-8xl lg:text-[136px]">
            {study.title}
          </motion.h1>
          <motion.div {...rise(0.25)} className="mt-12 grid gap-10 border-t border-white/25 py-10 md:grid-cols-4">
            <div>
              <p className={label}>{t("work.case.stack")}</p>
              <ul className="space-y-2">
                {study.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className={label}>{t("work.case.category")}</p>
              <p>{text.category}</p>
            </div>
            <p className="max-w-2xl text-xl leading-relaxed sm:text-2xl md:col-span-2">{text.description}</p>
          </motion.div>
        </header>

        {/* Mosaic built from the product screen and close-ups of it. */}
        <section className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-6 py-20 md:grid-cols-12 md:gap-6">
          <Shot src={image} alt={study.title} className="col-span-2 aspect-[2/1] md:col-span-7 md:col-start-2" />
          <Shot src={image} zoom={2.2} origin="0% 0%" delay={0.1} className="aspect-square md:col-span-3" />
          <Shot src={image} zoom={1.8} origin="50% 45%" className="aspect-square md:col-span-4" />
          <Shot src={image} zoom={1.5} origin="50% 75%" delay={0.1} className="col-span-2 aspect-[16/10] md:col-span-5" />
          <Shot src={image} zoom={2} origin="50% 60%" delay={0.2} className="col-span-2 aspect-[2/1] md:col-span-3 md:aspect-[3/4]" />
        </section>

        <section className="px-6 pb-24 sm:px-12">
          <Shot src={image} alt={study.title} className="mx-auto aspect-[2/1] max-w-7xl" />
        </section>

        <Link href={`/work/${next.slug}`} style={{ backgroundColor: next.color }} className="group block border-t border-white/25 px-6 py-20 sm:px-12">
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
