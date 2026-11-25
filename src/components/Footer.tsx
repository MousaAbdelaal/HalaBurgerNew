import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { BRAND_ASSETS, COPY, type Lang } from "@/data/burgerizzr";

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer
      id="footer"
      className="border-t-[3px] border-[#CE0E2D] bg-[#0B0B0B] py-14 text-[#999999]"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <Image
              src={BRAND_ASSETS.logoUrl}
              alt={COPY.brand.name[lang]}
              width={44}
              height={44}
              className="h-[44px] w-[44px] object-contain"
            />
            <div>
              <div className="text-lg font-black text-white">{COPY.brand.name[lang]}</div>
              <div className="text-[11px] font-bold tracking-wider text-[#CE0E2D]">
                {COPY.brand.tagline[lang]}
              </div>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#888888]">
            {COPY.footer.corporateDesc[lang]}
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-zinc-300">
            <a href={`tel:${BRAND_ASSETS.phone}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Phone className="h-3.5 w-3.5 text-[#CE0E2D]" />
              <span>{BRAND_ASSETS.phone}</span>
            </a>
            <a
              href={`mailto:${BRAND_ASSETS.emailGeneral}`}
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#CE0E2D]" />
              <span>{BRAND_ASSETS.emailGeneral}</span>
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-white">
            {COPY.footer.consumerTitle[lang]}
          </h3>
          <ul className="mt-4 space-y-2.5 text-xs">
            <li>
              <a href="#menu" className="hover:text-white">
                {COPY.nav.menu[lang]}
              </a>
            </li>
            <li>
              <a href="#boxes" className="hover:text-white">
                {COPY.nav.boxes[lang]}
              </a>
            </li>
            <li>
              <a href="#branches" className="hover:text-white">
                {COPY.nav.branches[lang]}
              </a>
            </li>
            <li>
              <a href="#app" className="hover:text-white">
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
            {COPY.footer.investorLinks.map((link) => (
              <li key={link.en}>
                <a href="#executive" className="hover:text-white">
                  {link[lang]}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${BRAND_ASSETS.emailInvestors}`}
                className="text-[#CE0E2D] hover:underline"
              >
                {BRAND_ASSETS.emailInvestors}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-white/10 px-4 pt-6 text-[11px] text-[#666666] sm:flex-row sm:px-6 lg:px-8">
        <span>{COPY.footer.rights[lang]}</span>
        <div className="flex items-center gap-4">
          <a href="https://x.com/burgerizzr" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            X (@burgerizzr)
          </a>
          <a href="https://instagram.com/burgerizzr" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            Instagram
          </a>
          <a
            href="https://www.linkedin.com/company/burgerizzr-company"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
