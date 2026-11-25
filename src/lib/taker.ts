import {
  getFallbackStorefrontPayload,
  mapTakerResponses,
  type LiveStorefrontPayload,
  type TakerBranchRaw,
  type TakerCategoryRaw,
} from "@/lib/taker-mapper";

export type { LiveStorefrontPayload } from "@/lib/taker-mapper";

const TAKER_API_BASE = process.env.TAKER_API_BASE_URL ?? "https://halaburger.my.taker.io/api";

/**
 * Fetches live branches & branch menu directly from Taker.io during static build.
 * Falls back cleanly to bundled verified data if the upstream network is unavailable.
 */
export async function fetchTakerBranchesAndMenu(
  branchId = 27,
  deliveryType: "p" | "d" = "p"
): Promise<LiveStorefrontPayload> {
  try {
    const [branchesRes, menuRes] = await Promise.all([
      fetch(`${TAKER_API_BASE}/v4/branches?per_page=200&sort_field=location&is_delete=0&status=1`, {
        headers: { Accept: "application/json", "Accept-Language": "en" },
        signal: AbortSignal.timeout(8000),
      }),
      fetch(
        `${TAKER_API_BASE}/v4/categories/products?branch_id=${branchId}&delivery_type=${deliveryType}&from=0&with_featured=1`,
        {
          headers: { Accept: "application/json", "Accept-Language": "en,ar" },
          signal: AbortSignal.timeout(8000),
        }
      ),
    ]);

    if (!branchesRes.ok || !menuRes.ok) {
      throw new Error(`Taker API HTTP ${branchesRes.status}/${menuRes.status}`);
    }

    const branchesJson = (await branchesRes.json()) as { data?: TakerBranchRaw[] };
    const menuJson = (await menuRes.json()) as { data?: TakerCategoryRaw[] };
    const mapped = mapTakerResponses(branchesJson, menuJson, branchId);
    if (!mapped) {
      throw new Error("Empty Taker response");
    }
    return mapped;
  } catch {
    return getFallbackStorefrontPayload(branchId);
  }
}
