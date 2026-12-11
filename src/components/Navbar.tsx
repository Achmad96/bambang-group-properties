import Link from "next/link";
import { Building2, ShieldCheck } from "lucide-react";

interface NavbarProps {
  activePath?: string;
}

export function Navbar({ activePath = "/" }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#e7e2da] bg-[#f8f6f2]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#181a1f] text-white shadow-sm">
            <Building2 className="h-5 w-5 text-[#e5a076]" />
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-[#181a1f]">
              Bambang Group
            </span>
            <span className="block text-[11px] font-medium tracking-wide text-stone-500 uppercase">
              Properties · 3D Tours
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link
            href="/"
            className={`transition ${
              activePath === "/"
                ? "text-[#181a1f]"
                : "text-stone-500 hover:text-[#181a1f]"
            }`}
          >
            All Properties
          </Link>
          <Link
            href="/properties/bambang-residence"
            className={`transition ${
              activePath === "/properties/bambang-residence"
                ? "text-[#181a1f]"
                : "text-stone-500 hover:text-[#181a1f]"
            }`}
          >
            Boarding House 3D
          </Link>
          <Link
            href="/properties/villa-bambang"
            className={`transition ${
              activePath === "/properties/villa-bambang"
                ? "text-[#181a1f]"
                : "text-stone-500 hover:text-[#181a1f]"
            }`}
          >
            Rented House 3D
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/admin"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              activePath === "/admin"
                ? "border-[#181a1f] bg-[#181a1f] text-white"
                : "border-[#dfd8cd] bg-white text-[#181a1f] hover:border-[#181a1f]"
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Owner Admin
          </Link>
        </div>
      </div>
    </header>
  );
}
