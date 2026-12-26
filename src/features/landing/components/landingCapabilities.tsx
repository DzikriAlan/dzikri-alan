"use client";

// 1. Import External Library
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "next-i18next";

// 5. Import Reusable Component
import Reveal from "@/shared/components/Reveal";
import ShaderBackdrop from "@/shared/components/ShaderBackdrop";

// 7. Static Data
import { landingCapabilities } from "../static/landingData";

/** Big list of disciplines; the open one shows its tools and a project that used them. */
export default function LandingCapabilities() {
  // 8. State
  const { t } = useTranslation("common");
  const items = t("capabilities.items", { returnObjects: true }) as { title: string; description: string }[];
  const [active, setActive] = useState(0);

  return (
    <section id="capabilities" className="relative overflow-clip px-5 py-24 text-neutral-50 sm:px-10 sm:py-32">
      {/* The hero's light columns, held in view while the list scrolls over them. */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="sticky top-0 h-screen">
          <ShaderBackdrop />
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-neutral-950 via-transparent to-neutral-950" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-serif text-6xl leading-none sm:text-8xl">{t("capabilities.eyebrow")}</h2>
          <p className="max-w-sm text-lg text-neutral-300">{t("overview.introTitle")}</p>
        </Reveal>

        <ul className="border-b border-white/15">
          {items.map((item, index) => {
            const open = active === index;
            const { tools, project, image, slug } = landingCapabilities[index];

            return (
              <li
                key={item.title}
                onPointerEnter={(event) => event.pointerType === "mouse" && setActive(index)}
                className="border-t border-white/15"
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className={`flex w-full items-baseline gap-4 py-6 text-left text-3xl tracking-tight transition-opacity duration-300 sm:gap-8 sm:text-6xl ${
                    open ? "" : "opacity-40"
                  }`}
                >
                  <span className="w-6 shrink-0 text-sm text-brand">0{index + 1}</span>
                  {item.title}
                </button>

                <div className={`grid transition-all duration-700 ease-smooth ${open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <div className="grid gap-8 pb-8 sm:pl-14 lg:grid-cols-[1.2fr_1fr]">
                      <div>
                        <p className="max-w-xl text-lg text-neutral-300">{item.description}</p>
                        <ul className="mt-6 flex flex-wrap gap-2 text-sm">
                          {tools.map((tool) => (
                            <li key={tool} className="rounded-full border border-white/20 bg-neutral-950/60 backdrop-blur px-4 py-1.5">
                              {tool}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Link href={`/work/${slug}`} className="group block">
                        <span className="relative block aspect-video overflow-hidden rounded-xl bg-neutral-950">
                          <Image
                            src={image}
                            alt={project}
                            fill
                            sizes="(min-width: 1024px) 40vw, 90vw"
                            className="object-cover object-top transition-transform duration-700 ease-smooth group-hover:scale-105"
                          />
                        </span>
                        <span className="mt-3 flex items-center justify-between text-sm font-medium">
                          {project}
                          <ArrowUpRight className="size-4" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-neutral-300">{t("overview.introDescription")}</p>
          <a
            href="https://wa.me/6282123339099"
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit shrink-0 rounded-full bg-brand px-7 py-3.5 text-sm font-medium text-neutral-950 transition-transform hover:scale-105"
          >
            {t("overview.sayHello")}
          </a>
        </div>
      </div>
    </section>
  );
}
