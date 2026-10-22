
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const dynamic = "force-dynamic";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/The-Prestige-City`;

const images = [
  {
    src: "/assets/img/projects/apartments/The-Prestige-City-1.jpg",
    alt: "The Prestige City apartments in Rajendra Nagar, Hyderabad",
  },
  {
    src: "/assets/img/projects/apartments/The-Prestige-City-2.jpg",
    alt: "The Prestige City township amenities",
  },
  {
    src: "/assets/img/projects/apartments/The-Prestige-City-3.jpg",
    alt: "The Prestige City residential apartments",
  },
] as const;

const summary = [
  { label: "Location", value: "Rajendra Nagar, Hyderabad" },
  { label: "Project Type", value: "Residential Apartments" },
  { label: "Development Size", value: "64 Acres" },
  { label: "Total Units", value: "4,647 Apartments" },
  { label: "Towers", value: "14 Towers" },
  { label: "Floor Structure", value: "G+41 Floors" },
  { label: "Configurations", value: "1, 2.5, 3, 3.5, 4 & 5 BHK" },
  { label: "Approvals", value: "HMDA & RERA (as listed)" },
  { label: "RERA Number", value: "P02400007209" },
  { label: "Possession", value: "2028 onwards (as listed)" },
] as const;

const amenities = [
  { icon: "🏊", label: "Swimming Pool" },
  { icon: "🏋️", label: "Fully Equipped Gym" },
  { icon: "🧘", label: "Yoga Pavilion" },
  { icon: "🏛️", label: "Clubhouse" },
  { icon: "🛡️", label: "24/7 Security" },
  { icon: "🎬", label: "Private Cinema Hall" },
  { icon: "🎮", label: "Indoor Games Area" },
  { icon: "🍽️", label: "Food Court" },
  { icon: "🏥", label: "Clinic & Pharmacy" },
  { icon: "🛒", label: "Daily Convenience Stores" },
] as const;

const highlights = [
  { icon: "✈️", label: "RGI Airport", time: "15 minutes" },
  { icon: "🛣️", label: "PVNR Expressway", time: "7 minutes" },
  { icon: "🛤️", label: "Outer Ring Road", time: "10 minutes" },
  { icon: "🏭", label: "GMR Aerospace", time: "20 minutes" },
  { icon: "🏢", label: "Hitech City", time: "40 minutes" },
  { icon: "🏫", label: "Solitaire Global School", time: "7 minutes" },
  { icon: "🏥", label: "KIMS Hospitals", time: "25 minutes" },
  { icon: "🛍️", label: "Mantra Mall", time: "9 minutes" },
] as const;

const stats = [
  { value: "64", label: "Acre Township" },
  { value: "4,647", label: "Apartments" },
  { value: "1–5 BHK", label: "Unit Configurations" },
  { value: "14", label: "Towers · G+41 Floors" },
] as const;

const faqs = [
  {
    q: "Where is The Prestige City located in Hyderabad?",
    a: "The Prestige City is listed in Rajendra Nagar, Hyderabad. The source highlights connectivity to RGI Airport, PVNR Expressway, the Outer Ring Road, Hitech City, schools, hospitals, and shopping facilities. Travel times should be independently checked.",
  },
  {
    q: "What is the total size of The Prestige City?",
    a: "The supplied project information lists a 64-acre residential township with 4,647 apartments across 14 towers.",
  },
  {
    q: "What apartment configurations are listed?",
    a: "The source lists 1, 2.5, 3, 3.5, 4, and 5 BHK apartments. Confirm currently available configurations with the sales team.",
  },
  {
    q: "What is the tower and floor structure?",
    a: "The supplied details list 14 towers with a G+41 floor structure.",
  },
  {
    q: "What is the RERA registration number?",
    a: "The source lists RERA registration number P02400007209. Verify the registration and project details independently before making a purchase decision.",
  },
  {
    q: "When is possession expected?",
    a: "The source states possession from 2028 onwards. Confirm the latest official possession timeline for the specific unit and tower.",
  },
  {
    q: "What amenities are listed?",
    a: "The listed amenities include a swimming pool, gym, yoga pavilion, clubhouse, 24/7 security, private cinema hall, indoor games area, food court, clinic and pharmacy, and convenience stores.",
  },
  {
    q: "Is The Prestige City a good investment?",
    a: "The project is presented as a large residential development in Rajendra Nagar. Buyers should independently evaluate pricing, approvals, construction progress, demand, and investment risks before deciding.",
  },
  {
    q: "How can I book a site visit?",
    a: "Call +91 99593 54255 or contact Aarna Infra Developers through WhatsApp to enquire about a site visit.",
  },
];

export const metadata: Metadata = {
  title:
    "The Prestige City – 1 to 5 BHK Apartments in Rajendra Nagar, Hyderabad | Aarna Infra Developers",
  description:
    "Explore The Prestige City in Rajendra Nagar, Hyderabad. Discover the listed 64-acre township, 4,647 apartments, 14 towers, 1 to 5 BHK configurations, amenities, and RERA details.",
  keywords: [
    "The Prestige City",
    "The Prestige City Hyderabad",
    "The Prestige City Rajendra Nagar",
    "apartments in Hyderabad",
    "flats for sale in Hyderabad",
    "luxury apartments Hyderabad",
    "1 BHK apartments Hyderabad",
    "2.5 BHK apartments Hyderabad",
    "3 BHK flats Hyderabad",
    "3.5 BHK apartments Hyderabad",
    "4 BHK flats Hyderabad",
    "5 BHK apartments Hyderabad",
    "The Prestige City price",
    "The Prestige City master plan",
    "The Prestige City RERA P02400007209",
    "Prestige City 64 acres",
    "apartments near RGI Airport",
    "apartments near PVNR Expressway",
    "apartments near Outer Ring Road Hyderabad",
    "apartments near Hitech City",
    "apartments in Rajendra Nagar Hyderabad",
    "gated community apartments Hyderabad",
    "Aarna Infra Developers",
  ],
  authors: [{ name: "Aarna Infra Developers" }],
  creator: "Aarna Infra Developers",
  publisher: "Aarna Infra Developers",
  category: "Real Estate",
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
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title:
      "The Prestige City – Luxury Apartments in Rajendra Nagar, Hyderabad",
    description:
      "Explore the listed 64-acre township, 4,647 apartments, 14 towers, amenities, and apartment configurations.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${siteUrl}${images[0].src}`,
        width: 1200,
        height: 630,
        alt: "The Prestige City apartments in Rajendra Nagar, Hyderabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Prestige City | Aarna Infra Developers",
    description:
      "Explore apartment configurations, township details, amenities, and location information.",
    images: [`${siteUrl}${images[0].src}`],
    site: "@Aarnainfradev",
  },
  icons: {
    icon: "/assets/img/favicon.png",
    apple: "/assets/img/apple-touch-icon.png",
  },
};

export default function ThePrestigeCityPage() {
  return (
    <main
      id="top"
      className="overflow-hidden bg-[#F7F6F2] text-black"
    >
      {/* HERO */}
      <section className="relative isolate overflow-hidden pt-16 sm:pt-20 lg:pt-24">
        <div className="absolute -right-24 top-10 -z-10 h-64 w-64 rounded-full border border-[#800000]/10 sm:h-96 sm:w-96" />
        <div className="absolute -left-20 bottom-0 -z-10 h-56 w-56 rounded-full bg-[#FFFF00]/20 blur-3xl" />

        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 pb-16 sm:px-8 sm:pb-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-12 lg:pb-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#800000]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#800000] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#800000]" />
              Aarna Infra Developers
            </div>

            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-black/60">
              Residential Township · 64 Acres · 14 Towers
            </p>

            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              The Prestige City
              <span className="mt-2 block text-[#800000]">
                Luxury Apartments in Hyderabad
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-black/80 sm:text-lg">
              Explore the listed{" "}
              <strong>1 to 5 BHK apartment configurations</strong> in
              Rajendra Nagar, Hyderabad. The supplied project details
              describe a 64-acre township with 4,647 apartments across
              14 towers with a G+41 floor structure.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#800000] px-7 py-3 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-black"
              >
                Contact on WhatsApp <span aria-hidden="true">↗</span>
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
              className="mt-10 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-black/50"
            >
              <Link href="/" className="transition hover:text-[#800000]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/projects" className="transition hover:text-[#800000]">
                Projects
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/apartments" className="transition hover:text-[#800000]">
                Apartments
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#800000]">The Prestige City</span>
            </nav>
          </div>

          <div className="relative">
            <div className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-3xl border-l-4 border-t-4 border-[#FFFF00] sm:-left-5 sm:-top-5 sm:h-32 sm:w-32" />

            <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl shadow-black/10">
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

              <div className="absolute left-5 top-5 flex h-16 items-center rounded-xl border border-white/40 bg-white/90 px-3 shadow-lg backdrop-blur-sm sm:left-7 sm:top-7">
                <div className="relative h-10 w-32">
                  <Image
                    src="/assets/img/logos/The-Prestige-City.png"
                    alt="The Prestige City logo"
                    fill
                    sizes="128px"
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/20 bg-black/50 p-5 text-white backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFFF00]">
                  Featured Project
                </p>
                <p className="mt-2 text-xl font-bold sm:text-2xl">
                  The Prestige City
                </p>
                <p className="mt-1 text-sm text-white/80">
                  Rajendra Nagar · Hyderabad
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-2 -z-10 h-28 w-28 rounded-2xl bg-[#FFFF00] sm:-bottom-7 sm:-right-5 sm:h-40 sm:w-40" />
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-[#800000] via-[#FFFF00] to-[#800000]" />
      </section>

      {/* PROJECT STATS */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-xl shadow-black/5 md:grid-cols-4">
          {stats.map((item, index) => (
            <div
              key={item.label}
              className={`px-4 py-6 text-center transition hover:bg-[#FFFF00]/20 sm:px-6 sm:py-8 ${
                index !== 0 ? "border-l border-black/10" : ""
              }`}
            >
              <p className="text-xl font-black tracking-tight text-[#800000] sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-2 text-xs font-medium leading-5 text-black/70 sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY AND SUMMARY */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:items-start lg:gap-16 lg:px-12 lg:py-28">
        <div>
          <div
            className="flex snap-x snap-mandatory overflow-x-auto rounded-2xl border border-black/10 bg-white shadow-2xl shadow-black/10"
            style={{ scrollbarWidth: "none" }}
          >
            {images.map((img, index) => (
              <div
                key={img.src}
                className="relative h-[300px] w-full shrink-0 snap-center sm:h-[420px] lg:h-[480px]"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 640px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <p className="mt-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-black/40">
            ← Swipe / scroll to view gallery →
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#800000]">
            Quick Summary
          </p>

          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#800000] sm:text-4xl">
            The Prestige City at a Glance
          </h2>

          <ul className="mt-6 divide-y divide-black/10 rounded-2xl border border-black/10 bg-white shadow-sm">
            {summary.map((item) => (
              <li
                key={item.label}
                className="flex items-start justify-between gap-4 px-4 py-4 text-sm sm:px-6 sm:text-base"
              >
                <strong className="font-bold text-black/70">
                  {item.label}
                </strong>
                <span className="max-w-[60%] text-right text-black/80">
                  {item.value}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl border border-black/10 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="text-xl font-extrabold text-[#800000] sm:text-2xl">
              Project Description
            </h3>

            <div className="mt-4 space-y-4 text-sm leading-7 text-black/80 sm:text-base sm:leading-8">
              <p className="font-bold text-black">
                A 64-Acre Residential Township in Rajendra Nagar
              </p>

              <p>
                The Prestige City is presented as a residential township
                in Rajendra Nagar, Hyderabad. The supplied project details
                list 4,647 apartments spread across 14 towers with a G+41
                floor structure.
              </p>

              <p>
                Apartment configurations listed in the source include
                1, 2.5, 3, 3.5, 4, and 5 BHK. The amenities listed include
                a clubhouse, swimming pool, gym, yoga pavilion, indoor
                games area, and private cinema hall.
              </p>

              <p>
                The location highlights include connectivity to the
                airport, PVNR Expressway, Outer Ring Road, Hitech City,
                schools, hospitals, and shopping facilities.
              </p>

              <p className="font-bold text-[#800000]">
                The Prestige City — explore the project details and
                enquire about current availability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AMENITIES AND LOCATION */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#800000]">
              Amenities
            </p>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#800000] sm:text-4xl">
              Project Amenities
            </h2>

            <p className="mt-4 text-sm leading-7 text-black/70 sm:text-base">
              Explore the lifestyle and convenience amenities listed
              for this residential township.
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {amenities.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl border border-black/10 bg-white px-4 py-3 text-sm font-medium text-black/80 shadow-sm transition hover:-translate-y-0.5 hover:border-[#800000]/30 hover:shadow-md"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFFF00]/30 text-lg">
                    {item.icon}
                  </span>
                  {item.label}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#800000]">
              Connectivity
            </p>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#800000] sm:text-4xl">
              Location Highlights
            </h2>

            <p className="mt-4 text-sm leading-7 text-black/70 sm:text-base">
              The supplied project source lists the following nearby
              locations and approximate travel times. Actual travel
              times may vary.
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-3 rounded-xl border border-black/10 bg-white px-4 py-4 text-sm text-black/80 shadow-sm transition hover:-translate-y-0.5 hover:border-[#800000]/30 hover:shadow-md"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFFF00]/30 text-lg">
                    {item.icon}
                  </span>

                  <span>
                    <strong className="block font-bold text-black">
                      {item.label}
                    </strong>
                    <span className="mt-1 block text-black/60">
                      {item.time}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* VIDEO, MASTER PLAN AND MAP */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#800000]">
              Explore
            </p>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#800000] sm:text-4xl lg:text-5xl">
              Project Video, Master Plan &amp; Location
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-black/70 sm:text-lg">
              View the project video, review the master plan, and
              explore the listed project location.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
              <div className="border-b border-black/10 px-5 py-3 text-sm font-bold uppercase tracking-wider text-[#800000]">
                Project Video
              </div>

              <div className="aspect-video w-full">
                <iframe
                  src="https://www.youtube.com/embed/Om1yQiCzwcU"
                  title="The Prestige City project video"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
              <div className="border-b border-black/10 px-5 py-3 text-sm font-bold uppercase tracking-wider text-[#800000]">
                Master Plan
              </div>

              <div className="relative h-[300px] w-full sm:h-[460px]">
                <Image
                  src="/assets/img/layouts/The-Prestige-City Layout.jpg"
                  alt="The Prestige City master plan in Rajendra Nagar, Hyderabad"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm lg:col-span-2">
              <div className="border-b border-black/10 px-5 py-3 text-sm font-bold uppercase tracking-wider text-[#800000]">
                Location on Map
              </div>

              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15236.972150825879!2d78.426478!3d17.303819!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcbbd8927a887f1%3A0xcd45ac891ae21bf1!2sThe%20Prestige%20City%2C%20Hyderabad!5e0!3m2!1sen!2sus!4v1743668614288!5m2!1sen!2sus"
                width="100%"
                height="420"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="The Prestige City location map"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28">
        <div className="mx-auto max-w-4xl">
          <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#800000]">
              Answers
            </p>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#800000] sm:text-4xl lg:text-5xl">
              Frequently Asked Questions
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-black/70 sm:text-lg">
              Common questions about The Prestige City, apartment
              configurations, amenities, and site visits.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-black/10 bg-white px-5 py-4 sm:px-6 sm:py-5"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-bold text-[#800000]">
                  <span>{faq.q}</span>

                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFFF00] text-lg font-black text-[#800000] transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 text-sm leading-7 text-black/80">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-black/10 bg-white px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#800000]/10 sm:h-96 sm:w-96" />
          <div className="absolute -bottom-28 right-24 h-64 w-64 rounded-full bg-[#FFFF00]/20 blur-3xl" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
                Aarna Infra Developers
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#800000] sm:text-4xl lg:text-5xl">
                Interested in The Prestige City?
              </h2>

              <p className="mt-5 max-w-xl leading-7 text-black/70 sm:text-lg">
                Contact our team to enquire about current pricing,
                available apartment configurations, possession
                schedules, and site visits.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href="tel:+919959354255"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#800000] px-7 py-3 font-extrabold text-white transition hover:-translate-y-1 hover:bg-black"
              >
                ☎ Call 99593 54255
              </a>

              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#800000]/30 bg-white px-7 py-3 font-bold text-[#800000] transition hover:bg-[#800000] hover:text-white"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PROPERTY CATEGORY NAVIGATION */}
      <nav
        aria-label="Property categories"
        className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 rounded-2xl border border-black/10 bg-white p-5 sm:p-6">
          <span
            aria-current="page"
            className="rounded-full bg-[#800000] px-5 py-2.5 text-sm font-bold text-white"
          >
            Apartments
          </span>

          <Link
            href="/openplots"
            className="rounded-full border border-black/15 px-5 py-2.5 text-sm font-semibold transition hover:border-[#800000] hover:text-[#800000]"
          >
            Open Plots
          </Link>

          <Link
            href="/farmlands"
            className="rounded-full border border-black/15 px-5 py-2.5 text-sm font-semibold transition hover:border-[#800000] hover:text-[#800000]"
          >
            Farm Lands
          </Link>

          <Link
            href="/villas-houses"
            className="rounded-full border border-black/15 px-5 py-2.5 text-sm font-semibold transition hover:border-[#800000] hover:text-[#800000]"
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
          aria-label="Contact Aarna Infra Developers on WhatsApp"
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
