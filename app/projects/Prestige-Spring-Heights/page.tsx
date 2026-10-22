
import type { Metadata } from "next";
import Link from "next/link";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/Prestige-Spring-Heights`;

export const metadata: Metadata = {
  title:
    "Prestige Spring Heights | 3 & 4 BHK Apartments in Budvel, Hyderabad",
  description:
    "Explore Prestige Spring Heights in Budvel, Rajendhra Nagar, Hyderabad. Discover 3 and 4 BHK apartments, project amenities, and RERA details.",
  keywords: [
    "Prestige Spring Heights",
    "apartments in Budvel",
    "3 BHK flats Hyderabad",
    "4 BHK flats Hyderabad",
    "apartments in Rajendhra Nagar",
    "Aarna Infra Developers",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Prestige Spring Heights - Budvel, Hyderabad",
    description:
      "Explore 3 and 4 BHK apartments at Prestige Spring Heights.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${siteUrl}/assets/img/projects/apartments/Prestige-Spring-Heights-1.jpg`,
        width: 1200,
        height: 630,
        alt: "Prestige Spring Heights apartments",
      },
    ],
  },
};

const images = [
  {
    src: "/assets/img/projects/apartments/Prestige-Spring-Heights-1.jpg",
    alt: "Prestige Spring Heights residential towers",
  },
  {
    src: "/assets/img/projects/apartments/Prestige-Spring-Heights-2.jpg",
    alt: "Prestige Spring Heights amenities",
  },
  {
    src: "/assets/img/projects/apartments/Prestige-Spring-Heights-3.jpg",
    alt: "Prestige Spring Heights apartments",
  },
];

const summary = [
  ["Location", "Budvel, Rajendhra Nagar, Hyderabad"],
  ["Project Type", "Residential Apartments"],
  ["Project Area", "10.59 Acres"],
  ["Number of Towers", "4 Towers"],
  ["Floors", "G+34"],
  ["Configurations", "3 BHK & 4 BHK"],
  ["Approvals Listed", "HMDA & RERA"],
  ["RERA Number", "P02400009416"],
  ["Bank Loan", "Available as stated in project details"],
];

const amenities = [
  { icon: "🏊", label: "Swimming Pool" },
  { icon: "🏋️", label: "Fully Equipped Gym" },
  { icon: "🏃", label: "Jogging Track" },
  { icon: "🧘", label: "Yoga Pavilion" },
  { icon: "🎾", label: "Tennis Court" },
  { icon: "📹", label: "24/7 CCTV Surveillance" },
  { icon: "🏛️", label: "Clubhouse" },
  { icon: "🎬", label: "Mini Theatre" },
];

const locationHighlights = [
  "IT Hubs",
  "Schools & Colleges",
  "Healthcare Facilities",
  "Shopping & Entertainment",
  "Public Transportation",
  "Green Spaces & Recreation",
];

const faqs = [
  {
    q: "Where is Prestige Spring Heights located?",
    a: "The project is located in Budvel, Rajendhra Nagar, Hyderabad.",
  },
  {
    q: "What apartment configurations are available?",
    a: "The project information lists 3 BHK and 4 BHK apartments.",
  },
  {
    q: "What is the project area?",
    a: "The supplied project details state that the project covers 10.59 acres.",
  },
  {
    q: "How many towers are there?",
    a: "The project information lists four towers with a G+34 floor structure.",
  },
  {
    q: "What is the RERA number?",
    a: "The supplied page lists RERA registration number P02400009416. Verify the registration on the official RERA portal before relying on it.",
  },
  {
    q: "What amenities are listed?",
    a: "The listed amenities include a swimming pool, gym, jogging track, yoga pavilion, tennis court, CCTV surveillance, clubhouse, and mini theatre.",
  },
  {
    q: "Are bank loans available?",
    a: "The supplied project page states that bank loans are available. Confirm current eligibility and participating banks with the sales team.",
  },
  {
    q: "How can I arrange a site visit?",
    a: "Call +91 99593 54255 or contact the team through WhatsApp.",
  },
];

export default function PrestigeSpringHeightsPage() {
  return (
    <main className="overflow-hidden bg-[#F7F6F2] text-black">
      {/* HERO */}
      <section className="relative isolate overflow-hidden pt-16 sm:pt-20 lg:pt-24">
        <div className="absolute -right-24 top-10 -z-10 h-64 w-64 rounded-full border border-[#800000]/10 sm:h-96 sm:w-96" />
        <div className="absolute -left-20 bottom-0 -z-10 h-56 w-56 rounded-full bg-[#FFFF00]/20 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 sm:px-8 sm:pb-20 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:pb-24">
          <div>
            <span className="inline-flex rounded-full border border-[#800000]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#800000] sm:text-sm">
              Aarna Infra Developers
            </span>

            <p className="mb-3 mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-black/60">
              HMDA &amp; RERA Listed · 4 Towers · G+34
            </p>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Prestige Spring Heights
              <span className="mt-2 block text-[#800000]">
                3 &amp; 4 BHK Apartments in Budvel
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-black/75 sm:text-lg">
              Explore premium 3 BHK and 4 BHK apartments in Budvel,
              Rajendhra Nagar, Hyderabad. The project information
              describes a 10.59-acre residential community with four
              towers and lifestyle amenities.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#800000] px-7 py-3 font-bold text-white transition hover:-translate-y-1 hover:bg-black"
              >
                Contact on WhatsApp ↗
              </a>

              <a
                href="tel:+919959354255"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#800000]/30 bg-white px-7 py-3 font-bold text-[#800000] transition hover:bg-[#800000] hover:text-white"
              >
                Call for Details
              </a>
            </div>

            <nav
              aria-label="Breadcrumb"
              className="mt-9 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-black/50"
            >
              <Link href="/" className="hover:text-[#800000]">
                Home
              </Link>
              <span>/</span>
              <Link href="/projects" className="hover:text-[#800000]">
                Projects
              </Link>
              <span>/</span>
              <Link href="/apartments" className="hover:text-[#800000]">
                Apartments
              </Link>
              <span>/</span>
              <span className="text-[#800000]">
                Prestige Spring Heights
              </span>
            </nav>
          </div>

          <div className="relative">
            <div className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-3xl border-l-4 border-t-4 border-[#FFFF00] sm:-left-5 sm:-top-5 sm:h-32 sm:w-32" />

            <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl">
              <img
                src={images[0].src}
                alt={images[0].alt}
                fetchPriority="high"
                className="h-[300px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[430px] lg:h-[500px]"
              />

              <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/20 bg-black/60 p-5 text-white backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFFF00]">
                  Featured Project
                </p>
                <p className="mt-2 text-xl font-bold sm:text-2xl">
                  Prestige Spring Heights
                </p>
                <p className="mt-1 text-sm text-white/80">
                  Budvel · Rajendhra Nagar
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-2 -z-10 h-28 w-28 rounded-2xl bg-[#FFFF00] sm:-bottom-7 sm:-right-5 sm:h-40 sm:w-40" />
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-[#800000] via-[#FFFF00] to-[#800000]" />
      </section>

      {/* PROJECT STATS */}
      <section className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-xl md:grid-cols-4">
          {[
            { value: "10.59", label: "Acres Project" },
            { value: "4", label: "Towers · G+34" },
            { value: "3 & 4", label: "BHK Apartments" },
            { value: "RERA", label: "Number Listed" },
          ].map((item, index) => (
            <div
              key={item.label}
              className={`px-4 py-6 text-center transition hover:bg-[#FFFF00]/20 sm:px-6 sm:py-8 ${
                index !== 0 ? "border-l border-black/10" : ""
              }`}
            >
              <p className="text-xl font-black text-[#800000] sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-2 text-xs text-black/70 sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY AND SUMMARY */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:items-start lg:gap-16 lg:px-12">
        <div>
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth">
            {images.map((img) => (
              <div
                key={img.src}
                className="w-full shrink-0 snap-center overflow-hidden rounded-2xl border border-black/10 bg-white shadow-lg"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[480px]"
                />
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-xs font-semibold uppercase tracking-wider text-black/40">
            Swipe or scroll to view the gallery
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#800000]">
            Quick Summary
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#800000] sm:text-4xl">
            Prestige Spring Heights at a Glance
          </h2>

          <ul className="mt-6 divide-y divide-black/10 rounded-2xl border border-black/10 bg-white shadow-sm">
            {summary.map(([label, value]) => (
              <li
                key={label}
                className="flex items-start justify-between gap-4 px-4 py-4 text-sm sm:px-6 sm:text-base"
              >
                <strong className="text-black/70">{label}</strong>
                <span className="max-w-[60%] text-right text-black/80">
                  {value}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl border border-black/10 bg-white p-6 sm:p-8">
            <h3 className="text-xl font-extrabold text-[#800000] sm:text-2xl">
              Project Description
            </h3>
            <div className="mt-4 space-y-4 text-sm leading-7 text-black/75 sm:text-base sm:leading-8">
              <p className="font-bold text-black">
                A 10.59-Acre Apartment Community in Budvel
              </p>
              <p>
                Prestige Spring Heights is presented as a residential
                project offering 3 BHK and 4 BHK apartments in Budvel,
                Hyderabad. The supplied project information lists four
                towers rising to G+34 floors.
              </p>
              <p>
                Listed amenities include a clubhouse, swimming pool,
                gym, jogging track, yoga pavilion, tennis court, mini
                theatre, and CCTV surveillance.
              </p>
              <p>
                The location is described as offering access to IT
                hubs, educational institutions, healthcare facilities,
                shopping, and public transportation.
              </p>
              <p className="font-bold text-[#800000]">
                Contact Aarna Infra Developers for current pricing,
                availability, and site visit arrangements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#800000]">
            Lifestyle
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#800000] sm:text-4xl">
            Project Amenities
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-black/70">
            Amenities listed in the supplied Prestige Spring Heights
            project page.
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {amenities.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-3 rounded-xl border border-black/10 bg-[#F7F6F2] px-4 py-4 text-sm font-semibold transition hover:-translate-y-1 hover:border-[#800000]/30 hover:shadow-md"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFFF00]/40 text-xl">
                  {item.icon}
                </span>
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* LOCATION */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#800000]">
              Connectivity
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#800000] sm:text-4xl">
              Location Highlights
            </h2>
            <p className="mt-4 leading-7 text-black/70">
              Budvel, Rajendhra Nagar, Hyderabad is described in the
              project information as providing access to everyday
              services and important urban facilities.
            </p>

            <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {locationHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-black/10 bg-white p-4 text-sm font-semibold"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFFF00]/40 text-[#800000]">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
            <div className="border-b border-black/10 px-5 py-4">
              <h3 className="font-bold text-[#800000]">
                Project Location Map
              </h3>
            </div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6308.767565443801!2d78.38689915870019!3d17.31640500693099!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcbbf4a390d14c1%3A0x4f5b0692b08655d3!2sPrestige%20Spring%20Heights!5e0!3m2!1sen!2sin!4v1743405620981!5m2!1sen!2sin"
              title="Prestige Spring Heights location map"
              width="100%"
              height="420"
              className="w-full"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* VIDEO AND MASTER PLAN */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#800000]">
              Explore
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#800000] sm:text-4xl">
              Project Video &amp; Master Plan
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-black/10">
              <div className="border-b border-black/10 px-5 py-4 font-bold text-[#800000]">
                Project Video
              </div>
              <div className="aspect-video">
                <iframe
                  src="https://www.youtube.com/embed/Om1yQiCzwcU"
                  title="Prestige Spring Heights project video"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-black/10">
              <div className="border-b border-black/10 px-5 py-4 font-bold text-[#800000]">
                Master Plan
              </div>
              <img
                src="/assets/img/layouts/Prestige-Spring-Heights Layout.jpg"
                alt="Prestige Spring Heights master plan"
                loading="lazy"
                className="max-h-[460px] min-h-[280px] w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#800000]">
              FAQs
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#800000] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.q}
                open={index === 0}
                className="group rounded-2xl border border-black/10 bg-white px-5 py-5 sm:px-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#800000]">
                  <span>{faq.q}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFFF00] text-xl transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-7 text-black/75 sm:text-base">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-black/10 bg-white px-6 py-12 sm:px-10 sm:py-16 lg:px-16">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#800000]/10 sm:h-96 sm:w-96" />
          <div className="absolute -bottom-28 right-24 h-64 w-64 rounded-full bg-[#FFFF00]/20 blur-3xl" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
                Aarna Infra Developers
              </p>
              <h2 className="mt-4 text-3xl font-extrabold text-[#800000] sm:text-4xl lg:text-5xl">
                Interested in Prestige Spring Heights?
              </h2>
              <p className="mt-5 leading-7 text-black/70 sm:text-lg">
                Contact the team for current pricing, availability,
                apartment configurations, and site visit arrangements.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href="tel:+919959354255"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#800000] px-7 py-3 font-extrabold text-white transition hover:bg-black"
              >
                ☎ Call 99593 54255
              </a>
              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#800000]/30 px-7 py-3 font-bold text-[#800000] transition hover:bg-[#800000] hover:text-white"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY NAVIGATION */}
      <nav
        aria-label="Property categories"
        className="px-5 pb-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-3 rounded-2xl border border-black/10 bg-white p-5">
          <span
            aria-current="page"
            className="rounded-full bg-[#800000] px-5 py-3 text-sm font-bold text-white"
          >
            Apartments
          </span>
          <Link
            href="/openplots"
            className="rounded-full border border-black/15 px-5 py-3 text-sm font-semibold transition hover:border-[#800000] hover:text-[#800000]"
          >
            Open Plots
          </Link>
          <Link
            href="/farmlands"
            className="rounded-full border border-black/15 px-5 py-3 text-sm font-semibold transition hover:border-[#800000] hover:text-[#800000]"
          >
            Farm Lands
          </Link>
          <Link
            href="/villas-houses"
            className="rounded-full border border-black/15 px-5 py-3 text-sm font-semibold transition hover:border-[#800000] hover:text-[#800000]"
          >
            Villas &amp; Houses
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
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-sm font-extrabold text-white shadow-lg transition hover:scale-110"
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
