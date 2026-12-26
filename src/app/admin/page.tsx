import type { Metadata } from "next";
import {
  getContactMessages,
  getNewsletterSubscribers,
  getOrders,
  getProducts,
} from "@/lib/db";
import { AdminStudioClient } from "@/components/AdminStudioClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "PAILA Studio — Catalog & Order Manager",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  const products = getProducts({ sort: "popular" });
  const orders = getOrders();
  const messages = getContactMessages();
  const subscribers = getNewsletterSubscribers();

  return (
    <AdminStudioClient
      initialProducts={products}
      initialOrders={orders}
      initialMessages={messages}
      initialSubscribers={subscribers}
    />
  );
}
