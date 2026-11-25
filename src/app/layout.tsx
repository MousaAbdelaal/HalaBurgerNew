import type { Metadata } from "next";
import { Cairo, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const cairoArabic = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "900"],
});

export const metadata: Metadata = {
  title: "Burgerizzr | برغرايززر — Fresh Matters | الفريش يفرق",
  description:
    "Saudi Arabia's leading fresh burger chain since 2009 — 120+ branches across 25 cities. Shatirah House Restaurant Co. (Tadawul: 6016).",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${jakartaSans.variable} ${cairoArabic.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#FFFCF2] text-[#111111] selection:bg-[#CE0E2D] selection:text-white">
        {children}
      </body>
    </html>
  );
}
