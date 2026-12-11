import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Bambang Group Properties — Interactive 3D Boarding Houses & Rented Homes",
  description:
    "Explore modern boarding houses and rented homes with interactive 3D dollhouse floorplans, walkable room interiors, live availability, and direct WhatsApp booking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen bg-[#f8f6f2] text-[#181a1f] antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
