import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaqAccordionClient } from "@/components/FaqAccordionClient";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Frequently Asked Questions — Sizing, Delivery & Care",
  description:
    "Answers to common questions about PAILA trekking and hiking footwear, EU sizing for Nepal trails, Concept Editions, shipping across Nepal, exchanges, and care.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "FAQ", path: "/faq" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <div className="mx-auto max-w-4xl px-4 pb-24 pt-28 sm:px-6 lg:pt-36">
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C3B]">
          Support &amp; Guidance
        </p>
        <h1 className="mt-2 font-serif text-5xl font-normal text-[#151412]">
          Frequently Asked Questions
        </h1>
        <p className="mt-4 max-w-2xl text-base text-[#5E5950]">
          Clear answers on sizing, pre-production Concept Editions, Nepal
          delivery, and maintaining your mountain footwear.
        </p>

        <div className="mt-12">
          <FaqAccordionClient />
        </div>

        <div className="mt-14 border border-[#151412]/10 bg-[#FAF8F4] p-8 text-center">
          <h2 className="font-serif text-3xl">Still have a question?</h2>
          <p className="mt-2 text-sm text-[#5E5950]">
            Our Kathmandu studio team can advise on specific Nepal routes and
            sizing.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 bg-[#151412] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F4] hover:bg-[#A67C3B]"
          >
            Contact PAILA Studio
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
