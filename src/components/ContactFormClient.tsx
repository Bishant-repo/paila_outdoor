"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function ContactFormClient() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Sizing & Fit Consultation",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please review your message fields.");
        return;
      }
      setStatus("success");
      setFeedback(data.confirmation);
      setForm({
        name: "",
        email: "",
        phone: "",
        subject: "Sizing & Fit Consultation",
        message: "",
      });
    } catch {
      setStatus("error");
      setFeedback("Unable to send message right now. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="border border-[#1F3126]/25 bg-[#FAF8F4] p-8 sm:p-10">
        <CheckCircle2 className="h-8 w-8 text-[#1F3126]" />
        <h2 className="mt-4 font-serif text-3xl text-[#151412]">
          Message Received
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#5E5950]">
          {feedback}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 border border-[#151412]/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#151412] hover:bg-[#151412] hover:text-[#FAF8F4]"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 border border-[#151412]/10 bg-[#FAF8F4] p-6 sm:p-10"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5950]"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className="mt-2 w-full border border-[#151412]/18 bg-[#F6F3EC] px-4 py-3 text-sm text-[#151412] focus:border-[#A67C3B] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5950]"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className="mt-2 w-full border border-[#151412]/18 bg-[#F6F3EC] px-4 py-3 text-sm text-[#151412] focus:border-[#A67C3B] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5950]"
          >
            Phone / WhatsApp (Optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+977 98..."
            className="mt-2 w-full border border-[#151412]/18 bg-[#F6F3EC] px-4 py-3 text-sm text-[#151412] focus:border-[#A67C3B] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-subject"
            className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5950]"
          >
            Topic *
          </label>
          <select
            id="contact-subject"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className="mt-2 w-full border border-[#151412]/18 bg-[#F6F3EC] px-4 py-3 text-sm text-[#151412] focus:border-[#A67C3B] focus:outline-none"
          >
            <option>Sizing &amp; Fit Consultation</option>
            <option>Concept Edition Pre-Order</option>
            <option>Order &amp; Delivery Support</option>
            <option>Wholesale / Expedition Partnerships</option>
            <option>Press &amp; Collaborations</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5950]"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your upcoming trek, sizing question, or inquiry..."
          className="mt-2 w-full border border-[#151412]/18 bg-[#F6F3EC] px-4 py-3 text-sm text-[#151412] focus:border-[#A67C3B] focus:outline-none"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-800">
          {feedback}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center gap-2.5 bg-[#151412] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F4] transition-colors hover:bg-[#A67C3B] disabled:opacity-60"
      >
        <Send className="h-3.5 w-3.5" />
        {status === "loading" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
