"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import type { Branch, Lang, MenuCategoryInfo, MenuItem, MenuModifierOption } from "@/data/halaburger";
import {
  mapTakerResponses,
  type LiveStorefrontPayload,
  type TakerBranchRaw,
  type TakerCategoryRaw,
} from "@/lib/taker-mapper";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { MenuSection } from "./MenuSection";
import { SharingAndStorySection } from "./SharingAndStorySection";
import { BranchesAndAppSection } from "./BranchesAndAppSection";
import { OrderDrawer, type CartEntry } from "./OrderDrawer";
import { Footer } from "./Footer";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export interface AddToCartOptions {
  selectedOptions?: MenuModifierOption[];
  extraSauce?: boolean;
}

interface HalaBurgerExperienceProps {
  initialData: LiveStorefrontPayload;
}

export function HalaBurgerExperience({ initialData }: HalaBurgerExperienceProps) {
  const [lang, setLang] = useState<Lang>("en");
  const [branches, setBranches] = useState<Branch[]>(initialData.branches);
  const [categories, setCategories] = useState<MenuCategoryInfo[]>(initialData.categories);
  const [items, setItems] = useState<MenuItem[]>(initialData.items);
  const [dataSource, setDataSource] = useState<"taker" | "fallback">(initialData.source);
  const [loadingMenu, setLoadingMenu] = useState(false);

  const [cart, setCart] = useState<CartEntry[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [fulfillment, setFulfillment] = useState<"pickup" | "delivery">("pickup");
  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    initialData.activeBranchId || initialData.branches[0]?.id || "27"
  );

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const refreshBranchMenu = useCallback(
    async (branchId: string, mode: "pickup" | "delivery") => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      setLoadingMenu(true);

      try {
        const deliveryType = mode === "delivery" ? "d" : "p";
        const res = await fetch(
          `${BASE_PATH}/api/taker-menu.php?branchId=${encodeURIComponent(branchId)}&deliveryType=${deliveryType}`,
          { signal: controller.signal }
        );
        const contentType = res.headers.get("content-type") ?? "";
        if (!res.ok || !contentType.includes("application/json")) return;
        const raw = (await res.json()) as {
          ok?: boolean;
          branches?: { data?: TakerBranchRaw[] };
          menu?: { data?: TakerCategoryRaw[] };
        };
        if (!raw.ok) return;
        const payload = mapTakerResponses(raw.branches, raw.menu, Number(branchId) || 27);
        if (!payload) return;
        setBranches(payload.branches);
        setCategories(payload.categories);
        setItems(payload.items);
        setDataSource(payload.source);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          // Keep existing catalog if live refresh fails
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingMenu(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    const controller = new AbortController();
    const branchId = initialData.activeBranchId || "27";

    fetch(`${BASE_PATH}/api/taker-menu.php?branchId=${encodeURIComponent(branchId)}&deliveryType=p`, {
      signal: controller.signal,
    })
      .then(async (res) => {
        const contentType = res.headers.get("content-type") ?? "";
        if (!res.ok || !contentType.includes("application/json")) return;
        const raw = (await res.json()) as {
          ok?: boolean;
          branches?: { data?: TakerBranchRaw[] };
          menu?: { data?: TakerCategoryRaw[] };
        };
        if (!raw.ok) return;
        const payload = mapTakerResponses(raw.branches, raw.menu, Number(branchId) || 27);
        if (!payload) return;
        setBranches(payload.branches);
        setCategories(payload.categories);
        setItems(payload.items);
        setDataSource(payload.source);
      })
      .catch(() => {
        // Ignore abort/offline errors; build-time static data remains active
      });

    return () => controller.abort();
  }, [initialData.activeBranchId]);

  const handleBranchChange = useCallback(
    (branchId: string, openDrawer = false) => {
      setSelectedBranchId(branchId);
      void refreshBranchMenu(branchId, fulfillment);
      if (openDrawer) setDrawerOpen(true);
    },
    [fulfillment, refreshBranchMenu]
  );

  const handleFulfillmentChange = useCallback(
    (mode: "pickup" | "delivery") => {
      setFulfillment(mode);
      void refreshBranchMenu(selectedBranchId, mode);
    },
    [refreshBranchMenu, selectedBranchId]
  );

  const activeBranch = useMemo(
    () => branches.find((b) => b.id === selectedBranchId) ?? branches[0],
    [branches, selectedBranchId]
  );

  const addToCart = (item: MenuItem, options: AddToCartOptions = {}) => {
    const selectedOptions = options.selectedOptions ?? [];
    const extraSauce = Boolean(options.extraSauce);
    const optionsPrice = selectedOptions.reduce((sum, opt) => sum + Number(opt.price || 0), 0);
    const unitPrice = Number((item.price + optionsPrice + (extraSauce ? 2 : 0)).toFixed(2));
    const optKey = selectedOptions
      .map((o) => o.id)
      .sort((a, b) => a - b)
      .join(",");
    const key = `${item.id}-${optKey || "base"}-${extraSauce ? "dip" : "plain"}`;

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
          selectedOptions,
          extraSauce,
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
    setFulfillment("pickup");
    setSelectedBranchId(branch.id);
    void refreshBranchMenu(branch.id, "pickup");
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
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
          <HeroSection
            lang={lang}
            items={items}
            branches={branches}
            dataSource={dataSource}
            onQuickAdd={(item) => addToCart(item)}
          />
          <MenuSection
            lang={lang}
            categories={categories}
            items={items}
            branches={branches}
            activeBranch={activeBranch}
            loadingMenu={loadingMenu}
            onSelectBranch={(id) => handleBranchChange(id, false)}
            onAddToCart={addToCart}
          />
          <SharingAndStorySection
            lang={lang}
            items={items}
            onQuickAdd={(item) => addToCart(item)}
          />
          <BranchesAndAppSection
            lang={lang}
            branches={branches}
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
          branches={branches}
          activeBranch={activeBranch}
          fulfillment={fulfillment}
          onChangeFulfillment={handleFulfillmentChange}
          selectedBranchId={selectedBranchId}
          onSelectBranchId={(id) => handleBranchChange(id, false)}
          onUpdateQty={updateQty}
          onClearCart={() => setCart([])}
        />
      </div>
    </MotionConfig>
  );
}
