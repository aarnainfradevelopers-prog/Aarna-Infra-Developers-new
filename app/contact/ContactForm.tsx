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
    "w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#800000] focus:ring-2 focus:ring-[#800000]/20";

  return (
    <div className={`${montserrat.className} w-full`}>
      <form onSubmit={handleSubmit} className="space-y-3.5">
        {/* Row 1: Name and Email - Side by side */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Enter Full Name"
              value={formData.name}
              onChange={handleChange}
              className={inputClasses}
              minLength={2}
              maxLength={100}
              required
            />
          </div>

          <div>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className={inputClasses}
              maxLength={254}
            />
          </div>
        </div>

        {/* Row 2: Phone Number - Full Width */}
        <div>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className={inputClasses}
            maxLength={15}
            required
          />
        </div>

        {/* Row 3: Interested Service Dropdown - Full Width */}
        <div>
          <select
            id="contact-service"
            name="project"
            value={formData.project}
            onChange={handleChange}
            className={`${inputClasses} ${
              !formData.project ? "text-gray-400" : ""
            }`}
            required
          >
            <option value="" disabled>
              Select Interested Service *
            </option>

            {projectOptions.map((project) => (
              <option key={project} value={project}>
                {project}
              </option>
            ))}
          </select>
        </div>

        {/* Row 4: Business Requirements - Full Width */}
        <div>
          <textarea
            id="contact-message"
            name="message"
            rows={3}
            placeholder="Business Requirements *"
            value={formData.message}
            onChange={handleChange}
            className={`${inputClasses} resize-none`}
            maxLength={2000}
          />
        </div>

        {status && (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-lg border p-3 text-xs leading-relaxed ${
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
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#B59054] px-5 py-3 text-sm font-bold text-[#800000] shadow-lg transition hover:bg-[#ffff33] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#800000]/30 border-t-[#800000]" />
              Submitting...
            </>
          ) : (
            <>
              Send Business Enquiry
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </>
          )}
        </button>

        <p className="text-center text-[10px] leading-relaxed text-gray-500">
          By submitting this form, you agree to be contacted by Aarna Infra Developers regarding your enquiry. See our{" "}
          <span className="font-semibold text-gray-700">Privacy Policy</span>.
        </p>
      </form>
    </div>
  );
}