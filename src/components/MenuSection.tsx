"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Flame, Loader2, MapPin, Plus, SlidersHorizontal, X } from "lucide-react";
import {
  COPY,
  type Branch,
  type Lang,
  type MenuCategoryInfo,
  type MenuItem,
  type MenuModifierOption,
} from "@/data/halaburger";
import type { AddToCartOptions } from "./HalaBurgerExperience";
import { Reveal } from "./MotionPrimitives";

interface MenuSectionProps {
  lang: Lang;
  categories: MenuCategoryInfo[];
  items: MenuItem[];
  branches: Branch[];
  activeBranch?: Branch;
  loadingMenu: boolean;
  onSelectBranch: (branchId: string) => void;
  onAddToCart: (item: MenuItem, options?: AddToCartOptions) => void;
}

export function MenuSection({
  lang,
  categories,
  items,
  branches,
  activeBranch,
  loadingMenu,
  onSelectBranch,
  onAddToCart,
}: MenuSectionProps) {
  const [category, setCategory] = useState<string>("all");
  const [spicyOnly, setSpicyOnly] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [customizing, setCustomizing] = useState<MenuItem | null>(null);
  const [selectedByModifier, setSelectedByModifier] = useState<Record<number, MenuModifierOption[]>>({});
  const [extraSauce, setExtraSauce] = useState(false);

  const ArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;

  const activeCategory =
    category === "all" || categories.some((c) => c.id === category) ? category : "all";

  const filteredItems = useMemo(() => {
    const list = items.filter((item) => {
      const catMatch = activeCategory === "all" || item.category === activeCategory;
      const spicyMatch = !spicyOnly || Boolean(item.isSpicy);
      return catMatch && spicyMatch;
    });
    if (activeCategory === "all" && !spicyOnly && !showAll) {
      return list.slice(0, 8);
    }
    return list;
  }, [items, activeCategory, spicyOnly, showAll]);

  const openCustomize = (item: MenuItem) => {
    const defaults: Record<number, MenuModifierOption[]> = {};
    for (const mod of item.modifiers ?? []) {
      const def = mod.options.filter((o) => o.isDefault && !o.outOfStock);
      if (def.length > 0) {
        defaults[mod.id] = mod.multiChoice ? def : [def[0]];
      } else if (mod.required && mod.options.length > 0) {
        const firstAvail = mod.options.find((o) => !o.outOfStock);
        if (firstAvail) defaults[mod.id] = [firstAvail];
      } else {
        defaults[mod.id] = [];
      }
    }
    setSelectedByModifier(defaults);
    setExtraSauce(false);
    setCustomizing(item);
  };

  const toggleOption = (modId: number, multiChoice: boolean, max: number, option: MenuModifierOption) => {
    if (option.outOfStock) return;
    setSelectedByModifier((prev) => {
      const current = prev[modId] ?? [];
      const exists = current.some((o) => o.id === option.id);
      if (!multiChoice) {
        return { ...prev, [modId]: [option] };
      }
      if (exists) {
        return { ...prev, [modId]: current.filter((o) => o.id !== option.id) };
      }
      if (max > 0 && current.length >= max) {
        return { ...prev, [modId]: [...current.slice(1), option] };
      }
      return { ...prev, [modId]: [...current, option] };
    });
  };

  const flatSelectedOptions = useMemo(
    () => Object.values(selectedByModifier).flat(),
    [selectedByModifier]
  );

  const customTotal = useMemo(() => {
    if (!customizing) return 0;
    const modSum = flatSelectedOptions.reduce((sum, o) => sum + Number(o.price || 0), 0);
    return Number((customizing.price + modSum + (extraSauce ? 2 : 0)).toFixed(2));
  }, [customizing, flatSelectedOptions, extraSauce]);

  return (
    <section id="menu" className="bg-[#FFFCF2] py-20 lg:py-[88px]">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-16">
        <Reveal className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-2.5 text-xs font-extrabold uppercase tracking-[3px] text-[#9A6F00]">
              {COPY.menu.eyebrow[lang]}
            </div>
            <h2 className="text-4xl font-black uppercase leading-none text-[#111111] sm:text-[52px]">
              {COPY.menu.heading[lang]}
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-[#666666]">{COPY.menu.subheading[lang]}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Branch live menu selector */}
            <label className="inline-flex items-center gap-2 border border-[#DDDDDD] bg-white px-3.5 py-2 text-xs font-bold text-[#111111]">
              <MapPin className="h-3.5 w-3.5 text-[#9A6F00]" />
              <select
                value={activeBranch?.id ?? ""}
                onChange={(e) => onSelectBranch(e.target.value)}
                aria-label="Select branch menu"
                className="bg-transparent text-xs font-bold text-[#111111] outline-none"
              >
                {branches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name[lang]} {b.workingNow ? "" : `(${COPY.branches.closedNow[lang]})`}
                  </option>
                ))}
              </select>
              {loadingMenu && <Loader2 className="h-3.5 w-3.5 animate-spin text-[#9A6F00]" />}
            </label>

            <button
              type="button"
              onClick={() => setSpicyOnly((prev) => !prev)}
              className={`inline-flex items-center gap-2 border px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                spicyOnly
                  ? "border-[#111111] bg-[#111111] text-[#FDBE13]"
                  : "border-[#DDDDDD] bg-white text-[#555555] hover:border-[#111111] hover:text-[#111111]"
              }`}
            >
              <Flame className="h-3.5 w-3.5" />
              <span>{COPY.menu.spicyOnly[lang]}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setCategory("all");
                setSpicyOnly(false);
                setShowAll((prev) => !prev);
              }}
              className="inline-flex items-center gap-1.5 text-[13px] font-extrabold uppercase tracking-[1px] text-[#9A6F00] transition hover:text-[#111111]"
            >
              <span>
                {showAll
                  ? lang === "ar"
                    ? "عرض الأصناف المميزة"
                    : "Show Top 8"
                  : lang === "ar"
                    ? `عرض القائمة كاملة (${items.length})`
                    : `View All (${items.length})`}
              </span>
              <ArrowIcon className="h-4 w-4" />
            </button>
          </div>
        </Reveal>

        {/* Dynamic Taker.io Categories */}
        <div className="mb-8 flex flex-wrap gap-2 border-b border-[#EEEEEE] pb-6">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.8px] transition ${
              activeCategory === "all"
                ? "border-[#FDBE13] bg-[#FDBE13] text-[#111111]"
                : "border-[#DDDDDD] bg-white text-[#555555] hover:border-[#FDBE13] hover:text-[#111111]"
            }`}
          >
            {COPY.menu.allLabel[lang]} ({items.length})
          </button>

          {categories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.8px] transition ${
                  active
                    ? "border-[#FDBE13] bg-[#FDBE13] text-[#111111]"
                    : "border-[#DDDDDD] bg-white text-[#555555] hover:border-[#FDBE13] hover:text-[#111111]"
                }`}
              >
                {cat.name[lang]}
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const hasModifiers = Boolean(item.modifiers && item.modifiers.length > 0);
              return (
                <motion.article
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.2 }}
                  className={`group flex flex-col border border-[#EEEEEE] bg-white transition-shadow hover:shadow-[0_12px_32px_rgba(0,0,0,0.1)] ${
                    item.outOfStock ? "opacity-65" : ""
                  }`}
                >
                  <div className="relative h-[210px] overflow-hidden bg-[#FAFAFA]">
                    <Image
                      src={item.image}
                      alt={item.name[lang]}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition duration-400 group-hover:scale-107"
                    />
                    {item.outOfStock ? (
                      <span className="absolute start-3 top-3 bg-[#111111] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[1.5px] text-white">
                        {COPY.menu.outOfStock[lang]}
                      </span>
                    ) : item.badge ? (
                      <span
                        className={`absolute start-3 top-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[1.5px] ${
                          item.badge.tone === "gold"
                            ? "bg-[#FDBE13] text-[#111111]"
                            : "bg-[#111111] text-white"
                        }`}
                      >
                        {item.badge.label[lang]}
                      </span>
                    ) : null}

                    {item.calories > 0 && (
                      <span className="absolute bottom-2.5 end-2.5 bg-black/75 px-2.5 py-1 text-[10px] font-bold text-white">
                        {item.calories} {COPY.menu.kcal[lang]}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-5 pb-[22px] pt-[18px]">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[18px] font-bold uppercase leading-snug text-[#111111]">
                          {item.name[lang]}
                        </h3>
                        {item.isSpicy && <Flame className="h-4 w-4 shrink-0 text-[#D97706]" />}
                      </div>
                      <p className="mt-2 line-clamp-2 text-[13px] leading-[1.6] text-[#777777]">
                        {item.description[lang]}
                      </p>
                      {item.hasCashback && (
                        <span className="mt-2 inline-block bg-[#FFF6D6] px-2 py-0.5 text-[10px] font-extrabold text-[#9A6F00]">
                          {COPY.menu.cashbackTag[lang]}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#F2F2F2] pt-4">
                      <div>
                        <span className="text-xl font-black text-[#111111]">{item.price}</span>{" "}
                        <span className="text-xs font-extrabold text-[#9A6F00]">
                          {COPY.menu.sar[lang]}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {hasModifiers && (
                          <button
                            type="button"
                            disabled={item.outOfStock}
                            onClick={() => openCustomize(item)}
                            aria-label={COPY.menu.customize[lang]}
                            className="inline-flex h-9 w-9 items-center justify-center border border-[#DDDDDD] bg-white text-[#333333] transition hover:border-[#111111] disabled:opacity-40"
                          >
                            <SlidersHorizontal className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={item.outOfStock}
                          onClick={() =>
                            hasModifiers
                              ? openCustomize(item)
                              : onAddToCart(item, { selectedOptions: [], extraSauce: false })
                          }
                          className="inline-flex items-center gap-1.5 bg-[#111111] px-4 py-2 text-[11px] font-black uppercase tracking-wider text-white transition hover:bg-[#FDBE13] hover:text-[#111111] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>{COPY.menu.addToTray[lang]}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Real Taker.io Modifiers Modal */}
      <AnimatePresence>
        {customizing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 12 }}
              className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden border border-[#EEEEEE] bg-white shadow-2xl"
            >
              <div className="relative h-44 w-full shrink-0 bg-[#111111]">
                <Image
                  src={customizing.image}
                  alt={customizing.name[lang]}
                  fill
                  sizes="512px"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setCustomizing(null)}
                  className="absolute end-3 top-3 inline-flex h-9 w-9 items-center justify-center bg-black/75 text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <h3 className="text-xl font-black uppercase text-[#111111]">
                  {customizing.name[lang]}
                </h3>
                <p className="mt-1 text-xs text-[#666666]">{customizing.description[lang]}</p>

                <div className="mt-5 space-y-5">
                  {(customizing.modifiers ?? []).map((mod) => {
                    const selected = selectedByModifier[mod.id] ?? [];
                    return (
                      <div key={mod.id} className="border-t border-[#EEEEEE] pt-4">
                        <div className="mb-2.5 flex items-center justify-between">
                          <span className="text-xs font-black uppercase tracking-wider text-[#111111]">
                            {mod.name[lang]}
                          </span>
                          {mod.required && (
                            <span className="bg-[#FFF6D6] px-2 py-0.5 text-[10px] font-bold text-[#9A6F00]">
                              {lang === "ar" ? "مطلوب" : "Required"}
                            </span>
                          )}
                        </div>
                        <div className="space-y-2">
                          {mod.options.map((opt) => {
                            const isChecked = selected.some((o) => o.id === opt.id);
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                disabled={opt.outOfStock}
                                onClick={() =>
                                  toggleOption(mod.id, mod.multiChoice, mod.maximum, opt)
                                }
                                className={`flex w-full items-center justify-between border p-3 text-start text-xs transition ${
                                  isChecked
                                    ? "border-[#FDBE13] bg-[#FFFDF4] font-bold text-[#111111]"
                                    : "border-[#EAEAEA] bg-[#FAFAFA] text-[#444444] hover:border-[#FDBE13]"
                                } disabled:opacity-40`}
                              >
                                <span>{opt.name[lang]}</span>
                                <span className="font-black text-[#9A6F00]">
                                  {opt.price > 0
                                    ? `+${opt.price} ${COPY.menu.sar[lang]}`
                                    : lang === "ar"
                                      ? "مشمول"
                                      : "Included"}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}

                  <label className="flex cursor-pointer items-center justify-between border border-[#EAEAEA] bg-[#FAFAFA] p-3.5 hover:border-[#FDBE13]">
                    <div>
                      <span className="block text-xs font-bold text-[#111111]">
                        {lang === "ar" ? "إضافة صوص هلا إضافي" : "Add Extra Hala Sauce"}
                      </span>
                      <span className="text-[11px] font-semibold text-[#9A6F00]">
                        +2 {COPY.menu.sar[lang]}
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
              </div>

              <div className="border-t border-[#EEEEEE] bg-white p-5">
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(customizing, {
                      selectedOptions: flatSelectedOptions,
                      extraSauce,
                    });
                    setCustomizing(null);
                  }}
                  className="flex w-full items-center justify-center gap-2 bg-[#FDBE13] py-3.5 text-xs font-black uppercase tracking-wider text-[#111111] transition hover:bg-[#e5aa09]"
                >
                  <span>{COPY.menu.addToTray[lang]}</span>
                  <span>•</span>
                  <span>
                    {customTotal} {COPY.menu.sar[lang]}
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
