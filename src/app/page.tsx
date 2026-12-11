import { HomePageClient } from "@/components/HomePageClient";
import { getAllProperties } from "@/lib/property-store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const properties = await getAllProperties();
  return <HomePageClient properties={properties} />;
}
