import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { PropertyExplorerClient } from "@/components/PropertyExplorerClient";
import { getPropertyBySlug } from "@/lib/property-store";

export const dynamic = "force-dynamic";

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-[#191714]">
      <Navbar activePath={`/properties/${property.slug}`} />
      <PropertyExplorerClient property={property} />
    </div>
  );
}
