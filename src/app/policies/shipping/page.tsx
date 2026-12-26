import type { Metadata } from "next";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Shipping Policy — Delivery Across Nepal",
  description:
    "PAILA Footwear shipping timelines, complimentary delivery threshold above NPR 15,000, Kathmandu Valley dispatch, and nationwide Nepal courier coverage.",
  alternates: { canonical: "/policies/shipping" },
};

export default function ShippingPolicyPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Shipping Policy", path: "/policies/shipping" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <div className="mx-auto max-w-3xl px-4 pb-24 pt-28 sm:px-6 lg:pt-36">
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C3B]">
          Policies
        </p>
        <h1 className="mt-2 font-serif text-5xl font-normal">Shipping Policy</h1>
        <div className="mt-10 space-y-7 text-sm leading-relaxed text-[#5E5950]">
          <section>
            <h2 className="font-serif text-2xl text-[#151412]">
              1. Coverage &amp; Delivery Timelines (Nepal)
            </h2>
            <p className="mt-2">
              Confirmed in-stock orders dispatch from our Kathmandu Valley
              fulfillment studio Sunday through Friday:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-[#151412]">
                  Kathmandu, Lalitpur &amp; Bhaktapur:
                </strong>{" "}
                1–2 business days via dedicated rider courier.
              </li>
              <li>
                <strong className="text-[#151412]">
                  Pokhara, Chitwan, Butwal, Biratnagar, Dharan &amp; major hubs:
                </strong>{" "}
                2–5 business days via tracked domestic courier.
              </li>
              <li>
                <strong className="text-[#151412]">
                  Remote hill and mountain districts:
                </strong>{" "}
                4–7 business days depending on seasonal road access.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#151412]">
              2. Shipping Rates
            </h2>
            <p className="mt-2">
              Orders totaling <strong className="text-[#151412]">NPR 15,000 or more</strong>{" "}
              qualify for complimentary delivery anywhere within our Nepal
              courier network. Orders below NPR 15,000 carry a flat standard
              courier fee of NPR 250.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#151412]">
              3. Pre-Production Concept Editions
            </h2>
            <p className="mt-2">
              Footwear marked as a Concept Edition is not shipped immediately;
              reservations are confirmed directly with each customer once
              physical inventory arrives and passes studio quality inspection.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
