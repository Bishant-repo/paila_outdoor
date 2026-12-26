import type { JournalPost, Product } from "@/types/store";

export const SITE_CONFIG = {
  name: "PAILA (पाइLA)",
  shortName: "PAILA",
  tagline: "Every Step Tells a Story.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://pailafootwear.com.np",
  email: "hello@pailafootwear.com.np",
  phone: "+977-1-5918420",
  whatsappNumber: "9779800000000", // Configure live WhatsApp business number before launch
  location: "Jhamsikhel, Lalitpur — Kathmandu Valley, Nepal",
  ogImage: "/images/campaign/himalayan-trekking-boot-hero.jpg",
  socials: {
    instagram: "https://instagram.com/pailafootwear",
    facebook: "https://facebook.com/pailafootwear",
    youtube: "https://youtube.com/@pailafootwear",
  },
};

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    alternateName: "Paila Outdoor Footwear Nepal",
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/brand/paila-logo-official.jpg`,
    slogan: SITE_CONFIG.tagline,
    description:
      "Premium Himalayan-inspired trekking, hiking, outdoor, and everyday footwear brand from Nepal. Every Step Tells a Story.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jhamsikhel",
      addressLocality: "Lalitpur",
      addressRegion: "Bagmati Province",
      addressCountry: "NP",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_CONFIG.phone,
      email: SITE_CONFIG.email,
      contactType: "customer service",
      areaServed: "NP",
      availableLanguage: ["English", "Nepali"],
    },
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_CONFIG.url}/shop?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.path}`,
    })),
  };
}

/**
 * Only emit Product structured data when genuine product specifications,
 * verified pricing, and confirmed stock are enabled in the Admin CMS.
 */
export function buildVerifiedProductJsonLd(product: Product) {
  if (!product.isVerifiedCatalog || product.isConcept) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.name} — ${product.subtitle}`,
    description: product.shortDescription,
    image: product.images.map((img) => `${SITE_CONFIG.url}${img.url}`),
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.shortName,
    },
    category: product.categoryLabel,
    offers: {
      "@type": "Offer",
      url: `${SITE_CONFIG.url}/products/${product.slug}`,
      priceCurrency: "NPR",
      price: product.priceNpr,
      availability:
        product.stockCount > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };
}

export function buildArticleJsonLd(post: JournalPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_CONFIG.url}${post.coverImage}`,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.url}/brand/paila-logo-official.jpg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.url}/journal/${post.slug}`,
    },
  };
}
