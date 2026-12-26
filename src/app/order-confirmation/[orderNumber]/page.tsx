import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getOrderByNumber } from "@/lib/db";
import { formatNPR } from "@/types/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Order Confirmation",
  robots: { index: false, follow: false },
};

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = await params;
  const order = getOrderByNumber(orderNumber);
  if (!order) notFound();

  const paymentLabels: Record<string, string> = {
    reservation: "Pre-Order Reservation (Pay Upon Confirmation)",
    cod: "Cash on Delivery (Nepal)",
    esewa_pending: "eSewa (Pending Confirmation)",
    khalti_pending: "Khalti (Pending Confirmation)",
  };

  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-28 sm:px-6 lg:pt-36">
      <div className="border border-[#151412]/12 bg-[#FAF8F4] p-7 sm:p-12">
        <div className="flex items-center gap-3 text-[#1F3126]">
          <CheckCircle2 className="h-7 w-7" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em]">
            Recorded · Order #{order.orderNumber}
          </span>
        </div>

        <h1 className="mt-4 font-serif text-4xl font-normal text-[#151412] sm:text-5xl">
          Thank You, {order.customerName}.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#5E5950]">
          We have received your PAILA order request and saved it under reference{" "}
          <strong className="text-[#151412]">{order.orderNumber}</strong>. Our
          Kathmandu team will reach out via{" "}
          <strong className="text-[#151412]">{order.phone}</strong> or{" "}
          <strong className="text-[#151412]">{order.email}</strong> to verify
          sizing, stock availability, and delivery timing.
        </p>

        {/* Items */}
        <div className="mt-8 border-t border-[#151412]/10 pt-6">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
            Footwear Summary
          </h2>
          <ul className="mt-4 divide-y divide-[#151412]/10 text-sm">
            {order.items.map((item, idx) => (
              <li
                key={`${item.productId}-${idx}`}
                className="flex items-center justify-between py-3"
              >
                <div>
                  <p className="font-serif text-xl">{item.name}</p>
                  <p className="text-xs text-[#5E5950]">
                    {item.color} · EU {item.size} · Qty {item.quantity}
                    {item.isConcept ? " · Concept Prototype" : ""}
                  </p>
                </div>
                <p className="font-medium">
                  {formatNPR(item.unitPriceNpr * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2 border-t border-[#151412]/10 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-[#5E5950]">Subtotal</dt>
              <dd>{formatNPR(order.subtotalNpr)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#5E5950]">Delivery</dt>
              <dd>
                {order.shippingNpr === 0
                  ? "Complimentary"
                  : formatNPR(order.shippingNpr)}
              </dd>
            </div>
            <div className="flex justify-between pt-2 text-base font-semibold">
              <dt>Total</dt>
              <dd className="font-serif text-2xl">
                {formatNPR(order.totalNpr)}
              </dd>
            </div>
          </dl>
        </div>

        {/* Shipping Info */}
        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#151412]/10 pt-6 text-sm sm:grid-cols-2">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A67C3B]">
              Delivery Destination
            </p>
            <p className="mt-1.5 text-[#151412]">{order.customerName}</p>
            <p className="text-[#5E5950]">{order.address}</p>
            <p className="text-[#5E5950]">
              {order.city}, {order.province}, Nepal
            </p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A67C3B]">
              Settlement Method
            </p>
            <p className="mt-1.5 text-[#151412]">
              {paymentLabels[order.paymentMethod] ?? order.paymentMethod}
            </p>
            <p className="mt-1 text-xs text-[#5E5950]">
              Status: Pending Studio Confirmation
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-[#151412] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F4] hover:bg-[#A67C3B]"
          >
            Continue Exploring
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 border border-[#151412]/25 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#151412] hover:border-[#151412]"
          >
            Read Mountain Journal
          </Link>
        </div>
      </div>
    </div>
  );
}
