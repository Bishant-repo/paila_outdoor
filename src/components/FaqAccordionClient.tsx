"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    q: "What does 'Concept Edition' mean on PAILA footwear?",
    a: "We believe in complete transparency with our community. Concept Editions are original PAILA footwear designs presented during pre-production development. Submitting a bag reservation lets our studio record your preferred EU size and colorway without taking online payment until final factory specifications and physical stock are confirmed.",
  },
  {
    q: "How should I size trekking boots for Nepal's trails?",
    a: "Measure your foot length in centimeters late in the afternoon while wearing your preferred merino trekking socks. On multi-day Himalayan treks, feet swell slightly with altitude and long descents; if you fall between EU sizes, we recommend sizing up one size on high-cut trekking boots so you maintain a thumb's width of space ahead of your toes.",
  },
  {
    q: "Where does PAILA deliver within Nepal?",
    a: "Confirmed in-stock orders ship across Kathmandu Valley (Kathmandu, Lalitpur, Bhaktapur) in 1–2 business days and across Pokhara, Chitwan, Biratnagar, Butwal, Dharan, and major Nepal towns in 2–5 business days via tracked courier.",
  },
  {
    q: "Which payment methods are supported in Nepal?",
    a: "We support Pre-Order Reservations (pay upon confirmation) and Cash on Delivery across major Nepal cities. Official digital wallet integrations for eSewa and Khalti are built into our checkout roadmap and will activate once live merchant onboarding completes for verified production batches.",
  },
  {
    q: "Can I exchange sizes if the fit isn't right?",
    a: "Yes. Unworn footwear in original packaging may be exchanged for another EU size or returned within 14 days of delivery. We suggest testing fit indoors on a clean floor for 20–30 minutes before taking new boots onto outdoor stone trails.",
  },
  {
    q: "How should I care for nubuck and suede outdoor footwear?",
    a: "After every trek, remove laces and insoles, brush off dry dust with a soft nylon or horsehair brush, rinse mud gently with lukewarm water, and air-dry naturally at room temperature away from heaters or direct sunlight. Reapply a breathable water-repellent nubuck/suede protector seasonally.",
  },
];

export function FaqAccordionClient() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#151412]/12 border-y border-[#151412]/12">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q} className="py-5">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="font-serif text-2xl text-[#151412]">
                {item.q}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#A67C3B] transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <p className="mt-3 pr-8 text-sm leading-relaxed text-[#5E5950]">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
