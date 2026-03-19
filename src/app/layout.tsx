import type { Metadata } from "next";
import { Playfair_Display, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

/* ─── FONTS ───────────────────────────────────────────────────────────── */
const playfair = Playfair_Display({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-accent",
  display: "swap",
});

/* ─── METADATA ────────────────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: "Santana & Co. Events — Where Moments Become Memories",
  description:
    "Boutique event planning for weddings, quinceañeras, birthdays, and celebrations. Crafted with heart, delivered with precision.",
  keywords: [
    "event planning",
    "wedding planner",
    "quinceañera",
    "birthday party",
    "corporate events",
    "Santana and Co",
  ],
  openGraph: {
    title: "Santana & Co. Events",
    description: "Boutique event planning crafted with heart.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${cormorant.variable}`}
    >
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
