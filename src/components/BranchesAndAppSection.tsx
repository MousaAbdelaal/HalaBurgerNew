"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Car, Clock, MapPin, Search, Smartphone } from "lucide-react";
import { BRAND_ASSETS, BRANCHES, COPY, type Branch, type Lang } from "@/data/burgerizzr";
import { Reveal } from "./MotionPrimitives";

interface BranchesAndAppSectionProps {
  lang: Lang;
  selectedBranchId: string;
  onSelectPickupBranch: (branch: Branch) => void;
}

export function BranchesAndAppSection({
  lang,
  selectedBranchId,
  onSelectPickupBranch,
}: BranchesAndAppSectionProps) {
  const [cityFilter, setCityFilter] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filteredBranches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BRANCHES.filter((b) => {
      const cityMatch = cityFilter === "all" || b.cityKey === cityFilter;
      const textMatch =
        !q ||
        b.name.ar.toLowerCase().includes(q) ||
        b.name.en.toLowerCase().includes(q) ||
        b.address.ar.toLowerCase().includes(q) ||
        b.address.en.toLowerCase().includes(q);
      return cityMatch && textMatch;
    });
  }, [cityFilter, query]);

  return (
    <>
      <section id="branches" className="bg-[#FFFCF2] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#CE0E2D] px-3.5 py-1 text-[11px] font-black uppercase tracking-[1.5px] text-white">
                {COPY.branches.eyebrow[lang]}
              </span>
              <h2 className="mt-3 text-4xl font-black uppercase leading-tight text-[#111111] sm:text-5xl">
                {COPY.branches.heading[lang]}
              </h2>
            </div>

            <div className="relative w-full max-w-sm">
              <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={COPY.branches.searchPlaceholder[lang]}
                className="w-full rounded-full border border-[#E2E2E2] bg-white py-3 pe-4 ps-11 text-sm text-[#111111] shadow-sm outline-none transition focus:border-[#CE0E2D]"
              />
            </div>
          </Reveal>

          <div className="mt-7 flex gap-2 overflow-x-auto pb-2">
            {COPY.branches.cities.map((c) => {
              const active = cityFilter === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCityFilter(c.id)}
                  className={`relative whitespace-nowrap rounded-full px-5 py-2 text-xs font-black uppercase tracking-wider transition ${
                    active ? "text-white" : "bg-white text-[#555555] ring-1 ring-[#EAEAEA] hover:text-[#111111]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="branch-city-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#CE0E2D] shadow-md shadow-[#CE0E2D]/25"
                    />
                  )}
                  <span className="relative z-10">{c.label[lang]}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredBranches.map((branch) => {
              const isSelected = branch.id === selectedBranchId;
              return (
                <motion.div
                  layout
                  whileHover={{ y: -4 }}
                  key={branch.id}
                  className={`flex flex-col justify-between rounded-3xl bg-white p-6 shadow-sm transition ${
                    isSelected
                      ? "ring-2 ring-[#CE0E2D] shadow-lg"
                      : "ring-1 ring-[#EAEAEA] hover:shadow-md"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#CE0E2D]/10 px-3 py-1 text-[11px] font-black uppercase text-[#CE0E2D]">
                        <MapPin className="h-3 w-3" />
                        <span>{branch.city[lang]}</span>
                      </span>
                      <span className="text-xs font-bold text-[#777777]">{branch.distanceKm}</span>
                    </div>

                    <h3 className="mt-3 text-lg font-extrabold text-[#111111]">
                      {branch.name[lang]}
                    </h3>
                    <p className="mt-1 text-xs text-[#666666]">{branch.address[lang]}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FAFAFA] px-3 py-1 text-[11px] font-semibold text-[#555555]">
                        <Clock className="h-3 w-3" />
                        <span>{branch.hours[lang]}</span>
                      </span>
                      {branch.driveThru && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                          <Car className="h-3 w-3" />
                          <span>{COPY.branches.driveThru[lang]}</span>
                        </span>
                      )}
                      {branch.open24h && (
                        <span className="rounded-full bg-[#111111] px-3 py-1 text-[11px] font-bold text-white">
                          {COPY.branches.open24h[lang]}
                        </span>
                      )}
                    </div>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={() => onSelectPickupBranch(branch)}
                    className={`mt-5 w-full rounded-full py-3 text-xs font-black uppercase tracking-wider transition ${
                      isSelected
                        ? "bg-[#CE0E2D] text-white shadow-md shadow-[#CE0E2D]/25"
                        : "bg-[#111111] text-white hover:bg-[#CE0E2D]"
                    }`}
                  >
                    {COPY.branches.orderPickup[lang]}
                  </motion.button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="app" className="relative overflow-hidden bg-[#111111] py-16 text-white sm:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 start-10 h-96 w-96 rounded-full bg-[#CE0E2D]/20 blur-[140px]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-7">
            <span className="inline-block rounded-full bg-[#CE0E2D] px-3.5 py-1 text-[11px] font-black uppercase tracking-[1.5px] text-white">
              {COPY.appSection.eyebrow[lang]}
            </span>

            <h2 className="mt-4 text-4xl font-black uppercase leading-tight sm:text-5xl">
              {COPY.appSection.heading[lang]}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              {COPY.appSection.body[lang]}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <motion.a
                whileHover={{ scale: 1.03 }}
                href={BRAND_ASSETS.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-white/5 px-5 py-3 text-white backdrop-blur transition hover:border-[#CE0E2D] hover:bg-[#CE0E2D]"
              >
                <Smartphone className="h-5 w-5" />
                <div className="leading-tight">
                  <span className="block text-[10px] text-zinc-300">Download on the</span>
                  <span className="text-sm font-black">App Store</span>
                </div>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03 }}
                href={BRAND_ASSETS.googlePlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-white/5 px-5 py-3 text-white backdrop-blur transition hover:border-[#CE0E2D] hover:bg-[#CE0E2D]"
              >
                <Smartphone className="h-5 w-5" />
                <div className="leading-tight">
                  <span className="block text-[10px] text-zinc-300">Get it on</span>
                  <span className="text-sm font-black">Google Play</span>
                </div>
              </motion.a>
            </div>

            <div className="mt-8 border-t border-white/10 pt-5">
              <span className="block text-xs font-bold uppercase tracking-wider text-zinc-400">
                {COPY.appSection.alsoOn[lang]}
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {["HungerStation", "The Chefz", "ToYou"].map((partner) => (
                  <span
                    key={partner}
                    className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold text-white"
                  >
                    {partner}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-5">
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="mx-auto max-w-xs rounded-[2.5rem] border-[6px] border-zinc-800 bg-[#1B1B1B] p-4 text-white shadow-2xl"
            >
              <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-zinc-700" />
              <div className="rounded-3xl bg-gradient-to-br from-[#CE0E2D] to-[#9E0921] p-5 shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-white/90">
                    {lang === "ar" ? "نادي برغرايززر" : "Burgerizzr App"}
                  </span>
                  <span className="rounded-full bg-[#111111] px-2.5 py-0.5 text-[10px] font-black text-white">
                    FRESH
                  </span>
                </div>
                <div className="mt-3 text-3xl font-black text-white">1,450 pts</div>
                <p className="mt-1 text-[11px] text-white/85">
                  {lang === "ar"
                    ? "باقي ٥٠ نقطة على وجبة دبل دبل مجانية"
                    : "50 pts away from a free Classic Beef Meal"}
                </p>
              </div>

              <div className="mt-3 rounded-2xl border border-white/10 bg-[#141414] p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">
                    {lang === "ar" ? "استلام سريع من الفرع" : "Ready for Pickup"}
                  </span>
                  <span className="font-black text-[#CE0E2D]">~8 min</span>
                </div>
                <p className="mt-1 text-[11px] text-zinc-400">
                  {lang === "ar"
                    ? "خدمة السيارات • فرع السليمانية"
                    : "Drive-Thru • Al-Sulaimaniyah"}
                </p>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
