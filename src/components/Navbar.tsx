"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { BRAND_ASSETS, COPY, type Lang } from "@/data/halaburger";

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  cartCount: number;
  onOpenCart: () => void;
}

function normalizePath(path: string | null): string {
  if (!path) return "/";
  const trimmed = path.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function Navbar({ lang, onToggleLang, cartCount, onOpenCart }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const pathname = normalizePath(usePathname());

  useEffect(() => {
    const syncHash = () => {
      setActiveHash(window.location.hash || "");
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  const navItems = [
    {
      key: "home",
      href: "/",
      label: COPY.nav.home[lang],
      isActive: pathname === "/" && activeHash !== "#about",
    },
    {
      key: "about",
      href: "/#about",
      label: COPY.nav.about[lang],
      isActive: pathname === "/" && activeHash === "#about",
    },
    {
      key: "menu",
      href: "/menu",
      label: COPY.nav.menu[lang],
      isActive: pathname === "/menu",
    },
    {
      key: "branches",
      href: "/branches",
      label: COPY.nav.branches[lang],
      isActive: pathname === "/branches",
    },
    {
      key: "contact",
      href: "/contact",
      label: COPY.nav.contact[lang],
      isActive: pathname === "/contact",
    },
  ];

  const handleLinkClick = (key: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    if (key === "about") {
      setActiveHash("#about");
      if (pathname === "/") {
        e.preventDefault();
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState(null, "", "#about");
      }
      return;
    }
    if (key === "home") {
      setActiveHash("");
      if (pathname === "/") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.history.replaceState(null, "", "/");
      }
      return;
    }
    setActiveHash("");
  };

  return (
    <header className="sticky top-0 z-40 h-[76px] border-b border-[#EEEEEE] bg-white/95 text-[#111111] backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-16">
        <Link
          href="/"
          onClick={(e) => handleLinkClick("home", e)}
          className="flex items-center gap-3"
        >
          <div className="flex h-[44px] w-[44px] items-center justify-center overflow-hidden rounded-lg bg-[#FDBE13] p-1">
            <Image
              src={BRAND_ASSETS.logoUrl}
              alt={COPY.brand.name[lang]}
              width={40}
              height={40}
              className="h-full w-full object-contain"
              priority
            />
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-black uppercase tracking-wide text-[#111111]">
              {COPY.brand.name[lang]}
            </span>
            <span className="block text-[10px] font-extrabold tracking-wider text-[#9A6F00]">
              WWW.HALABURGER.COM
            </span>
          </div>
        </Link>

        <nav aria-label={lang === "ar" ? "التنقل الرئيسي" : "Main navigation"} className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              onClick={(e) => handleLinkClick(item.key, e)}
              aria-current={item.isActive ? "page" : undefined}
              className={`border-b-2 pb-1 text-sm font-black transition-colors ${
                item.isActive
                  ? "border-[#FDBE13] text-[#111111]"
                  : "border-transparent text-[#444444] hover:text-[#9A6F00]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === "ar" ? "التبديل إلى الإنجليزية" : "Switch to Arabic"}
            className="border border-[#E2E2E2] bg-white px-3 py-1.5 text-xs font-black text-[#9A6F00] transition hover:border-[#FDBE13] hover:text-[#111111]"
          >
            {lang === "ar" ? "EN" : "العربية"}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 bg-[#FDBE13] px-4 py-2.5 text-xs font-extrabold text-[#111111] transition hover:bg-[#e5aa09] sm:px-5"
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
            className="inline-flex h-10 w-10 items-center justify-center border border-[#EEEEEE] text-[#111111] lg:hidden"
            aria-label={lang === "ar" ? "فتح القائمة" : "Toggle Menu"}
            aria-expanded={mobileOpen}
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
            <nav aria-label={lang === "ar" ? "القائمة للجوال" : "Mobile navigation"} className="flex flex-col">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={(e) => handleLinkClick(item.key, e)}
                  aria-current={item.isActive ? "page" : undefined}
                  className={`border-b border-[#F5F5F5] px-2 py-3 text-sm font-black transition ${
                    item.isActive
                      ? "bg-[#FFF8DF] text-[#111111]"
                      : "text-[#333333] hover:text-[#9A6F00]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
