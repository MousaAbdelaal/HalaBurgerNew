"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Building2, CheckCircle2, Plus } from "lucide-react";
import {
  BRAND_ASSETS,
  COPY,
  MENU_ITEMS,
  type ExecutiveTab,
  type Lang,
  type MenuItem,
} from "@/data/burgerizzr";
import { Reveal } from "./MotionPrimitives";

interface SharingAndStorySectionProps {
  lang: Lang;
  onQuickAdd: (item: MenuItem) => void;
}

export function SharingAndStorySection({ lang, onQuickAdd }: SharingAndStorySectionProps) {
  const boxes = MENU_ITEMS.filter((item) => item.category === "boxes");
  const [activeTab, setActiveTab] = useState<ExecutiveTab>("investors");
  const currentTabData = COPY.executive.tabContent[activeTab];

  return (
    <>
      <section id="boxes" className="border-y border-[#EAEAEA] bg-white py-16 text-[#111111] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#CE0E2D] px-3.5 py-1 text-[11px] font-black uppercase tracking-[1.5px] text-white">
              {COPY.boxesSection.eyebrow[lang]}
            </span>
            <h2 className="mt-3 text-4xl font-black uppercase leading-tight sm:text-5xl">
              {COPY.boxesSection.heading[lang]}
            </h2>
            <p className="mt-3 text-sm text-[#666666] sm:text-base">
              {COPY.boxesSection.subheading[lang]}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {boxes.map((box, index) => (
              <Reveal key={box.id} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  className="grid overflow-hidden rounded-3xl bg-[#FAFAFA] shadow-sm ring-1 ring-[#EAEAEA] transition-shadow hover:shadow-xl sm:grid-cols-12"
                >
                  <div className="relative min-h-[260px] bg-[#111111] sm:col-span-5">
                    <Image
                      src={box.image}
                      alt={box.name[lang]}
                      fill
                      sizes="(max-width: 640px) 100vw, 300px"
                      className="object-cover"
                    />
                    {box.badge && (
                      <span className="absolute start-3 top-3 rounded-full bg-[#CE0E2D] px-3 py-1 text-[11px] font-black uppercase tracking-wider text-white shadow">
                        {box.badge.label[lang]}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:col-span-7">
                    <div>
                      <h3 className="text-2xl font-black uppercase text-[#111111]">
                        {box.name[lang]}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#666666]">
                        {box.description[lang]}
                      </p>

                      {box.includes && (
                        <div className="mt-4">
                          <span className="text-[11px] font-black uppercase tracking-wider text-[#CE0E2D]">
                            {COPY.boxesSection.whatsInside[lang]}
                          </span>
                          <ul className="mt-2 space-y-1.5">
                            {box.includes[lang].map((line) => (
                              <li key={line} className="flex items-center gap-2 text-xs text-[#333333]">
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#CE0E2D]" />
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#EAEAEA] pt-4">
                      <div>
                        <span className="text-2xl font-black text-[#111111]">{box.price}</span>{" "}
                        <span className="text-xs font-bold text-[#CE0E2D]">{COPY.menu.sar[lang]}</span>
                      </div>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        type="button"
                        onClick={() => onQuickAdd(box)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#CE0E2D] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-md shadow-[#CE0E2D]/25 transition hover:bg-[#b50c27]"
                      >
                        <Plus className="h-4 w-4" />
                        <span>{COPY.menu.addToTray[lang]}</span>
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Brand & Investor Relations Hub (Tadawul 6016) */}
      <section
        id="executive"
        className="relative overflow-hidden bg-gradient-to-br from-[#111111] via-[#181415] to-[#111111] py-16 text-white sm:py-24"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -end-20 top-10 h-96 w-96 rounded-full bg-[#CE0E2D]/15 blur-[140px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#CE0E2D]/40 bg-[#CE0E2D]/15 px-3.5 py-1 text-[11px] font-black uppercase tracking-[1.5px] text-white">
                <Building2 className="h-3.5 w-3.5 text-[#CE0E2D]" />
                <span>{COPY.executive.eyebrow[lang]}</span>
              </div>
              <h2 className="mt-3 text-4xl font-black uppercase leading-tight sm:text-5xl">
                {COPY.executive.heading[lang]}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {COPY.executive.subheading[lang]}
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2.5 rounded-2xl border border-white/15 bg-white/5 px-5 py-3 backdrop-blur">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="text-xs font-black tracking-wider text-white">
                {COPY.executive.tickerBadge[lang]}
              </span>
            </div>
          </Reveal>

          <div className="mt-10 flex gap-2 overflow-x-auto pb-2">
            {COPY.executive.tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-black uppercase tracking-wider transition ${
                    active
                      ? "text-white"
                      : "border border-white/15 bg-white/5 text-zinc-300 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="exec-tab-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#CE0E2D] shadow-lg shadow-[#CE0E2D]/30"
                    />
                  )}
                  <span className="relative z-10">{tab.label[lang]}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="mt-8 rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <h3 className="text-2xl font-black text-white">{currentTabData.title[lang]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {currentTabData.body[lang]}
                  </p>
                </div>
                <a
                  href={`mailto:${BRAND_ASSETS.emailInvestors}`}
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-black uppercase tracking-wider text-[#111111] transition hover:bg-[#CE0E2D] hover:text-white"
                >
                  <span>{BRAND_ASSETS.emailInvestors}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {currentTabData.cards.map((card) => (
                  <div
                    key={card.title.en}
                    className="rounded-2xl border border-white/10 bg-[#141414]/80 p-5 transition hover:border-[#CE0E2D]/60"
                  >
                    <span className="inline-block rounded-full bg-[#CE0E2D]/20 px-3 py-1 text-xs font-black text-[#CE0E2D]">
                      {card.metric}
                    </span>
                    <h4 className="mt-3 text-base font-extrabold text-white">
                      {card.title[lang]}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {card.detail[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
