
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/Srinivasam`;

export const metadata: Metadata = {
  title: "Srinivasam Open Plots Near Future City | Kadthal",
  description:
    "Explore Srinivasam open plots near Future City on Srisailam Highway, behind Kadthal Police Station. Plot sizes 150–500 sq. yards. Enquire about pricing and availability.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Srinivasam | Open Plots Near Future City",
    description:
      "Discover Srinivasam plots near Kadthal on Srisailam Highway. Contact our team for project details and site visits.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${siteUrl}/img/projects/srinivasam-brochure.png`,
        alt: "Srinivasam project brochure and location map",
      },
    ],
  },
  robots: { index: true, follow: true },
};

const projectDetails = [
  ["Project Name", "Srinivasam"],
  ["Location", "Near Future City, Srisailam Highway"],
  ["Landmark", "Behind Kadthal Police Station"],
  ["DTCP LP Number", "382/2021/H"],
  ["RERA Number", "P02400004793"],
  ["Plot Sizes", "150–500 square yards"],
  ["Listed Price", "₹17,999 per square yard (negotiable)"],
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
    description: "A proposed metro station is shown in the supplied brochure.",
  },
];

const faqs = [
  {
    question: "Where is Srinivasam located?",
    answer:
      "According to the supplied details, Srinivasam is near Future City on Srisailam Highway, behind Kadthal Police Station.",
  },
  {
    question: "What is the price of Srinivasam plots?",
    answer:
      "The supplied price is ₹17,999 per square yard, negotiable. Confirm the current price, additional charges and plot availability with the sales team.",
  },
  {
    question: "What plot sizes are available?",
    answer:
      "The supplied project information lists plot sizes from 150 to 500 square yards.",
  },
  {
    question: "What are the DTCP and RERA numbers?",
    answer:
      "The supplied details list DTCP LP No. 382/2021/H and RERA No. P02400004793. Verify the current registration and approval status with the relevant authorities before purchasing.",
  },
  {
    question: "Is a bank loan available?",
    answer:
      "The supplied information says bank loans are available. Final eligibility and approval depend on the lender and property documentation.",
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
    <main className="overflow-hidden bg-[#F7F6F2] text-black">
      {/* HERO */}
      <section className="relative isolate overflow-hidden px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div
          aria-hidden="true"
          className="absolute -right-24 top-10 -z-10 h-64 w-64 rounded-full border border-[#800000]/10 sm:h-96 sm:w-96"
        />
        <div
          aria-hidden="true"
          className="absolute -left-20 bottom-0 -z-10 h-56 w-56 rounded-full bg-yellow-200/40 blur-3xl"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-3 rounded-full border border-[#800000]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#800000] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#800000]" />
              Aarna Infra Developers
            </span>

            <p className="mb-3 mt-7 text-sm font-semibold uppercase tracking-[0.15em] text-black/60">
              Open Plots · Near Future City
            </p>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Srinivasam
              <span className="mt-2 block text-[#800000]">
                Open Plots Near Kadthal
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-black/75 sm:text-lg">
              Explore Srinivasam open plots near Future City on Srisailam
              Highway, behind Kadthal Police Station. Discover plot options
              from 150 to 500 square yards, with project features and
              connectivity highlights described in the supplied brochure.
              Contact our team to confirm current availability, pricing
              and documentation.
            </p>

            <div className="mt-7 rounded-2xl border border-[#800000]/10 bg-white p-5 shadow-sm">
              <p className="text-sm font-semibold text-black/60">
                Listed price
              </p>
              <p className="mt-1 text-3xl font-extrabold text-[#800000]">
                ₹17,999
                <span className="ml-2 text-base font-semibold text-black/70">
                  / sq. yard
                </span>
              </p>
              <p className="mt-1 text-sm text-black/60">
                Negotiable · Confirm current price and charges
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#800000] px-7 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-black"
              >
                Enquire on WhatsApp ↗
              </a>

              <a
                href={`tel:+${phoneNumber}`}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#800000]/30 bg-white px-7 py-3 font-bold text-[#800000] transition hover:bg-[#800000] hover:text-white"
              >
                Call 99593 54255
              </a>
            </div>

            <nav
              aria-label="Breadcrumb"
              className="mt-8 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-black/50"
            >
              <Link href="/" className="hover:text-[#800000]">
                Home
              </Link>
              <span>/</span>
              <Link href="/projects" className="hover:text-[#800000]">
                Projects
              </Link>
              <span>/</span>
              <span className="text-[#800000]">Srinivasam</span>
            </nav>
          </div>

          <div className="relative">
            <div className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-3xl border-l-4 border-t-4 border-yellow-400 sm:-left-5 sm:-top-5 sm:h-32 sm:w-32" />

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

            <div className="absolute -bottom-5 -right-2 -z-10 h-28 w-28 rounded-2xl bg-yellow-300 sm:-bottom-7 sm:-right-5 sm:h-40 sm:w-40" />
          </div>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-[#800000] via-yellow-300 to-[#800000]" />

      {/* PROJECT STATS */}
      <section className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm md:grid-cols-4">
          {[
            ["150–500", "Square Yard Plots"],
            ["₹17,999", "Listed Price / Sq. Yard"],
            ["DTCP", "LP No. 382/2021/H"],
            ["RERA", "P02400004793"],
          ].map(([value, label], index) => (
            <div
              key={label}
              className={`px-3 py-6 text-center transition hover:bg-yellow-50 sm:px-6 sm:py-8 ${
                index % 2 === 1 ? "border-l border-black/10" : ""
              } ${index > 1 ? "border-t border-black/10 md:border-t-0" : ""} ${
                index === 2 ? "md:border-l" : ""
              }`}
            >
              <p className="break-words text-lg font-black text-[#800000] sm:text-2xl">
                {value}
              </p>
              <p className="mt-2 text-xs leading-5 text-black/65 sm:text-sm">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* OVERVIEW AND DETAILS */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-start lg:px-12 lg:py-24">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
            Project Overview
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Srinivasam at a Glance
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-8 text-black/70 sm:text-base">
            <p>
              Srinivasam is presented in the supplied project information as
              an open-plot development near Future City on Srisailam Highway,
              behind Kadthal Police Station.
            </p>
            <p>
              The listed plot sizes range from 150 to 500 square yards, with
              a quoted price of ₹17,999 per square yard, negotiable. Buyers
              should confirm availability, total costs and applicable terms
              with the project sales team.
            </p>
            <p>
              The brochure lists features such as BT roads, water
              infrastructure, avenue plantation, a children&apos;s play
              area, electricity provisions and gated security.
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
              <strong className="text-sm text-black/60">{label}</strong>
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
    <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
      Explore Srinivasam
    </p>

    <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
      Project Gallery
    </h2>

    <p className="mt-4 max-w-2xl text-sm leading-7 text-black/65 sm:text-base">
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
          className="group overflow-hidden rounded-2xl border border-black/10 bg-[#F7F6F2] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          {/* Full image without cropping */}
          <div className="flex items-center justify-center bg-[#F7F6F2] p-2">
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
            <h3 className="font-bold text-[#800000]">
              {image.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-black/65">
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
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
            Development Features
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Project Highlights & Amenities
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-black/65 sm:text-base">
            Features listed in the supplied Srinivasam brochure. Confirm
            availability and delivery status with the project team.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((highlight) => (
              <div
                key={highlight}
                className="flex items-start gap-3 rounded-xl border border-black/10 bg-[#F7F6F2] p-4 transition hover:-translate-y-0.5 hover:border-[#800000]/30 hover:shadow-md"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-yellow-100 font-bold text-[#800000]"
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
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
          Location & Connectivity
        </p>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          Near Future City, Kadthal
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-black/65 sm:text-base">
          The supplied brochure highlights the following infrastructure
          and developments. Proximity, travel times, proposed facilities
          and completion status should be independently verified.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {connectivity.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="font-bold text-[#800000]">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-black/65">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-yellow-300 bg-yellow-50 p-5 text-sm leading-7 text-black/70">
          <strong>Location note:</strong> Infrastructure names and proposed
          developments above are reproduced from the supplied brochure.
          They are not a guarantee of completion, distance or travel time.
        </div>
      </section>

      {/* APPROVAL REFERENCES */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Approval & Registration Details
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-black/65 sm:text-base">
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
                className="rounded-2xl border border-black/10 bg-[#F7F6F2] p-6"
              >
                <h3 className="font-bold text-[#800000]">{item.title}</h3>
                <p className="mt-3 break-words text-lg font-semibold">
                  {item.number}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-extrabold sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-center text-sm text-black/60 sm:text-base">
            Common questions about Srinivasam open plots.
          </p>

          <div className="mt-8 space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group rounded-2xl border border-black/10 bg-white px-5 py-4 sm:px-6 sm:py-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#800000]">
                  <span>{faq.question}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-yellow-300 text-xl transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-7 text-black/70">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#800000] px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10 sm:h-96 sm:w-96"
          />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-300">
                Aarna Infra Developers
              </p>
              <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
                Interested in Srinivasam?
              </h2>
              <p className="mt-4 leading-7 text-white/80">
                Contact our team to enquire about current plot availability,
                pricing, documentation and site visits.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:+${phoneNumber}`}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 py-3 font-bold text-[#800000] transition hover:bg-yellow-300"
              >
                Call 99593 54255
              </a>
              <a
                href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-7 py-3 font-bold text-white transition hover:bg-white hover:text-[#800000]"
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
