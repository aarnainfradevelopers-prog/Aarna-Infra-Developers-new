"use client";

import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const projectOptions = [
  "Open Plots",
  "Apartments",
  "Luxury Villas",
  "Farm Lands",
  "Commercial Properties",
  "Other",
];

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    project: "",
    message: "",
  });

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);

    const phone = formData.phone.replace(/\D/g, "");

    if (formData.name.trim().length < 2) {
      setStatus({
        type: "error",
        message: "Please enter your full name.",
      });
      return;
    }

    if (phone.length !== 10) {
      setStatus({
        type: "error",
        message: "Please enter a valid 10-digit mobile number.",
      });
      return;
    }

    if (!formData.project) {
      setStatus({
        type: "error",
        message: "Please select a project.",
      });
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: "error",
        message:
          "Email service is not configured. Please contact the website administrator.",
      });
      return;
    }

    setLoading(true);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name.trim(),
          phone: phone,
          from_email: formData.email.trim(),
          project: formData.project,
          message: formData.message.trim(),
          submitted_at: new Date().toLocaleString("en-IN"),
        },
        { publicKey }
      );

      setStatus({
        type: "success",
        message:
          "Thank you! Your enquiry has been submitted successfully. Our team will contact you soon.",
      });

      setFormData({
        name: "",
        phone: "",
        email: "",
        project: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS submission failed:", error);

      setStatus({
        type: "error",
        message:
          "Unable to submit your enquiry right now. Please try again or call us directly.",
      });
    } finally {
      setLoading(false);
    }
  }

  const inputClasses =
    "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-amber-600 focus:bg-white focus:ring-2 focus:ring-amber-600/10";

  return (
    <div className={`${montserrat.className} w-full`}>
      <div className="mb-7">
        <span className="mb-3 inline-flex rounded-full bg-amber-50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-700">
          Get in Touch
        </span>

        <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Let&apos;s Find Your Dream Property
        </h2>

        <p className="mt-3 text-sm leading-6 text-gray-600">
          Share your requirements with us. Our property experts will help
          you find the right investment.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-sm font-semibold text-gray-800"
          >
            Full Name <span className="text-red-500">*</span>
          </label>

          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            className={inputClasses}
            minLength={2}
            maxLength={100}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-phone"
              className="mb-2 block text-sm font-semibold text-gray-800"
            >
              Mobile Number <span className="text-red-500">*</span>
            </label>

            <input
              id="contact-phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="10-digit mobile number"
              value={formData.phone}
              onChange={handleChange}
              className={inputClasses}
              maxLength={15}
              required
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block text-sm font-semibold text-gray-800"
            >
              Email Address
            </label>

            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              className={inputClasses}
              maxLength={254}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-project"
            className="mb-2 block text-sm font-semibold text-gray-800"
          >
            Interested In <span className="text-red-500">*</span>
          </label>

          <select
            id="contact-project"
            name="project"
            value={formData.project}
            onChange={handleChange}
            className={`${inputClasses} ${
              !formData.project ? "text-gray-400" : ""
            }`}
            required
          >
            <option value="" disabled>
              Select property type
            </option>

            {projectOptions.map((project) => (
              <option key={project} value={project}>
                {project}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-2 block text-sm font-semibold text-gray-800"
          >
            Your Requirements
          </label>

          <textarea
            id="contact-message"
            name="message"
            rows={4}
            placeholder="Tell us your preferred location, budget, or other requirements..."
            value={formData.message}
            onChange={handleChange}
            className={`${inputClasses} resize-y`}
            maxLength={2000}
          />
        </div>

        {status && (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-xl border p-4 text-sm leading-6 ${
              status.type === "success"
                ? "border-green-200 bg-green-50 text-green-800"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {status.message}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-amber-600/20 transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Submitting Enquiry...
            </>
          ) : (
            <>
              Submit Enquiry
              <span aria-hidden="true">→</span>
            </>
          )}
        </button>

        <p className="text-center text-xs leading-5 text-gray-500">
          Our team will contact you regarding your property enquiry.
        </p>
      </form>
    </div>
  );
}