"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Plus } from "lucide-react";
import {
  BRAND_ASSETS,
  COPY,
  type BrandHubTab,
  type Lang,
  type MenuItem,
} from "@/data/halaburger";
import { Reveal } from "./MotionPrimitives";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

interface SharingAndStorySectionProps {
  lang: Lang;
  items: MenuItem[];
  onQuickAdd: (item: MenuItem) => void;
}

export function SharingAndStorySection({ lang, items, onQuickAdd }: SharingAndStorySectionProps) {
  const boxes = items.filter((item) => item.category === "boxes");
  const [activeTab, setActiveTab] = useState<BrandHubTab>("story");
  const currentTabData = COPY.brandHub.tabContent[activeTab];

  return (
    <>
      <section id="quality" className="border-t border-[#EEEEEE] bg-[#FAFAFA] py-20 lg:py-[88px]">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-16">
          <Reveal className="mx-auto mb-14 max-w-[600px] text-center">
            <div className="mb-3.5 text-xs font-extrabold uppercase tracking-[3px] text-[#9A6F00]">
              {COPY.qualitySection.eyebrow[lang]}
            </div>
            <h2 className="mb-5 text-4xl font-black uppercase leading-none text-[#111111] sm:text-[52px]">
              {COPY.qualitySection.titleLine1[lang]}
              <br />
              <span className="text-[#E0A300]">{COPY.qualitySection.titleHighlight[lang]}</span>
            </h2>
            <p className="text-[15px] leading-[1.8] text-[#777777]">
              {COPY.qualitySection.subtitle[lang]}
            </p>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            <Reveal className="group relative overflow-hidden rounded-lg border border-[#EEEEEE] bg-white">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={`${BASE_PATH}/images/hero-burger.jpg`}
                  alt={COPY.qualitySection.photo1Caption[lang]}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="border-t border-[#EEEEEE] bg-white px-6 py-4 text-sm font-bold text-[#111111]">
                {COPY.qualitySection.photo1Caption[lang]}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="group relative overflow-hidden rounded-lg border border-[#EEEEEE] bg-white">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={`${BASE_PATH}/images/spicy-chicken.jpg`}
                  alt={COPY.qualitySection.photo2Caption[lang]}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="border-t border-[#EEEEEE] bg-white px-6 py-4 text-sm font-bold text-[#111111]">
                {COPY.qualitySection.photo2Caption[lang]}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {boxes.length > 0 && (
        <section id="boxes" className="border-y border-[#EEEEEE] bg-white py-20 text-[#111111] lg:py-[88px]">
          <div className="mx-auto max-w-[1440px] px-5 lg:px-16">
            <Reveal className="mb-10 max-w-2xl">
              <div className="mb-2.5 text-xs font-extrabold uppercase tracking-[3px] text-[#9A6F00]">
                {COPY.boxesSection.eyebrow[lang]}
              </div>
              <h2 className="text-4xl font-black uppercase leading-none sm:text-[52px]">
                {COPY.boxesSection.heading[lang]}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#666666] sm:text-base">
                {COPY.boxesSection.subheading[lang]}
              </p>
            </Reveal>

            <div className="grid gap-8 lg:grid-cols-3">
              {boxes.map((box, index) => {
                const modifierHighlights =
                  box.includes?.[lang] ??
                  (box.modifiers ?? []).slice(0, 3).map((m) => m.name[lang]);

                return (
                  <Reveal key={box.id} delay={index * 0.08}>
                    <div className="flex h-full flex-col overflow-hidden border border-[#EEEEEE] bg-[#FAFAFA] transition-shadow hover:shadow-xl">
                      <div className="relative h-[220px] bg-[#111111]">
                        <Image
                          src={box.image}
                          alt={box.name[lang]}
                          fill
                          sizes="(max-width: 1024px) 100vw, 33vw"
                          className="object-cover"
                        />
                        {box.badge && (
                          <span className="absolute start-3 top-3 bg-[#FDBE13] px-3 py-1 text-[10px] font-black uppercase tracking-[1.5px] text-[#111111]">
                            {box.badge.label[lang]}
                          </span>
                        )}
                        {box.calories > 0 && (
                          <span className="absolute bottom-2.5 end-2.5 bg-black/75 px-2.5 py-1 text-[10px] font-bold text-white">
                            {box.calories} {COPY.menu.kcal[lang]}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <h3 className="text-xl font-black uppercase text-[#111111]">
                            {box.name[lang]}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[#666666]">
                            {box.description[lang]}
                          </p>

                          {modifierHighlights.length > 0 && (
                            <div className="mt-4">
                              <span className="text-[11px] font-black uppercase tracking-wider text-[#9A6F00]">
                                {COPY.boxesSection.whatsInside[lang]}
                              </span>
                              <ul className="mt-2 space-y-1.5">
                                {modifierHighlights.map((line) => (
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
                          <button
                            type="button"
                            onClick={() => onQuickAdd(box)}
                            className="inline-flex items-center gap-2 bg-[#111111] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#FDBE13] hover:text-[#111111]"
                          >
                            <Plus className="h-4 w-4" />
                            <span>{COPY.menu.addToTray[lang]}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section id="story" className="bg-[#FFFCF2] py-20 text-[#111111] lg:py-[88px]">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-16">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-2.5 inline-flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#FDBE13]" />
                <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#9A6F00]">
                  {COPY.brandHub.eyebrow[lang]}
                </span>
              </div>
              <h2 className="text-4xl font-black uppercase leading-none sm:text-[52px]">
                {COPY.brandHub.heading[lang]}
              </h2>
              <p className="mt-4 text-sm leading-[1.8] text-[#666666] sm:text-base">
                {COPY.brandHub.subheading[lang]}
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2.5 bg-[#111111] px-5 py-3 text-[#FDBE13]">
              <span className="h-2 w-2 rounded-full bg-[#FDBE13]" />
              <span className="text-xs font-black uppercase tracking-wider">
                {COPY.brandHub.cashbackBadge[lang]}
              </span>
            </div>
          </Reveal>

          <div className="mt-10 flex flex-wrap gap-2 border-b border-[#EEEEEE] pb-6">
            {COPY.brandHub.tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.8px] transition ${
                    active
                      ? "border-[#FDBE13] bg-[#FDBE13] text-[#111111]"
                      : "border-[#DDDDDD] bg-white text-[#555555] hover:border-[#FDBE13] hover:text-[#111111]"
                  }`}
                >
                  {tab.label[lang]}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-8"
            >
              <div className="mb-6 flex flex-col justify-between gap-4 border border-[#EEEEEE] bg-white p-6 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <h3 className="text-2xl font-black text-[#111111]">{currentTabData.title[lang]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                    {currentTabData.body[lang]}
                  </p>
                </div>
                <a
                  href={BRAND_ASSETS.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 bg-[#111111] px-5 py-3 text-xs font-black uppercase tracking-wider text-[#FDBE13] transition hover:bg-[#FDBE13] hover:text-[#111111]"
                >
                  <span>www.halaburger.com</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                {currentTabData.cards.map((card) => (
                  <div
                    key={card.title.en}
                    className="group border border-[#EEEEEE] bg-white p-7 transition-colors duration-200 hover:border-[#FDBE13] hover:bg-[#FDBE13]"
                  >
                    <span className="inline-block text-2xl font-black text-[#9A6F00] transition-colors group-hover:text-[#111111]/70">
                      {card.metric}
                    </span>
                    <h4 className="mt-3 text-lg font-extrabold uppercase text-[#111111]">
                      {card.title[lang]}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#666666] transition-colors group-hover:text-[#111111]/85">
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
