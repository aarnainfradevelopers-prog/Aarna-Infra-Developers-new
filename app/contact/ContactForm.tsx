"use client";

import { useId, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";

const projectOptions = [
  "Open Plots",
  "Apartments",
  "Luxury Villas",
  "Farm Lands",
  "Commercial Properties",
  "Other",
];

export default function ContactForm() {
  const formId = useId();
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

    const rawDigits = formData.phone.replace(/\D/g, "");
    const phone =
      rawDigits.length === 12 && rawDigits.startsWith("91")
        ? rawDigits.slice(2)
        : rawDigits.length === 11 && rawDigits.startsWith("0")
          ? rawDigits.slice(1)
          : rawDigits;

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

    setLoading(true);

    try {
      const trimmedName = formData.name.trim();
      const trimmedEmail = formData.email.trim();
      const trimmedMessage = formData.message.trim();

      const emailPromise =
        serviceId && templateId && publicKey
          ? emailjs.send(
              serviceId,
              templateId,
              {
                from_name: trimmedName,
                phone: phone,
                from_email: trimmedEmail,
                project: formData.project,
                message: trimmedMessage,
                submitted_at: new Date().toLocaleString("en-IN"),
              },
              { publicKey }
            )
          : Promise.reject(new Error("EmailJS is not configured."));

      const postCrmLead = async () => {
        const crmEndpoint =
          typeof window !== "undefined"
            ? `${window.location.origin}/api/crm-lead`
            : "/api/crm-lead";

        const sendOnce = async () => {
          const res = await fetch(crmEndpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            cache: "no-store",
            body: JSON.stringify({
              name: trimmedName,
              phone,
              email: trimmedEmail,
              project: formData.project,
              message: trimmedMessage,
              source: "Website Contact Form",
              pageUrl: typeof window !== "undefined" ? window.location.href : "",
            }),
          });
          if (!res.ok) {
            throw new Error(`CRM webhook returned ${res.status}`);
          }
        };

        try {
          await sendOnce();
        } catch {
          await sendOnce();
        }
      };

      const crmPromise = postCrmLead();

      const [emailResult, crmResult] = await Promise.allSettled([
        emailPromise,
        crmPromise,
      ]);

      if (crmResult.status === "rejected") {
        console.error("CRM submission failed:", crmResult.reason);
      }

      if (emailResult.status === "rejected") {
        console.error("EmailJS submission failed:", emailResult.reason);
      }

      if (
        emailResult.status === "rejected" &&
        crmResult.status === "rejected"
      ) {
        throw emailResult.reason;
      }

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
    "w-full rounded-xl border border-gold/35 bg-pearl px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-muted focus:border-maroon focus:ring-2 focus:ring-gold/30";

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <input
              id={`${formId}-name`}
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
              id={`${formId}-email`}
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

        <div>
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className={inputClasses}
            maxLength={20}
            required
          />
        </div>

        <div>
          <select
            id={`${formId}-service`}
            name="project"
            value={formData.project}
            onChange={handleChange}
            className={`${inputClasses} ${!formData.project ? "text-muted" : ""}`}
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

        <div>
          <textarea
            id={`${formId}-message`}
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
            className={`rounded-xl border p-3 text-xs leading-relaxed ${
              status.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {status.message}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full min-h-[46px] items-center justify-center gap-2 rounded-xl border border-gold/45 bg-maroon px-5 py-3 text-sm font-bold text-pearl shadow-md transition hover:bg-maroon-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-pearl/30 border-t-pearl" />
              Submitting...
            </>
          ) : (
            <>
              Send Business Enquiry
              <svg
                className="h-4 w-4 text-gold-light"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </>
          )}
        </button>

        <p className="text-center text-[11px] leading-relaxed text-muted">
          By submitting this form, you agree to be contacted by Aarna Infra
          Developers regarding your enquiry. See our{" "}
          <span className="font-semibold text-ink">Privacy Policy</span>.
        </p>
      </form>
    </div>
  );
}
