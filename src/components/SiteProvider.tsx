"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import type {
  Branch,
  Lang,
  MenuCategoryInfo,
  MenuItem,
  MenuModifierOption,
} from "@/data/halaburger";
import {
  mapTakerResponses,
  type LiveStorefrontPayload,
  type TakerBranchRaw,
  type TakerCategoryRaw,
} from "@/lib/taker-mapper";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { OrderDrawer, type CartEntry } from "./OrderDrawer";
import { withBasePath } from "./MenuImage";

export interface AddToCartOptions {
  selectedOptions?: MenuModifierOption[];
  extraSauce?: boolean;
}

interface SiteContextValue {
  lang: Lang;
  toggleLang: () => void;
  branches: Branch[];
  categories: MenuCategoryInfo[];
  items: MenuItem[];
  dataSource: "taker" | "fallback";
  loadingMenu: boolean;
  activeBranch?: Branch;
  selectedBranchId: string;
  fulfillment: "pickup" | "delivery";
  cart: CartEntry[];
  addToCart: (item: MenuItem, options?: AddToCartOptions) => void;
  openCart: () => void;
  handleBranchChange: (branchId: string, openDrawer?: boolean) => void;
  handleFulfillmentChange: (mode: "pickup" | "delivery") => void;
  handleSelectPickupBranch: (branch: Branch) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used inside SiteProvider");
  }
  return ctx;
}

interface SiteProviderProps {
  initialData: LiveStorefrontPayload;
  children: React.ReactNode;
}

export function SiteProvider({ initialData, children }: SiteProviderProps) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");

  const [lang, setLang] = useState<Lang>("ar");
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
          `${withBasePath("/api/taker-menu.php")}?branchId=${encodeURIComponent(branchId)}&deliveryType=${deliveryType}`,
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

    fetch(`${withBasePath("/api/taker-menu.php")}?branchId=${encodeURIComponent(branchId)}&deliveryType=p`, {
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

  const addToCart = useCallback((item: MenuItem, options: AddToCartOptions = {}) => {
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
  }, []);

  const updateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const handleSelectPickupBranch = useCallback(
    (branch: Branch) => {
      setFulfillment("pickup");
      setSelectedBranchId(branch.id);
      void refreshBranchMenu(branch.id, "pickup");
    },
    [refreshBranchMenu]
  );

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "ar" ? "en" : "ar"));
  }, []);

  const totalCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  const value = useMemo<SiteContextValue>(
    () => ({
      lang,
      toggleLang,
      branches,
      categories,
      items,
      dataSource,
      loadingMenu,
      activeBranch,
      selectedBranchId,
      fulfillment,
      cart,
      addToCart,
      openCart: () => setDrawerOpen(true),
      handleBranchChange,
      handleFulfillmentChange,
      handleSelectPickupBranch,
    }),
    [
      lang,
      toggleLang,
      branches,
      categories,
      items,
      dataSource,
      loadingMenu,
      activeBranch,
      selectedBranchId,
      fulfillment,
      cart,
      addToCart,
      handleBranchChange,
      handleFulfillmentChange,
      handleSelectPickupBranch,
    ]
  );

  if (isAdminRoute) {
    return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
  }

  return (
    <SiteContext.Provider value={value}>
      <MotionConfig reducedMotion="user">
        <div dir={lang === "ar" ? "rtl" : "ltr"} className="flex min-h-screen flex-col">
          <Navbar
            lang={lang}
            onToggleLang={toggleLang}
            cartCount={totalCount}
            onOpenCart={() => setDrawerOpen(true)}
          />

          <main className="flex-1">{children}</main>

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
    </SiteContext.Provider>
  );
}
