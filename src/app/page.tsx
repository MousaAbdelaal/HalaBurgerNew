"use client";

import { useEffect } from "react";
import { HeroSection } from "@/components/HeroSection";
import { SharingAndStorySection } from "@/components/SharingAndStorySection";
import { useSite } from "@/components/SiteProvider";

export default function HomePage() {
  const { lang, items, branches, dataSource } = useSite();

  useEffect(() => {
    if (window.location.hash === "#about") {
      requestAnimationFrame(() => {
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }, []);

  return (
    <>
      <HeroSection
        lang={lang}
        items={items}
        branches={branches}
        dataSource={dataSource}
      />
      <SharingAndStorySection lang={lang} items={items} />
    </>
  );
}
