import Image from "next/image";
import { BRAND_ASSETS, COPY, type Lang } from "@/data/halaburger";

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer id="footer" className="border-t-[3px] border-[#FDBE13] bg-[#111111] text-[#666666]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-5 px-5 py-9 text-center md:flex-row md:text-start lg:px-16">
        <a href={BRAND_ASSETS.websiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
          <div className="flex h-[44px] w-[44px] items-center justify-center overflow-hidden rounded-lg bg-[#FDBE13] p-1">
            <Image
              src={BRAND_ASSETS.logoUrl}
              alt={COPY.brand.name[lang]}
              width={40}
              height={40}
              className="h-full w-full object-contain"
            />
          </div>
          <span className="text-sm font-black uppercase tracking-wider text-white">
            {COPY.brand.name[lang]}
          </span>
        </a>

        <p className="text-[13px] text-[#777777]">{COPY.footer.rights[lang]}</p>

        <div className="flex flex-wrap items-center justify-center gap-6 text-[13px]">
          <a
            href={BRAND_ASSETS.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#999999] transition hover:text-[#FDBE13]"
          >
            halaburger.com
          </a>
          <a
            href={BRAND_ASSETS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#999999] transition hover:text-[#FDBE13]"
          >
            WhatsApp ({BRAND_ASSETS.whatsappDisplay})
          </a>
          <a
            href={BRAND_ASSETS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#999999] transition hover:text-[#FDBE13]"
          >
            Instagram
          </a>
          <a
            href={BRAND_ASSETS.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#999999] transition hover:text-[#FDBE13]"
          >
            X
          </a>
          <a
            href={BRAND_ASSETS.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#999999] transition hover:text-[#FDBE13]"
          >
            TikTok
          </a>
        </div>
      </div>
    </footer>
  );
}
