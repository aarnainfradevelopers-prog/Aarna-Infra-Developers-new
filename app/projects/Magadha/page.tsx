
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import DevelopmentProgressSection from "../../components/DevelopmentProgressSection";
import { CorridorRelatedLinks } from "../../components/ProjectStructuredData";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/Magadha`;

const images = [
  {
    src: "/assets/img/projects/openplots/Magadha-1.jpg",
    alt: "Magadha residential plots in Kadthal",
  },
  {
    src: "/assets/img/projects/openplots/Magadha-2.jpg",
    alt: "Magadha open plots road view",
  },
  {
    src: "/assets/img/projects/openplots/Magadha-3.jpg",
    alt: "Magadha gated community near Future City",
  },
  {
    src: "/assets/img/projects/openplots/Magadha-4.jpg",
    alt: "Magadha DTCP listed plots layout",
  },
  {
    src: "/assets/img/projects/openplots/Magadha-5.jpg",
    alt: "Magadha residential plots near Kadthal",
  },
];

const summary = [
  ["Project Name", "Magadha (Kadthal)"],
  ["Location", "Maisigandi, Kadthal, near Future City"],
  ["Marketing Partner", "Aarna Infra Developers"],
  ["Project Type", "Residential Open Plots"],
  ["Project Area", "32 Acres"],
  ["Total Plots", "435"],
  ["DTCP Number", "261/2023/H"],
  ["RERA Number", "P02400008668"],
  ["Plot Sizes", "165–500 Sq. Yds."],
  ["Road", "Srisailam Highway"],
  ["Bank Loan", "Available, subject to lender approval"],
  ["Last Verified", "December 2026"],
];

const amenities = [
  { icon: "🌳", label: "Shivoham Theme Park" },
  { icon: "🏛️", label: "Grand Clubhouse" },
  { icon: "🚪", label: "Iconic Entrance Arch" },
  { icon: "🛣️", label: "All BT Roads" },
  { icon: "💧", label: "Overhead Water Tank" },
  { icon: "🛡️", label: "24/7 Security" },
  { icon: "🌿", label: "Avenue Plantation" },
  { icon: "🎠", label: "Children's Play Area" },
  { icon: "⚡", label: "Electric Lines" },
  { icon: "💡", label: "Street Lights" },
];

const highlights = [
  ["Pharma City", "Approx. 2 minutes"],
  ["RGIA Airport", "Approx. 25 minutes"],
  ["Wonderla", "Approx. 25 minutes"],
  ["ORR Exit 14", "Approx. 15 minutes"],
  ["E-City & Fab-City", "Approx. 15 minutes"],
  ["TCS Adibatla", "Approx. 30 minutes"],
  ["Amazon Data Center", "Approx. 15 minutes"],
  ["Maisigandi Temple", "Approx. 1 minute"],
];

const faqs = [
  {
    q: "Where is Magadha located?",
    a: "Magadha is located near Future City, Maisigandi, Kadthal, on Srisailam Highway, Telangana.",
  },
  {
    q: "What plot sizes are available?",
    a: "Magadha offers 435 residential plots ranging from 165 to 500 square yards.",
  },
  {
    q: "Is Magadha DTCP and RERA approved?",
    a: "Magadha carries DTCP No. 261/2023/H and RERA No. P02400008668.",
  },
  {
    q: "Are bank loans available?",
    a: "Bank loans are stated to be available, subject to lender eligibility and approval.",
  },
  {
    q: "How far is Magadha from RGIA Airport?",
    a: "Magadha is approximately 25 minutes from RGIA Airport. Actual travel times depend on traffic and route.",
  },
  {
    q: "What amenities does Magadha offer?",
    a: "Listed amenities include Shivoham Theme Park, a grand clubhouse, BT roads, an iconic entrance arch, an overhead water tank, 24/7 security, avenue plantation, a children's play area, electric lines and streetlights.",
  },
  {
    q: "Can NRIs purchase plots?",
    a: "NRI purchases are subject to applicable FEMA and RBI regulations. Obtain appropriate legal guidance before proceeding.",
  },
  {
    q: "How can I book a site visit?",
    a: "Call or WhatsApp Aarna Infra Developers via our Contact page to arrange a site visit.",
  },
];

export const metadata: Metadata = {
  title: "Magadha – Residential Plots in Kadthal",
  description:
    "Explore Magadha residential open plots near Future City, Maisigandi, Kadthal, on Srisailam Highway. 32-acre community, 435 plots, 165–500 square yards, clubhouse and Shivoham Theme Park.",
  keywords: [
    "residential plots in Kadthal",
    "open plots in Kadthal",
    "plots for sale in Kadthal",
    "plots near Future City",
    "plots near Srisailam Highway",
    "Magadha Kadthal",
    "Magadha plots",
    "DTCP plots near Hyderabad",
    "Aarna Infra Developers",
  ],
  alternates: {
    canonical: pageUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Magadha – Residential Plots in Kadthal",
    description:
      "Explore the Magadha open-plots project near Future City, Maisigandi, Kadthal.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${siteUrl}${images[0].src}`,
        width: 1200,
        height: 630,
        alt: "Magadha residential plots in Kadthal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Magadha – Residential Plots in Kadthal",
    description:
      "Explore Magadha project details, amenities and location near Future City.",
    images: [`${siteUrl}${images[0].src}`],
  },
};

export default function MagadhaPage() {
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "RealEstateAgent",
      name: "Aarna Infra Developers",
      url: siteUrl,
      telephone: "+91-9959354255",
      logo: `${siteUrl}/assets/img/Logo.jpg`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Projects",
          item: `${siteUrl}/projects`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Open Plots",
          item: `${siteUrl}/openplots`,
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Magadha",
          item: pageUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ];

  return (
    <main id="top" className="overflow-hidden bg-[#F9F6EF] text-[#292321]">
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}

      {/* HERO */}
      <section className="relative isolate overflow-hidden px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12 lg:pb-24">
        <div className="absolute -right-24 top-10 -z-10 h-64 w-64 rounded-full border border-[#780202]/10 sm:h-96 sm:w-96" />
        <div className="absolute -left-20 bottom-0 -z-10 h-56 w-56 rounded-full bg-[#EFF3EF]/80 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-3 rounded-full border border-[#780202]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#780202] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#780202]" />
              Aarna Infra Developers
            </span>

            <p className="mb-3 mt-7 text-sm font-semibold uppercase tracking-[0.16em] text-[#857A70]">
              Residential Open Plots · Kadthal
            </p>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Residential Plots
              <span className="mt-2 block text-[#780202]">
                in Kadthal — Magadha
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#5D554F] sm:text-lg">
              Discover a 32-acre open-plots community near Future City,
              Maisigandi, Kadthal, on Srisailam Highway, featuring 435 plots
              ranging from 165 to 500 square yards alongside a clubhouse,
              Shivoham Theme Park and landscaped avenues.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#780202] px-7 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#780202]"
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
              className="mt-8 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#857A70]"
            >
              <Link href="/" className="hover:text-[#780202]">Home</Link>
              <span>/</span>
              <Link href="/projects" className="hover:text-[#780202]">Projects</Link>
              <span>/</span>
              <Link href="/openplots" className="hover:text-[#780202]">Open Plots</Link>
              <span>/</span>
              <span className="text-[#780202]">Magadha</span>
            </nav>
          </div>

          <div className="relative">
            <div className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-3xl border-l-4 border-t-4 border-[#B59054] sm:-left-5 sm:-top-5 sm:h-32 sm:w-32" />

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
              <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/20 bg-black/60 p-5 text-white backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B59054]">
                  Featured Project
                </p>
                <p className="mt-2 text-2xl font-extrabold">Magadha</p>
                <p className="mt-1 text-sm text-white/80">
                  Maisigandi, Kadthal · Near Future City
                </p>
              </div>
            </div>
            <div className="absolute -bottom-5 -right-2 -z-10 h-28 w-28 rounded-2xl bg-[#B59054] sm:-bottom-7 sm:-right-5 sm:h-40 sm:w-40" />
          </div>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-[#780202] via-[#B59054] to-[#780202]" />

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm md:grid-cols-4">
          {[
            ["32 Acres", "Project Area"],
            ["435", "Total Plots"],
            ["165–500", "Square Yard Sizes"],
            ["DTCP / RERA", "Numbers Listed"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="border-b border-r border-black/10 px-4 py-6 text-center transition hover:bg-[#B59054]/20 sm:px-6 sm:py-8 md:border-b-0"
            >
              <p className="text-lg font-black text-[#780202] sm:text-2xl">
                {value}
              </p>
              <p className="mt-2 text-xs leading-5 text-[#857A70] sm:text-sm">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY AND SUMMARY */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-start lg:px-12 lg:py-24">
        <div>
          <h2 className="text-3xl font-extrabold text-[#292321] sm:text-4xl">
            Explore Magadha
          </h2>
          <p className="mt-3 text-sm text-[#857A70] sm:text-base">
            Project photographs and views.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {images.map((img, index) => (
              <figure
                key={img.src}
                className={`overflow-hidden rounded-xl border border-black/10 bg-white ${
                  index === 0 ? "col-span-2" : ""
                }`}
              >
                <div
                  className={`relative ${
                    index === 0 ? "h-64 sm:h-80" : "h-36 sm:h-48"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover transition duration-500 hover:scale-105"
                  />
                </div>
                <figcaption className="p-3 text-xs font-semibold sm:text-sm">
                  {img.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
            Quick Summary
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Magadha at a Glance
          </h2>

          <div className="mt-6 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
            {summary.map(([label, value], index) => (
              <div
                key={label}
                className={`grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[140px_1fr] sm:gap-4 ${
                  index !== summary.length - 1
                    ? "border-b border-black/10"
                    : ""
                }`}
              >
                <strong className="text-sm text-[#857A70]">{label}</strong>
                <span className="break-words text-sm font-semibold sm:text-base">
                  {value}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-black/10 bg-white p-6 sm:p-8">
            <h3 className="text-xl font-extrabold text-[#292321] sm:text-2xl">
              Project Description
            </h3>
            <div className="mt-4 space-y-4 text-sm leading-7 text-[#5D554F] sm:text-base sm:leading-8">
              <p>
                Magadha is a residential open-plots project near Future City,
                Maisigandi, Kadthal, on Srisailam Highway.
              </p>
              <p>
                Spanning 32 acres with 435 planned plots ranging from 165 to
                500 square yards, the community combines highway access with
                long-term residential growth potential.
              </p>
              <p>
                Listed amenities include a grand clubhouse, Shivoham Theme
                Park, BT roads, an iconic entrance arch, an overhead water
                tank, avenue plantation, security and a children&apos;s play area.
              </p>
              <p className="font-semibold text-[#780202]">
                Verify plot availability, current approvals, property title
                and all charges before purchasing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
            Facilities
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Project Amenities
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {amenities.map((amenity) => (
              <div
                key={amenity.label}
                className="flex items-center gap-4 rounded-xl border border-black/10 bg-[#F9F6EF] p-4 transition hover:-translate-y-0.5 hover:border-[#780202]/30 hover:shadow-md"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4ECDD] text-xl">
                  {amenity.icon}
                </span>
                <span className="text-sm font-semibold sm:text-base">
                  {amenity.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION HIGHLIGHTS */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
          Connectivity
        </p>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          Location Highlights
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#857A70] sm:text-base">
          Nearby landmarks and approximate travel times from the supplied
          project information.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map(([name, distance]) => (
            <div
              key={name}
              className="flex items-start gap-4 rounded-xl border border-black/10 bg-white p-4 transition hover:border-[#780202]/30 hover:shadow-sm"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#CBD8CE] bg-[#EFF3EF] font-bold text-[#285641]">
                ✓
              </span>
              <div>
                <p className="font-bold">{name}</p>
                <p className="mt-1 text-sm text-[#857A70]">{distance}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECT VIDEO, LAYOUT AND MAP */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-extrabold text-[#292321] sm:text-4xl">
            Project Video, Layout & Location
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#857A70] sm:text-base">
            View the project video, layout image and general project location.
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-[#F9F6EF] lg:col-span-2">
              <div className="border-b border-[#B59054]/30 px-5 py-4 font-bold text-[#292321]">
                Layout Plan
              </div>
              <div className="relative h-[300px] w-full bg-white sm:h-[420px]">
                <Image
                  src="/assets/img/layouts/Magadha Layout.jpg"
                  alt="Magadha open plots layout plan in Kadthal"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-black/10 lg:col-span-2">
              <div className="border-b border-[#B59054]/30 px-5 py-4 font-bold text-[#292321]">
                Location on Map
              </div>
              <iframe
                src="https://www.google.com/maps?q=IndoQatar%20Magadha%2C%20Kadthal%2C%20Telangana&output=embed"
                title="Magadha project location near Kadthal, Telangana"
                width="100%"
                height="420"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* DEVELOPMENT PROGRESS */}
      <DevelopmentProgressSection
        projectName="Magadha"
        lastVerified="December 2026"
        items={[
          { work: "Iconic Entrance Arch", status: "Listed in layout plan", verifiedDate: "Verified Dec 2026" },
          { work: "All BT Roads", status: "Internal road network planned", verifiedDate: "Verified Dec 2026" },
          { work: "Shivoham Theme Park & Clubhouse", status: "Amenity zones earmarked", verifiedDate: "Verified Dec 2026" },
          { work: "Overhead Water Tank", status: "Provisioned in layout", verifiedDate: "Verified Dec 2026" },
          { work: "Electric Lines & Street Lights", status: "Infrastructure provisioned", verifiedDate: "Verified Dec 2026" },
          { work: "Avenue Plantation & Security", status: "Active site coordination", verifiedDate: "Verified Dec 2026" },
        ]}
      />

      {/* FAQ */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
              Answers
            </p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#857A70] sm:text-base">
              Common questions about Magadha plots, approvals, amenities and
              site visits.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.q}
                open={index === 0}
                className="group rounded-2xl border border-black/10 bg-white px-5 py-4 sm:px-6 sm:py-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#780202]">
                  <span>{faq.q}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F4ECDD] text-xl transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-7 text-[#5D554F]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#B59054]/45 bg-[#3C1817] px-6 py-12 text-white shadow-xl sm:px-10 sm:py-16 lg:px-16">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10 sm:h-96 sm:w-96" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#B59054]">
                Aarna Infra Developers
              </p>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl text-white">
                Interested in Magadha?
              </h2>
              <p className="mt-4 leading-7 text-white/80">
                Contact our team to enquire about plot availability,
                documentation and site visits.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="tel:+919959354255"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 py-3 font-bold text-[#780202] transition hover:bg-[#D4B57E]"
              >
                Call Our Team
              </a>
              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-7 py-3 font-bold text-white transition hover:bg-white hover:text-[#780202]"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      <CorridorRelatedLinks
        links={[
          { label: "Open Plots in Kadthal", href: "/open-plots-in-kadthal" },
          { label: "Plots Near Future City", href: "/plots-near-future-city-hyderabad" },
          { label: "Plots on Srisailam Highway (NH-765)", href: "/plots-on-srisailam-highway" },
          { label: "Srinivasam (Kadthal)", href: "/projects/srinivasam-open-plots-kadthal" },
        ]}
      />

      {/* PROPERTY CATEGORY LINKS */}
      <nav
        aria-label="Property categories"
        className="px-5 pb-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 rounded-2xl border border-black/10 bg-white p-5">
          <Link
            href="/apartments"
            className="rounded-full border border-black/15 px-5 py-2.5 text-sm font-semibold transition hover:border-[#780202] hover:text-[#780202]"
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
            className="rounded-full border border-black/15 px-5 py-2.5 text-sm font-semibold transition hover:border-[#780202] hover:text-[#780202]"
          >
            Farm Lands
          </Link>
          <Link
            href="/villas-houses"
            className="rounded-full border border-black/15 px-5 py-2.5 text-sm font-semibold transition hover:border-[#780202] hover:text-[#780202]"
          >
            Villas & Houses
          </Link>
        </div>
      </nav>
    </main>
  );
}
