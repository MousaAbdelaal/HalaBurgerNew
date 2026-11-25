"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Car, Clock, ExternalLink, MapPin, Phone, Search, Smartphone } from "lucide-react";
import { BRAND_ASSETS, COPY, type Branch, type Lang } from "@/data/halaburger";
import { Reveal } from "./MotionPrimitives";

interface BranchesAndAppSectionProps {
  lang: Lang;
  branches: Branch[];
  selectedBranchId: string;
  onSelectPickupBranch: (branch: Branch) => void;
}

export function BranchesAndAppSection({
  lang,
  branches,
  selectedBranchId,
  onSelectPickupBranch,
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
      <section id="branches" className="border-t border-[#EEEEEE] bg-[#FAFAFA] py-20 lg:py-[88px]">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-16">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2.5 text-xs font-extrabold uppercase tracking-[3px] text-[#9A6F00]">
                {COPY.branches.eyebrow[lang]}
              </div>
              <h2 className="text-4xl font-black uppercase leading-none text-[#111111] sm:text-[52px]">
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
                  className={`border px-5 py-2 text-xs font-bold uppercase tracking-[0.8px] transition ${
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

          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredBranches.map((branch) => {
              const isSelected = branch.id === selectedBranchId;
              const mapsUrl =
                branch.latitude && branch.longitude
                  ? `https://maps.google.com/?q=${branch.latitude},${branch.longitude}`
                  : undefined;

              return (
                <div
                  key={branch.id}
                  className={`flex flex-col justify-between border bg-white p-6 transition ${
                    isSelected
                      ? "border-[#FDBE13] ring-1 ring-[#FDBE13]"
                      : "border-[#EEEEEE] hover:border-[#FDBE13]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 bg-[#FFF6D6] px-2.5 py-1 text-[10px] font-black uppercase tracking-[1px] text-[#9A6F00]">
                        <MapPin className="h-3 w-3" />
                        <span>{branch.zone[lang]}</span>
                      </span>
                      <span
                        className={`px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${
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

                    <h3 className="mt-3 text-lg font-extrabold uppercase text-[#111111]">
                      {branch.name[lang]}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#666666]">
                      {branch.address[lang]}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 bg-[#FAFAFA] px-3 py-1 text-[11px] font-semibold text-[#555555]">
                        <Clock className="h-3 w-3" />
                        <span>{branch.hours[lang]}</span>
                      </span>
                      {branch.curbside && (
                        <span className="inline-flex items-center gap-1 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                          <Car className="h-3 w-3" />
                          <span>{COPY.branches.curbside[lang]}</span>
                        </span>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-4 text-[11px] font-semibold text-[#666666]">
                      <span>
                        {lang === "ar"
                          ? `التوصيل: ${branch.deliveryFee} ر.س • الحد الأدنى: ${branch.minOrder} ر.س`
                          : `Delivery: ${branch.deliveryFee} SAR · Min: ${branch.minOrder} SAR`}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-bold">
                      {branch.phone && (
                        <a
                          href={`tel:${branch.phone}`}
                          className="inline-flex items-center gap-1 text-[#111111] hover:text-[#9A6F00]"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#9A6F00]" />
                          <span>{branch.phone}</span>
                        </a>
                      )}
                      {mapsUrl && (
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#9A6F00] hover:text-[#111111]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>{COPY.branches.directions[lang]}</span>
                        </a>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPickupBranch(branch)}
                    className={`mt-5 w-full py-3 text-xs font-black uppercase tracking-wider transition ${
                      isSelected
                        ? "bg-[#FDBE13] text-[#111111]"
                        : "bg-[#111111] text-white hover:bg-[#FDBE13] hover:text-[#111111]"
                    }`}
                  >
                    {isSelected
                      ? COPY.branches.selectedPickup[lang]
                      : COPY.branches.orderPickup[lang]}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="app" className="bg-[#111111] py-20 text-white">
        <div className="mx-auto grid max-w-[1440px] items-center gap-[60px] px-5 lg:grid-cols-2 lg:px-16">
          <Reveal>
            <div className="mb-3.5 text-xs font-extrabold uppercase tracking-[3px] text-[#FDBE13]">
              {COPY.appSection.eyebrow[lang]}
            </div>

            <h2 className="mb-5 text-4xl font-black uppercase leading-[1.05] text-white sm:text-[52px]">
              {COPY.appSection.heading[lang]}
            </h2>
            <p className="mb-9 max-w-xl text-[15px] leading-[1.8] text-[#999999]">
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
              <span className="block text-xs font-bold uppercase tracking-wider text-zinc-400">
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
                  <span className="text-[11px] font-black uppercase tracking-wider text-[#111111]/90">
                    {lang === "ar" ? "محفظة هلا برجر" : "Hala Burger Wallet"}
                  </span>
                  <span className="bg-[#111111] px-2.5 py-0.5 text-[10px] font-black text-[#FDBE13]">
                    15% BACK
                  </span>
                </div>
                <div className="mt-3 text-3xl font-black text-[#111111]">43.50 SAR</div>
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
                  <span className="font-black text-[#FDBE13]">~20 min</span>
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
    </>
  );
}
