"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, Flame, Plus, Sparkles } from "lucide-react";
import { BRAND_ASSETS, COPY, MENU_ITEMS, type Lang, type MenuItem } from "@/data/halaburger";
import { AnimatedCounter } from "./MotionPrimitives";

interface HeroSectionProps {
  lang: Lang;
  onQuickAdd: (item: MenuItem) => void;
}

export function HeroSection({ lang, onQuickAdd }: HeroSectionProps) {
  const featured = MENU_ITEMS[0]; // Hala Smash
  const ArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;
  const marqueeList = COPY.marquee[lang];

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#111111] via-[#19160E] to-[#111111] text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 start-1/3 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[#FDBE13]/20 blur-[140px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 end-10 h-[420px] w-[420px] rounded-full bg-[#FDBE13]/15 blur-[130px]"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FDBE13]/40 bg-[#FDBE13]/15 px-4 py-1.5 text-[11px] font-black uppercase tracking-[1.2px] text-[#FDBE13] backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-[#FDBE13]" />
              <span>{COPY.hero.pill[lang]}</span>
            </div>

            <h1 className="text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-[88px]">
              <span className="block text-white">{COPY.hero.titleLine1[lang]}</span>
              <span className="mt-1 block text-[#FDBE13]">{COPY.hero.titleHighlight[lang]}</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {COPY.hero.subtitle[lang]}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="#menu"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#FDBE13] px-7 py-4 text-xs font-black uppercase tracking-wider text-[#111111] shadow-xl shadow-[#FDBE13]/25 transition hover:bg-[#e5aa09]"
              >
                <span>{COPY.hero.primaryCta[lang]}</span>
                <ArrowIcon className="h-4 w-4" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                href={BRAND_ASSETS.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-4 text-xs font-black uppercase tracking-wider text-white backdrop-blur transition hover:border-[#FDBE13] hover:bg-white/10"
              >
                <ExternalLink className="h-4 w-4 text-[#FDBE13]" />
                <span>{COPY.hero.secondaryCta[lang]}</span>
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="relative mx-auto max-w-md rounded-3xl border border-white/15 bg-gradient-to-b from-white/10 to-white/[0.03] p-4 shadow-2xl backdrop-blur-xl"
            >
              <div className="relative aspect-[4/4] overflow-hidden rounded-2xl bg-[#111111]">
                <Image
                  src={featured.image}
                  alt={featured.name[lang]}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover transition duration-700 hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent p-5">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FDBE13] px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#111111]">
                    <Flame className="h-3.5 w-3.5" />
                    <span>{COPY.hero.featuredLabel[lang]}</span>
                  </div>
                  <h2 className="mt-2 text-2xl font-black uppercase text-white">
                    {COPY.hero.featuredName[lang]}
                  </h2>
                  <p className="text-xs text-zinc-200">{COPY.hero.featuredMeta[lang]}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between px-2 pb-1">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    {featured.calories} {COPY.menu.kcal[lang]}
                  </span>
                  <div className="text-2xl font-black text-white">
                    {featured.price}{" "}
                    <span className="text-xs font-bold text-[#FDBE13]">{COPY.menu.sar[lang]}</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => onQuickAdd(featured)}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-black uppercase tracking-wider text-[#111111] shadow-md transition hover:bg-[#FDBE13]"
                >
                  <Plus className="h-4 w-4" />
                  <span>{COPY.menu.addToTray[lang]}</span>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Animated Gold KPI Strip */}
      <section className="relative z-10 bg-[#FDBE13] text-[#111111] shadow-xl">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-[#111111]/10 px-4 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8 rtl:sm:divide-x-reverse">
          {COPY.hero.stats.map((stat) => (
            <div key={stat.label.en} className="px-4 py-7 text-center">
              <div className="text-3xl font-black tracking-tight sm:text-4xl">
                <AnimatedCounter target={stat.numeric} suffix={stat.suffix} />
              </div>
              <div className="mt-1 text-[11px] font-extrabold uppercase tracking-widest text-[#111111]/80">
                {stat.label[lang]}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="overflow-hidden border-b border-[#EAEAEA] bg-white py-3 text-[#111111]" dir="ltr">
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap text-[11px] font-black uppercase tracking-[1.5px]">
          {[...marqueeList, ...marqueeList].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FDBE13]" />
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
