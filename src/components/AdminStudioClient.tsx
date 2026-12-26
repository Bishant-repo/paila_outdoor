"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Check,
  Edit3,
  Mail,
  MessageSquare,
  Package,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import {
  CATEGORY_META,
  formatNPR,
  type CategorySlug,
  type ContactMessage,
  type NewsletterSubscriber,
  type Order,
  type Product,
} from "@/types/store";

interface AdminStudioClientProps {
  initialProducts: Product[];
  initialOrders: Order[];
  initialMessages: ContactMessage[];
  initialSubscribers: NewsletterSubscriber[];
}

export function AdminStudioClient({
  initialProducts,
  initialOrders,
  initialMessages,
  initialSubscribers,
}: AdminStudioClientProps) {
  const [tab, setTab] = useState<"products" | "orders" | "inquiries" | "newsletter">("products");
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [editing, setEditing] = useState<Product | null>(null);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [banner, setBanner] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    subtitle: "",
    category: "trekking-shoes" as CategorySlug,
    priceNpr: 18500,
    stockCount: 15,
    shortDescription: "",
    description: "",
    imageUrl: "/images/products/annapurna-ridge-trekking-boot-side.webp",
    isConcept: true,
    isVerifiedCatalog: false,
    isBestSeller: false,
    isFeatured: true,
  });

  const notify = (msg: string) => {
    setBanner(msg);
    setTimeout(() => setBanner(null), 3500);
  };

  const openCreate = () => {
    setEditing(null);
    setForm({
      name: "",
      subtitle: "Himalayan Outdoor Concept",
      category: "trekking-shoes",
      priceNpr: 18500,
      stockCount: 12,
      shortDescription: "",
      description: "",
      imageUrl: "/images/products/annapurna-ridge-trekking-boot-side.webp",
      isConcept: true,
      isVerifiedCatalog: false,
      isBestSeller: false,
      isFeatured: true,
    });
    setCreating(true);
  };

  const openEdit = (p: Product) => {
    setCreating(false);
    setEditing(p);
    setForm({
      name: p.name,
      subtitle: p.subtitle,
      category: p.category,
      priceNpr: p.priceNpr,
      stockCount: p.stockCount,
      shortDescription: p.shortDescription,
      description: p.description,
      imageUrl: p.images[0]?.url ?? "",
      isConcept: p.isConcept,
      isVerifiedCatalog: p.isVerifiedCatalog,
      isBestSeller: p.isBestSeller,
      isFeatured: p.isFeatured,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        const updatedImages = [
          {
            url: form.imageUrl.trim() || editing.images[0].url,
            alt: `${form.name} studio footwear photograph`,
            label: "Primary View",
          },
          ...editing.images.slice(1),
        ];

        const res = await fetch(`/api/products/${editing.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name,
            subtitle: form.subtitle,
            category: form.category,
            priceNpr: Number(form.priceNpr),
            stockCount: Number(form.stockCount),
            shortDescription: form.shortDescription,
            description: form.description,
            images: updatedImages,
            isConcept: form.isConcept,
            isVerifiedCatalog: form.isVerifiedCatalog,
            isBestSeller: form.isBestSeller,
            isFeatured: form.isFeatured,
          }),
        });
        const data = await res.json();
        if (res.ok && data.product) {
          setProducts((prev) =>
            prev.map((item) => (item.id === editing.id ? data.product : item))
          );
          setEditing(null);
          notify(`Updated "${data.product.name}" in SQLite database.`);
        }
      } else if (creating) {
        const res = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name,
            subtitle: form.subtitle,
            category: form.category,
            priceNpr: Number(form.priceNpr),
            stockCount: Number(form.stockCount),
            shortDescription: form.shortDescription,
            description: form.description || form.shortDescription,
            images: [
              {
                url: form.imageUrl.trim(),
                alt: `${form.name} studio photograph`,
                label: "Side Profile",
              },
            ],
            colors: [{ name: "Earth Olive", hex: "#5C5841" }],
            sizes: [38, 39, 40, 41, 42, 43, 44],
            specs: {
              weight: "520 g (target EU 42)",
              drop: "8 mm",
              lugDepth: "5.0 mm",
              upperMaterial: "Weather-treated suede & technical mesh",
              lining: "Breathable textile lining",
              midsole: "Dual-density cushioned EVA",
              outsole: "High-traction mountain rubber",
              terrain: "Himalayan trails & mixed mountain terrain",
              waterProtection: "Water-repellent upper treatment",
            },
            highlights: [
              "Designed for Nepal mountain and day-trail conditions",
              "Protective rubber toe and heel reinforcement",
            ],
            isConcept: form.isConcept,
            isVerifiedCatalog: form.isVerifiedCatalog,
            isBestSeller: form.isBestSeller,
            isFeatured: form.isFeatured,
          }),
        });
        const data = await res.json();
        if (res.ok && data.product) {
          setProducts((prev) => [data.product, ...prev]);
          setCreating(false);
          notify(`Created "${data.product.name}" in SQLite database.`);
        }
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (product: Product) => {
    const res = await fetch(`/api/products/${product.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
      notify(`Removed "${product.name}" from catalog.`);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-10 lg:pt-32">
      <div className="flex flex-col justify-between gap-4 border-b border-[#151412]/12 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C3B]">
            PAILA Internal Studio
          </p>
          <h1 className="mt-2 font-serif text-4xl font-normal sm:text-5xl">
            Catalog &amp; Order Manager
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#5E5950]">
            Update products, NPR pricing, stock counts, images, and Concept vs.
            Verified Live status directly in SQLite without editing code.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 self-start bg-[#151412] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F4] transition-colors hover:bg-[#A67C3B]"
        >
          <Plus className="h-4 w-4" />
          Add Silhouette
        </button>
      </div>

      {banner && (
        <div
          role="status"
          className="mt-6 flex items-center gap-2 border border-[#1F3126]/30 bg-[#1F3126] px-5 py-3 text-sm text-[#FAF8F4]"
        >
          <Check className="h-4 w-4 text-[#C9A363]" />
          {banner}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="mt-8 flex flex-wrap gap-3 border-b border-[#151412]/10 pb-4">
        {[
          { id: "products", label: `Products (${products.length})`, icon: Package },
          { id: "orders", label: `Orders (${initialOrders.length})`, icon: ShoppingBag },
          { id: "inquiries", label: `Inquiries (${initialMessages.length})`, icon: MessageSquare },
          { id: "newsletter", label: `Dispatch (${initialSubscribers.length})`, icon: Mail },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as typeof tab)}
              className={`inline-flex items-center gap-2 border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                active
                  ? "border-[#151412] bg-[#151412] text-[#FAF8F4]"
                  : "border-[#151412]/15 bg-[#FAF8F4] text-[#5E5950] hover:border-[#151412] hover:text-[#151412]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Create / Edit Modal Drawer */}
      {(creating || editing) && (
        <form
          onSubmit={handleSave}
          className="mt-8 border border-[#A67C3B]/45 bg-[#FAF8F4] p-6 sm:p-8"
        >
          <div className="flex items-center justify-between border-b border-[#151412]/10 pb-4">
            <h2 className="font-serif text-3xl">
              {editing ? `Edit ${editing.name}` : "Create New Footwear Silhouette"}
            </h2>
            <button
              type="button"
              onClick={() => {
                setEditing(null);
                setCreating(false);
              }}
              className="p-2"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E5950]">
                Product Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1.5 w-full border border-[#151412]/20 bg-[#F6F3EC] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E5950]">
                Subtitle *
              </label>
              <input
                type="text"
                required
                value={form.subtitle}
                onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                className="mt-1.5 w-full border border-[#151412]/20 bg-[#F6F3EC] px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E5950]">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as CategorySlug })
                }
                className="mt-1.5 w-full border border-[#151412]/20 bg-[#F6F3EC] px-3.5 py-2.5 text-sm"
              >
                {Object.values(CATEGORY_META).map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E5950]">
                  Price (NPR) *
                </label>
                <input
                  type="number"
                  required
                  min={1000}
                  value={form.priceNpr}
                  onChange={(e) =>
                    setForm({ ...form, priceNpr: Number(e.target.value) })
                  }
                  className="mt-1.5 w-full border border-[#151412]/20 bg-[#F6F3EC] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E5950]">
                  Stock Count *
                </label>
                <input
                  type="number"
                  required
                  min={0}
                  value={form.stockCount}
                  onChange={(e) =>
                    setForm({ ...form, stockCount: Number(e.target.value) })
                  }
                  className="mt-1.5 w-full border border-[#151412]/20 bg-[#F6F3EC] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E5950]">
                Primary Image URL *
              </label>
              <input
                type="text"
                required
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                className="mt-1.5 w-full border border-[#151412]/20 bg-[#F6F3EC] px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E5950]">
                Short Description *
              </label>
              <input
                type="text"
                required
                value={form.shortDescription}
                onChange={(e) =>
                  setForm({ ...form, shortDescription: e.target.value })
                }
                className="mt-1.5 w-full border border-[#151412]/20 bg-[#F6F3EC] px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E5950]">
                Full Description
              </label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="mt-1.5 w-full border border-[#151412]/20 bg-[#F6F3EC] px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="sm:col-span-2 flex flex-wrap gap-6 pt-2 text-xs">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.isConcept}
                  onChange={(e) =>
                    setForm({ ...form, isConcept: e.target.checked })
                  }
                  className="accent-[#A67C3B]"
                />
                Concept Edition (Pre-Production)
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.isVerifiedCatalog}
                  onChange={(e) =>
                    setForm({ ...form, isVerifiedCatalog: e.target.checked })
                  }
                  className="accent-[#A67C3B]"
                />
                Verified Live Inventory (Emits Product Schema.org)
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.isBestSeller}
                  onChange={(e) =>
                    setForm({ ...form, isBestSeller: e.target.checked })
                  }
                  className="accent-[#A67C3B]"
                />
                Show in Homepage Best Sellers
              </label>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="bg-[#151412] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F4] hover:bg-[#A67C3B]"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
            <button
              type="button"
              onClick={() => {
                setEditing(null);
                setCreating(false);
              }}
              className="border border-[#151412]/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Tab Content */}
      <div className="mt-8">
        {tab === "products" && (
          <div className="overflow-x-auto border border-[#151412]/10 bg-[#FAF8F4]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#151412]/10 bg-[#F6F3EC] text-[10px] uppercase tracking-[0.2em] text-[#5E5950]">
                <tr>
                  <th className="px-4 py-3.5">Silhouette</th>
                  <th className="px-4 py-3.5">Category</th>
                  <th className="px-4 py-3.5">Price</th>
                  <th className="px-4 py-3.5">Stock</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#151412]/10">
                {products.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-16 shrink-0 bg-[#EAE3D6]">
                          <Image
                            src={p.images[0].url}
                            alt={p.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <Link
                            href={`/products/${p.slug}`}
                            className="font-serif text-lg font-medium hover:text-[#A67C3B]"
                          >
                            {p.name}
                          </Link>
                          <p className="text-xs text-[#5E5950]">{p.subtitle}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#5E5950]">
                      {p.categoryLabel}
                    </td>
                    <td className="px-4 py-3.5 font-medium">
                      {formatNPR(p.priceNpr)}
                    </td>
                    <td className="px-4 py-3.5">{p.stockCount}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-block px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                          p.isConcept
                            ? "bg-[#EAE3D6] text-[#805C27]"
                            : "bg-[#1F3126] text-[#FAF8F4]"
                        }`}
                      >
                        {p.isConcept ? "Concept" : "Live Stock"}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(p)}
                          aria-label={`Edit ${p.name}`}
                          className="border border-[#151412]/15 p-2 hover:border-[#151412]"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(p)}
                          aria-label={`Delete ${p.name}`}
                          className="border border-[#151412]/15 p-2 text-red-800 hover:border-red-800"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "orders" && (
          <div className="space-y-4">
            {initialOrders.length === 0 ? (
              <p className="border border-[#151412]/10 bg-[#FAF8F4] p-10 text-center text-sm text-[#5E5950]">
                No orders or concept reservations submitted yet.
              </p>
            ) : (
              initialOrders.map((ord) => (
                <div
                  key={ord.id}
                  className="border border-[#151412]/10 bg-[#FAF8F4] p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-serif text-2xl">{ord.orderNumber}</p>
                      <p className="text-xs text-[#5E5950]">
                        {ord.customerName} · {ord.phone} · {ord.email}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-serif text-xl">
                        {formatNPR(ord.totalNpr)}
                      </p>
                      <p className="text-xs uppercase tracking-[0.14em] text-[#A67C3B]">
                        {ord.paymentMethod}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-[#5E5950]">
                    Destination: {ord.address}, {ord.city}, {ord.province}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {tab === "inquiries" && (
          <div className="space-y-4">
            {initialMessages.length === 0 ? (
              <p className="border border-[#151412]/10 bg-[#FAF8F4] p-10 text-center text-sm text-[#5E5950]">
                No contact inquiries received yet.
              </p>
            ) : (
              initialMessages.map((m) => (
                <div
                  key={m.id}
                  className="border border-[#151412]/10 bg-[#FAF8F4] p-6"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A67C3B]">
                    {m.subject}
                  </p>
                  <p className="mt-1 font-serif text-xl">
                    {m.name} ({m.email})
                  </p>
                  <p className="mt-2 text-sm text-[#5E5950]">{m.message}</p>
                </div>
              ))
            )}
          </div>
        )}

        {tab === "newsletter" && (
          <div className="border border-[#151412]/10 bg-[#FAF8F4] p-6">
            {initialSubscribers.length === 0 ? (
              <p className="py-6 text-center text-sm text-[#5E5950]">
                No newsletter subscribers yet.
              </p>
            ) : (
              <ul className="divide-y divide-[#151412]/10 text-sm">
                {initialSubscribers.map((sub) => (
                  <li
                    key={sub.id}
                    className="flex items-center justify-between py-2.5"
                  >
                    <span>{sub.email}</span>
                    <span className="text-xs text-[#5E5950]">
                      {new Date(sub.createdAt).toLocaleDateString()}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
