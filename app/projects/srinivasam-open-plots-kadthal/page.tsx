
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DevelopmentProgressSection from "../../components/DevelopmentProgressSection";
import { ProjectJsonLd, CorridorRelatedLinks } from "../../components/ProjectStructuredData";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/srinivasam-open-plots-kadthal`;

export const metadata: Metadata = {
  title: "Srinivasam – Open Plots Near Future City, Kadthal",
  description:
    "Explore Srinivasam open plots near Future City on Srisailam Highway, behind Kadthal Police Station. Plot sizes 150–500 sq. yards, DTCP & RERA approved.",
  keywords: [
    "Srinivasam open plots Kadthal",
    "plots near Future City",
    "plots on Srisailam Highway",
    "DTCP approved plots Kadthal",
    "RERA approved plots Kadthal",
    "plots behind Kadthal Police Station",
    "residential plots Kadthal",
    "open plots near Future City Hyderabad",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Srinivasam | Open Plots Near Future City | Aarna Infra Developers",
    description:
      "Discover Srinivasam plots near Kadthal on Srisailam Highway. Contact our team for project details and site visits.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${siteUrl}/img/srinivasplot4.jpeg`,
        alt: "Srinivasam open plots in Kadthal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Srinivasam | Open Plots Near Future City",
    description:
      "Discover Srinivasam plots near Kadthal on Srisailam Highway.",
    images: ["/img/srinivasplot4.jpeg"],
    site: "@Aarnainfradev",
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
};

const projectDetails = [
  ["Project Name", "Srinivasam"],
  ["Location", "Near Future City, Srisailam Highway"],
  ["Landmark", "Behind Kadthal Police Station"],
  ["DTCP LP Number", "382/2021/H"],
  ["RERA Number", "P02400004793"],
  ["Plot Sizes", "150–500 square yards"],
  ["Project Extent", "21 Acres"],
  ["Bank Loan", "Available, subject to lender approval"],
];

const highlights = [
  "DTCP and RERA approval references supplied for the project",
  "Grand entrance arch",
  "Lord Venkateswara park with spiritual sculpture",
  "21-acre project extent, with optional expansion of another 20 acres",
  "24-hour electricity provision",
  "Underground water lines and overhead tank provision",
  'Underground drainage, 40-foot central road and 33-foot radial BT roads',
  "Children's play area",
  "Roadside avenue plantation and automated water supply",
  "Gated community with 24×7 security",
];

const connectivity = [
  {
    title: "Proposed Regional Ring Road",
    description: "The brochure highlights proximity to the proposed RRR.",
  },
  {
    title: "Future City",
    description: "The project is marketed near the Future City area.",
  },
  {
    title: "Skill Development University",
    description: "A nearby infrastructure highlight mentioned in the brochure.",
  },
  {
    title: "AI City",
    description: "An AI City development is highlighted in the brochure.",
  },
  {
    title: "Medical Hub",
    description: "A medical hub is listed among the brochure's highlights.",
  },
  {
    title: "Proposed Metro Station",
    description: "Proposed metro connectivity planned along the Future City corridor.",
  },
];

const faqs = [
  {
    question: "Where is Srinivasam located?",
    answer:
      "Srinivasam is located near Future City on Srisailam Highway, behind Kadthal Police Station.",
  },
  {
    question: "What plot sizes are available?",
    answer:
      "Available plot sizes range from 150 to 500 square yards.",
  },
  {
    question: "What are the DTCP and RERA numbers?",
    answer:
      "Srinivasam carries DTCP LP No. 382/2021/H and RERA No. P02400004793.",
  },
  {
    question: "Is a bank loan available?",
    answer:
      "Bank loans are available, subject to lender eligibility and property documentation.",
  },
  {
    question: "How can I enquire about a site visit?",
    answer:
      "Contact Aarna Infra Developers by phone or WhatsApp to confirm the project's current availability and arrange a visit.",
  },
];

export default function SrinivasamPage() {
  const phoneNumber = "919959354255";
  const whatsappMessage = encodeURIComponent(
    "Hello, I would like to enquire about Srinivasam plots near Future City, Kadthal."
  );

  return (
    <main className="overflow-hidden bg-[#F9F6EF] text-[#292321]">
      <ProjectJsonLd
        name="Srinivasam Open Plots"
        pageUrl={pageUrl}
        categoryName="Open Plots"
        categoryUrl="/openplots"
        faqs={faqs.map((f) => ({ q: f.question, a: f.answer }))}
      />
      {/* HERO */}
      <section className="relative isolate overflow-hidden px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div
          aria-hidden="true"
          className="absolute -right-24 top-10 -z-10 h-64 w-64 rounded-full border border-[#780202]/10 sm:h-96 sm:w-96"
        />
        <div
          aria-hidden="true"
          className="absolute -left-20 bottom-0 -z-10 h-56 w-56 rounded-full bg-[#EFF3EF]/80 blur-3xl"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-3 rounded-full border border-[#780202]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#780202] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#780202]" />
              Aarna Infra Developers
            </span>

            <p className="mb-3 mt-7 text-sm font-semibold uppercase tracking-[0.15em] text-[#857A70]">
              Open Plots · Near Future City
            </p>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Srinivasam
              <span className="mt-2 block text-[#780202]">
                Open Plots Near Kadthal
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#5D554F] sm:text-lg">
              Explore Srinivasam open plots near Future City on Srisailam
              Highway, behind Kadthal Police Station, offering residential plot
              options from 150 to 500 square yards with strong highway connectivity.
              Contact our team to confirm current availability and
              documentation.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#780202] px-7 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#780202]"
              >
                Enquire on WhatsApp ↗
              </a>

              <a
                href={`tel:+${phoneNumber}`}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#780202]/35 bg-white px-7 py-3 font-bold text-[#780202] transition hover:bg-[#780202] hover:text-white"
              >
                Call Our Team
              </a>
            </div>

            <nav
              aria-label="Breadcrumb"
              className="mt-8 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#857A70]"
            >
              <Link href="/" className="hover:text-[#780202]">
                Home
              </Link>
              <span>/</span>
              <Link href="/projects" className="hover:text-[#780202]">
                Projects
              </Link>
              <span>/</span>
              <span className="text-[#780202]">Srinivasam</span>
            </nav>
          </div>

          <div className="relative">
            <div className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-3xl border-l-4 border-t-4 border-[#B59054] sm:-left-5 sm:-top-5 sm:h-32 sm:w-32" />

            <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-white p-2 shadow-2xl">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl">
                <Image
                  src= "/img/srinivasplot4.jpeg"
                  alt="Srinivasam project brochure showing project highlights and location map"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="absolute -bottom-5 -right-2 -z-10 h-28 w-28 rounded-2xl bg-[#B59054] sm:-bottom-7 sm:-right-5 sm:h-40 sm:w-40" />
          </div>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-[#780202] via-[#B59054] to-[#780202]" />

      {/* PROJECT STATS */}
      <section className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm md:grid-cols-4">
          {[
            ["150–500", "Square Yard Plots"],
            ["21 Acres", "Project Extent"],
            ["DTCP", "LP No. 382/2021/H"],
            ["RERA", "P02400004793"],
          ].map(([value, label], index) => (
            <div
              key={label}
              className={`px-3 py-6 text-center transition hover:bg-[#F9F6EF] sm:px-6 sm:py-8 ${
                index % 2 === 1 ? "border-l border-black/10" : ""
              } ${index > 1 ? "border-t border-black/10 md:border-t-0" : ""} ${
                index === 2 ? "md:border-l" : ""
              }`}
            >
              <p className="break-words text-lg font-black text-[#780202] sm:text-2xl">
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
            Srinivasam at a Glance
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-8 text-[#5D554F] sm:text-base">
            <p>
              Srinivasam is a residential plotted development near Kadthal on
              Srisailam Highway near Future City, offering plots ranging from
              150 to 500 square yards behind Kadthal Police Station.
            </p>
            <p>
              Explore the layout, surrounding developments and available plot
              options with Aarna Infra Developers, and confirm current
              documentation with our team.
            </p>
            <p>
              Community features include BT roads, water infrastructure, avenue
              plantation, a children&apos;s play area, electricity provisions and
              gated security.
            </p>
            <p>
              Verify the title, approvals, registration details, layout,
              boundaries and lender eligibility independently before
              making a purchase.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
          {projectDetails.map(([label, value], index) => (
            <div
              key={label}
              className={`grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[150px_1fr] sm:gap-4 ${
                index !== projectDetails.length - 1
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
      </section>
{/* SRINIVASAM PROJECT GALLERY */}
{/* SRINIVASAM PROJECT GALLERY */}
<section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
  <div className="mx-auto max-w-7xl">
    <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
      Explore Srinivasam
    </p>

    <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
      Project Gallery
    </h2>

    <p className="mt-4 max-w-2xl text-sm leading-7 text-[#857A70] sm:text-base">
      Explore the Srinivasam project layout, entrance, infrastructure,
      and location near Future City on Srisailam Highway, Kadthal.
    </p>

    <div className="mt-8 grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {[
        {
          src: "/img/srinivasplot1.jpeg",
          alt: "Srinivasam open plots project layout near Kadthal",
          title: "Project Layout",
        },
        {
          src: "/img/srinivasplot2.jpeg",
          alt: "Srinivasam residential plots entrance arch",
          title: "Entrance & Design",
        },
        {
          src: "/img/srinivasplot3.jpeg",
          alt: "Srinivasam internal roads and plotted development",
          title: "Road Infrastructure",
        },
        {
          src: "/img/srinivasplot4.jpeg",
          alt: "Srinivasam location near Future City on Srisailam Highway",
          title: "Location & Connectivity",
        },
        {
          src: "/img/srinivasplot5.jpeg",
          alt: "Srinivasam project view near Kadthal",
          title: "Project View",
        },
      ].map((image) => (
        <article
          key={image.src}
          className="group overflow-hidden rounded-2xl border border-black/10 bg-[#F9F6EF] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          {/* Full image without cropping */}
          <div className="flex items-center justify-center bg-[#F9F6EF] p-2">
            <Image
              src={image.src}
              alt={image.alt}
              width={800}
              height={1000}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="h-auto max-h-[450px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>

          <div className="p-4">
            <h3 className="font-bold text-[#292321]">
              {image.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#857A70]">
              Srinivasam open plots near Future City, Kadthal.
            </p>
          </div>
        </article>
      ))}
    </div>
  </div>
</section>
      {/* PROJECT HIGHLIGHTS */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
            Development Features
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Project Highlights & Amenities
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[#857A70] sm:text-base">
            Development highlights and amenities at Srinivasam. Confirm current
            availability and delivery status with our team.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((highlight) => (
              <div
                key={highlight}
                className="flex items-start gap-3 rounded-xl border border-black/10 bg-[#F9F6EF] p-4 transition hover:-translate-y-0.5 hover:border-[#780202]/30 hover:shadow-md"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#CBD8CE] bg-[#EFF3EF] font-bold text-[#285641]"
                >
                  ✓
                </span>
                <span className="text-sm font-semibold leading-6 sm:text-base">
                  {highlight}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION HIGHLIGHTS */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
          Location & Connectivity
        </p>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          Near Future City, Kadthal
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[#857A70] sm:text-base">
          Key surrounding infrastructure and corridor developments near Kadthal.
          Proximity, travel times, proposed facilities and completion status
          should be independently verified.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {connectivity.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="font-bold text-[#292321]">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#857A70]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-[#B59054]/50 bg-[#F9F6EF] p-5 text-sm leading-7 text-[#5D554F]">
          <strong>Location note:</strong> Surrounding infrastructure and
          proposed corridor developments above are indicative highlights and
          not a guarantee of completion, distance or travel time.
        </div>
      </section>

      {/* APPROVAL REFERENCES */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Approval & Registration Details
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[#857A70] sm:text-base">
            These reference numbers were provided for this project. Confirm
            their current validity and that they apply to the specific
            plots being offered before making a payment.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              {
                title: "DTCP LP Number",
                number: "382/2021/H",
              },
              {
                title: "RERA Registration Number",
                number: "P02400004793",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-black/10 bg-[#F9F6EF] p-6"
              >
                <h3 className="font-bold text-[#292321]">{item.title}</h3>
                <p className="mt-3 break-words text-lg font-semibold">
                  {item.number}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEVELOPMENT PROGRESS */}
      <DevelopmentProgressSection
        projectName="Srinivasam"
        lastVerified="December 2026"
        items={[
          { work: "Entrance Arch & Gated Boundary", status: "Installed on site", verifiedDate: "Verified Dec 2026" },
          { work: "Internal BT Roads", status: "Laid on site", verifiedDate: "Verified Dec 2026" },
          { work: "Plot Demarcation", status: "400+ sq. yd. & standard blocks marked", verifiedDate: "Verified Dec 2026" },
          { work: "Avenue Plantation", status: "Planted across avenues", verifiedDate: "Verified Dec 2026" },
          { work: "Water Tank & Pipelines", status: "Infrastructure provisioned", verifiedDate: "Verified Dec 2026" },
          { work: "Electricity & Street Lighting", status: "Poles & lines provisioned", verifiedDate: "Verified Dec 2026" },
        ]}
      />

      {/* FAQ */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-extrabold sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-center text-sm text-[#857A70] sm:text-base">
            Common questions about Srinivasam open plots.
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
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10 sm:h-96 sm:w-96"
          />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D4B57E]">
                Aarna Infra Developers
              </p>
              <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
                Interested in Srinivasam?
              </h2>
              <p className="mt-4 leading-7 text-white/80">
                Contact our team to enquire about current plot availability,
                documentation and site visits.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:+${phoneNumber}`}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 py-3 font-bold text-[#780202] transition hover:bg-[#D4B57E]"
              >
                Call Our Team
              </a>
              <a
                href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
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
          { label: "Plots on Srisailam Highway", href: "/plots-on-srisailam-highway" },
          { label: "Magadha (Kadthal)", href: "/projects/Magadha" },
        ]}
      />
    </main>
  );
}
