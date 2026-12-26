import type { MetadataRoute } from "next";
import { getJournalPosts, getProducts } from "@/lib/db";
import { SITE_CONFIG } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/shop",
    "/about",
    "/contact",
    "/journal",
    "/faq",
    "/policies/shipping",
    "/policies/returns",
    "/policies/privacy",
    "/policies/terms",
  ].map((path) => ({
    url: `${SITE_CONFIG.url}${path}`,
    lastModified: now,
    changeFrequency: (path === "" || path === "/shop" ? "weekly" : "monthly") as
      | "weekly"
      | "monthly",
    priority: path === "" ? 1.0 : path === "/shop" ? 0.9 : 0.7,
  }));

  const products = getProducts().map((p) => ({
    url: `${SITE_CONFIG.url}/products/${p.slug}`,
    lastModified: new Date(p.createdAt),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const journalPosts = getJournalPosts().map((post) => ({
    url: `${SITE_CONFIG.url}/journal/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...products, ...journalPosts];
}
