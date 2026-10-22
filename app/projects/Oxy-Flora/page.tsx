import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/Oxy-Flora`;

const images = [
  {
    src: "/assets/img/projects/farmlands/Oxy-Flora-1.jpg",
    alt: "Oxy Flora farm lands entrance",
  },
  {
    src: "/assets/img/projects/farmlands/Oxy-Flora-2.jpg",
    alt: "Oxy Flora managed farm lands",
  },
  {
    src: "/assets/img/projects/farmlands/Oxy-Flora-3.jpg",
    alt: "Oxy Flora farm plots and trees",
  },
  {
    src: "/assets/img/projects/farmlands/Oxy-Flora-4.jpg",
    alt: "Oxy Flora gated farm land community",
  },
  {
    src: "/assets/img/projects/farmlands/Oxy-Flora-5.jpg",
    alt: "Oxy Flora farm land layout",
  },
];

const summary = [
  { label: "Location", value: "Nednur, Srisailam Highway" },
  { label: "Nearby Landmark", value: "Pharma City, Kandukur" },
  { label: "Project Type", value: "Managed Farm Lands" },
  { label: "Plot Sizes", value: "2–5 Guntas" },
  { label: "Plot Area", value: "242–605 sq. yds" },
  { label: "Phase 1", value: "8.22 Acres" },
  { label: "Proposed Total Area", value: "30 Acres" },
  { label: "Soil Type", value: "Red Sandy Soil" },
  { label: "Plantation", value: "20 Fruit Shrubs + 5 Trees" },
];

const amenities = [
  { icon: "🏡", label: "Customised Farmhouses" },
  { icon: "📹", label: "24/7 Security & CCTV" },
  { icon: "🌳", label: "Five Green Trees per Plot" },
  { icon: "🍎", label: "Twenty Fruit Shrubs per Plot" },
  { icon: "🌿", label: "Natural Parks" },
  { icon: "💧", label: "Drip Irrigation" },
  { icon: "🎠", label: "Children's Play Area" },
  { icon: "⚡", label: "Electricity Provision" },
  { icon: "🏕️", label: "Weekend Cottage Options" },
];

const highlights = [
  { icon: "✈️", label: "RGIA Airport — 20 min" },
  { icon: "🏙️", label: "LB Nagar — 30 min" },
  { icon: "🛣️", label: "ORR Exit 14 — 15 min" },
  { icon: "🏢", label: "Electronic City — 15 min" },
  { icon: "🏭", label: "Foxconn — 15 min" },
  { icon: "🏥", label: "Medical College — 10 min" },
  { icon: "🛕", label: "Maisigandi Temple — 10 min" },
  { icon: "🏢", label: "Wipro, TCS & Amazon — 15 min" },
  { icon: "🌱", label: "Pharma City — 6 min" },
];

const faqs = [
  {
    q: "Where is Oxy Flora located?",
    a: "Oxy Flora is located at Nednur on Srisailam Highway, near Pharma City, Kandukur.",
  },
  {
    q: "What plot sizes are available?",
    a: "The listed plot sizes range from 2 to 5 Guntas, approximately 242–605 square yards.",
  },
  {
    q: "What is the total project area?",
    a: "Phase 1 covers 8.22 acres, with a proposed total project area of 30 acres.",
  },
  {
    q: "What plantation is included?",
    a: "The project details specify 20 fruit shrubs and five green trees per plot.",
  },
  {
    q: "What amenities are available?",
    a: "Listed amenities include drip irrigation, electricity provision, security, CCTV, natural parks, and a children's play area.",
  },
  {
    q: "Is farmhouse construction support available?",
    a: "The project information mentions engineering support for farmhouse construction. Confirm the scope, charges, and applicable permissions with the developer.",
  },
  {
    q: "How can I arrange a site visit?",
    a: "Call +91 99593 54255 or contact the team through WhatsApp to coordinate a site visit.",
  },
];

export const metadata: Metadata = {
  title:
    "Oxy Flora Farm Lands in Nednur near Pharma City | Aarna Infra Developers",
  description:
    "Explore Oxy Flora managed farm lands at Nednur on Srisailam Highway near Pharma City, Kandukur. Discover 2–5 Gunta plots, plantation, drip irrigation, and project amenities.",
  keywords: [
    "Oxy Flora",
    "Oxy Flora farm lands",
    "farm lands in Nednur",
    "farm lands near Pharma City",
    "farm lands near Srisailam Highway",
    "farm lands in Kandukur",
    "managed farm lands near Hyderabad",
    "farm plots with drip irrigation",
    "Aarna Infra Developers",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Oxy Flora Farm Lands | Aarna Infra Developers",
    description:
      "Explore managed farm lands at Nednur near Pharma City, Kandukur.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${siteUrl}${images[0].src}`,
        width: 1200,
        height: 630,
        alt: "Oxy Flora farm lands",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function OxyFloraPage() {
  return (
    <main
      id="top"
      className="overflow-hidden bg-[#F7F6F2] text-black"
    >
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute -right-24 top-10 -z-10 h-64 w-64 rounded-full border border-[#800000]/10 sm:h-96 sm:w-96" />
        <div className="absolute -left-20 bottom-0 -z-10 h-56 w-56 rounded-full bg-[#FFFF00]/20 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:pb-24 lg:pt-24">
          <div>
            <span className="inline-flex rounded-full border border-[#800000]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#800000]">
              Aarna Infra Developers
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-[#800000] sm:text-5xl lg:text-6xl">
              Oxy Flora
              <span className="mt-2 block text-black">
                Managed Farm Lands
              </span>
            </h1>

            <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-black/70 sm:text-base">
              <span aria-hidden="true">📍</span>
              Nednur, Srisailam Highway, near Pharma City
            </p>

            <p className="mt-6 max-w-xl text-base leading-8 text-black/70 sm:text-lg">
              Discover a nature-focused farm land community with planned
              plantation, drip irrigation, open spaces, and farmhouse
              possibilities near Kandukur.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="tel:+919959354255"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#800000] px-7 py-3 font-bold text-white transition hover:-translate-y-1 hover:bg-black"
              >
                Call for Details
              </a>

              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#800000]/30 bg-white px-7 py-3 font-bold text-[#800000] transition hover:bg-[#800000] hover:text-white"
              >
                WhatsApp Us
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { value: "8.22", label: "Acres Phase 1" },
                { value: "2–5", label: "Guntas per Plot" },
                { value: "20 + 5", label: "Plantation" },
                { value: "24/7", label: "Security Listed" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-black/10 bg-white p-4"
                >
                  <p className="text-xl font-black text-[#800000] sm:text-2xl">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-black/60">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-[#FFFF00]/40 blur-xl" />

            <div className="relative overflow-hidden rounded-[1.5rem] border border-black/10 bg-white p-2 shadow-xl">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.2rem]">
                <Image
                  src={images[0].src}
                  alt={images[0].alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition duration-700 hover:scale-105"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
                <div>
                  <p className="text-lg font-extrabold text-[#800000]">
                    Oxy Flora
                  </p>
                  <p className="mt-1 text-sm text-black/60">
                    Nednur, Kandukur
                  </p>
                </div>

                <span className="rounded-full bg-[#FFFF00]/50 px-4 py-2 text-xs font-bold text-[#800000]">
                  Farm Lands
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT SUMMARY */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
              Project Overview
            </p>

            <h2 className="mt-3 text-3xl font-black text-[#800000] sm:text-4xl">
              Oxy Flora Project Details
            </h2>

            <p className="mt-4 leading-7 text-black/70">
              Explore the project information, plot sizes, land features,
              plantation, and utilities listed for Oxy Flora.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {summary.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-black/10 bg-white p-5 transition hover:-translate-y-1 hover:border-[#800000]/30 hover:shadow-lg sm:p-6"
              >
                <p className="text-sm font-semibold text-black/50">
                  {item.label}
                </p>
                <p className="mt-2 text-lg font-extrabold leading-7 text-[#800000]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative min-h-[280px] overflow-hidden rounded-3xl sm:min-h-[420px]">
            <Image
              src={images[1].src}
              alt={images[1].alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
              About the Project
            </p>

            <h2 className="mt-3 text-3xl font-black leading-tight text-[#800000] sm:text-4xl">
              A Green Space for Your Farmhouse Plans
            </h2>

            <p className="mt-5 leading-8 text-black/70">
              Oxy Flora is described as a managed farm land project at
              Nednur on Srisailam Highway, near Pharma City, Kandukur.
              Phase 1 is listed as 8.22 acres, with a proposed total
              development area of 30 acres.
            </p>

            <p className="mt-4 leading-8 text-black/70">
              The project information lists plots measuring 2–5 Guntas,
              red sandy soil, drip irrigation, electricity provision,
              and plantation of 20 fruit shrubs and five green trees
              per plot.
            </p>

            <p className="mt-4 leading-8 text-black/70">
              Additional features listed include security, CCTV,
              natural parks, a children's play area, and engineering
              support for farmhouse construction. Please confirm the
              final inclusions, applicable permissions, and charges
              directly with the developer.
            </p>

            <a
              href="https://wa.me/919959354255"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex rounded-full bg-[#800000] px-7 py-3 font-bold text-white transition hover:bg-black"
            >
              Enquire About Oxy Flora
            </a>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
              Project Gallery
            </p>

            <h2 className="mt-3 text-3xl font-black text-[#800000] sm:text-4xl">
              Explore Oxy Flora
            </h2>

            <p className="mt-4 leading-7 text-black/70">
              View the project images and farm land layout.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((image, index) => (
              <div
                key={image.src}
                className={`group relative overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm ${
                  index === 0 ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-5 pt-12">
                  <p className="font-bold text-white">
                    {index === 0
                      ? "Oxy Flora Project"
                      : `Oxy Flora View ${index + 1}`}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
              Project Features
            </p>

            <h2 className="mt-3 text-3xl font-black text-[#800000] sm:text-4xl">
              Amenities at Oxy Flora
            </h2>

            <p className="mt-4 leading-7 text-black/70">
              Features listed in the project information.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {amenities.map((amenity) => (
              <div
                key={amenity.label}
                className="flex items-center gap-4 rounded-2xl border border-black/10 bg-[#F7F6F2] p-5 transition hover:border-[#800000]/30 hover:shadow-md"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFFF00]/40 text-2xl">
                  {amenity.icon}
                </span>

                <h3 className="font-bold text-[#800000]">
                  {amenity.label}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION ADVANTAGES */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
              Connectivity
            </p>

            <h2 className="mt-3 text-3xl font-black text-[#800000] sm:text-4xl">
              Location Advantages
            </h2>

            <p className="mt-5 leading-8 text-black/70">
              Oxy Flora is located at Nednur on Srisailam Highway.
              The following approximate travel times are listed in
              the supplied project information. Actual travel times
              may vary depending on the route and traffic.
            </p>

            <div className="mt-7 overflow-hidden rounded-2xl border border-black/10 bg-white">
              {highlights.map((item, index) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-4 px-4 py-4 sm:px-5 ${
                    index !== highlights.length - 1
                      ? "border-b border-black/10"
                      : ""
                  }`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFFF00]/40 text-lg">
                    {item.icon}
                  </span>

                  <p className="text-sm font-semibold text-black/80 sm:text-base">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
            <div className="border-b border-black/10 px-5 py-4">
              <h3 className="font-extrabold text-[#800000]">
                Oxy Flora Location Map
              </h3>
            </div>

            <iframe
              title="Oxy Flora location map"
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3814.8029486403602!2d78.44381407515691!3d17.033332983794736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTfCsDAyJzAwLjAiTiA3OMKwMjYnNDcuMCJF!5e0!3m2!1sen!2sin!4v1708342846115!5m2!1sen!2sin"
              width="100%"
              height="450"
              className="block w-full"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* VIDEO AND LAYOUT */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
              Discover More
            </p>

            <h2 className="mt-3 text-3xl font-black text-[#800000] sm:text-4xl">
              Project Video & Layout
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-black/10">
              <div className="border-b border-black/10 px-5 py-4">
                <h3 className="font-bold text-[#800000]">
                  Project Video
                </h3>
              </div>

              <video
                controls
                preload="metadata"
                className="aspect-video w-full bg-black"
              >
                <source
                  src="/assets/img/videos/Oxy-Flora.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            </div>

            <div className="overflow-hidden rounded-2xl border border-black/10">
              <div className="border-b border-black/10 px-5 py-4">
                <h3 className="font-bold text-[#800000]">
                  Layout Plan
                </h3>
              </div>

              <div className="relative min-h-[300px] bg-white sm:min-h-[420px]">
                <Image
                  src="/assets/img/layouts/Oxy-Flora Layout.jpg"
                  alt="Oxy Flora farm land layout plan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-3"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
              FAQs
            </p>

            <h2 className="mt-3 text-3xl font-black text-[#800000] sm:text-4xl">
              Frequently Asked Questions
            </h2>

            <p className="mt-4 leading-7 text-black/70">
              Find answers to common questions about Oxy Flora.
            </p>
          </div>

          <div className="mt-9 space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.q}
                open={index === 0}
                className="group rounded-2xl border border-black/10 bg-white p-5 sm:p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#800000]">
                  <span>{faq.q}</span>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFFF00] text-xl transition group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 text-sm leading-7 text-black/70 sm:text-base">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#800000] px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-16">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/20 sm:h-96 sm:w-96" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#FFFF00]">
                Aarna Infra Developers
              </p>

              <h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                Interested in Oxy Flora?
              </h2>

              <p className="mt-5 leading-7 text-white/80 sm:text-lg">
                Contact our team for current availability, pricing,
                project details, and site visit arrangements.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href="tel:+919959354255"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#FFFF00] px-7 py-3 font-extrabold text-[#800000] transition hover:bg-white"
              >
                ☎ Call 99593 54255
              </a>

              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-7 py-3 font-bold text-white transition hover:bg-white hover:text-[#800000]"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PROPERTY CATEGORY LINKS */}
      <nav
        aria-label="Property categories"
        className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 rounded-2xl border border-black/10 bg-white p-5">
          <Link
            href="/apartments"
            className="rounded-full border border-black/15 px-5 py-3 text-sm font-semibold transition hover:border-[#800000] hover:text-[#800000]"
          >
            Apartments
          </Link>

          <Link
            href="/openplots"
            className="rounded-full border border-black/15 px-5 py-3 text-sm font-semibold transition hover:border-[#800000] hover:text-[#800000]"
          >
            Open Plots
          </Link>

          <span
            aria-current="page"
            className="rounded-full bg-[#800000] px-5 py-3 text-sm font-bold text-white"
          >
            Farm Lands
          </span>

          <Link
            href="/villas-houses"
            className="rounded-full border border-black/15 px-5 py-3 text-sm font-semibold transition hover:border-[#800000] hover:text-[#800000]"
          >
            Villas & Houses
          </Link>
        </div>
      </nav>

      {/* FLOATING CONTACT BUTTONS */}
      <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3 sm:bottom-7 sm:right-6">
        <a
          href="https://wa.me/919959354255"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-xs font-black text-white shadow-lg transition hover:scale-110"
        >
          WA
        </a>

        <a
          href="tel:+919959354255"
          aria-label="Call Aarna Infra Developers"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#800000] text-xl text-white shadow-lg transition hover:scale-110"
        >
          ☎
        </a>
      </div>
    </main>
  );
}