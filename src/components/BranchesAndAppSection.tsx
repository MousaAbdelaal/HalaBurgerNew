"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Car, Clock, ExternalLink, MapPin, Phone, Search, Smartphone } from "lucide-react";
import {
  BRAND_ASSETS,
  buildGoogleMapsUrl,
  COPY,
  type Branch,
  type Lang,
} from "@/data/halaburger";
import { Reveal } from "./MotionPrimitives";

interface BranchesAndAppSectionProps {
  lang: Lang;
  branches: Branch[];
  selectedBranchId: string;
  onSelectPickupBranch: (branch: Branch) => void;
  showAppSection?: boolean;
}

export function BranchesAndAppSection({
  lang,
  branches,
  selectedBranchId,
  onSelectPickupBranch,
  showAppSection = true,
}: BranchesAndAppSectionProps) {
  const [zoneFilter, setZoneFilter] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filteredBranches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return branches.filter((b) => {
      const zoneMatch = zoneFilter === "all" || b.zoneKey === zoneFilter;
      const textMatch =
        !q ||
        b.name.ar.toLowerCase().includes(q) ||
        b.name.en.toLowerCase().includes(q) ||
        b.address.ar.toLowerCase().includes(q) ||
        b.address.en.toLowerCase().includes(q);
      return zoneMatch && textMatch;
    });
  }, [branches, zoneFilter, query]);

  return (
    <>
      <section id="branches" className="bg-[#FFFCF2] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2.5 text-xs font-extrabold uppercase tracking-[2.5px] text-[#9A6F00]">
                {COPY.branches.eyebrow[lang]}
              </div>
              <h1 className="text-4xl font-black uppercase leading-tight text-[#111111] sm:text-[52px]">
                {COPY.branches.heading[lang]}
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-[#666666] sm:text-base">
                {COPY.branches.subheading[lang]}
              </p>
            </div>

            <div className="relative w-full max-w-sm">
              <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={COPY.branches.searchPlaceholder[lang]}
                className="w-full border border-[#DDDDDD] bg-white py-3 pe-4 ps-11 text-sm text-[#111111] outline-none transition focus:border-[#FDBE13]"
              />
            </div>
          </Reveal>

          <div className="mt-7 flex flex-wrap gap-2 border-b border-[#EEEEEE] pb-6">
            {COPY.branches.zones.map((z) => {
              const active = zoneFilter === z.id;
              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setZoneFilter(z.id)}
                  className={`border px-5 py-2 text-xs font-bold transition ${
                    active
                      ? "border-[#FDBE13] bg-[#FDBE13] text-[#111111]"
                      : "border-[#DDDDDD] bg-white text-[#555555] hover:border-[#FDBE13] hover:text-[#111111]"
                  }`}
                >
                  {z.label[lang]}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredBranches.map((branch) => {
              const isSelected = branch.id === selectedBranchId;
              const mapsUrl = buildGoogleMapsUrl(branch);
              const cleanPhone = (branch.phone ?? "").replace(/[\[\]]/g, "").trim();
              const isCallable = /^\+?\d[\d\s-]{6,}$/.test(cleanPhone);

              return (
                <article
                  key={branch.id}
                  className={`flex flex-col justify-between border bg-white p-6 transition ${
                    isSelected
                      ? "border-[#FDBE13] ring-1 ring-[#FDBE13]"
                      : "border-[#EEEEEE] hover:border-[#FDBE13]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 bg-[#FFF6D6] px-2.5 py-1 text-[10px] font-black text-[#9A6F00]">
                        <MapPin className="h-3 w-3" />
                        <span>{branch.zone[lang]}</span>
                      </span>
                      <span
                        className={`px-2.5 py-1 text-[10px] font-black ${
                          branch.workingNow
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-zinc-100 text-zinc-600"
                        }`}
                      >
                        {branch.workingNow
                          ? COPY.branches.openNow[lang]
                          : COPY.branches.closedNow[lang]}
                      </span>
                    </div>

                    <h2 className="mt-3 text-xl font-extrabold text-[#111111]">
                      {branch.name[lang]}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#555555]">
                      {branch.address[lang]}
                    </p>

                    <div className="mt-4 space-y-2 border-t border-[#F4F4F4] pt-3 text-xs text-[#444444]">
                      <div className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-[#9A6F00]" />
                        <span className="font-bold">{COPY.branches.hoursLabel[lang]}</span>
                        <span>{branch.hours[lang]}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 shrink-0 text-[#9A6F00]" />
                        <span className="font-bold">{COPY.branches.phoneLabel[lang]}</span>
                        {isCallable ? (
                          <a
                            href={`tel:${cleanPhone.replace(/\s+/g, "")}`}
                            dir="ltr"
                            className="font-bold text-[#111111] hover:text-[#9A6F00]"
                          >
                            {cleanPhone}
                          </a>
                        ) : (
                          <span className="text-[#777777]">
                            {branch.phone || "[رقم هاتف الفرع - يضاف لاحقاً]"}
                          </span>
                        )}
                      </div>

                      {branch.curbside && (
                        <div className="inline-flex items-center gap-1 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                          <Car className="h-3 w-3" />
                          <span>{COPY.branches.curbside[lang]}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 bg-[#FDBE13] px-3 py-3 text-xs font-black text-[#111111] transition hover:bg-[#e5aa09]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>{COPY.branches.directions[lang]}</span>
                    </a>

                    <Link
                      href="/menu"
                      onClick={() => onSelectPickupBranch(branch)}
                      className={`inline-flex items-center justify-center px-3 py-3 text-center text-xs font-black transition ${
                        isSelected
                          ? "border border-[#111111] bg-[#111111] text-[#FDBE13]"
                          : "bg-[#111111] text-white hover:bg-[#333333]"
                      }`}
                    >
                      {isSelected
                        ? COPY.branches.selectedPickup[lang]
                        : COPY.branches.orderPickup[lang]}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {showAppSection && (
        <section id="app" className="bg-[#111111] py-16 text-white sm:py-20">
          <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-16">
            <Reveal>
              <div className="mb-3.5 text-xs font-extrabold uppercase tracking-[2.5px] text-[#FDBE13]">
                {COPY.appSection.eyebrow[lang]}
              </div>

              <h2 className="mb-5 text-3xl font-black leading-[1.1] text-white sm:text-[52px]">
                {COPY.appSection.heading[lang]}
              </h2>
              <p className="mb-8 max-w-xl text-[15px] leading-[1.85] text-[#AAAAAA]">
                {COPY.appSection.body[lang]}
              </p>

              <div className="flex flex-wrap gap-4">
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  href={BRAND_ASSETS.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-white transition hover:border-[#FDBE13] hover:bg-[#FDBE13] hover:text-[#111111]"
                >
                  <Smartphone className="h-5 w-5" />
                  <div className="leading-tight">
                    <span className="block text-[10px] opacity-80">Download on the</span>
                    <span className="text-sm font-black">App Store</span>
                  </div>
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  href={BRAND_ASSETS.googlePlayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-white transition hover:border-[#FDBE13] hover:bg-[#FDBE13] hover:text-[#111111]"
                >
                  <Smartphone className="h-5 w-5" />
                  <div className="leading-tight">
                    <span className="block text-[10px] opacity-80">Get it on</span>
                    <span className="text-sm font-black">Google Play</span>
                  </div>
                </motion.a>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <span className="block text-xs font-bold text-zinc-400">
                  {COPY.appSection.alsoOn[lang]}
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {["HungerStation", "The Chefz", "Ninja", "Keeta"].map((partner) => (
                    <span
                      key={partner}
                      className="border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold text-white"
                    >
                      {partner}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="flex justify-center">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                className="w-full max-w-[360px] rounded-[2.25rem] border-[6px] border-zinc-800 bg-[#1B1B1B] p-4 text-white shadow-2xl"
              >
                <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-zinc-700" />
                <div className="rounded-2xl bg-gradient-to-br from-[#FDBE13] to-[#E5A300] p-5 text-[#111111] shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black text-[#111111]/90">
                      {lang === "ar" ? "محفظة هلا برجر" : "Hala Burger Wallet"}
                    </span>
                    <span className="bg-[#111111] px-2.5 py-0.5 text-[10px] font-black text-[#FDBE13]">
                      15% BACK
                    </span>
                  </div>
                  <div className="mt-3 text-3xl font-black text-[#111111]" dir="ltr">
                    43.50 SAR
                  </div>
                  <p className="mt-1 text-[11px] font-bold text-[#111111]/85">
                    {lang === "ar"
                      ? "رصيد كاش باك جاهز لطلبك القادم عبر halaburger.com"
                      : "Cashback balance ready for your next Hala Smash order"}
                  </p>
                </div>

                <div className="mt-3 rounded-xl border border-white/10 bg-[#141414] p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">
                      {lang === "ar" ? "استلام بالسيارة" : "Curbside Pickup"}
                    </span>
                    <span className="font-black text-[#FDBE13]" dir="ltr">
                      ~20 min
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-zinc-400">
                    {lang === "ar"
                      ? "متوفر في جميع فروع الرياض"
                      : "Available across all 10 Riyadh branches"}
                  </p>
                </div>
              </motion.div>
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}
