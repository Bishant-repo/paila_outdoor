"use client";

import React from "react";
import { motion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 22,
  className = "",
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle mountain ridgeline graphic inspired directly by the PAILA logo crest.
 */
export function MountainRidgeLine({
  className = "",
  stroke = "#A67C3B",
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg
      viewBox="0 0 360 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <motion.path
        d="M4 39 C72 34, 114 25, 146 15 L162 21 L188 5 L212 22 L226 14 C258 26, 298 34, 356 39"
        stroke={stroke}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.3 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M168 24 L188 12 L205 24"
        stroke={stroke}
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.65 }}
        viewport={{ once: true }}
        transition={{ duration: 1.0, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/**
 * Editorial trail-footprint motif echoing the golden footprints of the official logo.
 */
export function FootprintTrail({ className = "" }: { className?: string }) {
  const steps = [
    { x: 18, y: 12, rotate: 16, delay: 0.1 },
    { x: 54, y: 26, rotate: 18, delay: 0.28 },
    { x: 96, y: 14, rotate: 12, delay: 0.46 },
    { x: 136, y: 28, rotate: 14, delay: 0.64 },
  ];

  return (
    <svg
      viewBox="0 0 172 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {steps.map((s, idx) => (
        <motion.g
          key={idx}
          transform={`translate(${s.x}, ${s.y}) rotate(${s.rotate})`}
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 0.75, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: s.delay }}
        >
          <ellipse cx="0" cy="0" rx="4.2" ry="6.8" fill="#A67C3B" opacity="0.65" />
          <circle cx="-2.4" cy="-9.2" r="1.15" fill="#A67C3B" opacity="0.7" />
          <circle cx="0.2" cy="-10" r="1.1" fill="#A67C3B" opacity="0.7" />
          <circle cx="2.6" cy="-9" r="0.95" fill="#A67C3B" opacity="0.7" />
        </motion.g>
      ))}
    </svg>
  );
}
