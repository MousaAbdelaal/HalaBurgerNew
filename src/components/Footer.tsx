import Image from "next/image";
import { Mail, MessageCircle } from "lucide-react";
import { BRAND_ASSETS, COPY, type Lang } from "@/data/halaburger";

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer
      id="footer"
      className="border-t-[3px] border-[#FDBE13] bg-[#0B0B0B] py-14 text-[#999999]"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <div className="flex h-[44px] w-[44px] items-center justify-center overflow-hidden rounded-xl bg-[#FDBE13] p-1">
              <Image
                src={BRAND_ASSETS.logoUrl}
                alt={COPY.brand.name[lang]}
                width={40}
                height={40}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="text-lg font-black text-white">{COPY.brand.name[lang]}</div>
              <div className="text-[11px] font-bold tracking-wider text-[#FDBE13]">
                {COPY.brand.tagline[lang]}
              </div>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#888888]">
            {COPY.footer.corporateDesc[lang]}
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-zinc-300">
            <a
              href={BRAND_ASSETS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#FDBE13]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#FDBE13]" />
              <span>WhatsApp: {BRAND_ASSETS.whatsappDisplay}</span>
            </a>
            <a
              href={`mailto:${BRAND_ASSETS.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#FDBE13]"
            >
              <Mail className="h-3.5 w-3.5 text-[#FDBE13]" />
              <span>{BRAND_ASSETS.email}</span>
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-white">
            {COPY.footer.consumerTitle[lang]}
          </h3>
          <ul className="mt-4 space-y-2.5 text-xs">
            <li>
              <a href="#menu" className="hover:text-[#FDBE13]">
                {COPY.nav.menu[lang]}
              </a>
            </li>
            <li>
              <a href="#boxes" className="hover:text-[#FDBE13]">
                {COPY.nav.boxes[lang]}
              </a>
            </li>
            <li>
              <a href="#branches" className="hover:text-[#FDBE13]">
                {COPY.nav.branches[lang]}
              </a>
            </li>
            <li>
              <a href="#app" className="hover:text-[#FDBE13]">
                {lang === "ar" ? "تطبيق الجوال" : "Mobile App"}
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-white">
            {COPY.footer.corporateTitle[lang]}
          </h3>
          <ul className="mt-4 space-y-2.5 text-xs">
            {COPY.footer.officialLinks.map((link) => {
              const isExternal = link.href.startsWith("http");
              return (
                <li key={link.en}>
                  <a
                    href={link.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="hover:text-[#FDBE13]"
                  >
                    {link[lang]}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-white/10 px-4 pt-6 text-[11px] text-[#666666] sm:flex-row sm:px-6 lg:px-8">
        <span>{COPY.footer.rights[lang]}</span>
        <div className="flex items-center gap-4">
          <a
            href={BRAND_ASSETS.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FDBE13]"
          >
            X (@halaburger)
          </a>
          <a
            href={BRAND_ASSETS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FDBE13]"
          >
            Instagram (@halaburger)
          </a>
          <a
            href={BRAND_ASSETS.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FDBE13]"
          >
            TikTok (@halaburgersa)
          </a>
        </div>
      </div>
    </footer>
  );
}
