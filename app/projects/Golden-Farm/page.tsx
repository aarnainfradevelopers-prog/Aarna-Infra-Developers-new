
import type { Metadata } from "next";
import Link from "next/link";
import { ProjectJsonLd, CorridorRelatedLinks } from "../../components/ProjectStructuredData";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/Golden-Farm`;

export const metadata: Metadata = {
  title: "Golden Farm – Managed Farm Lands Near Shadnagar",
  description:
    "Explore Golden Farm at Kallepally, Balanagar near Shadnagar. 14.16 acres, 2–5 Guntas plots, Agarwood, Mahogany, Avocado plantations and a proposed 50% harvest revenue-sharing model.",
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
    title: "Golden Farm | Managed Farm Lands Near Shadnagar",
    description:
      "Explore Golden Farm at Kallepally, Balanagar near Shadnagar, with managed plantation plots and project details.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Golden Farm | Managed Farm Lands Near Shadnagar",
    description:
      "Discover managed farm land plots and plantation details at Golden Farm.",
    site: "@Aarnainfradev",
  },
};

const projectDetails = [
  ["Location", "Kallepally, Balanagar, near Shadnagar"],
  ["Landmark", "Near RRR and Bangalore Highway"],
  ["Project Type", "Farm Lands – Managed Plantation"],
  ["Project Area", "14.16 Acres"],
  ["Plot Sizes", "242–605 Square Yards"],
  ["Plot Area", "2–5 Guntas"],
  ["Revenue Model", "50% Harvest Revenue Sharing"],
  ["Plantation", "Agarwood, Mahogany, Avocado & Seasonal Fruits"],
  ["Internal Roads", "40 Feet & 30 Feet"],
];

const plantations = [
  {
    icon: "🌳",
    name: "Agarwood",
    description:
      "Aromatic hardwood plantation included in the managed plantation concept.",
  },
  {
    icon: "🌲",
    name: "Mahogany",
    description:
      "Tropical hardwood plantation for long-term cultivation.",
  },
  {
    icon: "🥑",
    name: "Avocado",
    description:
      "Fruit plantation as part of the farm's agricultural offering.",
  },
  {
    icon: "🍊",
    name: "Seasonal Fruits",
    description:
      "A variety of seasonal fruit plants for cultivation and harvesting.",
  },
];

const amenities = [
  "Club House",
  "Swimming Pool",
  "Grand Entrance Arch",
  "Compound Wall",
  "24/7 Security",
  "CCTV Cameras",
  "Cottages",
  "Indoor & Outdoor Games",
  "Natural Parks",
  "Kids Play Area",
  "Agarwood Plants",
  "Seasonal Fruit Plants",
  "Individual Plot Name Boards",
  "Drip Irrigation",
  "40 Feet & 30 Feet Roads",
  "Electricity",
];

const locationHighlights = [
  ["Bangalore Highway", "5 minutes"],
  ["RRR", "5 minutes"],
  ["Balanagar", "5 minutes"],
  ["Railway Station", "5 minutes"],
  ["Amazon", "15 minutes"],
  ["Microsoft Data Center", "15 minutes"],
  ["Divitipally IT Park", "15 minutes"],
  ["Polepally SEZ", "10 minutes"],
  ["ORR", "40 minutes"],
  ["Shamshabad Airport", "40 minutes"],
];

const faqs = [
  {
    question: "Where is Golden Farm located?",
    answer:
      "Golden Farm is located at Kallepally, Balanagar, near Shadnagar along the Bangalore Highway corridor.",
  },
  {
    question: "What plot sizes are available?",
    answer:
      "The project details list plots of 2–5 Guntas, approximately 242–605 square yards.",
  },
  {
    question: "What is the revenue-sharing model?",
    answer:
      "The project describes a 50% harvest revenue-sharing model. Actual income depends on harvest performance, costs and the terms of the signed agreement. Returns are not guaranteed.",
  },
  {
    question: "Which plantations are included?",
    answer:
      "The listed plantation types are Agarwood, Mahogany, Avocado and seasonal fruits.",
  },
  {
    question: "What amenities are provided?",
    answer:
      "Listed amenities include a clubhouse, swimming pool, cottages, natural parks, CCTV, security, drip irrigation, electricity and internal roads.",
  },
  {
    question: "How can I arrange a site visit?",
    answer:
      "Call or WhatsApp Aarna Infra Developers via our Contact page to enquire about a site visit.",
  },
];

export default function GoldenFarmPage() {
  return (
    <main className="overflow-hidden bg-[#F9F6EF] text-[#292321]">
      <ProjectJsonLd
        name="Golden Farm"
        pageUrl={pageUrl}
        categoryName="Farm Lands"
        categoryUrl="/farmlands"
        faqs={faqs.map((f) => ({ q: f.question, a: f.answer }))}
      />
      {/* HERO */}
      <section className="relative bg-white px-5 py-5 sm:px-8 sm:py-7 lg:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-[#780202]/20 bg-[#780202]/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#780202] sm:text-sm">
              Aarna Infra Developers
            </span>

            <p className="mt-7 text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">
              Managed Farm Lands · Gated Community
            </p>

            <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-5xl">
              Golden Farm
              <span className="mt-2 block text-[#780202]">
                Managed Farm Lands Near Shadnagar
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#857A70] sm:text-lg">
              Explore a proposed 14.16-acre managed plantation project at
              Kallepally, Balanagar, near Shadnagar. Plot sizes range from
              2–5 Guntas, with Agarwood, Mahogany, Avocado and seasonal fruit
              plantations.
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#780202] px-7 py-3 font-bold text-white transition hover:bg-[#780202]"
              >
                Enquire on WhatsApp ↗
              </a>

              <a
                href="tel:+919959354255"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#780202]/35 px-7 py-3 font-bold text-[#780202] transition hover:bg-[#780202] hover:text-white"
              >
                Call Us
              </a>
            </div>

            <nav
              aria-label="Breadcrumb"
              className="mt-5 flex flex-wrap gap-3 text-sm text-gray-500"
            >
              <Link href="/" className="hover:text-[#780202]">
                Home
              </Link>
              <span>/</span>
              <Link href="/projects" className="hover:text-[#780202]">
                Projects
              </Link>
              <span>/</span>
              <Link href="/farmlands" className="hover:text-[#780202]">
                Farm Lands
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#780202]">
                Golden Farm
              </span>
            </nav>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-[#F4ECDD] blur-xl" />
            <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-white p-2 shadow-2xl">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#f5f1e9]">
                <img
                  src="/img/sanjeevani-golden-farm/site-3.jpg"
                  alt="Sanjeevani Golden Farm managed plantation and rock art landscape at Kallepally, Balanagar"
                  className="h-full w-full object-cover"
                  fetchPriority="high"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-[#28332d]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  Site Photo · Dec 2026
                </span>
                <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/20 bg-black/60 p-4 text-white backdrop-blur-md">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E6C98A]">
                    Sanjeevani Golden Farm
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white/95">
                    Kallepally · Balanagar · Near Shadnagar RRR
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT STATS */}
      <section className="mx-auto max-w-7xl px-5 pt-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm md:grid-cols-4">
          {[
            ["14.16", "Acres Project Area"],
            ["2–5", "Guntas per Plot"],
            ["50%", "Stated Revenue Share"],
            ["24/7", "Security & CCTV Listed"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="border-b border-r border-black/10 p-5 text-center transition hover:bg-[#F9F6EF] sm:p-7"
            >
              <p className="text-2xl font-black text-[#780202] sm:text-3xl">
                {value}
              </p>
              <p className="mt-2 text-xs leading-5 text-[#857A70] sm:text-sm">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECT OVERVIEW */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-5 sm:px-8 sm:py-6 lg:grid-cols-2 lg:px-12">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
            Project Overview
          </p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            Golden Farm at a Glance
          </h2>

          <div className="mt-6 space-y-4 leading-8 text-[#857A70]">
            <p>
              Golden Farm is presented as a managed farmland project in
              Kallepally, Balanagar, near Shadnagar on Bangalore Highway.
            </p>
            <p>
              The proposed plantation model includes Agarwood, Mahogany,
              Avocado and seasonal fruit plants. The project description
              states that management handles cultivation, maintenance and
              harvesting under a revenue-sharing arrangement.
            </p>
            <p>
              Buyers should independently verify land title, land-use
              permissions, access, water availability, the management
              agreement and all applicable costs before purchasing.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
          {projectDetails.map(([label, value], index) => (
            <div
              key={label}
              className={`grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[150px_1fr] sm:gap-4 ${
                index !== projectDetails.length - 1
                  ? "border-b border-black/10"
                  : ""
              }`}
            >
              <span className="text-sm font-semibold text-gray-500">
                {label}
              </span>
              <span className="break-words text-sm font-bold sm:text-base">
                {value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* SITE PHOTO GALLERY */}
      <section className="mx-auto max-w-7xl px-5 pb-5 sm:px-8 sm:pb-6 lg:px-12">
        <div className="mb-4">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
            Actual Site Photographs
          </p>
          <h2 className="mt-2 text-2xl font-black text-[#292321] sm:text-3xl">
            Sanjeevani Golden Farm Site Gallery
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              src: "/img/sanjeevani-golden-farm/site-1.jpg",
              alt: "Sanjeevani Golden Farm plantation rows, drip lines, and decorative rock artwork",
              caption: "Plantation plots with drip irrigation & rock art",
              imgClass: "object-center",
            },
            {
              src: "/img/sanjeevani-golden-farm/site-2.jpg",
              alt: "Sanjeevani Golden Farm planted saplings, drip lines, and painted boulder landmark",
              caption: "Sapling blocks & landscaped rock installation",
              imgClass: "object-center",
            },
            {
              src: "/img/sanjeevani-golden-farm/site-3.jpg",
              alt: "Sanjeevani Golden Farm irrigation water valve setup, plantations, and lion-mouse rock art",
              caption: "Water supply points, compound wall & themed rock art",
              imgClass: "object-center",
            },
            {
              src: "/img/sanjeevani-golden-farm/site-4.jpg",
              alt: "Sanjeevani Golden Farm peacock rock artwork beside coconut plantation saplings",
              caption: "Hand-painted peacock boulder & coconut saplings",
              imgClass: "object-[center_40%]",
            },
            {
              src: "/img/sanjeevani-golden-farm/site-6.jpg",
              alt: "Sanjeevani Golden Farm rabbit and butterfly rock artwork along drip-irrigated farmland plots",
              caption: "Rabbit & butterfly rock art along drip-irrigated plots",
              imgClass: "object-center",
            },
            {
              src: "/img/sanjeevani-golden-farm/site-7.jpg",
              alt: "Sanjeevani Golden Farm Rose Garden with blooming rose saplings and decorative perimeter fencing",
              caption: "Sanjeevani Golden Farm Rose Garden & perimeter fencing",
              imgClass: "object-center",
            },
          ].map((photo) => (
            <figure
              key={photo.src}
              className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#f5f1e9]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className={`h-full w-full object-cover transition duration-500 hover:scale-105 ${photo.imgClass}`}
                />
              </div>
              <figcaption className="px-4 py-3 text-xs font-semibold text-[#5D554F]">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <figure className="mt-5 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
          <div className="w-full overflow-hidden bg-[#f5f1e9]">
            <img
              src="/img/sanjeevani-golden-farm/site-5.jpg"
              alt="Sanjeevani Golden Farm site development collage showing plantations, children's play area, road grading, and harvests"
              loading="lazy"
              className="h-auto w-full object-cover"
            />
          </div>
          <figcaption className="px-4 py-3 text-xs font-semibold text-[#5D554F]">
            Complete site progress: avenue plantations, play area, road grading &amp; farm harvests
          </figcaption>
        </figure>
      </section>

      {/* PLANTATIONS */}
      <section className="bg-white px-5 py-5 sm:px-8 sm:py-6 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
            Plantation
          </p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            Plantation Highlights
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-[#857A70]">
            Explore the plantation types listed for the Golden Farm project.
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {plantations.map((plantation) => (
              <article
                key={plantation.name}
                className="rounded-2xl border border-black/10 bg-[#F9F6EF] p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F4ECDD] text-3xl">
                  {plantation.icon}
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-[#292321]">
                  {plantation.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#857A70]">
                  {plantation.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* REVENUE SHARING */}
      <section className="mx-auto max-w-7xl px-5 py-5 sm:px-8 sm:py-6 lg:px-12">
        <div className="rounded-3xl border border-black/10 bg-white p-6 sm:p-10 lg:p-14">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
            Managed Plantation Model
          </p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            50% Harvest Revenue Sharing
          </h2>
          <p className="mt-5 max-w-3xl leading-8 text-[#857A70]">
            Under the project&apos;s harvest management arrangement, landowners
            receive 50% of harvest revenue while the management team handles
            cultivation, maintenance and harvesting. Review the written
            agreement to understand deductions, responsibilities and
            payment schedules, as harvest income and investment returns are
            not guaranteed.
          </p>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Own the Land",
                text: "Choose a plot within the listed 2–5 Guntas range.",
              },
              {
                step: "02",
                title: "Managed Plantation",
                text: "The stated model includes cultivation and maintenance.",
              },
              {
                step: "03",
                title: "Revenue Sharing",
                text: "Receive the agreed share of actual harvest revenue.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-black/10 bg-[#F9F6EF] p-6"
              >
                <span className="text-sm font-black text-[#780202]">
                  STEP {item.step}
                </span>
                <h3 className="mt-3 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#857A70]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="bg-white px-5 py-5 sm:px-8 sm:py-6 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-black sm:text-4xl">
            Project Amenities
          </h2>
          <p className="mt-4 leading-7 text-[#857A70]">
            Amenities listed in the supplied Golden Farm project details.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {amenities.map((amenity, index) => (
              <div
                key={amenity}
                className="flex items-center gap-3 rounded-xl border border-black/10 bg-[#F9F6EF] p-4 transition hover:border-[#780202]/40"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4ECDD] text-sm font-black text-[#780202]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold">{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="mx-auto max-w-7xl px-5 py-5 sm:px-8 sm:py-6 lg:px-12">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
          Connectivity
        </p>
        <h2 className="mt-3 text-3xl font-black sm:text-4xl">
          Location Highlights
        </h2>
        <p className="mt-4 max-w-2xl leading-7 text-[#857A70]">
          Approximate distances and travel times reproduced from the supplied
          project information.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {locationHighlights.map(([name, time]) => (
            <div
              key={name}
              className="flex items-center justify-between gap-4 rounded-xl border border-black/10 bg-white p-5"
            >
              <span className="font-semibold">{name}</span>
              <span className="shrink-0 text-sm font-bold text-[#780202]">
                {time}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-5 py-5 sm:px-8 sm:py-6 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-black sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-center text-[#857A70]">
            Common questions about Golden Farm.
          </p>

          <div className="mt-5 space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group rounded-2xl border border-black/10 bg-[#F9F6EF] p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#780202]">
                  {faq.question}
                  <span className="text-xl transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-7 text-[#857A70]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="px-5 py-5 sm:px-8 sm:py-6 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-3xl border border-[#B59054]/45 bg-[#3C1817] p-7 text-white shadow-xl sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D4B57E]">
              Aarna Infra Developers
            </p>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl text-white">
              Interested in Golden Farm?
            </h2>
            <p className="mt-4 leading-7 text-white/80">
              Contact our team to enquire about plot availability,
              documentation and site visits.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="tel:+919959354255"
              className="rounded-full bg-white px-7 py-3 text-center font-bold text-[#780202] transition hover:bg-[#D4B57E]"
            >
              Call Our Team
            </a>
            <a
              href="https://wa.me/919959354255"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/40 px-7 py-3 text-center font-bold transition hover:bg-white hover:text-[#780202]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <CorridorRelatedLinks
        links={[
          { label: "Open Plots & Farmlands in Balanagar", href: "/open-plots-in-balanagar" },
          { label: "Plots on Bangalore Highway (NH-44)", href: "/plots-on-bangalore-highway" },
          { label: "Oxy Flora (Nednur)", href: "/projects/Oxy-Flora" },
        ]}
      />
    </main>
  );
}
