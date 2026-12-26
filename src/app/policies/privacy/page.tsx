import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, SITE_CONFIG } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How PAILA Footwear Nepal collects, safeguards, and uses customer contact, delivery, and newsletter information.",
  alternates: { canonical: "/policies/privacy" },
};

export default function PrivacyPolicyPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/policies/privacy" },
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
        <h1 className="mt-2 font-serif text-5xl font-normal">Privacy Policy</h1>
        <div className="mt-10 space-y-7 text-sm leading-relaxed text-[#5E5950]">
          <section>
            <h2 className="font-serif text-2xl text-[#151412]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you place an order, submit a Concept Edition reservation,
              subscribe to the PAILA Dispatch, or send a contact inquiry, we
              collect only the information you explicitly provide—such as your
              name, email address, phone number, and delivery address in Nepal.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#151412]">
              2. How We Use Your Data
            </h2>
            <p className="mt-2">
              Your details are used strictly to confirm footwear availability,
              coordinate courier delivery, answer sizing questions, and send
              optional release notes when you opt into our newsletter. We never
              sell or rent customer data to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#151412]">
              3. Local Browser Storage &amp; Deletion Requests
            </h2>
            <p className="mt-2">
              Your shopping bag and wishlist are stored locally in your browser
              for convenience. To request export or deletion of any inquiry,
              order, or subscription record, contact{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-[#A67C3B] underline"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
