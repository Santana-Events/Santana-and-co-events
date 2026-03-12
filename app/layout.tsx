import type { Metadata } from 'next';
import { Playfair_Display, Inter, Cormorant_Garamond } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '900'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  // Load full weight range so the hero variable-weight animation can
  // interpolate smoothly from 300 (hairline) to 700 (bold display).
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Santana & Co. Events — Event Planning with Heart",
  description:
    "Santana & Co. Events crafts unforgettable events for families — weddings, quinceañeras, birthdays, and more. Tailored to your budget, perfected with love.",
  keywords: [
    'event planning',
    'wedding planner',
    'quinceañera',
    'birthday party',
    'family events',
    'corporate events',
    'baby shower',
    'anniversary',
    'Santana & Co. Events',
  ],
  openGraph: {
    title: "Santana & Co. Events — Event Planning with Heart",
    description:
      'Crafting unforgettable celebrations for families. Weddings, quinceañeras, birthdays, and every occasion worth celebrating.',
    type: 'website',
    locale: 'en_US',
    siteName: "Santana & Co. Events",
  },
  twitter: {
    card: 'summary_large_image',
    title: "Santana & Co. Events — Event Planning with Heart",
    description: 'Crafting unforgettable celebrations for families.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // JSON-LD structured data for local business
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: "Santana & Co. Events",
    description:
      'Professional event planning services specializing in weddings, quinceañeras, birthdays, and family celebrations.',
    telephone: '+15551234567',
    email: 'hello@santanacoevents.com',
    openingHours: 'Mo-Sa 09:00-19:00',
    priceRange: '$$',
    serviceType: [
      'Wedding Planning',
      'Quinceañera Planning',
      'Birthday Party Planning',
      'Corporate Event Planning',
      'Family Gathering Planning',
    ],
  };

  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${cormorant.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
