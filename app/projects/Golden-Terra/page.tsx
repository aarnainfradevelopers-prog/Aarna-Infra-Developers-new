
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DevelopmentProgressSection from "../../components/DevelopmentProgressSection";
import { ProjectJsonLd, CorridorRelatedLinks } from "../../components/ProjectStructuredData";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/Golden-Terra`;

export const metadata: Metadata = {
  title: "Golden Terra – Open Plots in Shadnagar",
  description:
    "Explore Golden Terra 15-acre open plots beside Shadnagar Tollgate on Bangalore Highway near RRR. Plot sizes 147–1200 sq yards, HMDA & RERA approved.",
  alternates: { canonical: pageUrl },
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
    title: "Open Plots in Shadnagar | Golden Terra",
    description:
      "Explore Golden Terra open plots beside Shadnagar Tollgate on Bangalore Highway near RRR.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Open Plots in Shadnagar | Golden Terra",
    description:
      "Explore Golden Terra plot sizes, location details, amenities, and approvals.",
    site: "@Aarnainfradev",
  },
};

const images = [
  {
    src: "/img/golden-terra/drone-1.jpg",
    alt: "Golden Terra aerial view beside Shadnagar Tollgate",
  },
  {
    src: "/img/golden-terra/drone-2.jpg",
    alt: "Golden Terra internal avenue roads and demarcated plots",
  },
  {
    src: "/img/golden-terra/drone-3.jpg",
    alt: "Golden Terra Bangalore Highway facing plots near RRR",
  },
  {
    src: "/img/golden-terra/drone-4.jpg",
    alt: "Golden Terra grand entrance gate and NH-44 highway frontage",
  },
  {
    src: "/img/golden-terra/drone-5.jpg",
    alt: "Golden Terra commercial highway plots beside Shadnagar Tollgate",
  },
];

const details = [
  ["Project Name", "Golden Terra"],
  ["Promoter / Marketing Partner", "Aarna Infra Developers"],
  ["HMDA LP No", "0466/HMDA/SWDL/2025"],
  ["RERA NO", "P02400010212"],
  ["Project Size", "15 Acres"],
  ["Project Type", "Residential & Commercial Open Plots"],
  ["Plot Sizes", "147 - 1200 sq yards"],
  ["Location", "Beside Shadnagar Tollgate, Bangalore Highway Facing project and near RRR."],
  ["Bank Loan", "Yes. Available."],
  ["Last Verified", "December 2026"],
];

const amenities = [
  { icon: "🛣️", name: "33 Feet Wide BT Roads" },
  { icon: "💧", name: "Overhead Water Tank" },
  { icon: "🌿", name: "Avenue Plantation" },
  { icon: "🚰", name: "Water Connection" },
  { icon: "🎠", name: "Children's Play Area" },
  { icon: "📹", name: "24×7 Security & CCTV" },
  { icon: "🚪", name: "Grand Entrance Arch" },
  { icon: "⚡", name: "Electric Lines" },
  { icon: "💡", name: "Street Lights" },
];

const locations = [
  ["Bangalore NH-44", "Highway Facing"],
  ["RRR", "Approx. 2 Minutes"],
  ["ORR", "Approx. 2 Minutes"],
  ["NRSC (ISRO)", "Approx. 3 Minutes"],
  ["Shadnagar Railway Station", "Approx. 5 Minutes"],
  ["Microsoft Data Center", "Approx. 7 Minutes"],
  ["Amazon", "Approx. 15 Minutes"],
  ["Rajiv Gandhi International Airport", "Approx. 35 Minutes"],
];

const faqs = [
  {
    question: "Where is Golden Terra located?",
    answer:
      "Golden Terra is located beside Shadnagar Tollgate on Bangalore Highway (NH-44), near the Regional Ring Road (RRR).",
  },
  {
    question: "What plot sizes are available?",
    answer:
      "Plot sizes range from 147 to 1200 sq yards across residential and commercial zones.",
  },
  {
    question: "Is Golden Terra HMDA and RERA approved?",
    answer:
      "Yes. Golden Terra carries HMDA LP No: 0466/HMDA/SWDL/2025 and RERA NO: P02400010212 across a 15-acre layout.",
  },
  {
    question: "Are bank loans available?",
    answer:
      "The project details state that bank loans are available, subject to the lender's eligibility criteria and approval.",
  },
  {
    question: "What amenities are available?",
    answer:
      "Listed amenities include BT roads, water facilities, avenue plantation, a children's play area, security, CCTV cameras, an entrance arch, electricity and street lights.",
  },
  {
    question: "How can I arrange a site visit?",
    answer:
      "Contact Aarna Infra Developers via our Contact page by phone or WhatsApp to enquire about a site visit.",
  },
];

export default function GoldenTerraPage() {
  return (
    <main className="overflow-hidden bg-[#F9F6EF] text-[#292321]">
      <ProjectJsonLd
        name="Golden Terra"
        pageUrl={pageUrl}
        categoryName="Open Plots"
        categoryUrl="/openplots"
        faqs={faqs.map((f) => ({ q: f.question, a: f.answer }))}
      />
      {/* HERO */}
      <section className="relative isolate overflow-hidden px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12 lg:pb-24">
        <div className="absolute -right-24 top-10 -z-10 h-64 w-64 rounded-full border border-[#780202]/10 sm:h-96 sm:w-96" />
        <div className="absolute -left-20 bottom-0 -z-10 h-56 w-56 rounded-full bg-[#EFF3EF]/80 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-3 rounded-full border border-[#780202]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#780202] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#780202]" />
              Aarna Infra Developers
            </span>

            <p className="mb-3 mt-7 text-sm font-semibold uppercase tracking-[0.15em] text-[#857A70]">
              HMDA & RERA Listed · Highway Facing
            </p>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Open Plots
              <span className="mt-2 block text-[#780202]">
                in Shadnagar — Golden Terra
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#5D554F] sm:text-lg">
              Explore a 15-acre residential and commercial plotted development
              beside Shadnagar Tollgate, Bangalore Highway Facing and near RRR,
              featuring plots from 147 - 1200 sq yards.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#780202] px-7 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#780202]"
              >
                Enquire on WhatsApp ↗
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
              <span className="text-[#780202]">Golden Terra</span>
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
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4B57E]">
                  Featured Project
                </p>
                <p className="mt-2 text-2xl font-extrabold">Golden Terra</p>
                <p className="mt-1 text-sm text-white/80">
                  Beside Shadnagar Tollgate · NH-44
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
            ["15 Acres", "Total Project Size"],
            ["147–1200", "Sq. Yards Plot Sizes"],
            ["HMDA", "Approval Listed"],
            ["RERA", "Registration Listed"],
          ].map(([value, label], index) => (
            <div
              key={label}
              className={`px-4 py-6 text-center transition hover:bg-[#F9F6EF] sm:px-6 sm:py-8 ${
                index % 2 === 1 ? "border-l border-black/10" : ""
              } ${index > 1 ? "border-t border-black/10 md:border-t-0" : ""} ${
                index === 2 ? "md:border-l" : ""
              }`}
            >
              <p className="text-xl font-black text-[#780202] sm:text-2xl">
                {value}
              </p>
              <p className="mt-2 text-xs leading-5 text-[#857A70] sm:text-sm">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* OVERVIEW AND DETAILS */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-start lg:px-12 lg:py-24">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
            Project Overview
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Golden Terra at a Glance
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-8 text-[#5D554F] sm:text-base">
            <p>
              Golden Terra by Aarna Infra Developers offers residential and
              commercial open plots beside Shadnagar Tollgate along Bangalore
              NH-44.
            </p>
            <p>
              With plot sizes ranging from 147 - 1200 sq yards across 15 acres,
              the project offers both residential and commercial highway-facing
              plots along NH-44, with bank loan facilities available.
            </p>
            <p>
              Listed infrastructure includes BT roads, water facilities,
              avenue plantation, a children&apos;s play area, CCTV surveillance,
              security, electricity lines and street lights.
            </p>
            <p>
              Verify land title, applicable approvals, plot availability,
              charges and loan eligibility before making a purchase.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
          {details.map(([label, value], index) => (
            <div
              key={label}
              className={`grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[150px_1fr] sm:gap-4 ${
                index !== details.length - 1 ? "border-b border-black/10" : ""
              }`}
            >
              <strong className="text-sm text-[#857A70]">{label}</strong>
              <span className="break-words text-sm font-semibold sm:text-base">
                {value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* IMAGE GALLERY */}
      <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Explore Golden Terra
          </h2>
          <p className="mt-3 text-[#857A70]">
            Project images and layout views.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((img) => (
              <figure
                key={img.src}
                className="group overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm"
              >
                <div className="relative h-64 overflow-hidden sm:h-72">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-4 text-sm font-semibold">
                  {img.alt}
                </figcaption>
              </figure>
            ))}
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
                key={amenity.name}
                className="flex items-center gap-4 rounded-xl border border-black/10 bg-[#F9F6EF] p-4 transition hover:-translate-y-0.5 hover:border-[#780202]/30 hover:shadow-md"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4ECDD] text-xl">
                  {amenity.icon}
                </span>
                <span className="text-sm font-semibold sm:text-base">
                  {amenity.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
          Connectivity
        </p>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          Location Highlights
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#857A70] sm:text-base">
          Approximate travel times from the Golden Terra project site along
          Bangalore Highway (NH-44). Actual journey times may vary.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map(([name, distance]) => (
            <div
              key={name}
              className="flex items-center justify-between gap-3 rounded-xl border border-black/10 bg-white p-5"
            >
              <span className="font-semibold">{name}</span>
              <span className="shrink-0 text-right text-sm font-bold text-[#780202]">
                {distance}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* APPROVAL DETAILS */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Approval Details
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[#857A70] sm:text-base">
            Golden Terra layout permit and registration references are listed
            below for your records.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "HMDA LP Number",
                number: "0466/HMDA/SWDL/2025",
              },
              {
                title: "RERA Number",
                number: "P02400010212",
              },
              {
                title: "DTCP LP Number",
                number: "74/2023/HRO/H1",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-black/10 bg-[#F9F6EF] p-6"
              >
                <h3 className="font-bold text-[#292321]">{item.title}</h3>
                <p className="mt-3 break-words text-sm font-semibold">
                  {item.number}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEVELOPMENT PROGRESS */}
      <DevelopmentProgressSection
        projectName="Golden Terra"
        lastVerified="December 2026"
        items={[
          { work: "Entrance Arch & Gate", status: "Completed on site", verifiedDate: "Verified Dec 2026" },
          { work: "Internal 33 ft BT Roads", status: "Laid & accessible", verifiedDate: "Verified Dec 2026" },
          { work: "Plot Demarcation & Boundaries", status: "Demarcated on site", verifiedDate: "Verified Dec 2026" },
          { work: "Avenue Plantation", status: "Planted along avenues", verifiedDate: "Verified Dec 2026" },
          { work: "Electricity & Street Lights", status: "Provisions installed", verifiedDate: "Verified Dec 2026" },
          { work: "Water Tank & Pipelines", status: "Infrastructure provisioned", verifiedDate: "Verified Dec 2026" },
        ]}
      />

      {/* FAQ */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-extrabold sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-center text-sm text-[#857A70] sm:text-base">
            Common questions about Golden Terra plots.
          </p>

          <div className="mt-8 space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group rounded-2xl border border-black/10 bg-white px-5 py-4 sm:px-6 sm:py-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#780202]">
                  <span>{faq.question}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F4ECDD] text-xl transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-7 text-[#5D554F]">
                  {faq.answer}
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
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D4B57E]">
                Aarna Infra Developers
              </p>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl text-white">
                Interested in Golden Terra?
              </h2>
              <p className="mt-4 leading-7 text-white/80">
                Contact our team to enquire about current plot availability,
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
          { label: "Open Plots in Shadnagar", href: "/open-plots-in-shadnagar" },
          { label: "Plots on Bangalore Highway (NH-44)", href: "/plots-on-bangalore-highway" },
          { label: "Green Meadows (Balanagar)", href: "/projects/Green-Meadows" },
        ]}
      />
    </main>
  );
}
