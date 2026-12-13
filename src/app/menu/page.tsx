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
    addToCart,
  } = useSite();

  return (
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
  );
}
