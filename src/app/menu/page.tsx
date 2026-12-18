"use client";

import { MenuSection } from "@/components/MenuSection";
import { useSite } from "@/components/SiteProvider";

export default function MenuPage() {
  const {
    lang,
    categories,
    items,
    branches,
    activeBranch,
    loadingMenu,
    handleBranchChange,
  } = useSite();

  return (
    <MenuSection
      lang={lang}
      categories={categories}
      items={items}
      branches={branches}
      activeBranch={activeBranch}
      loadingMenu={loadingMenu}
      onSelectBranch={handleBranchChange}
    />
  );
}
