import { Navbar } from "@/components/Navbar";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getAllProperties } from "@/lib/property-store";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [authenticated, properties] = await Promise.all([
    isAdminAuthenticated(),
    getAllProperties(),
  ]);

  return (
    <div className="min-h-screen bg-[#f8f6f2] text-[#181a1f]">
      <Navbar activePath="/admin" />
      <AdminDashboardClient
        initialAuthenticated={authenticated}
        initialProperties={properties}
      />
    </div>
  );
}
