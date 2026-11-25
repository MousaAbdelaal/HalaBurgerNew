"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { BRANCHES, type Branch, type Lang, type MenuItem } from "@/data/burgerizzr";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { MenuSection } from "./MenuSection";
import { SharingAndStorySection } from "./SharingAndStorySection";
import { BranchesAndAppSection } from "./BranchesAndAppSection";
import { OrderDrawer, type CartEntry } from "./OrderDrawer";
import { Footer } from "./Footer";

export function BurgerizzrExperience() {
  const [lang, setLang] = useState<Lang>("en");
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [fulfillment, setFulfillment] = useState<"pickup" | "delivery">("pickup");
  const [selectedBranchId, setSelectedBranchId] = useState<string>(BRANCHES[0].id);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const addToCart = (
    item: MenuItem,
    options: { isCombo: boolean; extraSauce: boolean } = { isCombo: false, extraSauce: false }
  ) => {
    const unitPrice =
      (options.isCombo && item.comboPrice ? item.comboPrice : item.price) +
      (options.extraSauce ? 4 : 0);
    const key = `${item.id}-${options.isCombo ? "combo" : "single"}-${options.extraSauce ? "dip" : "plain"}`;

    setCart((prev) => {
      const existing = prev.find((entry) => entry.key === key);
      if (existing) {
        return prev.map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [
        ...prev,
        {
          key,
          item,
          isCombo: options.isCombo,
          extraSauce: options.extraSauce,
          unitPrice,
          quantity: 1,
        },
      ];
    });
    setDrawerOpen(true);
  };

  const updateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleSelectPickupBranch = (branch: Branch) => {
    setSelectedBranchId(branch.id);
    setFulfillment("pickup");
    setDrawerOpen(true);
  };

  const totalCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div dir={lang === "ar" ? "rtl" : "ltr"} className="flex min-h-screen flex-col">
        <Navbar
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === "ar" ? "en" : "ar"))}
          cartCount={totalCount}
          onOpenCart={() => setDrawerOpen(true)}
        />

        <main className="flex-1">
          <HeroSection lang={lang} onQuickAdd={(item) => addToCart(item)} />
          <MenuSection lang={lang} onAddToCart={addToCart} />
          <SharingAndStorySection lang={lang} onQuickAdd={(item) => addToCart(item)} />
          <BranchesAndAppSection
            lang={lang}
            selectedBranchId={selectedBranchId}
            onSelectPickupBranch={handleSelectPickupBranch}
          />
        </main>

        <Footer lang={lang} />

        <OrderDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          lang={lang}
          items={cart}
          fulfillment={fulfillment}
          onChangeFulfillment={setFulfillment}
          selectedBranchId={selectedBranchId}
          onSelectBranchId={setSelectedBranchId}
          onUpdateQty={updateQty}
          onClearCart={() => setCart([])}
        />
      </div>
    </MotionConfig>
  );
}
