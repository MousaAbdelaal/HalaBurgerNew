"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Flame, Plus } from "lucide-react";
import {
  BRAND_ASSETS,
  COPY,
  MENU_ITEMS,
  type BrandHubTab,
  type Lang,
  type MenuItem,
} from "@/data/halaburger";
import { Reveal } from "./MotionPrimitives";

interface SharingAndStorySectionProps {
  lang: Lang;
  onQuickAdd: (item: MenuItem) => void;
}

export function SharingAndStorySection({ lang, onQuickAdd }: SharingAndStorySectionProps) {
  const boxes = MENU_ITEMS.filter((item) => item.category === "boxes");
  const [activeTab, setActiveTab] = useState<BrandHubTab>("story");
  const currentTabData = COPY.brandHub.tabContent[activeTab];

  return (
    <>
      <section id="boxes" className="border-y border-[#EAEAEA] bg-white py-16 text-[#111111] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#FDBE13] px-3.5 py-1 text-[11px] font-black uppercase tracking-[1.5px] text-[#111111]">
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
                      <span className="absolute start-3 top-3 rounded-full bg-[#FDBE13] px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#111111] shadow">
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
                          <span className="text-[11px] font-black uppercase tracking-wider text-[#9A6F00]">
                            {COPY.boxesSection.whatsInside[lang]}
                          </span>
                          <ul className="mt-2 space-y-1.5">
                            {box.includes[lang].map((line) => (
                              <li key={line} className="flex items-center gap-2 text-xs text-[#333333]">
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#D99B00]" />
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
                        <span className="text-xs font-extrabold text-[#9A6F00]">
                          {COPY.menu.sar[lang]}
                        </span>
                      </div>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        type="button"
                        onClick={() => onQuickAdd(box)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-md transition hover:bg-[#FDBE13] hover:text-[#111111]"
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

      {/* Hala Burger Story, 15% Cashback & Craft Hub */}
      <section
        id="story"
        className="relative overflow-hidden bg-gradient-to-br from-[#111111] via-[#19160E] to-[#111111] py-16 text-white sm:py-24"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -end-20 top-10 h-96 w-96 rounded-full bg-[#FDBE13]/15 blur-[140px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FDBE13]/40 bg-[#FDBE13]/15 px-3.5 py-1 text-[11px] font-black uppercase tracking-[1.5px] text-[#FDBE13]">
                <Flame className="h-3.5 w-3.5 text-[#FDBE13]" />
                <span>{COPY.brandHub.eyebrow[lang]}</span>
              </div>
              <h2 className="mt-3 text-4xl font-black uppercase leading-tight sm:text-5xl">
                {COPY.brandHub.heading[lang]}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {COPY.brandHub.subheading[lang]}
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2.5 rounded-2xl border border-[#FDBE13]/30 bg-[#FDBE13]/10 px-5 py-3 backdrop-blur">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FDBE13]" />
              <span className="text-xs font-black tracking-wider text-[#FDBE13]">
                {COPY.brandHub.cashbackBadge[lang]}
              </span>
            </div>
          </Reveal>

          <div className="mt-10 flex gap-2 overflow-x-auto pb-2">
            {COPY.brandHub.tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-black uppercase tracking-wider transition ${active
                      ? "text-[#111111]"
                      : "border border-white/15 bg-white/5 text-zinc-300 hover:text-white"
                    }`}
                >
                  {active && (
                    <motion.span
                      layoutId="brand-hub-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#FDBE13] shadow-lg shadow-[#FDBE13]/25"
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
                  href={BRAND_ASSETS.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-[#FDBE13] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-[#111111] transition hover:bg-white"
                >
                  <span>www.halaburger.com</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {currentTabData.cards.map((card) => (
                  <div
                    key={card.title.en}
                    className="rounded-2xl border border-white/10 bg-[#141414]/80 p-5 transition hover:border-[#FDBE13]/60"
                  >
                    <span className="inline-block rounded-full bg-[#FDBE13]/20 px-3 py-1 text-xs font-black text-[#FDBE13]">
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
