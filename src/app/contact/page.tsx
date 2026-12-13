"use client";

import { ContactSection } from "@/components/ContactSection";
import { useSite } from "@/components/SiteProvider";

export default function ContactPage() {
  const { lang } = useSite();
  return <ContactSection lang={lang} />;
}
