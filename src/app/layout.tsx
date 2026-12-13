import type { Metadata } from "next";
import { Cairo, Plus_Jakarta_Sans } from "next/font/google";
import { SiteProvider } from "@/components/SiteProvider";
import { fetchTakerBranchesAndMenu } from "@/lib/taker";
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
  title: "هلا برجر | Hala Burger — سماش بلاك أنجوس ودجاج كريسبي في الرياض",
  description:
    "هلا برجر في الرياض منذ ٢٠١٥ — برجر سماش بلاك أنجوس، دجاج ناشفيل كريسبي، فروعنا في الرياض، وكاش باك ١٥٪ عبر www.halaburger.com.",
  icons: {
    icon: "https://images.taker.io/halaburger/1722089863_i5q2Vx.png",
  },
  openGraph: {
    title: "هلا برجر | Hala Burger",
    description:
      "برجر سماش بلاك أنجوس ودجاج كريسبي في الرياض — www.halaburger.com",
    url: "https://www.halaburger.com",
    images: ["https://images.taker.io/halaburger/1722090064_DixLCr.png"],
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const initialData = await fetchTakerBranchesAndMenu(27, "p");

  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${jakartaSans.variable} ${cairoArabic.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#FFFCF2] text-[#111111] selection:bg-[#FDBE13] selection:text-[#111111]">
        <SiteProvider initialData={initialData}>{children}</SiteProvider>
      </body>
    </html>
  );
}
