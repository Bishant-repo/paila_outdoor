"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, Info, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatNPR, type Order } from "@/types/store";

const NEPAL_PROVINCES = [
  "Bagmati Province",
  "Gandaki Province",
  "Koshi Province",
  "Madhesh Province",
  "Lumbini Province",
  "Karnali Province",
  "Sudurpashchim Province",
];

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartSubtotal, clearCart } = useStore();

  const hasConceptItems = cart.some((item) => item.isConcept);
  const shipping = cart.length === 0 ? 0 : cartSubtotal >= 15000 ? 0 : 250;
  const total = cartSubtotal + shipping;

  const [form, setForm] = useState({
    customerName: "",
    email: "",
    phone: "",
    address: "",
    city: "Kathmandu",
    province: "Bagmati Province",
    notes: "",
    paymentMethod: (hasConceptItems
      ? "reservation"
      : "cod") as Order["paymentMethod"],
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: cart.map((item) => ({
            productId: item.productId,
            slug: item.slug,
            name: item.name,
            size: item.size,
            color: item.color,
            quantity: item.quantity,
            unitPriceNpr: item.priceNpr,
            isConcept: item.isConcept,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please verify your shipping fields.");
        setSubmitting(false);
        return;
      }

      clearCart();
      router.push(`/order-confirmation/${data.order.orderNumber}`);
    } catch {
      setError("Network error while placing your request. Please try again.");
      setSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 pb-24 pt-36 text-center">
        <h1 className="font-serif text-4xl">Your bag is empty</h1>
        <p className="mt-3 text-sm text-[#5E5950]">
          Add footwear to your bag before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 bg-[#151412] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F4]"
        >
          Explore Collection
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-10 lg:pt-36">
      <div className="border-b border-[#151412]/12 pb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C3B]">
          Checkout · Nepal
        </p>
        <h1 className="mt-2 font-serif text-4xl font-normal sm:text-5xl">
          {hasConceptItems
            ? "Concept Reservation & Delivery Details"
            : "Shipping & Order Confirmation"}
        </h1>
      </div>

      <form
        onSubmit={handlePlaceOrder}
        className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12"
      >
        {/* Shipping & Payment Column */}
        <div className="space-y-8 lg:col-span-7">
          {hasConceptItems && (
            <div className="flex gap-3 border-l-2 border-[#A67C3B] bg-[#FAF8F4] p-5 text-xs leading-relaxed text-[#5E5950]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A67C3B]" />
              <p>
                <strong className="text-[#151412]">
                  No Online Charge for Concept Editions:
                </strong>{" "}
                Your bag includes pre-production concept footwear. Submitting
                this form records your preferred EU size and colorway so our
                Kathmandu team can confirm physical batch availability and final
                specifications before any payment is requested.
              </p>
            </div>
          )}

          {/* Customer Contact & Shipping */}
          <div className="border border-[#151412]/10 bg-[#FAF8F4] p-6 sm:p-8">
            <h2 className="font-serif text-2xl">1. Delivery Details</h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="co-name"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5950]"
                >
                  Full Name *
                </label>
                <input
                  id="co-name"
                  type="text"
                  required
                  value={form.customerName}
                  onChange={(e) =>
                    setForm({ ...form, customerName: e.target.value })
                  }
                  placeholder="Full name"
                  className="mt-2 w-full border border-[#151412]/18 bg-[#F6F3EC] px-4 py-3 text-sm focus:border-[#A67C3B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="co-email"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5950]"
                >
                  Email Address *
                </label>
                <input
                  id="co-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="mt-2 w-full border border-[#151412]/18 bg-[#F6F3EC] px-4 py-3 text-sm focus:border-[#A67C3B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="co-phone"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5950]"
                >
                  Mobile Number (Nepal) *
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+977 98XXXXXXXX"
                  className="mt-2 w-full border border-[#151412]/18 bg-[#F6F3EC] px-4 py-3 text-sm focus:border-[#A67C3B] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="co-address"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5950]"
                >
                  Street Address / Tole / Landmark *
                </label>
                <input
                  id="co-address"
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                  placeholder="e.g., Jhamsikhel Road, Ward 3"
                  className="mt-2 w-full border border-[#151412]/18 bg-[#F6F3EC] px-4 py-3 text-sm focus:border-[#A67C3B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="co-city"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5950]"
                >
                  City / Municipality *
                </label>
                <input
                  id="co-city"
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="mt-2 w-full border border-[#151412]/18 bg-[#F6F3EC] px-4 py-3 text-sm focus:border-[#A67C3B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="co-province"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5950]"
                >
                  Province *
                </label>
                <select
                  id="co-province"
                  value={form.province}
                  onChange={(e) =>
                    setForm({ ...form, province: e.target.value })
                  }
                  className="mt-2 w-full border border-[#151412]/18 bg-[#F6F3EC] px-4 py-3 text-sm focus:border-[#A67C3B] focus:outline-none"
                >
                  {NEPAL_PROVINCES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="co-notes"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5950]"
                >
                  Fit or Delivery Notes (Optional)
                </label>
                <textarea
                  id="co-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Optional: preferred delivery time, trekking sock fit notes..."
                  className="mt-2 w-full border border-[#151412]/18 bg-[#F6F3EC] px-4 py-3 text-sm focus:border-[#A67C3B] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Payment Method (Honest Nepal Market Options — No Fake Card Processing) */}
          <div className="border border-[#151412]/10 bg-[#FAF8F4] p-6 sm:p-8">
            <h2 className="font-serif text-2xl">2. Payment &amp; Settlement</h2>
            <p className="mt-1.5 text-xs text-[#5E5950]">
              We support transparent settlement methods tailored for Nepal—no
              simulated or unverified card forms.
            </p>

            <div className="mt-5 space-y-3">
              <label
                className={`flex cursor-pointer items-start gap-3 border p-4 transition-colors ${
                  form.paymentMethod === "reservation"
                    ? "border-[#151412] bg-[#F6F3EC]"
                    : "border-[#151412]/15"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="reservation"
                  checked={form.paymentMethod === "reservation"}
                  onChange={() =>
                    setForm({ ...form, paymentMethod: "reservation" })
                  }
                  className="mt-1 accent-[#A67C3B]"
                />
                <div>
                  <span className="block text-sm font-semibold text-[#151412]">
                    Pre-Order Reservation (Pay Upon Confirmation)
                  </span>
                  <span className="mt-0.5 block text-xs text-[#5E5950]">
                    Recommended for Concept Editions. No charge today—we confirm
                    final production specs and stock via phone/email first.
                  </span>
                </div>
              </label>

              <label
                className={`flex cursor-pointer items-start gap-3 border p-4 transition-colors ${
                  form.paymentMethod === "cod"
                    ? "border-[#151412] bg-[#F6F3EC]"
                    : "border-[#151412]/15"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={form.paymentMethod === "cod"}
                  onChange={() => setForm({ ...form, paymentMethod: "cod" })}
                  className="mt-1 accent-[#A67C3B]"
                />
                <div>
                  <span className="block text-sm font-semibold text-[#151412]">
                    Cash on Delivery (Kathmandu Valley &amp; Major Nepal Cities)
                  </span>
                  <span className="mt-0.5 block text-xs text-[#5E5950]">
                    Settle in cash or QR upon physical delivery once your order
                    is dispatched.
                  </span>
                </div>
              </label>

              <div className="border border-dashed border-[#151412]/20 bg-[#F6F3EC]/60 p-4 opacity-80">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-[#5E5950]">
                    eSewa &amp; Khalti Direct Digital Payment
                  </span>
                  <span className="border border-[#A67C3B]/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#805C27]">
                    Merchant Onboarding Ready
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#5E5950]">
                  Official Nepal payment gateways (eSewa, Khalti, Fonepay) activate
                  once live merchant credentials are configured for production
                  inventory.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Column */}
        <aside className="lg:col-span-5">
          <div className="sticky top-28 border border-[#151412]/10 bg-[#FAF8F4] p-6 sm:p-8">
            <h2 className="font-serif text-2xl">Order Summary</h2>
            <ul className="mt-5 divide-y divide-[#151412]/10">
              {cart.map((item) => (
                <li key={item.key} className="flex gap-3.5 py-3.5">
                  <div className="relative h-16 w-20 shrink-0 bg-[#EAE3D6]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 justify-between gap-2 text-sm">
                    <div>
                      <p className="font-serif text-lg leading-tight">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#5E5950]">
                        {item.color} · EU {item.size} × {item.quantity}
                      </p>
                    </div>
                    <p className="font-medium">
                      {formatNPR(item.priceNpr * item.quantity)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <dl className="mt-5 space-y-2.5 border-t border-[#151412]/10 pt-5 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#5E5950]">Subtotal</dt>
                <dd>{formatNPR(cartSubtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5E5950]">Delivery (Nepal)</dt>
                <dd>
                  {shipping === 0 ? "Complimentary" : formatNPR(shipping)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[#151412]/12 pt-3">
                <dt className="font-semibold">Total</dt>
                <dd className="font-serif text-2xl">{formatNPR(total)}</dd>
              </div>
            </dl>

            {error && (
              <p role="alert" className="mt-4 text-sm text-red-800">
                {error}
              </p>
            )}

            <button
              type="submit"
              id="checkout-submit-btn"
              disabled={submitting}
              className="mt-6 flex w-full items-center justify-center gap-2 bg-[#151412] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F4] transition-colors hover:bg-[#A67C3B] disabled:opacity-60"
            >
              {submitting
                ? "Submitting..."
                : hasConceptItems
                ? "Confirm Reservation Request"
                : "Place Order"}
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="mt-4 flex items-center justify-center gap-2 text-xs text-[#5E5950]">
              <ShieldCheck className="h-4 w-4 text-[#A67C3B]" />
              Saved securely in PAILA&apos;s order ledger.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
