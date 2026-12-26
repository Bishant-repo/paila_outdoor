import type { Metadata } from "next";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms of service governing PAILA Footwear Nepal, including Concept Edition disclosures, NPR pricing, order confirmation, and intellectual property.",
  alternates: { canonical: "/policies/terms" },
};

export default function TermsPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Terms & Conditions", path: "/policies/terms" },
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
        <h1 className="mt-2 font-serif text-5xl font-normal">
          Terms &amp; Conditions
        </h1>
        <div className="mt-10 space-y-7 text-sm leading-relaxed text-[#5E5950]">
          <section>
            <h2 className="font-serif text-2xl text-[#151412]">
              1. Concept Editions &amp; Product Availability
            </h2>
            <p className="mt-2">
              Items labeled &ldquo;Concept Edition&rdquo; represent original
              pre-production footwear designs presented for community preview
              and reservation interest. Submitting a reservation does not create
              a binding charge; final materials, weights, pricing, and stock
              availability are confirmed in writing before fulfillment.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#151412]">
              2. Pricing &amp; Currency
            </h2>
            <p className="mt-2">
              All listed prices are denominated in Nepalese Rupees (NPR). We
              reserve the right to update product pricing and specifications
              prior to order confirmation.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#151412]">
              3. Brand &amp; Intellectual Property
            </h2>
            <p className="mt-2">
              The PAILA (पाइLA) trademark, official mountain-and-footprint logo,
              tagline &ldquo;Every Step Tells a Story,&rdquo; original footwear
              designs, photography, and journal content remain the property of
              PAILA Footwear Nepal and may not be reproduced without written
              permission.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
