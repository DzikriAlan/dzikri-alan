import { useEffect, useRef } from "react";
import { animate } from "framer-motion";

import { cursor, delay, Skeleton, Words, type Scene, type Theme } from "./kit";
import s from "./motion.module.css";

/** Counts up once per 10s loop. */
function Count({ to, decimals = 0, suffix = "" }: { readonly to: number; readonly decimals?: number; readonly suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const controls = animate(0, to, {
      duration: 2.5,
      delay: 1.2,
      repeat: Infinity,
      repeatDelay: 7.5,
      onUpdate: (value) => {
        if (ref.current) ref.current.textContent = value.toFixed(decimals) + suffix;
      },
    });
    return () => controls.stop();
  }, [to, decimals, suffix]);

  return <span ref={ref}>{to.toFixed(decimals) + suffix}</span>;
}

interface Product {
  theme: Theme;
  brand: string;
  headline: string;
  screen: React.ReactNode;
  items: string[];
  cta: string;
  /** Where the action leads. */
  after: string;
}

const CHANNELS = [
  { name: "All Channel", to: 3, decimals: 1, suffix: "rb" },
  { name: "News", to: 2.7, decimals: 1, suffix: "rb" },
  { name: "Twitter (X)", to: 210 },
  { name: "Tiktok", to: 71 },
  { name: "Instagram", to: 27 },
  { name: "Facebook", to: 24 },
];

// Every string below is visible in that product's screenshot; nothing is made up.
const PRODUCTS: Record<string, Product> = {
  "media-monitoring": {
    theme: { bg: "#f5f7fe", ink: "#1f2a4d", accent: "#4d77e0", on: "#ffffff", soft: "#e8eefc", line: "#d5dff7" },
    brand: "Topic",
    headline: 'Overview "Imigrasi"',
    items: ["News 2.7rb", "Twitter (X) 210", "Tiktok 71"],
    cta: "All Channel",
    after: "Overview",
    screen: (
      <div className={s.panel}>
        <p className={s.heading}>Overview &quot;Imigrasi&quot;</p>
        <div className={s.channels}>
          {CHANNELS.map(({ name, ...count }, i) => (
            <div key={name} className={`${s.channel} ${i === 0 ? s.chosen : ""}`}>
              <span className={s.small}>{name}</span>
              <strong>
                <Count {...count} />
              </strong>
              {i === 0 && cursor(s.tap)}
            </div>
          ))}
        </div>
        <svg className={s.chart} viewBox="0 0 200 40" preserveAspectRatio="none">
          <path pathLength="1" d="M0 32 L22 26 L44 30 L66 12 L88 20 L110 8 L132 24 L154 16 L176 22 L200 6" />
        </svg>
      </div>
    ),
  },
  "lsp-exam-system": {
    theme: { bg: "#f4f9fd", ink: "#12324a", accent: "#006fa8", on: "#ffffff", soft: "#fff4cc", line: "#cfe4f1" },
    brand: "BNSP",
    headline: "LSP SMKN 2 Cikarang",
    items: ["Profile", "Uji Kompetensi", "Kegiatan"],
    cta: "Uji Kompetensi",
    after: "Uji Kompetensi",
    screen: (
      <div className={s.panel}>
        <span className={s.mark}>BNSP</span>
        <p className={`${s.heading} ${s.rise}`}>LSP SMKN 2 Cikarang</p>
        <div className={s.nav}>
          {["Home", "Profile", "Uji Kompetensi", "Kegiatan", "Login"].map((item) =>
            item === "Uji Kompetensi" ? (
              <span key={item} className={`${s.pill} ${s.target} ${s.picked}`}>
                {item}
                {cursor(s.tap)}
              </span>
            ) : (
              <span key={item} className={s.pill}>{item}</span>
            ),
          )}
        </div>
        <div className={s.form}>
          <Skeleton widths={[100, 100, 64]} />
        </div>
      </div>
    ),
  },
  "cost-control-app": {
    theme: { bg: "#f1fafb", ink: "#16353a", accent: "#17a2b8", on: "#ffffff", soft: "#e2f5f8", line: "#c6e8ee" },
    brand: "AK",
    headline: "COSTCONTROL",
    items: ["Username", "Password", "LOGIN"],
    cta: "LOGIN",
    after: "Dashboard",
    screen: (
      <div className={s.panel} style={{ width: "19em" }}>
        <span className={s.mark}>AK</span>
        <p className={s.heading}>COSTCONTROL</p>
        {["Username", "Password"].map((field, i) => (
          <div key={field} className={s.field}>
            <span className={s.small}>{field}</span>
            <span className={s.dots} style={delay(i * 1.2)}>••••••••</span>
          </div>
        ))}
        <span className={s.button}>
          LOGIN
          {cursor(s.tap)}
        </span>
      </div>
    ),
  },
  sipadatasih: {
    theme: { bg: "#fffbea", ink: "#2b2614", accent: "#ffc60d", on: "#121212", soft: "#fff3c4", line: "#f4e3a1" },
    brand: "Kelurahan Telaga Asih",
    headline: "Sistem Pelayanan Administrasi Digital Terintegrasi",
    items: ["Kelurahan Telaga Asih", "Kecamatan Cikarang Barat", "Kabupaten Bekasi"],
    cta: "PELAYANAN",
    after: "Pelayanan",
    screen: (
      <div className={s.panel}>
        <p className={s.small}>SISTEM PELAYANAN ADMINISTRASI DIGITAL TERINTEGRASI</p>
        <p className={`${s.heading} ${s.rise}`}>KELURAHAN TELAGA ASIH</p>
        <p className={`${s.small} ${s.rise}`} style={delay(0.3)}>KECAMATAN CIKARANG BARAT, KABUPATEN BEKASI</p>
        <span className={s.button}>
          PELAYANAN
          {cursor(s.tap)}
        </span>
        <div className={s.form}>
          <Skeleton widths={[100, 100, 52]} />
        </div>
      </div>
    ),
  },
  casetudy: {
    theme: { bg: "#fff8f5", ink: "#2a1a14", accent: "#ea5d31", on: "#ffffff", soft: "#ffece5", line: "#f7cdbe" },
    brand: "Casetudy",
    headline: "Understand UX Through Real-World Practice",
    items: ["Understand UX", "Real-World Practice", "Explore Case Studies"],
    cta: "Explore Case Studies",
    after: "Case Studies",
    screen: (
      <div className={s.panel}>
        <p className={s.heading}>Understand UX Through Real-World Practice</p>
        <span className={s.button}>
          Explore Case Studies
          {cursor(s.tap)}
        </span>
        <div className={s.books}>
          {[0, 1, 2].map((i) => (
            <div key={i} className={s.book}>
              <Skeleton widths={[100, 80, 100]} />
              <span className={s.cover} style={delay(i * 0.35)} />
            </div>
          ))}
        </div>
      </div>
    ),
  },
};

function scenes({ brand, headline, screen, items, cta, after }: Product): Record<Scene, React.ReactNode> {
  return {
    flow: (
      <div className={s.canvas}>
        <div className={`${s.act} ${s.actTitle}`}>
          <Words text={headline} />
        </div>
        <div className={`${s.act} ${s.actSearch}`}>{screen}</div>
        <div className={`${s.act} ${s.actResult}`}>
          <div className={s.box}>
            <p className={s.label}>{after}</p>
            <Skeleton widths={[92, 100, 76, 100, 58]} />
          </div>
        </div>
      </div>
    ),
    title: (
      <div className={s.canvas}>
        <span className={`${s.mark} ${s.rise}`} style={{ marginBottom: "1.4em" }}>{brand}</span>
        <Words text={headline} />
      </div>
    ),
    focus: <div className={s.canvas}>{screen}</div>,
    list: (
      <div className={s.canvas} style={{ fontSize: "min(3.2cqw, 6cqh)" }}>
        {items.map((item, i) => (
          <div key={item} className={`${s.card} ${s.row}`} style={delay(i * 0.25)}>
            <span style={{ fontSize: "0.95em" }}>{item}</span>
          </div>
        ))}
        <span className={s.picker} />
      </div>
    ),
    press: (
      <div className={`${s.canvas} ${s.close}`}>
        <span className={s.button}>
          {cta}
          {cursor(s.tap)}
        </span>
        <p className={s.goes} style={delay(2)}>→ {after}</p>
      </div>
    ),
  };
}

export const productScenes = Object.fromEntries(
  Object.entries(PRODUCTS).map(([slug, product]) => [slug, { theme: product.theme, scenes: scenes(product) }]),
);
