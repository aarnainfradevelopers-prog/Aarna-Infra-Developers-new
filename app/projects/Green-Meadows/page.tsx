
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import DevelopmentProgressSection from "../../components/DevelopmentProgressSection";
import { CorridorRelatedLinks } from "../../components/ProjectStructuredData";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/Green-Meadows`;

const images = [
  {
    src: "/img/green-meadows/image-1.jpg",
    alt: "Green Meadows project view in Balanagar Town",
  },
  {
    src: "/img/green-meadows/image-2.jpg",
    alt: "Green Meadows 80 feet CC road",
  },
  {
    src: "/img/green-meadows/image-3.jpg",
    alt: "Green Meadows open plots near Shadnagar",
  },
  {
    src: "/img/green-meadows/image-4.jpg",
    alt: "Green Meadows landscaped view",
  },
  {
    src: "/img/green-meadows/image-5.jpg",
    alt: "Green Meadows project layout",
  },
];

const summary = [
  ["Location", "Balanagar Town, near Shadnagar"],
  ["Landmark", "Beside RRR, Shadnagar"],
  ["Project Type", "Luxury Villa Open Plots"],
  ["Approval Details", "DTCP (MUDA) and TG RERA listed"],
  ["DTCP LP Number", "398091/LP/GP/204883/0017/2024"],
  ["TG RERA Number", "P01400008728"],
  ["Plot Sizes", "200–500 Sq. Yds."],
  ["Road Widths", "80 ft and 60 ft CC Roads"],
  ["Bank Loan", "Available, subject to lender approval"],
];

const amenities = [
  "Entrance Arch with Compound Wall",
  "80 ft and 60 ft CC Roads",
  "Underground Drainage",
  "Water Connection for Each Plot",
  "Individual Plot Name Boards",
  "Avenue Plantations",
  "Electricity with LED Streetlights",
  "Park with Children's Play Area",
  "Walking Track with Landscaping",
  "24/7 Security",
  "Footpaths",
  "Rainwater Harvesting Pits",
];

const highlights = [
  ["Police Station", "Walking Distance"],
  ["Government Hospital", "Nearby"],
  ["Boys High School", "Adjacent"],
  ["Government Junior College", "Nearby"],
  ["Girls School and College", "Adjacent"],
  ["Silver Spoon Restaurant", "Nearby"],
  ["Baskin-Robbins", "Close By"],
  ["Hill Park Restaurant", "Adjacent"],
  ["Post Office", "Walking Distance"],
  ["Geetanjali High School", "Nearby"],
  ["MRO Office", "Adjacent"],
  ["Railway Station", "Close Proximity"],
  ["Geetanjali College", "Nearby"],
  ["RRR and NH-44", "Approximately 300 m from RRR"],
];

const faqs = [
  {
    q: "Where is Green Meadows located?",
    a: "Green Meadows is located in Balanagar Town near Shadnagar, Telangana — approximately 300 metres from the Regional Ring Road (RRR) and 200 metres from NH-44.",
  },
  {
    q: "What plot sizes are available?",
    a: "Green Meadows offers villa open plots ranging from 200 to 500 square yards.",
  },
  {
    q: "What are the approval numbers?",
    a: "Green Meadows carries DTCP (MUDA) LP No. 398091/LP/GP/204883/0017/2024 and RERA No. P01400008728.",
  },
  {
    q: "Are bank loans available?",
    a: "Bank loans are stated to be available, subject to the lender's eligibility criteria and approval.",
  },
  {
    q: "What amenities are provided?",
    a: "Listed amenities include CC roads, underground drainage, plot water connections, avenue plantations, LED streetlights, a children's play area, a walking track, security, footpaths and rainwater harvesting pits.",
  },
  {
    q: "Can NRIs purchase plots?",
    a: "NRI purchases are subject to applicable FEMA and RBI regulations. Obtain appropriate legal guidance before proceeding.",
  },
  {
    q: "How can I arrange a site visit?",
    a: "Call or WhatsApp Aarna Infra Developers via our Contact page to enquire about availability and arrange a site visit.",
  },
];

export const metadata: Metadata = {
  title: "Green Meadows – Open Plots in Balanagar",
  description:
    "Explore Green Meadows villa open plots in Balanagar Town near Shadnagar. Plot sizes from 200 to 1,000 square yards, 80 and 60 feet CC roads, amenities and location details.",
  keywords: [
    "Green Meadows Balanagar",
    "open plots in Balanagar Town",
    "plots for sale in Balanagar",
    "villa plots near Shadnagar",
    "plots near RRR",
    "plots near NH-44",
    "Green Meadows TG RERA",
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
    title:
      "Green Meadows – Open Plots in Balanagar | Aarna Infra Developers",
    description:
      "Explore villa open plots in Balanagar Town near Shadnagar, with project details, amenities and connectivity information.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${siteUrl}${images[0].src}`,
        width: 1200,
        height: 630,
        alt: "Green Meadows open plots in Balanagar Town",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Green Meadows – Open Plots in Balanagar",
    description:
      "Explore Green Meadows project details, amenities and location near Shadnagar.",
    images: ["/img/green-meadows/image-1.jpg"],
  },
};

export default function GreenMeadowsPage() {
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "RealEstateAgent",
      name: "Aarna Infra Developers",
      url: siteUrl,
      telephone: "+91-9959354255",
      address: {
        "@type": "PostalAddress",
        streetAddress: "#101, Road No: 10, Jaya Kesav Avenue, Kakatiya Hills, Madhapur",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        postalCode: "500081",
        addressCountry: "IN",
      },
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
          name: "Green Meadows",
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
    <main
      id="top"
      className="overflow-hidden bg-[#F9F6EF] text-[#292321]"
    >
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
              Villa Open Plots · Balanagar Town
            </p>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Green Meadows
              <span className="mt-2 block text-[#780202]">
                Open Plots in Balanagar
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#5D554F] sm:text-lg">
              Explore luxury villa open plots in Balanagar Town near
              Shadnagar, offering plots from 200 to 500 square yards along
              80 ft and 60 ft CC roads with underground drainage and landscaped
              amenities.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#780202] px-7 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#780202]"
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
              <span className="text-[#780202]">Green Meadows</span>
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
                <p className="mt-2 text-2xl font-extrabold">
                  Green Meadows
                </p>
                <p className="mt-1 text-sm text-white/80">
                  Balanagar Town · Near Shadnagar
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
            ["200–500", "Sq. Yds. Plot Sizes"],
            ["MUDA / DTCP", "Approval Details Listed"],
            ["Bank Loan", "Available"],
            ["80 ft / 60 ft", "CC Road Widths"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="border-b border-r border-black/10 px-4 py-6 text-center transition last:border-r-0 hover:bg-[#B59054]/20 sm:px-6 sm:py-8 md:border-b-0"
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
            Explore Green Meadows
          </h2>
          <p className="mt-3 text-sm text-[#857A70] sm:text-base">
            Site photographs and views from Green Meadows.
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
            Project Details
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
                Green Meadows by Aarna Infra Developers offers luxury
                villa open plots in Balanagar Town near Shadnagar,
                Telangana.
              </p>
              <p>
                Plot sizes range from 200 to 500 square yards, complemented by
                80 ft and 60 ft CC roads, underground drainage, individual water
                connections, avenue plantations and LED streetlights.
              </p>
              <p>
                Additional listed amenities include a landscaped walking
                track, children&apos;s play area, security, footpaths and
                rainwater harvesting pits.
              </p>
              <p className="font-semibold text-[#780202]">
                Confirm availability, approvals and
                property title before purchasing.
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
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#857A70] sm:text-base">
            Planned infrastructure and community amenities at Green Meadows.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {amenities.map((amenity, index) => (
              <div
                key={amenity}
                className="flex items-center gap-4 rounded-xl border border-black/10 bg-[#F9F6EF] p-4 transition hover:-translate-y-0.5 hover:border-[#780202]/30 hover:shadow-md"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4ECDD] text-sm font-black text-[#780202]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold sm:text-base">
                  {amenity}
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
          Schools, healthcare facilities, offices, restaurants and
          transport connections listed near the project.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map(([name, distance]) => (
            <div
              key={name}
              className="flex items-start gap-4 rounded-xl border border-black/10 bg-white p-4 transition hover:border-[#780202]/30 hover:shadow-sm"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest-border bg-forest-soft text-lg font-bold text-forest">
                ✓
              </span>
              <div>
                <p className="font-bold">{name}</p>
                <p className="mt-1 text-sm text-[#857A70]">{distance}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-black/10 bg-white p-5">
          <h3 className="font-bold text-[#292321]">Travel Information</h3>
          <p className="mt-2 text-sm leading-7 text-[#5D554F]">
            Estimated drive times are approximately 60 minutes to HITEC City
            and 40–45 minutes to Rajiv Gandhi International Airport. Actual
            journey times may vary with traffic and route.
          </p>
        </div>
      </section>

      {/* PROJECT LAYOUT AND MAP */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-extrabold text-[#292321] sm:text-4xl">
            Project Layout & Location
          </h2>
          <p className="mt-3 text-sm text-[#857A70] sm:text-base">
            Review the available layout image and explore the general
            Balanagar area on the map.
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-[#F9F6EF]">
              <div className="border-b border-[#B59054]/30 px-5 py-4 font-bold text-[#292321]">
                Green Meadows Layout
              </div>
              <div className="relative min-h-[300px] bg-white sm:h-[440px]">
                <Image
                  src="/assets/img/layouts/Green-Meadows-Layout.jpg"
                  alt="Green Meadows open plots layout in Balanagar Town"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-black/10">
              <div className="border-b border-[#B59054]/30 px-5 py-4 font-bold text-[#292321]">
                Balanagar Location Map
              </div>
              <iframe
                src="https://www.google.com/maps?q=Balanagar%2C%20Telangana%20509202&output=embed"
                title="Map of Balanagar, Telangana"
                width="100%"
                height="440"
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
        projectName="Green Meadows"
        lastVerified="December 2026"
        items={[
          { work: "Entrance Arch & Compound Wall", status: "Constructed on site", verifiedDate: "Verified Dec 2026" },
          { work: "80 ft & 60 ft CC Roads", status: "Laid on site", verifiedDate: "Verified Dec 2026" },
          { work: "Underground Drainage & Water", status: "Individual connections provisioned", verifiedDate: "Verified Dec 2026" },
          { work: "Electricity & LED Streetlights", status: "Installed along avenues", verifiedDate: "Verified Dec 2026" },
          { work: "Park, Play Area & Walking Track", status: "Landscaped zones provisioned", verifiedDate: "Verified Dec 2026" },
          { work: "Rainwater Harvesting & Security", status: "Provisioned with 24/7 guard", verifiedDate: "Verified Dec 2026" },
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
              Common questions about Green Meadows plots,
              approvals and amenities.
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
                Interested in Green Meadows?
              </h2>
              <p className="mt-4 leading-7 text-white/80">
                Contact our team to enquire about
                plot availability, documentation and site visits.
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
          { label: "Open Plots in Balanagar", href: "/open-plots-in-balanagar" },
          { label: "Open Plots in Shadnagar", href: "/open-plots-in-shadnagar" },
          { label: "Plots on Bangalore Highway (NH-44)", href: "/plots-on-bangalore-highway" },
          { label: "Golden Terra (Shadnagar)", href: "/projects/Golden-Terra" },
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
