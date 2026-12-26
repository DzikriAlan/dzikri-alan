// 1. Import External Library
import type { GetStaticProps, NextPage } from "next";
import Head from "next/head";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";

// 5. Import Feature Components
import LandingMarquee from "@/features/landing/components/landingMarquee";
import Preloader from "@/shared/components/Preloader";
import CursorRing from "@/shared/components/CursorRing";
import LandingHero from "@/features/landing/components/landingHero";
import LandingTestimonial from "@/features/landing/components/landingTestimonial";
import LandingCapabilities from "@/features/landing/components/landingCapabilities";
import LandingStrategy from "@/features/landing/components/landingStrategy";
import LandingFaq from "@/features/landing/components/landingFaq";
import LandingWork from "@/features/landing/components/landingWork";
import LandingFooter from "@/features/landing/components/landingFooter";
import Navbar from "@/shared/components/Navbar";
import { useScrollSpy } from "@/features/landing/hooks/useScrollSpy";

const SECTION_IDS = ["home", "work"];

const Home: NextPage = () => {
  const { t } = useTranslation("common");
  useScrollSpy(SECTION_IDS);

  return (
    <>
      <Head>
        <title>{t("meta.title")}</title>
        <meta name="description" content={t("meta.description")} />
      </Head>
      <main className="min-h-screen bg-neutral-950">
        <Preloader />
        <div aria-hidden="true" className="grain" />
        <CursorRing />
        <Navbar />
        <LandingHero />
        <LandingMarquee />
        <LandingStrategy />
        <LandingTestimonial />
        <LandingWork />
        <LandingCapabilities />
        <LandingFaq />
        <LandingFooter />
      </main>
    </>
  );
};

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
  },
});

export default Home;
