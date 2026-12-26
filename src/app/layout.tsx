import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { SearchModal } from "@/components/SearchModal";
import { Footer } from "@/components/Footer";
import {
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
  SITE_CONFIG,
} from "@/lib/seo";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "PAILA (पाइLA) — Premium Trekking, Hiking & Outdoor Footwear Nepal",
    template: "%s | PAILA (पाइLA) Footwear Nepal",
  },
  description:
    "Every Step Tells a Story. Discover PAILA — Nepal's Himalayan-inspired footwear house crafting trekking boots, hiking shoes, technical outdoor footwear, and everyday silhouettes.",
  keywords: [
    "Premium footwear brand Nepal",
    "Trekking shoes Nepal",
    "Hiking shoes Nepal",
    "Outdoor shoes Nepal",
    "Trekking footwear",
    "Outdoor footwear brand",
    "Quality trekking shoes",
    "Best trekking shoes in Nepal",
    "Comfortable hiking shoes",
    "Mountain trekking shoes",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: "PAILA (पाइLA) — Every Step Tells a Story.",
    description:
      "Premium Himalayan-inspired trekking, hiking, outdoor, and everyday footwear from Nepal.",
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1408,
        height: 768,
        alt: "PAILA Annapurna Ridge trekking boots on a Himalayan mountain ridge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PAILA (पाइLA) — Every Step Tells a Story.",
    description:
      "Premium Himalayan-inspired trekking, hiking, outdoor, and everyday footwear from Nepal.",
    images: [SITE_CONFIG.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = buildOrganizationJsonLd();
  const websiteJsonLd = buildWebSiteJsonLd();

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#F6F3EC] font-sans text-[#151412] antialiased">
        <StoreProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#151412] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FAF8F4]"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <CartDrawer />
          <QuickViewModal />
          <SearchModal />
        </StoreProvider>
      </body>
    </html>
  );
}
