"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, Menu, ShoppingBag, X } from "lucide-react";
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
    { href: "#menu", label: COPY.nav.menu[lang] },
    { href: "#boxes", label: COPY.nav.boxes[lang] },
    { href: "#story", label: COPY.nav.story[lang] },
    { href: "#branches", label: COPY.nav.branches[lang] },
    { href: "#app", label: COPY.nav.app[lang] },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#111111]/95 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="group flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: -6, scale: 1.06 }}
            transition={{ type: "spring", stiffness: 320 }}
            className="flex h-[46px] w-[46px] items-center justify-center overflow-hidden rounded-xl bg-[#FDBE13] p-1 shadow-md"
          >
            <Image
              src={BRAND_ASSETS.logoUrl}
              alt={COPY.brand.name[lang]}
              width={42}
              height={42}
              className="h-full w-full object-contain"
              priority
            />
          </motion.div>
          <div className="leading-tight">
            <span className="block text-base font-black tracking-wide text-white">
              {COPY.brand.name[lang]}
            </span>
            <span className="block text-[10px] font-bold tracking-wider text-[#FDBE13]">
              {COPY.brand.tagline[lang]}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-xs font-extrabold uppercase tracking-[1px] text-zinc-300 transition-colors hover:text-[#FDBE13]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch language"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-black tracking-wider text-white transition hover:border-[#FDBE13] hover:bg-[#FDBE13]/15"
          >
            <Globe className="h-3.5 w-3.5 text-[#FDBE13]" />
            <span>{lang === "ar" ? "EN" : "العربية"}</span>
          </button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            whileHover={{ scale: 1.03 }}
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#FDBE13] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-[#111111] shadow-lg shadow-[#FDBE13]/25 transition hover:bg-[#e5aa09]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">{COPY.nav.orderNow[lang]}</span>
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#111111] px-1.5 text-[11px] font-black text-[#FDBE13]"
              >
                {cartCount}
              </motion.span>
            )}
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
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
            className="overflow-hidden border-t border-white/10 bg-[#181818] px-4 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-xs font-black uppercase tracking-wider text-zinc-200 hover:bg-white/5 hover:text-[#FDBE13]"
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
