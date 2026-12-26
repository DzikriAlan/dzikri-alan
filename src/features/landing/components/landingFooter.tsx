"use client";

// 1. Import External Library
import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Instagram } from "lucide-react";
import { useTranslation } from "next-i18next";

// 5. Import Reusable Component
import { motion } from "framer-motion";
import Reveal from "@/shared/components/Reveal";
import Water from "@/shared/components/Water";
import { signature } from "@/shared/lib/signatureFont";

// 7. Static Data
const socialLinks = [
  { href: "https://github.com/DzikriAlan", label: "Github", icon: Github },
  { href: "https://www.linkedin.com/in/dzikri-alan/", label: "LinkedIn", icon: Linkedin },
  { href: "https://www.instagram.com/_dzikrialan/", label: "Instagram", icon: Instagram },
  { href: "mailto:dzikrialan0@gmail.com", label: "Email", icon: Mail },
];

export default function LandingFooter() {
  const { t, i18n } = useTranslation("common");
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const date = now?.toLocaleDateString(i18n.language === "idn" ? "id-ID" : "en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "Asia/Jakarta",
  });
  const time = now?.toLocaleTimeString("en-GB", { timeZone: "Asia/Jakarta" });

  return (
    <footer id="contact" className="overflow-hidden px-5 pb-6 pt-24 text-center sm:px-10 sm:pt-32">
      <div className="mx-auto max-w-7xl">
        <Water>
          <h2 className="mx-auto max-w-4xl font-serif text-4xl leading-none text-foreground sm:text-6xl">
            {t("footer.heading")}
          </h2>
        </Water>
        <Reveal>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href="mailto:dzikrialan0@gmail.com" className="rounded-full bg-brand px-7 py-3.5 font-medium text-neutral-950 transition-transform hover:scale-105">
              {t("footer.start")}
            </a>
            <a href="#work" className="rounded-full border border-neutral-700 px-7 py-3.5 text-neutral-100 transition-colors hover:border-neutral-300">
              {t("work.title")}
            </a>
          </div>
        </Reveal>

        {/* A handwritten signature signs off, written left to right. */}
        <motion.p
          aria-hidden="true"
          initial={{ clipPath: "inset(-20% 100% -20% 0)" }}
          whileInView={{ clipPath: "inset(-20% 0% -20% 0)" }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className={`${signature.className} mt-16 whitespace-nowrap py-4 text-[17vw] leading-none text-brand xl:text-[13rem]`}
        >
          Dzikri Alan
        </motion.p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm text-neutral-400">
          <div className="flex gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex size-11 items-center justify-center rounded-full border border-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-950"
              >
                <social.icon className="size-4" />
              </a>
            ))}
          </div>
          <p>
            {date ?? "\u00a0"} · {time ?? "--:--:--"} WIB
          </p>
        </div>
      </div>
    </footer>
  );
}
