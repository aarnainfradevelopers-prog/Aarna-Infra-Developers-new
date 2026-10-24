import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/SkyVillas`;

export const metadata: Metadata = {
  title: "Fortune Sonthalia Sky Villas | Ultra-Luxury 4 BHK in Kokapet",
  description:
    "Explore Fortune Sonthalia Sky Villas – ultra-luxury 4 BHK triplex villas in Kokapet, Hyderabad. 6,333–7,333 sq.ft., 5.2 acres, 232 flats, 45,000 sq.ft. clubhouse. Enquire now.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Fortune Sonthalia Sky Villas | Ultra-Luxury Living",
    description:
      "Discover 4 BHK Sky Villas near Financial District, Kokapet. Only 2 apartments per floor, 60 ft block distance, terrace pool clubhouse.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${siteUrl}/img/projects/skyvillas-brochure.png`,
        alt: "Fortune Sonthalia Sky Villas brochure and location map",
      },
    ],
  },
  robots: { index: true, follow: true },
};

const projectDetails = [
  ["Project Name", "Fortune Sonthalia Sky Villas"],
  ["Developer", "Sri Sreenivasa Infra"],
  ["Location", "Kokapet, Hyderabad"],
  ["Land Area", "5.2 acres"],
  ["Total Flats", "232"],
  ["Blocks", "4 blocks"],
  ["Floors", "2 basements + G+28 floors (29 levels)"],
  ["Apartments per Floor", "2"],
  ["Unit Type", "4 BHK Sky Villas (Triplex on one floor)"],
  ["Unit Sizes", "6,333 sq.ft. & 7,333 sq.ft."],
  ["Clubhouse", "45,000 sq.ft. with terrace pool"],
  ["Block Distance", "60 feet"],
  ["Possession", "As per developer terms"],
];

const highlights = [
  "Only 2 apartments per floor",
  "5.2 acres with just 232 flats",
  "60 feet block-to-block distance",
  "4 BHK Sky Villas – 6,333 & 7,333 sq.ft.",
  "Triplex villa perched on just 1 floor",
  "23 feet double-height balconies",
  "11'6\" floor-to-ceiling height",
  "8' high main door & internal doors",
  "VRV air conditioning pre-installed",
  "45,000 sq.ft. clubhouse with terrace swimming pool",
  "Breathtaking views on all 4 sides",
  "Gandipet Lake view on the west",
  "100 feet main road connecting IT Hub & ORR",
  "Separate dry and wet kitchens",
  "Imported marble flooring in key areas",
  "3 car parks per apartment",
  "100% DG backup",
  "Centralized gas bank",
  "Rainwater harvesting & STP",
  "Gated community with 24×7 security",
];

const connectivity = [
  {
    title: "Gachibowli IT Hub & Financial District",
    description: "~15 minutes' drive – home to Amazon, Apple, Microsoft, Capgemini, Infosys, Wipro.",
  },
  {
    title: "Outer Ring Road (ORR)",
    description: "Accessible in ~10 minutes.",
  },
  {
    title: "Hyderabad International Airport",
    description: "Within ~15 minutes via ORR.",
  },
  {
    title: "Educational Institutions",
    description: "Rockwell Intl., Phoenix Intl., CBIT, MGIT, ISB – within 5–15 minutes.",
  },
  {
    title: "5-Star Hotels & Restaurants",
    description: "Sheraton, Hyatt, Fisherman's Wharf, Glass Onions, Golconda Resorts – within 10 minutes.",
  },
  {
    title: "Healthcare",
    description: "Continental Hospital, AIG, Care Hospitals – within 5–15 minutes.",
  },
  {
    title: "Sports Academies",
    description: "Pullela Gopichand Badminton Academy, Boulder Hills Golf Course, ORO Sports Village, Babukhan Arena – in close vicinity.",
  },
  {
    title: "Proposed Metro Station",
    description: "As per brochure, a proposed metro station is shown nearby.",
  },
];

const faqs = [
  {
    question: "Where is Fortune Sonthalia Sky Villas located?",
    answer:
      "The project is located in Kokapet, Hyderabad, near the Financial District and Gachibowli IT Hub, with easy access to ORR and Gandipet Lake.",
  },
  {
    question: "What is the unit size and configuration?",
    answer:
      "Fortune Sonthalia Sky Villas offers 4 BHK Sky Villas in two sizes: 6,333 sq.ft. and 7,333 sq.ft. Each is a triplex villa perched on a single floor.",
  },
  {
    question: "How many apartments are there per floor?",
    answer:
      "Only 2 apartments per floor, ensuring privacy and exclusivity.",
  },
  {
    question: "What are the clubhouse amenities?",
    answer:
      "A 45,000 sq.ft. clubhouse with a terrace swimming pool, gym, indoor games, badminton court, squash court, home theater, spa, salon, library, guest bedrooms, and more.",
  },
  {
    question: "Is parking available?",
    answer:
      "Yes, 3 car parks are provided for each apartment across 2 basement levels.",
  },
  {
    question: "How can I enquire or schedule a site visit?",
    answer:
      "Contact Aarna Infra Developers by phone or WhatsApp to confirm availability, pricing, and arrange a site visit.",
  },
];

export default function SkyVillasPage() {
  const phoneNumber = "919959354255";
  const whatsappMessage = encodeURIComponent(
    "Hello, I would like to enquire about Fortune Sonthalia Sky Villas in Kokapet."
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
              Ultra-Luxury 4 BHK Sky Villas · Kokapet
            </p>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Fortune Sonthalia
              <span className="mt-2 block text-[#800000]">
                Sky Villas
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-black/75 sm:text-lg">
              Experience ultra-luxury living at Fortune Sonthalia Sky Villas in
              Kokapet, Hyderabad. Spread across 5.2 acres with only 232 flats,
              these 4 BHK triplex villas (6,333–7,333 sq.ft.) offer 2 apartments
              per floor, 60 ft block distance, and a 45,000 sq.ft. clubhouse
              with a terrace pool. Enquire for pricing and availability.
            </p>

            <div className="mt-7 rounded-2xl border border-[#800000]/10 bg-white p-5 shadow-sm">
              <p className="text-sm font-semibold text-black/60">
                Unit sizes
              </p>
              <p className="mt-1 text-3xl font-extrabold text-[#800000]">
                6,333 – 7,333
                <span className="ml-2 text-base font-semibold text-black/70">
                  sq.ft.
                </span>
              </p>
              <p className="mt-1 text-sm text-black/60">
                4 BHK Sky Villas · Triplex on one floor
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
              <span className="text-[#800000]">Sky Villas</span>
            </nav>
          </div>

          <div className="relative">
            <div className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-3xl border-l-4 border-t-4 border-yellow-400 sm:-left-5 sm:-top-5 sm:h-32 sm:w-32" />

            <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-white p-2 shadow-2xl">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl">
                <Image
                  src="/img/skyvillasflat1.jpg"
                  alt="Fortune Sonthalia Sky Villas project brochure showing highlights and location"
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
            ["5.2 Acres", "Land Area"],
            ["232", "Total Flats"],
            ["2 / Floor", "Apartments"],
            ["45,000 sq.ft.", "Clubhouse"],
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
            Fortune Sonthalia Sky Villas at a Glance
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-8 text-black/70 sm:text-base">
            <p>
              Fortune Sonthalia Sky Villas is an ultra-luxury residential
              development in Kokapet, Hyderabad, brought to you by Sri
              Sreenivasa Infra. Spread across 5.2 acres, the project offers
              only 232 exclusive 4 BHK Sky Villas.
            </p>
            <p>
              Each apartment is a triplex villa perched on a single floor,
              with sizes of 6,333 sq.ft. and 7,333 sq.ft. The project features
              only 2 apartments per floor, ensuring privacy and exclusivity.
            </p>
            <p>
              Residents enjoy a 45,000 sq.ft. clubhouse with a terrace
              swimming pool, state-of-the-art fitness center, indoor games,
              badminton and squash courts, a home theater, spa, salon,
              library, and guest bedrooms.
            </p>
            <p>
              The location offers breathtaking views on all four sides,
              including Gandipet Lake to the west. The project is well-connected
              to the Financial District, Gachibowli IT Hub, ORR, and the
              Hyderabad International Airport.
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

      {/* PROJECT GALLERY */}
     
{/* FORTUNE SONTHALIA SKY VILLAS PROJECT GALLERY */}
<section
  id="gallery"
  className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12"
>
  <div className="mx-auto max-w-7xl">
    <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
      Explore Sky Villas
    </p>

    <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
      Fortune Sonthalia Sky Villas Gallery
    </h2>

    <p className="mt-4 max-w-2xl text-sm leading-7 text-black/65 sm:text-base">
      Explore the Fortune Sonthalia Sky Villas project layout,
      entrance, architectural design, interiors, and location
      in Kokapet, Hyderabad.
    </p>

    {/*
      Images are displayed using object-contain so the complete
      image remains visible without cropping.
    */}
    <div className="mt-8 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {[
        {
          src: "/img/skyvillasflat5.jpg",
          alt: "Fortune Sonthalia Sky Villas project master layout",
          title: "Project Layout",
        },
        {
          src: "/img/skyvillasflat1.jpg",
          alt: "Fortune Sonthalia Sky Villas entrance and architectural design",
          title: "Entrance & Design",
        },
        {
          src: "/img/skyvillasflat3.jpg",
          alt: "Fortune Sonthalia Sky Villas development and clubhouse",
          title: "Design & Development",
        },
        {
          src: "/img/skyvillasflat4.jpg",
          alt: "Fortune Sonthalia Sky Villas Kokapet location map",
          title: "Location & Connectivity",
        },
        {
          src: "/img/skyvillasflat2.jpg",
          alt: "Fortune Sonthalia Sky Villas luxury interiors",
          title: "Luxury Interiors",
        },
      ].map((image) => (
        <article
          key={image.src}
          className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-black/10 bg-[#F7F6F2] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          {/* Responsive image container */}
          <div className="flex h-[280px] w-full items-center justify-center overflow-hidden bg-[#F7F6F2] p-3 sm:h-[320px] lg:h-[350px]">
            <Image
              src={image.src}
              alt={image.alt}
              width={1200}
              height={1500}
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>

          {/* Image information */}
          <div className="flex flex-1 flex-col p-4 sm:p-5">
            <h3 className="text-base font-bold text-[#800000] sm:text-lg">
              {image.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-black/65">
              Fortune Sonthalia Sky Villas, Kokapet, Hyderabad.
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
            Features listed in the Fortune Sonthalia Sky Villas brochure.
            Confirm availability and delivery status with the project team.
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
          Kokapet, Hyderabad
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

      {/* FAQ */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-extrabold sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-center text-sm text-black/60 sm:text-base">
            Common questions about Fortune Sonthalia Sky Villas.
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
                Interested in Sky Villas?
              </h2>
              <p className="mt-4 leading-7 text-white/80">
                Contact our team to enquire about current availability,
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

      {/* FLOATING CONTACT BUTTONS */}
      <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3 sm:bottom-7 sm:right-6">
        <a
          href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Aarna Infra Developers on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-sm font-extrabold text-white shadow-lg transition hover:scale-110"
        >
          WA
        </a>
        <a
          href={`tel:+${phoneNumber}`}
          aria-label="Call Aarna Infra Developers"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#800000] text-xl text-white shadow-lg transition hover:scale-110"
        >
          ☎
        </a>
      </div>
    </main>
  );
}