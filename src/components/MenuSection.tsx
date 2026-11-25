"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Flame, Plus, SlidersHorizontal, X } from "lucide-react";
import { COPY, MENU_ITEMS, type Lang, type MenuCategory, type MenuItem } from "@/data/halaburger";
import { Reveal } from "./MotionPrimitives";

interface MenuSectionProps {
  lang: Lang;
  onAddToCart: (item: MenuItem, options: { isCombo: boolean; extraSauce: boolean }) => void;
}

export function MenuSection({ lang, onAddToCart }: MenuSectionProps) {
  const [category, setCategory] = useState<MenuCategory>("all");
  const [spicyOnly, setSpicyOnly] = useState(false);
  const [customizing, setCustomizing] = useState<MenuItem | null>(null);
  const [isCombo, setIsCombo] = useState(false);
  const [extraSauce, setExtraSauce] = useState(false);

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const catMatch = category === "all" || item.category === category;
      const spicyMatch = !spicyOnly || Boolean(item.isSpicy);
      return catMatch && spicyMatch;
    });
  }, [category, spicyOnly]);

  const openCustomize = (item: MenuItem) => {
    setCustomizing(item);
    setIsCombo(Boolean(item.comboPrice));
    setExtraSauce(false);
  };

  return (
    <section id="menu" className="bg-[#FFFCF2] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full bg-[#FDBE13] px-3.5 py-1 text-[11px] font-black uppercase tracking-[1.5px] text-[#111111]">
              {COPY.menu.eyebrow[lang]}
            </span>
            <h2 className="mt-3 text-4xl font-black uppercase leading-tight text-[#111111] sm:text-5xl">
              {COPY.menu.heading[lang]}
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-[#666666] sm:text-base">
              {COPY.menu.subheading[lang]}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSpicyOnly((prev) => !prev)}
            className={`inline-flex w-fit items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-black uppercase tracking-wider transition ${
              spicyOnly
                ? "border-[#111111] bg-[#111111] text-[#FDBE13] shadow-md"
                : "border-[#E2E2E2] bg-white text-[#555555] hover:border-[#111111] hover:text-[#111111]"
            }`}
          >
            <Flame className="h-3.5 w-3.5" />
            <span>{COPY.menu.spicyOnly[lang]}</span>
          </button>
        </Reveal>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-3">
          {COPY.menu.categories.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`relative whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-black uppercase tracking-wider transition ${
                  active
                    ? "text-[#111111]"
                    : "bg-white text-[#555555] ring-1 ring-[#EAEAEA] hover:text-[#111111]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="menu-cat-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#FDBE13] shadow-md shadow-[#FDBE13]/25"
                  />
                )}
                <span className="relative z-10">{cat.label[lang]}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-[#EAEAEA] transition-shadow hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#111111]">
                  <Image
                    src={item.image}
                    alt={item.name[lang]}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-108"
                  />
                  {item.badge && (
                    <span
                      className={`absolute start-3 top-3 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-wider shadow ${
                        item.badge.tone === "gold"
                          ? "bg-[#FDBE13] text-[#111111]"
                          : "bg-[#111111] text-white"
                      }`}
                    >
                      {item.badge.label[lang]}
                    </span>
                  )}
                  <span className="absolute bottom-3 end-3 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur">
                    {item.calories} {COPY.menu.kcal[lang]}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[17px] font-extrabold uppercase leading-snug text-[#111111]">
                        {item.name[lang]}
                      </h3>
                      {item.isSpicy && <Flame className="h-4 w-4 shrink-0 text-[#D97706]" />}
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#666666]">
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

                    <div className="flex items-center gap-1.5">
                      {item.comboPrice && (
                        <button
                          type="button"
                          onClick={() => openCustomize(item)}
                          aria-label={COPY.menu.customize[lang]}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E2E2] bg-white text-[#333333] transition hover:border-[#111111]"
                        >
                          <SlidersHorizontal className="h-4 w-4" />
                        </button>
                      )}
                      <motion.button
                        whileTap={{ scale: 0.94 }}
                        type="button"
                        onClick={() => onAddToCart(item, { isCombo: false, extraSauce: false })}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-[11px] font-black uppercase tracking-wider text-white transition hover:bg-[#FDBE13] hover:text-[#111111]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>{COPY.menu.addToTray[lang]}</span>
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {customizing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 12 }}
              className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <div className="relative h-48 w-full bg-[#111111]">
                <Image
                  src={customizing.image}
                  alt={customizing.name[lang]}
                  fill
                  sizes="448px"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setCustomizing(null)}
                  className="absolute end-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-black uppercase text-[#111111]">
                  {customizing.name[lang]}
                </h3>
                <p className="mt-1 text-xs text-[#666666]">{customizing.description[lang]}</p>

                <div className="mt-5 space-y-3">
                  {customizing.comboPrice && (
                    <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-3.5 hover:border-[#FDBE13]">
                      <div>
                        <span className="block text-sm font-bold text-[#111111]">
                          {lang === "ar"
                            ? "ترقية إلى وجبة كاملة (بطاطس + مشروب)"
                            : "Make it a Meal Combo (Fries + Drink)"}
                        </span>
                        <span className="text-xs font-semibold text-[#9A6F00]">
                          +{customizing.comboPrice - customizing.price} {COPY.menu.sar[lang]}
                        </span>
                      </div>
                      <input
                        type="checkbox"
                        checked={isCombo}
                        onChange={(e) => setIsCombo(e.target.checked)}
                        className="h-4 w-4 accent-[#111111]"
                      />
                    </label>
                  )}

                  <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-3.5 hover:border-[#FDBE13]">
                    <div>
                      <span className="block text-sm font-bold text-[#111111]">
                        {lang === "ar"
                          ? "إضافة صوص هلا الخاص إضافي"
                          : "Add Extra Special Hala Sauce"}
                      </span>
                      <span className="text-xs font-semibold text-[#9A6F00]">
                        +3 {COPY.menu.sar[lang]}
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={extraSauce}
                      onChange={(e) => setExtraSauce(e.target.checked)}
                      className="h-4 w-4 accent-[#111111]"
                    />
                  </label>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(customizing, { isCombo, extraSauce });
                    setCustomizing(null);
                  }}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#FDBE13] py-3.5 text-xs font-black uppercase tracking-wider text-[#111111] shadow-lg shadow-[#FDBE13]/25 transition hover:bg-[#e5aa09]"
                >
                  <span>{COPY.menu.addToTray[lang]}</span>
                  <span>•</span>
                  <span>
                    {(isCombo && customizing.comboPrice
                      ? customizing.comboPrice
                      : customizing.price) + (extraSauce ? 3 : 0)}{" "}
                    {COPY.menu.sar[lang]}
                  </span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
