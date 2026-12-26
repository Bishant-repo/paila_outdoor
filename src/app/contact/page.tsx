import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactFormClient } from "@/components/ContactFormClient";
import { buildBreadcrumbJsonLd, SITE_CONFIG } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact PAILA Studio — Kathmandu, Nepal",
  description:
    "Reach the PAILA footwear team in Kathmandu Valley for trekking boot sizing advice, Concept Edition inquiries, studio appointments, or expedition partnerships.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Namaste PAILA team, I would like to inquire about your footwear collection."
  )}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-10 lg:pt-36">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C3B]">
            Get in Touch
          </p>
          <h1 className="mt-2 font-serif text-5xl font-normal text-[#151412] sm:text-6xl">
            Speak With Our Studio
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#5E5950]">
            Whether you are preparing for a Himalayan pass, checking EU sizing
            with trekking socks, or inquiring about upcoming PAILA production
            batches, our Kathmandu team is glad to assist.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactFormClient />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="border border-[#151412]/10 bg-[#FAF8F4] p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
                Direct Channels
              </p>
              <dl className="mt-5 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A67C3B]" />
                  <div>
                    <dt className="font-semibold text-[#151412]">
                      Kathmandu Valley Studio
                    </dt>
                    <dd className="mt-0.5 text-[#5E5950]">
                      {SITE_CONFIG.location}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A67C3B]" />
                  <div>
                    <dt className="font-semibold text-[#151412]">Email</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="text-[#5E5950] hover:text-[#A67C3B]"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#A67C3B]" />
                  <div>
                    <dt className="font-semibold text-[#151412]">Telephone</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:${SITE_CONFIG.phone}`}
                        className="text-[#5E5950] hover:text-[#A67C3B]"
                      >
                        {SITE_CONFIG.phone}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#A67C3B]" />
                  <div>
                    <dt className="font-semibold text-[#151412]">
                      Studio Hours (NPT)
                    </dt>
                    <dd className="mt-0.5 text-[#5E5950]">
                      Sunday – Friday: 10:00 AM – 6:30 PM
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 border-t border-[#151412]/10 pt-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 bg-[#1F3126] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F4] transition-colors hover:bg-[#2B4133]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C9A363]" />
                  Chat on WhatsApp
                </a>
                <p className="mt-2 text-center text-[11px] text-[#5E5950]">
                  WhatsApp link ready — update `whatsappNumber` in site config
                  with your live business line.
                </p>
              </div>
            </div>

            <div className="border border-[#151412]/10 bg-[#EAE3D6]/70 p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
                Social Channels
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium uppercase tracking-[0.16em]">
                <a
                  href={SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#151412]/20 bg-[#FAF8F4] px-4 py-2 hover:border-[#151412]"
                >
                  Instagram
                </a>
                <a
                  href={SITE_CONFIG.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#151412]/20 bg-[#FAF8F4] px-4 py-2 hover:border-[#151412]"
                >
                  Facebook
                </a>
                <a
                  href={SITE_CONFIG.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#151412]/20 bg-[#FAF8F4] px-4 py-2 hover:border-[#151412]"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
