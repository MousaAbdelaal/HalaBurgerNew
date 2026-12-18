import type { Metadata } from "next";
import { Baloo_Bhaijaan_2 } from "next/font/google";
import { SiteProvider } from "@/components/SiteProvider";
import { fetchTakerBranchesAndMenu } from "@/lib/taker";
import "./globals.css";

const balooBhaijaan = Baloo_Bhaijaan_2({
  variable: "--font-baloo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "هلا برجر | برجر يهلّي بك",
  description:
    "هلا برجر في الرياض منذ ٢٠١٥ — برجر سماش بلاك أنجوس، دجاج ناشفيل كريسبي، فروعنا في الرياض، وكاش باك ١٥٪ عبر www.halaburger.com.",
  icons: {
    icon: "https://images.taker.io/halaburger/1722089863_i5q2Vx.png",
  },
  openGraph: {
    title: "هلا برجر | برجر يهلّي بك",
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
      className={`${balooBhaijaan.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#FFFCF2] text-[#111111] selection:bg-[#FDBE13] selection:text-[#111111]">
        <SiteProvider initialData={initialData}>{children}</SiteProvider>
      </body>
    </html>
  );
}
