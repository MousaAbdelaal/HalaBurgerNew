import Image from "next/image";
import Link from "next/link";
import { BRAND_ASSETS, COPY, type Lang } from "@/data/halaburger";

export function Footer({ lang }: { lang: Lang }) {
  const pageLinks = [
    { href: "/", label: COPY.nav.home[lang] },
    { href: "/#about", label: COPY.nav.about[lang] },
    { href: "/menu", label: COPY.nav.menu[lang] },
    { href: "/branches", label: COPY.nav.branches[lang] },
    { href: "/contact", label: COPY.nav.contact[lang] },
  ];

  return (
    <footer id="footer" className="border-t-[3px] border-[#FDBE13] bg-[#111111] text-[#888888]">
      <div className="mx-auto max-w-[1440px] px-5 py-10 lg:px-16">
        <div className="flex flex-col items-center justify-between gap-6 border-b border-white/10 pb-7 md:flex-row">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-[44px] w-[44px] items-center justify-center overflow-hidden rounded-lg bg-[#FDBE13] p-1">
              <Image
                src={BRAND_ASSETS.logoUrl}
                alt={COPY.brand.name[lang]}
                width={40}
                height={40}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <span className="block text-sm font-black uppercase tracking-wider text-white">
                {COPY.brand.name[lang]}
              </span>
              <span className="block text-[11px] font-bold text-[#FDBE13]">
                {COPY.brand.tagline[lang]}
              </span>
            </div>
          </Link>

          <nav className="flex flex-wrap items-center justify-center gap-5 text-xs font-bold">
            {pageLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-zinc-300 transition hover:text-[#FDBE13]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-center text-[13px] md:flex-row md:text-start">
          <p className="text-[#888888]">{COPY.footer.rights[lang]}</p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href={BRAND_ASSETS.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#AAAAAA] transition hover:text-[#FDBE13]"
            >
              halaburger.com
            </a>
            <a
              href={BRAND_ASSETS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#AAAAAA] transition hover:text-[#FDBE13]"
            >
              {lang === "ar" ? "واتساب" : "WhatsApp"} ({BRAND_ASSETS.whatsappDisplay})
            </a>
            <a
              href={BRAND_ASSETS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#AAAAAA] transition hover:text-[#FDBE13]"
            >
              Instagram
            </a>
            <a
              href={BRAND_ASSETS.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#AAAAAA] transition hover:text-[#FDBE13]"
            >
              X
            </a>
            <a
              href={BRAND_ASSETS.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#AAAAAA] transition hover:text-[#FDBE13]"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
