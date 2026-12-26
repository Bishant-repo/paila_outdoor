import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, SITE_CONFIG } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Return & Refund Policy",
  description:
    "PAILA Footwear 14-day unworn size exchange and return policy, quality inspection criteria, and refund timelines across Nepal.",
  alternates: { canonical: "/policies/returns" },
};

export default function ReturnsPolicyPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Return & Refund Policy", path: "/policies/returns" },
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
          Return &amp; Refund Policy
        </h1>
        <div className="mt-10 space-y-7 text-sm leading-relaxed text-[#5E5950]">
          <section>
            <h2 className="font-serif text-2xl text-[#151412]">
              1. 14-Day Unworn Exchange &amp; Return Window
            </h2>
            <p className="mt-2">
              Footwear fit is foundational to comfort on the trail. You may
              request a size exchange or return within 14 calendar days of
              receiving your order, provided the shoes remain unworn outdoors,
              free of trail soil or creasing, and accompanied by their original
              box, tags, and spare laces.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#151412]">
              2. How to Initiate an Exchange or Return
            </h2>
            <p className="mt-2">
              Email{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-[#A67C3B] underline"
              >
                {SITE_CONFIG.email}
              </a>{" "}
              or call {SITE_CONFIG.phone} with your PAILA order number (`PL-...`)
              and preferred replacement EU size. Within Kathmandu Valley, we
              arrange doorstep pickup or in-studio exchange at Jhamsikhel.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#151412]">
              3. Refund Processing
            </h2>
            <p className="mt-2">
              Once returned footwear passes inspection at our studio, approved
              refunds are processed within 5–7 business days via bank transfer
              or original verified digital settlement method.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
