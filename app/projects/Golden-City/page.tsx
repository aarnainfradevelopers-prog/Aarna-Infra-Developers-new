
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Golden City | Open Plots in Sadashivpet",
  description:
    "Explore Golden City premium villa open plots in Sadashivpet by Aarna Infra Developers. Project amenities, approvals, location highlights and contact details.",
  alternates: {
    canonical: "https://aarnainfradevelopers.com/projects/Golden-City",
  },
};

const projectDetails = [
  { label: "Project Name", value: "Golden City" },
  { label: "Developer", value: "Aarna Infra Developers" },
  { label: "Location", value: "Sadashivpet Town, Mumbai Highway" },
  { label: "Landmark", value: "Near MRO Office & Bus Stand" },
  { label: "Project Type", value: "Villa Open Plots" },
  { label: "Project Size", value: "Proposed 20 Acres" },
  { label: "Approvals", value: "DTCP, RERA & Municipality" },
  { label: "DTCP Number", value: "0007/LO/3054/2024" },
  { label: "RERA Number", value: "P01100009959" },
  { label: "Bank Loan", value: "Available, subject to eligibility" },
];

const amenities = [
  "Plot Name Boards",
  "Landscaped Parks",
  "60 & 33 Feet CC Roads",
  "Mini Tankbund View",
  "Avenue Plantation",
  "Water Connection",
  "Grand Entrance Arch",
  "Compound Wall",
  "Indoor & Outdoor Games",
  "LED Street Lighting",
  "24/7 Security",
  "Electricity",
];

const locationHighlights = [
  { name: "SBI Bank", distance: "300 metres" },
  { name: "Post Office", distance: "150 metres" },
  { name: "Agriculture Office", distance: "200 metres" },
  { name: "Gurukul School", distance: "200 metres" },
  { name: "Bus Stand", distance: "300 metres" },
  { name: "Hospital", distance: "300 metres" },
  { name: "Bajaj Showroom", distance: "100 metres" },
  { name: "Revenue Office", distance: "200 metres" },
  { name: "MRO Office", distance: "Approx. 2 minutes" },
  { name: "MRF Company", distance: "Approx. 5 minutes" },
  { name: "RRR Corridor", distance: "Approx. 5 minutes" },
  { name: "ORR", distance: "Approx. 20 minutes" },
];

export default function GoldenCityPage() {
  return (
    <main className="min-h-screen bg-[#F7F6F2] text-gray-900">
      {/* Project Header */}
      <section className="bg-[#800000] px-5 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-yellow-300">
            Aarna Infra Developers
          </p>

          <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Golden City – Open Plots in Sadashivpet
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-8 text-white/85 sm:text-lg">
            Premium villa open plots in Sadashivpet Town, near Mumbai Highway,
            with planned roads, landscaped parks and convenient access to
            essential facilities.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {["DTCP Approved", "RERA Registered", "Municipality Approval"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold"
                >
                  {item}
                </span>
              )
            )}
          </div>

          <a
            href="https://wa.me/919959354255"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full bg-yellow-300 px-7 py-3 font-bold text-black transition hover:bg-white"
          >
            Enquire on WhatsApp ↗
          </a>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="mx-auto -mt-1 max-w-7xl px-5 py-8 sm:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { value: "20 Acres", label: "Proposed Project Size" },
            { value: "DTCP", label: "Project Approval" },
            { value: "RERA", label: "Registration" },
            { value: "60 & 33 ft", label: "CC Roads" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm"
            >
              <p className="text-2xl font-extrabold text-[#800000] sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-2 text-sm text-gray-600">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Project Overview */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#800000]">
              Project Overview
            </p>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Golden City at a Glance
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Golden City offers premium villa open plots in Sadashivpet Town.
              The project combines residential planning with convenient access
              to schools, hospitals, banks, government offices and transport
              facilities. The project details state that bank loan facilities
              are available, subject to the lender&apos;s terms.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
            {projectDetails.map((item, index) => (
              <div
                key={item.label}
                className={`grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[160px_1fr] sm:gap-4 ${
                  index !== projectDetails.length - 1
                    ? "border-b border-gray-100"
                    : ""
                }`}
              >
                <span className="text-sm font-semibold text-gray-500">
                  {item.label}
                </span>
                <span className="break-words text-sm font-bold text-gray-900 sm:text-base">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Description */}
      <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            About Golden City
          </h2>

          <div className="mt-6 max-w-5xl space-y-5 leading-8 text-gray-600">
            <p>
              Golden City is a proposed 20-acre villa open-plots project by
              Aarna Infra Developers in Sadashivpet Town, along Mumbai Highway.
              Its location offers access to nearby public services, educational
              facilities, healthcare and transportation.
            </p>

            <p>
              The project features 60-foot and 33-foot CC roads, landscaped
              parks, avenue plantation, water connections, electricity,
              LED street lighting, a grand entrance arch and a compound wall.
              Indoor and outdoor games are also listed among the amenities.
            </p>

            <p>
              Located near Sadashivpet Mini Tankbund, Golden City is presented
              as a residential plot option for buyers planning to build a home.
              Buyers should independently verify the current approvals, plot
              documents, availability and applicable charges before purchasing.
            </p>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-[#800000]">
            Facilities
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Project Amenities
          </h2>
          <p className="mt-4 leading-7 text-gray-600">
            Features listed for the Golden City project.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map((amenity, index) => (
            <div
              key={amenity}
              className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:border-[#800000]/40 hover:shadow-md"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-yellow-100 font-bold text-[#800000]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-semibold">{amenity}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Location Highlights */}
      <section className="bg-white px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-widest text-[#800000]">
            Connectivity
          </p>

          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Location Highlights
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-gray-600">
            Nearby facilities and approximate distances or travel times
            provided in the project details.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {locationHighlights.map((place) => (
              <div
                key={place.name}
                className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 p-5"
              >
                <span className="font-semibold">{place.name}</span>
                <span className="shrink-0 text-right text-sm font-bold text-[#800000]">
                  {place.distance}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approvals */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 className="text-3xl font-extrabold sm:text-4xl">
          Project Approvals
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "DTCP Approval",
              number: "0007/LO/3054/2024",
            },
            {
              title: "RERA Registration",
              number: "P01100009959",
            },
            {
              title: "Municipality",
              number: "Approval stated in project details",
            },
          ].map((approval) => (
            <div
              key={approval.title}
              className="rounded-2xl border border-gray-200 bg-white p-6"
            >
              <h3 className="text-lg font-bold text-[#800000]">
                {approval.title}
              </h3>
              <p className="mt-3 break-words text-gray-600">
                {approval.number}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-5 text-sm leading-6 text-gray-500">
          Approval information is reproduced from the supplied project
          details and should be verified with the relevant authorities.
        </p>
      </section>

      {/* Contact */}
      <section className="px-5 pb-16 sm:px-8 sm:pb-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#800000] px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-yellow-300">
                Aarna Infra Developers
              </p>

              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Interested in Golden City?
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-white/80">
                Contact the project team to enquire about plot availability,
                pricing, documentation and site visits.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href="tel:+919959354255"
                className="rounded-full bg-white px-7 py-3 text-center font-bold text-[#800000] transition hover:bg-yellow-300"
              >
                Call 99593 54255
              </a>

              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/50 px-7 py-3 text-center font-bold transition hover:bg-white hover:text-[#800000]"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
