"use client";

import { useEffect, useState, type FormEvent } from "react";

const TIMES = [
  "06:00 AM", "06:30 AM", "07:00 AM", "07:30 AM", "08:00 AM", "08:30 AM",
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
  "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM",
  "06:00 PM",
];

export default function SiteVisitWhatsAppForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setMinDate(new Date().toLocaleDateString("en-CA"));
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const digits = phone.replace(/\D/g, "");
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (digits.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!date || !time) {
      setError("Please select your preferred visit date and time.");
      return;
    }

    const text = [
      "SITE VISIT REQUEST — SLN Sundaram Palm Villas",
      `Name: ${name.trim()}`,
      `Mobile: ${phone.trim()}`,
      `Preferred Date: ${date}`,
      `Preferred Time: ${time}`,
      `Message: ${message.trim() || "Please share availability and site visit details."}`,
    ].join("\n");

    const url = `https://wa.me/919959354255?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
        >
          {error}
        </p>
      )}
      {submitted && (
        <p
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800"
        >
          WhatsApp has been opened with your site visit details. Our team will assist you shortly.
        </p>
      )}

      <div>
        <label htmlFor="visitor-name" className="mb-2 block text-sm font-semibold">
          Full Name *
        </label>
        <input
          id="visitor-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className="min-h-12 w-full rounded-xl border border-black/15 bg-white px-4 outline-none transition focus:border-[#780202] focus:ring-2 focus:ring-[#780202]/10"
        />
      </div>

      <div>
        <label htmlFor="visitor-mobile" className="mb-2 block text-sm font-semibold">
          Mobile Number *
        </label>
        <input
          id="visitor-mobile"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Enter your mobile number"
          className="min-h-12 w-full rounded-xl border border-black/15 bg-white px-4 outline-none transition focus:border-[#780202] focus:ring-2 focus:ring-[#780202]/10"
        />
      </div>

      <div>
        <label htmlFor="visitor-date" className="mb-2 block text-sm font-semibold">
          Preferred Visit Date *
        </label>
        <input
          id="visitor-date"
          name="date"
          type="date"
          required
          min={minDate || undefined}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="min-h-12 w-full rounded-xl border border-black/15 bg-white px-4 outline-none transition focus:border-[#780202] focus:ring-2 focus:ring-[#780202]/10"
        />
      </div>

      <div>
        <label htmlFor="visitor-time" className="mb-2 block text-sm font-semibold">
          Preferred Visit Time *
        </label>
        <select
          id="visitor-time"
          name="time"
          required
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="min-h-12 w-full rounded-xl border border-black/15 bg-white px-4 outline-none transition focus:border-[#780202] focus:ring-2 focus:ring-[#780202]/10"
        >
          <option value="" disabled>
            Select a time
          </option>
          {TIMES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="visitor-message" className="mb-2 block text-sm font-semibold">
          Message *
        </label>
        <textarea
          id="visitor-message"
          name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what you would like to know"
          className="w-full resize-y rounded-xl border border-black/15 bg-white px-4 py-3 outline-none transition focus:border-[#780202] focus:ring-2 focus:ring-[#780202]/10"
        />
      </div>

      <button
        type="submit"
        className="flex min-h-12 w-full items-center justify-center rounded-full bg-[#780202] px-6 py-3 text-center font-bold text-white transition hover:bg-[#521220]"
      >
        Continue Enquiry on WhatsApp ↗
      </button>
    </form>
  );
}
