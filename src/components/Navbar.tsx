"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, Menu, ShoppingBag, X } from "lucide-react";
import { BRAND_ASSETS, COPY, type Lang } from "@/data/burgerizzr";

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
    { href: "#executive", label: COPY.nav.executive[lang] },
    { href: "#branches", label: COPY.nav.branches[lang] },
    { href: "#app", label: COPY.nav.app[lang] },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#111111]/90 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="group flex items-center gap-3">
          <motion.div whileHover={{ rotate: -6, scale: 1.06 }} transition={{ type: "spring", stiffness: 320 }}>
            <Image
              src={BRAND_ASSETS.logoUrl}
              alt={COPY.brand.name[lang]}
              width={46}
              height={46}
              className="h-[46px] w-[46px] object-contain drop-shadow-md"
              priority
            />
          </motion.div>
          <div className="leading-tight">
            <span className="block text-base font-black tracking-wide text-white">
              {COPY.brand.name[lang]}
            </span>
            <span className="block text-[10px] font-bold tracking-wider text-[#CE0E2D]">
              {COPY.brand.tagline[lang]}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-xs font-extrabold uppercase tracking-[1px] text-zinc-300 transition-colors hover:text-white"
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
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-black tracking-wider text-white transition hover:border-[#CE0E2D] hover:bg-[#CE0E2D]/15"
          >
            <Globe className="h-3.5 w-3.5 text-[#CE0E2D]" />
            <span>{lang === "ar" ? "EN" : "العربية"}</span>
          </button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            whileHover={{ scale: 1.03 }}
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#CE0E2D] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-lg shadow-[#CE0E2D]/30 transition hover:bg-[#b50c27]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">{COPY.nav.orderNow[lang]}</span>
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-black text-[#CE0E2D]"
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
                  className="rounded-xl px-3 py-2.5 text-xs font-black uppercase tracking-wider text-zinc-200 hover:bg-white/5 hover:text-[#CE0E2D]"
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
