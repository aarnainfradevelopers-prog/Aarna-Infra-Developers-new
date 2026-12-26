import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import DevelopmentProgressSection from "../../components/DevelopmentProgressSection";
import { ProjectJsonLd, CorridorRelatedLinks } from "../../components/ProjectStructuredData";

export const dynamic = "force-dynamic";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/Golden-City`;

export const metadata: Metadata = {
  title: "Golden City – Villa Plots in Sadashivpet",
  description:
    "Explore Golden City villa open plots in Sadashivpet on Mumbai Highway near MRO Office. Proposed 20 acres, DTCP & RERA approved with 60 ft CC roads and tankbund view.",
  keywords: [
    "villa plots in Sadashivpet",
    "Golden City Sadashivpet",
    "plots on Mumbai Highway",
    "plots on NH-65",
    "DTCP approved plots Sadashivpet",
    "RERA approved plots Sadashivpet",
    "plots near ORR Hyderabad",
    "residential plots Sadashivpet",
    "gated community plots Sadashivpet",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Villa Plots in Sadashivpet | Golden City | Aarna Infra Developers",
    description: "DTCP & RERA approved villa plots on Mumbai Highway with tankbund view.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${siteUrl}/assets/img/golden-city/image-1.jpg`,
        width: 1200,
        height: 630,
        alt: "Golden City project in Sadashivpet",
      },
    ],
  },
};

const images = [
  {
    src: "/img/golden-city/image-1.jpg",
    alt: "Golden City open plots Sadashivpet — project view",
  },
  {
    src: "/img/golden-city/image-2.jpg",
    alt: "Golden City villa plots Sadashivpet — CC road view",
  },
  {
    src: "/img/golden-city/image-3.jpg",
    alt: "Golden City DTCP approved plots near Mumbai Highway",
  },
  {
    src: "/img/golden-city/image-4.jpg",
    alt: "Golden City RERA approved plots Sadashivpet — landscaped view",
  },
] as const;

const summary = [
  { label: "Location", value: "Sadashivpet Town, Mumbai Highway" },
  { label: "Landmark", value: "Near MRO Office & Bus Stand" },
  { label: "Project Type", value: "Villa Open Plots" },
  { label: "Approval", value: "DTCP & RERA & Municipality" },
  { label: "DTCP No.", value: "007/LO/3054/2024" },
  { label: "RERA No.", value: "P01100009959" },
  { label: "Project Size", value: "Proposed 20 Acres" },
  { label: "Bank Loan", value: "Available" },
] as const;

const amenities = [
  { icon: "📛", label: "Plot With Name Board" },
  { icon: "🌳", label: "Landscaped Parks" },
  { icon: "🛣", label: "60 & 33 Feet CC Roads" },
  { icon: "🌊", label: "Mini Tankbund View" },
  { icon: "🌿", label: "Avenue Plantation" },
  { icon: "💧", label: "Water Connection" },
  { icon: "🚪", label: "Grand Entrance Arch" },
  { icon: "🧱", label: "Compound Wall" },
  { icon: "🎮", label: "Indoor & Outdoor Games" },
] as const;

const highlights = [
  { icon: "🏦", label: "SBI Bank — 300 M" },
  { icon: "📮", label: "Post Office — 150 M" },
  { icon: "🌱", label: "Agriculture Office — 200 M" },
  { icon: "🏫", label: "Gurukul School — 200 M" },
  { icon: "🚌", label: "Bus Stand — 300 M" },
  { icon: "🏥", label: "Hospital — 300 M" },
  { icon: "🏍", label: "Bajaj Showroom — 100 M" },
  { icon: "🏛", label: "Revenue Office — 200 M" },
  { icon: "🏢", label: "MRO Office — 2 Min" },
  { icon: "🏭", label: "MRF Company — 5 Min" },
  { icon: "🛣", label: "RRR — 5 Min" },
  { icon: "🛤", label: "ORR — 20 Min" },
] as const;

const stats = [
  { value: "20", label: "Acres (Proposed)" },
  { value: "DTCP", label: "RERA & Municipality" },
  { value: "60/33", label: "Feet CC Roads" },
  { value: "24/7", label: "Security & Power" },
] as const;

const faqs = [
  {
    q: "Where is Golden City located in Sadashivpet?",
    a: "Golden City is located in Sadashivpet Town on the Mumbai Highway, near the MRO Office, Bus Stand, and Sadashivpet Mini Tankbund.",
  },
  {
    q: "Is Golden City DTCP, RERA and Municipality approved?",
    a: "The project details list DTCP No. 007/LO/3054/2024 and RERA No. P01100009959, along with Municipality approval. Verify the documents before purchasing.",
  },
  {
    q: "What amenities does Golden City offer?",
    a: "Listed amenities include CC roads, landscaped parks, avenue plantation, water connection, entrance arch, compound wall, games, and plot name boards.",
  },
  {
    q: "Is bank loan available?",
    a: "Bank loan availability is stated in the project details. Confirm eligibility and terms with the lender.",
  },
  {
    q: "How do I book a site visit?",
    a: "Contact our team via our Contact page or contact the team through WhatsApp.",
  },
] as const;

export default function GoldenCityPage() {
  return (
    <main id="top" className="overflow-hidden bg-[#F9F6EF] text-[#292321]">
      <ProjectJsonLd
        name="Golden City"
        pageUrl={pageUrl}
        categoryName="Open Plots"
        categoryUrl="/openplots"
        faqs={faqs}
      />
      {/* HERO */}
      <section className="relative isolate overflow-hidden pt-16 sm:pt-20 lg:pt-24">
        <div className="absolute -right-24 top-10 -z-10 h-64 w-64 rounded-full border border-[#780202]/10 sm:h-96 sm:w-96" />
        <div className="absolute -left-20 bottom-0 -z-10 h-56 w-56 rounded-full bg-[#EFF3EF]/80 blur-3xl" />

        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 pb-16 sm:px-8 sm:pb-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-12 lg:pb-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#780202]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#780202] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#780202]" />
              Aarna Infra Developers
            </div>

            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#857A70]">
              DTCP · RERA · Municipality Approval
            </p>

            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl md:text-5xl lg:text-5xl">
              Open Plots
              <span className="mt-2 block text-[#780202]">
                in Sadashivpet  Golden City
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#5D554F] sm:text-lg">
              Premium villa open plots at Sadashivpet Town on Mumbai Highway,
              near Mini Tankbund, MRO Office and Bus Stand. Project features
              include 60 and 33 feet CC roads, landscaped parks, and water
              connection.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#780202] px-7 py-3 font-bold text-white transition hover:-translate-y-1 hover:bg-[#780202]"
              >
                Contact on WhatsApp ↗
              </a>
              <a
                href="tel:+919959354255"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#780202]/35 bg-white px-7 py-3 font-bold text-[#780202] transition hover:bg-[#780202] hover:text-white"
              >
                Call Our Team
              </a>
            </div>

            <nav
              aria-label="Breadcrumb"
              className="mt-10 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#857A70]"
            >
              <Link href="/" className="hover:text-[#780202]">
                Home
              </Link>
              <span>/</span>
              <Link href="/projects" className="hover:text-[#780202]">
                Projects
              </Link>
              <span>/</span>
              <Link href="/openplots" className="hover:text-[#780202]">
                Open Plots
              </Link>
              <span>/</span>
              <span className="text-[#780202]">Golden City</span>
            </nav>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl">
              <div className="relative h-[300px] w-full sm:h-[430px] lg:h-[500px]">
                <Image
                  src={images[0].src}
                  alt={images[0].alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition duration-700 hover:scale-105"
                />
              </div>
              <div className="absolute bottom-5 left-5 right-5 rounded-xl bg-black/60 p-5 text-white backdrop-blur-md">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B59054]">
                  Featured Project
                </p>
                <p className="mt-2 text-2xl font-bold">Golden City</p>
                <p className="mt-1 text-sm text-white/80">
                  Sadashivpet Town, Mumbai Highway
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="h-1 w-full bg-gradient-to-r from-[#780202] via-[#B59054] to-[#780202]" />
      </section>

      {/* STATS */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-xl md:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="px-4 py-6 text-center sm:px-6 sm:py-8">
              <p className="text-xl font-black text-[#780202] sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-2 text-xs text-[#5D554F] sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECT DETAILS */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {images.map((img) => (
            <div
              key={img.src}
              className="relative h-64 overflow-hidden rounded-2xl border border-black/10 bg-white"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E6E3B]">
            Quick Summary
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#292321] sm:text-4xl">
            Golden City at a Glance
          </h2>

          <ul className="mt-6 divide-y divide-black/10 rounded-2xl border border-black/10 bg-white">
            {summary.map((item) => (
              <li
                key={item.label}
                className="flex items-center justify-between gap-4 px-5 py-3 text-sm sm:text-base"
              >
                <strong className="text-[#5D554F]">{item.label}</strong>
                <span className="text-right text-[#5D554F]">{item.value}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl border border-black/10 bg-white p-6 sm:p-8">
            <h3 className="text-2xl font-extrabold text-[#292321]">
              Project Description
            </h3>
            <div className="mt-4 space-y-4 text-sm leading-7 text-[#5D554F] sm:text-base">
              <p>
                <strong>Live in Comfort, Safety and Serenity at Golden City.</strong>
              </p>
              <p>
                Golden City offers villa open plots in Sadashivpet. The listed
                features include landscaped parks, views of Sadashivpet Mini
                Tankbund, and bank loan options subject to lender approval.
              </p>
              <p>
                Project features include 60 and 33 feet CC roads, water
                connection, avenue plantation, entrance arch, compound wall,
                and indoor and outdoor games.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AMENITIES AND LOCATION */}
      <section className="px-5 pb-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E6E3B]">
              Amenities
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#292321] sm:text-4xl">
              Project Amenities
            </h2>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {amenities.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl border border-black/10 bg-white px-4 py-3 text-sm shadow-sm"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#B59054]/30 text-lg">
                    {item.icon}
                  </span>
                  {item.label}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E6E3B]">
              Location
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#292321] sm:text-4xl">
              Location Highlights
            </h2>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl border border-black/10 bg-white px-4 py-3 text-sm shadow-sm"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#B59054]/30 text-lg">
                    {item.icon}
                  </span>
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* VIDEO, LAYOUT AND MAP */}
      <section className="px-5 pb-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-center text-3xl font-extrabold text-[#292321] sm:text-4xl">
            Project Video, Layout &amp; Location
          </h2>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
              <h3 className="border-b border-black/10 px-5 py-3 font-bold text-[#292321]">
                Project Video
              </h3>
              <div className="aspect-video">
                <iframe
                  src="https://www.youtube.com/embed/7doSUw0xJFo"
                  title="Golden City project video"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
              <h3 className="border-b border-black/10 px-5 py-3 font-bold text-[#292321]">
                Layout Plan
              </h3>
              <div className="relative h-[420px] w-full">
                <Image
                  src="/assets/img/layouts/Golden-City Layout.jpg"
                  alt="Golden City layout plan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white lg:col-span-2">
              <h3 className="border-b border-black/10 px-5 py-3 font-bold text-[#292321]">
                Location on Map
              </h3>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3802.796106734504!2d77.95877577517008!3d17.612414383313723!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTfCsDM2JzQ0LjciTiA3N8KwNTcnNDAuOSJF!5e0!3m2!1sen!2sin!4v1710698085368!5m2!1sen!2sin"
                width="100%"
                height="420"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Golden City location map"
              />
            </div>
          </div>
        </div>
      </section>

      {/* DEVELOPMENT PROGRESS */}
      <DevelopmentProgressSection
        projectName="Golden City"
        lastVerified="December 2026"
        items={[
          { work: "Grand Entrance Arch & Compound Wall", status: "Developed on site", verifiedDate: "Verified Dec 2026" },
          { work: "60 ft & 33 ft CC Roads", status: "Laid across layout", verifiedDate: "Verified Dec 2026" },
          { work: "Plot Name Boards & Demarcation", status: "Plots marked on site", verifiedDate: "Verified Dec 2026" },
          { work: "Landscaped Parks & Play Zones", status: "Developed open zones", verifiedDate: "Verified Dec 2026" },
          { work: "Avenue Plantation", status: "Planted along roads", verifiedDate: "Verified Dec 2026" },
          { work: "Water Supply & Drainage", status: "Infrastructure provisioned", verifiedDate: "Verified Dec 2026" },
        ]}
      />

      {/* FAQ */}
      <section className="px-5 pb-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center text-3xl font-extrabold text-[#292321] sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-black/10 bg-white px-5 py-4 sm:px-6"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#780202]">
                  <span>{faq.q}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F4ECDD] text-lg font-black">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-7 text-[#5D554F]">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-5 pb-20 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-3xl border border-black/10 bg-white px-6 py-12 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-16">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
              Aarna Infra Developers
            </p>
            <h2 className="mt-4 text-3xl font-extrabold text-[#292321] sm:text-4xl">
              Ready to Own a Plot at Golden City?
            </h2>
            <p className="mt-5 leading-7 text-[#5D554F]">
              Contact our team to enquire about availability, or to
              book a site visit.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              href="tel:+919959354255"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#780202] px-7 py-3 font-bold text-white transition hover:bg-[#780202]"
            >
              Call Our Team
            </a>
            <a
              href="https://wa.me/919959354255"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#780202]/30 px-7 py-3 font-bold text-[#780202] hover:bg-[#780202] hover:text-white"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* CATEGORY NAVIGATION */}
      <nav
        aria-label="Property categories"
        className="px-5 pb-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 rounded-2xl border border-black/10 bg-white p-5">
          <Link
            href="/apartments"
            className="rounded-full border border-black/15 px-5 py-2.5 text-sm font-semibold hover:border-[#780202] hover:text-[#780202]"
          >
            Apartments
          </Link>
          <span
            aria-current="page"
            className="rounded-full bg-[#780202] px-5 py-2.5 text-sm font-bold text-white"
          >
            Open Plots
          </span>
          <Link
            href="/farmlands"
            className="rounded-full border border-black/15 px-5 py-2.5 text-sm font-semibold hover:border-[#780202] hover:text-[#780202]"
          >
            Farm Lands
          </Link>
          <Link
            href="/villas-houses"
            className="rounded-full border border-black/15 px-5 py-2.5 text-sm font-semibold hover:border-[#780202] hover:text-[#780202]"
          >
            Villas &amp; Houses
          </Link>
        </div>
      </nav>

      <CorridorRelatedLinks
        links={[
          { label: "Open Plots in Sadashivpet", href: "/open-plots-in-sadashivpet" },
          { label: "Plots on Mumbai Highway (NH-65)", href: "/plots-on-mumbai-highway" },
          { label: "Golden Terra (Shadnagar)", href: "/projects/Golden-Terra" },
        ]}
      />
    </main>
  );
}