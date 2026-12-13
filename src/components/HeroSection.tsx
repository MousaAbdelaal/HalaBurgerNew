"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { COPY, type Branch, type Lang, type MenuItem } from "@/data/halaburger";
import { getFallbackFoodImage, MenuImage } from "./MenuImage";
import { AnimatedCounter } from "./MotionPrimitives";

interface HeroSectionProps {
  lang: Lang;
  items: MenuItem[];
  branches: Branch[];
  dataSource: "taker" | "fallback";
  onQuickAdd: (item: MenuItem) => void;
}

export function HeroSection({
  lang,
  items,
  branches,
  dataSource,
  onQuickAdd,
}: HeroSectionProps) {
  const featured =
    items.find((i) => i.name.en.toLowerCase().includes("hala smash")) ??
    items.find((i) => i.name.en.toLowerCase().includes("smash hala")) ??
    items[0];
  const ArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;
  const openCount = branches.filter((b) => b.workingNow).length;

  const stats = [
    {
      id: "branches",
      numeric: branches.length || 10,
      suffix: "",
      label: COPY.hero.statsLabels.branches[lang],
    },
    {
      id: "founded",
      numeric: 2015,
      suffix: "",
      label: COPY.hero.statsLabels.founded[lang],
    },
    {
      id: "cashback",
      numeric: 15,
      suffix: "%",
      label: COPY.hero.statsLabels.cashback[lang],
    },
    {
      id: "items",
      numeric: items.length || 12,
      suffix: "+",
      label: COPY.hero.statsLabels.menuItems[lang],
    },
  ];

  return (
    <>
      <section className="bg-[#FFFCF2] text-[#111111]">
        <div className="mx-auto grid min-h-[640px] max-w-[1440px] items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-16 lg:py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 bg-[#FDBE13] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[1.5px] text-[#111111]">
              <span>{COPY.hero.pill[lang]}</span>
              {branches.length > 0 && (
                <span className="inline-flex items-center gap-1.5 border-s border-[#111111]/25 ps-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      dataSource === "taker" && openCount > 0 ? "bg-emerald-700" : "bg-[#111111]"
                    }`}
                  />
                  {openCount}/{branches.length} {lang === "ar" ? "فروع مفتوحة" : "OPEN"}
                </span>
              )}
            </div>

            <h1 className="mb-6 text-5xl font-black uppercase leading-[0.98] tracking-tight sm:text-7xl lg:text-[88px]">
              <span className="block text-[#111111]">{COPY.hero.titleLine1[lang]}</span>
              <span className="block text-[#E0A300]">{COPY.hero.titleHighlight[lang]}</span>
            </h1>

            <p className="mb-8 max-w-[480px] text-base leading-[1.85] text-[#555555] sm:text-[18px]">
              {COPY.hero.subtitle[lang]}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2.5 bg-[#FDBE13] px-7 py-3.5 text-xs font-black uppercase tracking-[1.2px] text-[#111111] transition hover:bg-[#e5aa09]"
              >
                <span>{COPY.hero.primaryCta[lang]}</span>
                <ArrowIcon className="h-4 w-4" />
              </Link>

              <a
                href="#about"
                className="inline-flex items-center gap-2 border border-[#111111] bg-transparent px-6 py-3.5 text-xs font-black uppercase tracking-[1.2px] text-[#111111] transition hover:bg-[#111111] hover:text-[#FDBE13]"
              >
                <span>{COPY.hero.secondaryCta[lang]}</span>
              </a>
            </div>
          </motion.div>

          {featured && (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex min-h-[340px] items-center justify-center lg:h-[600px]"
            >
              <div className="relative h-[340px] w-full max-w-[580px] sm:h-[440px] lg:h-[520px]">
                <MenuImage
                  src={featured.image}
                  fallbackSrc={getFallbackFoodImage(featured)}
                  alt={featured.name[lang]}
                  priority
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="rounded-xl object-cover shadow-[0_24px_48px_rgba(0,0,0,0.18)]"
                />

                <div className="absolute bottom-4 start-4 end-4 flex flex-wrap items-center justify-between gap-3 border border-[#EAEAEA] bg-white/95 p-4 shadow-xl backdrop-blur sm:end-auto sm:min-w-[330px]">
                  <div>
                    <span className="inline-block bg-[#FDBE13] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[1.2px] text-[#111111]">
                      {COPY.hero.featuredLabel[lang]}
                    </span>
                    <div className="mt-1 text-lg font-black uppercase text-[#111111]">
                      {featured.name[lang]} — {featured.price} {COPY.menu.sar[lang]}
                    </div>
                    {featured.calories > 0 && (
                      <div className="text-[11px] font-semibold text-[#666666]">
                        {featured.calories} {COPY.menu.kcal[lang]}
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onQuickAdd(featured)}
                    className="inline-flex items-center gap-1.5 bg-[#111111] px-4 py-2.5 text-[11px] font-black uppercase tracking-wider text-[#FDBE13] transition hover:bg-[#FDBE13] hover:text-[#111111]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{COPY.menu.addToTray[lang]}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <section className="bg-[#FDBE13] text-[#111111]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-16">
          {stats.map((stat) => (
            <div key={stat.id} className="text-center">
              <div className="text-4xl font-black leading-none sm:text-[52px]">
                <AnimatedCounter target={stat.numeric} suffix={stat.suffix} />
              </div>
              <div className="mt-2.5 text-xs font-bold uppercase tracking-[1.5px] text-[#111111]/85">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
