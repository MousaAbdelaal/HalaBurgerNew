"use client";

import { useEffect } from "react";
import { BRAND_ASSETS } from "@/data/halaburger";

export default function AdminRedirectPage() {
  const target = `${BRAND_ASSETS.takerStoreUrl}/admin`;

  useEffect(() => {
    window.location.replace(target);
  }, [target]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#111111] px-5 text-center text-white">
      <meta httpEquiv="refresh" content={`0;url=${target}`} />
      <h1 className="text-2xl font-black uppercase tracking-wider text-[#FDBE13]">
        Hala Burger Admin Portal
      </h1>
      <p className="mt-2 text-sm text-zinc-300">
        Redirecting to the Taker.io Merchant Portal...
      </p>
      <a
        href={target}
        className="mt-6 bg-[#FDBE13] px-6 py-3 text-xs font-black uppercase tracking-wider text-[#111111]"
      >
        Open Taker Portal
      </a>
    </main>
  );
}
