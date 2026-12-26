import type { Metadata } from "next";
import { getJournalPosts, getProducts } from "@/lib/db";
import { HomeSections } from "@/components/HomeSections";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "PAILA (पाइLA) — Premium Trekking, Hiking & Outdoor Footwear Nepal",
  description:
    "Every Step Tells a Story. Explore PAILA's Himalayan-inspired trekking boots, hiking shoes, technical outdoor footwear, and everyday silhouettes designed in Nepal.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const bestSellers = getProducts({ bestSeller: true, sort: "popular" });
  const journalPosts = getJournalPosts();

  return (
    <HomeSections bestSellers={bestSellers} journalPosts={journalPosts} />
  );
}
