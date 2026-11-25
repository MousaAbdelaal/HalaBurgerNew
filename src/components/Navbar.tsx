"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, ShoppingBag, X } from "lucide-react";
import { BRAND_ASSETS, COPY, type Lang } from "@/data/halaburger";

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ lang, onToggleLang, cartCount, onOpenCart }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "#", label: lang === "ar" ? "الرئيسية" : "Home", active: true },
    { href: "#menu", label: COPY.nav.menu[lang] },
    { href: "#boxes", label: COPY.nav.boxes[lang] },
    { href: "#quality", label: lang === "ar" ? "الجودة" : "Quality" },
    { href: "#branches", label: COPY.nav.branches[lang] },
    { href: "#app", label: COPY.nav.app[lang] },
  ];

  const storySublinks = [
    { href: "#story", label: lang === "ar" ? "قصتنا منذ ٢٠١٥" : "Our Story (2015)" },
    { href: "#story", label: lang === "ar" ? "كاش باك ١٥٪" : "15% Cashback" },
    { href: "#branches", label: lang === "ar" ? "الاستلام بالسيارة" : "Curbside Pickup" },
    { href: "#footer", label: lang === "ar" ? "تواصل معنا" : "Contact Us" },
  ];

  return (
    <header className="sticky top-0 z-40 h-[76px] border-b border-[#EEEEEE] bg-white/95 text-[#111111] backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 lg:px-16">
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-[46px] w-[46px] items-center justify-center overflow-hidden rounded-lg bg-[#FDBE13] p-1">
            <Image
              src={BRAND_ASSETS.logoUrl}
              alt={COPY.brand.name[lang]}
              width={42}
              height={42}
              className="h-full w-full object-contain"
              priority
            />
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-black uppercase tracking-wider text-[#111111]">
              {COPY.brand.name[lang]}
            </span>
            <span className="block text-[10px] font-extrabold tracking-wider text-[#9A6F00]">
              WWW.HALABURGER.COM
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`border-b-2 pb-1 text-[13px] font-black uppercase tracking-[1px] transition-colors ${
                item.active
                  ? "border-[#FDBE13] text-[#111111]"
                  : "border-transparent text-[#333333] hover:text-[#B88600]"
              }`}
            >
              {item.label}
            </a>
          ))}

          {/* Dropdown matching burgerizzr.com desktop nav pattern */}
          <div className="group relative">
            <a
              href="#story"
              className="inline-flex items-center gap-1 border-b-2 border-transparent pb-1 text-[13px] font-black uppercase tracking-[1px] text-[#333333] transition-colors group-hover:text-[#B88600]"
            >
              <span>{COPY.nav.story[lang]}</span>
              <ChevronDown className="h-3 w-3" />
            </a>
            <div className="invisible absolute start-0 top-full z-50 min-w-[210px] border border-[#EEEEEE] border-t-[3px] border-t-[#FDBE13] bg-white opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100">
              {storySublinks.map((sub) => (
                <a
                  key={sub.label}
                  href={sub.href}
                  className="block border-b border-[#F5F5F5] px-5 py-3 text-[13px] font-semibold text-[#333333] transition hover:bg-[#FAFAFA] hover:text-[#9A6F00]"
                >
                  {sub.label}
                </a>
              ))}
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch language"
            className="border-b-2 border-transparent pb-0.5 text-[13px] font-black uppercase tracking-[1px] text-[#9A6F00] transition hover:border-[#FDBE13] hover:text-[#111111]"
          >
            {lang === "ar" ? "EN" : "العربية"}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 bg-[#FDBE13] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[1.5px] text-[#111111] transition hover:bg-[#e5aa09]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">{COPY.nav.orderNow[lang]}</span>
            {cartCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center bg-[#111111] px-1.5 text-[11px] font-black text-[#FDBE13]">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center text-[#111111] lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-[#EEEEEE] bg-white px-5 py-4 shadow-xl lg:hidden"
          >
            <div className="flex flex-col">
              {[...links, { href: "#story", label: COPY.nav.story[lang] }].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[#F5F5F5] py-3 text-xs font-black uppercase tracking-wider text-[#333333] hover:text-[#9A6F00]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
