"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Flame, Plus } from "lucide-react";
import {
  BRAND_ASSETS,
  COPY,
  getFeaturedMenuItems,
  type BrandHubTab,
  type Lang,
  type MenuItem,
} from "@/data/halaburger";
import { getFallbackFoodImage, MenuImage, withBasePath } from "./MenuImage";
import { Reveal } from "./MotionPrimitives";

interface SharingAndStorySectionProps {
  lang: Lang;
  items: MenuItem[];
  onQuickAdd: (item: MenuItem) => void;
}

export function SharingAndStorySection({ lang, items, onQuickAdd }: SharingAndStorySectionProps) {
  const featuredDishes = getFeaturedMenuItems(items, 4);
  const [activeTab, setActiveTab] = useState<BrandHubTab>("story");
  const currentTabData = COPY.brandHub.tabContent[activeTab];
  const ArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <>
      {/* من نحن — About Us section inside Home page with #about anchor */}
      <section
        id="about"
        className="scroll-mt-24 border-t border-[#EEEEEE] bg-[#FAFAFA] py-16 sm:py-20 lg:py-[88px]"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
          <Reveal className="mx-auto mb-12 max-w-[680px] text-center">
            <div className="mb-3.5 text-xs font-extrabold uppercase tracking-[2.5px] text-[#9A6F00]">
              {COPY.qualitySection.eyebrow[lang]}
            </div>
            <h2 className="mb-5 text-3xl font-black uppercase leading-tight text-[#111111] sm:text-5xl">
              {COPY.qualitySection.titleLine1[lang]}
              <br />
              <span className="text-[#E0A300]">{COPY.qualitySection.titleHighlight[lang]}</span>
            </h2>
            <p className="text-[15px] leading-[1.85] text-[#666666]">
              {COPY.qualitySection.subtitle[lang]}
            </p>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            <Reveal className="group relative overflow-hidden rounded-lg border border-[#EEEEEE] bg-white">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={withBasePath("/images/hero-burger.jpg")}
                  alt={COPY.qualitySection.photo1Caption[lang]}
                  fill
                  loading="eager"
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
                  src={withBasePath("/images/spicy-chicken.jpg")}
                  alt={COPY.qualitySection.photo2Caption[lang]}
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="border-t border-[#EEEEEE] bg-white px-6 py-4 text-sm font-bold text-[#111111]">
                {COPY.qualitySection.photo2Caption[lang]}
              </div>
            </Reveal>
          </div>

          {/* Interactive Story / Cashback / Quality / Curbside tabs inside About Us */}
          <div className="mt-14">
            <div className="flex flex-col justify-between gap-4 border-b border-[#EAEAEA] pb-6 lg:flex-row lg:items-center">
              <div className="flex flex-wrap gap-2">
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

              <div className="inline-flex w-fit items-center gap-2.5 bg-[#111111] px-4 py-2.5 text-[#FDBE13]">
                <span className="h-2 w-2 rounded-full bg-[#FDBE13]" />
                <span className="text-xs font-black uppercase tracking-wider">
                  {COPY.brandHub.cashbackBadge[lang]}
                </span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="mt-6"
              >
                <div className="mb-5 flex flex-col justify-between gap-4 border border-[#EEEEEE] bg-white p-6 md:flex-row md:items-center">
                  <div className="max-w-2xl">
                    <h3 className="text-xl font-black text-[#111111] sm:text-2xl">
                      {currentTabData.title[lang]}
                    </h3>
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
                      className="group border border-[#EEEEEE] bg-white p-6 transition-colors duration-200 hover:border-[#FDBE13] hover:bg-[#FDBE13]"
                    >
                      <span className="inline-block text-2xl font-black text-[#9A6F00] transition-colors group-hover:text-[#111111]/75">
                        {card.metric}
                      </span>
                      <h4 className="mt-3 text-base font-extrabold uppercase text-[#111111] sm:text-lg">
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
        </div>
      </section>

      {/* أطباق مختارة — Featured Dishes preview linking to full Menu page */}
      <section className="border-t border-[#EEEEEE] bg-[#FFFCF2] py-16 sm:py-20 lg:py-[88px]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
          <Reveal className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-2.5 text-xs font-extrabold uppercase tracking-[2.5px] text-[#9A6F00]">
                {COPY.featuredSection.eyebrow[lang]}
              </div>
              <h2 className="text-3xl font-black uppercase leading-tight text-[#111111] sm:text-5xl">
                {COPY.featuredSection.heading[lang]}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#666666] sm:text-base">
                {COPY.featuredSection.subheading[lang]}
              </p>
            </div>

            <Link
              href="/menu"
              className="inline-flex w-fit items-center gap-2 bg-[#FDBE13] px-6 py-3.5 text-xs font-black uppercase tracking-wider text-[#111111] transition hover:bg-[#e5aa09]"
            >
              <span>{COPY.featuredSection.viewAllCta[lang]}</span>
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDishes.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col border border-[#EEEEEE] bg-white transition-shadow hover:shadow-[0_12px_32px_rgba(0,0,0,0.09)]"
              >
                <div className="relative h-[210px] overflow-hidden bg-[#FAFAFA]">
                  <MenuImage
                    src={item.image}
                    fallbackSrc={getFallbackFoodImage(item)}
                    alt={item.name[lang]}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  {item.badge && (
                    <span
                      className={`absolute start-3 top-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[1.2px] ${
                        item.badge.tone === "gold"
                          ? "bg-[#FDBE13] text-[#111111]"
                          : "bg-[#111111] text-white"
                      }`}
                    >
                      {item.badge.label[lang]}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-extrabold text-[#111111]">
                        {item.name[lang]}
                      </h3>
                      {item.isSpicy && <Flame className="h-4 w-4 shrink-0 text-[#D97706]" />}
                    </div>
                    <p className="mt-2 line-clamp-2 text-[13px] leading-[1.6] text-[#666666]">
                      {item.description[lang]}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#F2F2F2] pt-4">
                    <div>
                      <span className="text-xl font-black text-[#111111]">{item.price}</span>{" "}
                      <span className="text-xs font-extrabold text-[#9A6F00]">
                        {COPY.menu.sar[lang]}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onQuickAdd(item)}
                      className="inline-flex items-center gap-1.5 bg-[#111111] px-4 py-2 text-[11px] font-black text-white transition hover:bg-[#FDBE13] hover:text-[#111111]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>{COPY.menu.addToTray[lang]}</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/menu"
              className="inline-flex w-full items-center justify-center gap-2 bg-[#111111] px-6 py-3.5 text-xs font-black text-[#FDBE13]"
            >
              <span>{COPY.featuredSection.viewAllCta[lang]}</span>
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
