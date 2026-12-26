"use client";

// 1. Import External Library
import { useState } from "react";
import Link from "next/link";
import { useTranslation } from "next-i18next";

// 5. Import Reusable Component
import LanguageToggle from "./LanguageToggle";

const LINKS = [
  { key: "home", href: "/#home" },
  { key: "work", href: "/#work" },
  { key: "contact", href: "/#contact" },
];

export default function Navbar() {
  const { t } = useTranslation("common");
  const [open, setOpen] = useState(false);
  const links = LINKS.map(({ key, href }) => (
    <Link key={key} href={href} onClick={() => setOpen(false)} className="group relative block h-6 overflow-hidden text-[15px] leading-6">
      {/* The label rolls up and a copy replaces it on hover. */}
      <span className="block transition-transform duration-500 ease-smooth group-hover:-translate-y-full">{t(`nav.${key}`)}</span>
      <span aria-hidden="true" className="block transition-transform duration-500 ease-smooth group-hover:-translate-y-full">{t(`nav.${key}`)}</span>
    </Link>
  ));

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 text-white sm:px-7">
      {/* Scrim keeps the links readable over light screenshots. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/60 to-transparent" />
      <Link href="/#home" className="text-2xl tracking-tight">
        dzikri<span className="font-serif italic">alan</span>
      </Link>
      <nav className="flex items-center gap-6">
        <div className="hidden items-center gap-6 sm:flex">{links}</div>
        <button
          type="button"
          aria-expanded={open}
          aria-label={t("nav.menu")}
          onClick={() => setOpen((value) => !value)}
          className="flex size-11 items-center justify-center gap-1 rounded-full bg-neutral-50 transition-transform hover:scale-105"
        >
          <span className={`size-1.5 rounded-full bg-neutral-950 transition-transform ${open ? "translate-x-[5px]" : ""}`} />
          <span className={`size-1.5 rounded-full bg-neutral-950 transition-transform ${open ? "-translate-x-[5px]" : ""}`} />
        </button>
      </nav>
      {open && (
        <div className="absolute right-5 top-[4.5rem] flex min-w-44 flex-col gap-3 rounded-2xl bg-neutral-800 p-5 shadow-card sm:right-7">
          <div className="flex flex-col gap-3 sm:hidden">{links}</div>
          <LanguageToggle />
        </div>
      )}
    </header>
  );
}
