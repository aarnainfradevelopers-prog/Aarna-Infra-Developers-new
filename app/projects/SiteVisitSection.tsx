"use client";

import { useState } from "react";


type TimeSlot = {
  value: string;
  label: string;
};

type SiteVisitSectionProps = {
  submitSiteVisit: (formData: FormData) => void | Promise<void>;
  timeSlots: TimeSlot[];
};

export default function SiteVisitSection({
  submitSiteVisit,
  timeSlots,
}: SiteVisitSectionProps) {
  const [minDate] = useState(() => new Date().toLocaleDateString("en-CA"));

  return (
    <section
      id="site-visit"
      className="scroll-mt-24 px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#800000]">
            Visit Golden City
          </p>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#800000] sm:text-4xl lg:text-5xl">
            Book a Site Visit
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-black/70 sm:text-lg">
            Schedule a personalised visit to experience Golden City in person.
            Our team will coordinate your visit at your preferred date and time.
          </p>
        </div>

        <div className="grid gap-6 rounded-3xl border border-black/10 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2 lg:gap-10 lg:p-12">
          <div className="min-h-[280px] overflow-hidden rounded-2xl bg-black shadow-xl sm:min-h-[380px]">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            >
              <source src="/assets/img/car.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          <form action={submitSiteVisit} className="space-y-4">
            <input
              type="hidden"
              name="project_name"
              value="Golden City"
            />

            <div>
              <label
                htmlFor="inputName"
                className="mb-1 block text-xs font-bold uppercase tracking-wider text-black/60"
              >
                Full Name
              </label>

              <input
                required
                type="text"
                name="inputName"
                id="inputName"
                autoComplete="name"
                placeholder="Your name"
                className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm focus:border-[#800000] focus:outline-none focus:ring-2 focus:ring-[#800000]/20"
              />
            </div>

            <div>
              <label
                htmlFor="inputMobile"
                className="mb-1 block text-xs font-bold uppercase tracking-wider text-black/60"
              >
                Mobile Number
              </label>

              <input
                required
                type="tel"
                name="inputMobile"
                id="inputMobile"
                autoComplete="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                placeholder="10-digit mobile number"
                className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm focus:border-[#800000] focus:outline-none focus:ring-2 focus:ring-[#800000]/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="visitDate"
                  className="mb-1 block text-xs font-bold uppercase tracking-wider text-black/60"
                >
                  Date
                </label>

                <input
                  required
                  type="date"
                  name="visitDate"
                  id="visitDate"
                  min={minDate}
                  className="w-full min-w-0 rounded-xl border border-black/15 bg-white px-3 py-3 text-sm focus:border-[#800000] focus:outline-none focus:ring-2 focus:ring-[#800000]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="visitTime"
                  className="mb-1 block text-xs font-bold uppercase tracking-wider text-black/60"
                >
                  Time
                </label>

                <select
                  required
                  name="visitTime"
                  id="visitTime"
                  defaultValue=""
                  className="w-full min-w-0 rounded-xl border border-black/15 bg-white px-3 py-3 text-sm focus:border-[#800000] focus:outline-none focus:ring-2 focus:ring-[#800000]/20"
                >
                  <option value="" disabled>
                    Select
                  </option>

                  {timeSlots.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="textMessage"
                className="mb-1 block text-xs font-bold uppercase tracking-wider text-black/60"
              >
                Message
              </label>

              <textarea
                required
                name="textMessage"
                id="textMessage"
                rows={3}
                placeholder="Tell us about your requirements"
                className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm focus:border-[#800000] focus:outline-none focus:ring-2 focus:ring-[#800000]/20"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#800000] px-7 py-3 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-black"
            >
              Send Message 
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}