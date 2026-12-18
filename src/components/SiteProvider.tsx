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
} from "@/data/halaburger";
import {
  mapTakerResponses,
  type LiveStorefrontPayload,
  type TakerBranchRaw,
  type TakerCategoryRaw,
} from "@/lib/taker-mapper";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { withBasePath } from "./MenuImage";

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
  handleBranchChange: (branchId: string) => void;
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

  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    initialData.activeBranchId || initialData.branches[0]?.id || "27"
  );

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const refreshBranchMenu = useCallback(async (branchId: string) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoadingMenu(true);

    try {
      const res = await fetch(
        `${withBasePath("/api/taker-menu.php")}?branchId=${encodeURIComponent(branchId)}&deliveryType=p`,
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
  }, []);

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
    (branchId: string) => {
      setSelectedBranchId(branchId);
      void refreshBranchMenu(branchId);
    },
    [refreshBranchMenu]
  );

  const activeBranch = useMemo(
    () => branches.find((b) => b.id === selectedBranchId) ?? branches[0],
    [branches, selectedBranchId]
  );

  const handleSelectPickupBranch = useCallback(
    (branch: Branch) => {
      setSelectedBranchId(branch.id);
      void refreshBranchMenu(branch.id);
    },
    [refreshBranchMenu]
  );

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "ar" ? "en" : "ar"));
  }, []);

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
      handleBranchChange,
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
      handleBranchChange,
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
          <Navbar lang={lang} onToggleLang={toggleLang} />

          <main className="flex-1">{children}</main>

          <Footer lang={lang} />
        </div>
      </MotionConfig>
    </SiteContext.Provider>
  );
}
