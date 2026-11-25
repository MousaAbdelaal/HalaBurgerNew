import { HalaBurgerExperience } from "@/components/HalaBurgerExperience";
import { fetchTakerBranchesAndMenu } from "@/lib/taker";

export default async function HomePage() {
  const initialData = await fetchTakerBranchesAndMenu(27, "p");
  return <HalaBurgerExperience initialData={initialData} />;
}
