
import type { Metadata } from "next";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/Golden-Farm`;

export const metadata: Metadata = {
  title:
    "Golden Farm | Managed Farm Lands Near Shadnagar | Aarna Infra",
  description:
    "Explore Golden Farm at Kallepally, Balanagar near Shadnagar. 14.16 acres, 2–5 Guntas plots, Agarwood, Mahogany, Avocado plantations and a proposed 50% harvest revenue-sharing model.",
  alternates: { canonical: pageUrl },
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
      "Golden Farm is located at Kallepally, Balanagar, near Shadnagar on Bangalore Highway, according to the supplied project details.",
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
      "Call or WhatsApp Aarna Infra Developers at +91 99593 54255 to enquire about a site visit.",
  },
];

export default function GoldenFarmPage() {
  return (
    <main className="overflow-hidden bg-[#F7F6F2] text-black">
      {/* HERO */}
      <section className="relative bg-white px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-[#800000]/20 bg-[#800000]/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#800000] sm:text-sm">
              Aarna Infra Developers
            </span>

            <p className="mt-7 text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">
              Managed Farm Lands · Gated Community
            </p>

            <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Golden Farm
              <span className="mt-2 block text-[#800000]">
                Managed Farm Lands Near Shadnagar
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
              Explore a proposed 14.16-acre managed plantation project at
              Kallepally, Balanagar, near Shadnagar. Plot sizes range from
              2–5 Guntas, with Agarwood, Mahogany, Avocado and seasonal fruit
              plantations.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#800000] px-7 py-3 font-bold text-white transition hover:bg-black"
              >
                Enquire on WhatsApp ↗
              </a>

              <a
                href="tel:+919959354255"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#800000]/30 px-7 py-3 font-bold text-[#800000] transition hover:bg-[#800000] hover:text-white"
              >
                Call Us
              </a>
            </div>

            <nav
              aria-label="Breadcrumb"
              className="mt-8 flex flex-wrap gap-3 text-sm text-gray-500"
            >
              <a href="/" className="hover:text-[#800000]">
                Home
              </a>
              <span>/</span>
              <a href="/projects" className="hover:text-[#800000]">
                Projects
              </a>
              <span>/</span>
              <a href="/farmlands" className="hover:text-[#800000]">
                Farm Lands
              </a>
              <span>/</span>
              <span className="font-semibold text-[#800000]">
                Golden Farm
              </span>
            </nav>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-[#FFFF00]/40 blur-xl" />
            <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-white p-3 shadow-2xl">
              <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-green-100 via-lime-50 to-yellow-100 p-8 text-center sm:min-h-[440px]">
                <div>
                  <span className="text-6xl">🌳</span>
                  <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
                    Managed Plantation Project
                  </p>
                  <h2 className="mt-3 text-3xl font-black text-[#800000] sm:text-4xl">
                    Golden Farm
                  </h2>
                  <p className="mt-3 text-gray-700">
                    Kallepally · Balanagar · Near Shadnagar
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT STATS */}
      <section className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm md:grid-cols-4">
          {[
            ["14.16", "Acres Project Area"],
            ["2–5", "Guntas per Plot"],
            ["50%", "Stated Revenue Share"],
            ["24/7", "Security & CCTV Listed"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="border-b border-r border-black/10 p-5 text-center transition hover:bg-yellow-50 sm:p-7"
            >
              <p className="text-2xl font-black text-[#800000] sm:text-3xl">
                {value}
              </p>
              <p className="mt-2 text-xs leading-5 text-gray-600 sm:text-sm">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECT OVERVIEW */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:px-12">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
            Project Overview
          </p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            Golden Farm at a Glance
          </h2>

          <div className="mt-6 space-y-4 leading-8 text-gray-600">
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

      {/* PLANTATIONS */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
            Plantation
          </p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            Plantation Highlights
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-gray-600">
            Explore the plantation types listed for the Golden Farm project.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {plantations.map((plantation) => (
              <article
                key={plantation.name}
                className="rounded-2xl border border-black/10 bg-[#F7F6F2] p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-yellow-100 text-3xl">
                  {plantation.icon}
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-[#800000]">
                  {plantation.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {plantation.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* REVENUE SHARING */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="rounded-3xl border border-black/10 bg-white p-6 sm:p-10 lg:p-14">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
            Managed Plantation Model
          </p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            50% Harvest Revenue Sharing
          </h2>
          <p className="mt-5 max-w-3xl leading-8 text-gray-600">
            According to the supplied project details, landowners receive
            50% of harvest revenue while the management team handles
            cultivation, maintenance and harvesting. Confirm the written
            agreement to understand deductions, responsibilities and
            payment schedules. Harvest income and investment returns are
            not guaranteed.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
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
                className="rounded-2xl border border-black/10 bg-[#F7F6F2] p-6"
              >
                <span className="text-sm font-black text-[#800000]">
                  STEP {item.step}
                </span>
                <h3 className="mt-3 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-black sm:text-4xl">
            Project Amenities
          </h2>
          <p className="mt-4 leading-7 text-gray-600">
            Amenities listed in the supplied Golden Farm project details.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {amenities.map((amenity, index) => (
              <div
                key={amenity}
                className="flex items-center gap-3 rounded-xl border border-black/10 bg-[#F7F6F2] p-4 transition hover:border-[#800000]/40"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-yellow-100 text-sm font-black text-[#800000]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold">{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
          Connectivity
        </p>
        <h2 className="mt-3 text-3xl font-black sm:text-4xl">
          Location Highlights
        </h2>
        <p className="mt-4 max-w-2xl leading-7 text-gray-600">
          Approximate distances and travel times reproduced from the supplied
          project information.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {locationHighlights.map(([name, time]) => (
            <div
              key={name}
              className="flex items-center justify-between gap-4 rounded-xl border border-black/10 bg-white p-5"
            >
              <span className="font-semibold">{name}</span>
              <span className="shrink-0 text-sm font-bold text-[#800000]">
                {time}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-black sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-center text-gray-600">
            Common questions about Golden Farm.
          </p>

          <div className="mt-8 space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group rounded-2xl border border-black/10 bg-[#F7F6F2] p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#800000]">
                  {faq.question}
                  <span className="text-xl transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-3xl bg-[#800000] p-7 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-300">
              Aarna Infra Developers
            </p>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              Interested in Golden Farm?
            </h2>
            <p className="mt-4 leading-7 text-white/80">
              Contact our team to enquire about plot availability, pricing,
              documentation and site visits.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="tel:+919959354255"
              className="rounded-full bg-white px-7 py-3 text-center font-bold text-[#800000] transition hover:bg-yellow-300"
            >
              Call 99593 54255
            </a>
            <a
              href="https://wa.me/919959354255"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/40 px-7 py-3 text-center font-bold transition hover:bg-white hover:text-[#800000]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* FLOATING CONTACT */}
      <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3">
        <a
          href="https://wa.me/919959354255"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact Aarna Infra Developers on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-sm font-black text-white shadow-lg transition hover:scale-110"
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
