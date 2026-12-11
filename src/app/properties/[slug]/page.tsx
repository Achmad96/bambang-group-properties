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
    <div className="min-h-screen bg-[#f8f6f2] text-[#181a1f]">
      <Navbar activePath={`/properties/${property.slug}`} />
      <PropertyExplorerClient property={property} />
    </div>
  );
}
