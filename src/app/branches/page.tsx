"use client";

import { BranchesAndAppSection } from "@/components/BranchesAndAppSection";
import { useSite } from "@/components/SiteProvider";

export default function BranchesPage() {
  const { lang, branches, selectedBranchId, handleSelectPickupBranch } = useSite();

  return (
    <BranchesAndAppSection
      lang={lang}
      branches={branches}
      selectedBranchId={selectedBranchId}
      onSelectPickupBranch={handleSelectPickupBranch}
    />
  );
}
