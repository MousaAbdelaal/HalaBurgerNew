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
  title: "Hala Burger | هلا برجر — Black Angus Smash & Crispy Burgers",
  description:
    "Saudi craft burger chain in Riyadh since 2015 — Black Angus smash burgers, Nashville crispy chicken, flat burgers, party boxes, and 15% cashback at www.halaburger.com.",
  icons: {
    icon: "https://images.taker.io/halaburger/1722089863_i5q2Vx.png",
  },
  openGraph: {
    title: "Hala Burger | هلا برجر",
    description:
      "Black Angus smash burgers, Nashville crispy chicken & 15% cashback in Riyadh — www.halaburger.com",
    url: "https://www.halaburger.com",
    images: ["https://images.taker.io/halaburger/1722090064_DixLCr.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${jakartaSans.variable} ${cairoArabic.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#FFFCF2] text-[#111111] selection:bg-[#FDBE13] selection:text-[#111111]">
        {children}
      </body>
    </html>
  );
}
