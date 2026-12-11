import Link from "next/link";
import { Navbar } from "@/components/Navbar";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f8f6f2] text-[#181a1f]">
      <Navbar />
      <main className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
        <p className="text-xs font-semibold tracking-widest text-[#b8643b] uppercase">
          404 · Property Not Found
        </p>
        <h1 className="mt-2 font-serif text-4xl text-[#181a1f]">
          We couldn&apos;t find that property
        </h1>
        <p className="mt-3 text-sm text-stone-600">
          The listing URL may have changed. Browse all available 3D Surabaya
          boarding houses on our homepage.
        </p>
        <Link
          href="/"
          className="mt-6 rounded-full bg-[#181a1f] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#b8643b]"
        >
          Back to All Properties
        </Link>
      </main>
    </div>
  );
}
