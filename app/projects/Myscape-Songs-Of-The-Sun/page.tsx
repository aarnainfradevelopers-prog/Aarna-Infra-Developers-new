
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/Myscape-Songs-Of-The-Sun`;

const images = [
  {
    src: "/assets/img/projects/apartments/Myscape-Songs-Of-The-Sun-1.jpg",
    alt: "Myscape Songs Of The Sun tower elevation in Kokapet",
  },
  {
    src: "/assets/img/projects/apartments/Myscape-Songs-Of-The-Sun-2.jpg",
    alt: "Myscape Songs Of The Sun clubhouse and terrace pool",
  },
  {
    src: "/assets/img/projects/apartments/Myscape-Songs-Of-The-Sun-3.jpg",
    alt: "Myscape Songs Of The Sun luxury apartments",
  },
];

const summary = [
  ["Location", "Kokapet, Hyderabad"],
  ["Landmark", "ISB Road, near Financial District"],
  ["Property Type", "Luxury Apartments"],
  ["Project Area", "6 Acres"],
  ["Total Units", "592 Residences"],
  ["Towers", "4 Towers"],
  ["Floors", "37 Floors per tower"],
  ["Units per Floor", "4, as stated in supplied details"],
  ["Approvals", "HMDA and RERA listed"],
  ["RERA Number", "P02400008721"],
  ["Bank Loan", "Available, subject to lender approval"],
];

const unitTypes = [
  {
    name: "3 BHK Apartments",
    area: "2,900 sq. ft.",
    description:
      "Spacious corner-positioned residences designed for natural light and indoor-outdoor integration.",
  },
  {
    name: "4 BHK Apartments",
    area: "3,300 sq. ft.",
    description:
      "Expansive residences designed for families seeking space, comfort and natural light.",
  },
];

const amenities = [
  ["💼", "Business Lounge"],
  ["☕", "Café"],
  ["🎮", "Indoor Games"],
  ["🛝", "Children's Play Area"],
  ["🛏️", "Guest Rooms"],
  ["🏛️", "Clubhouse"],
  ["🏊", "Terrace Swimming Pool"],
  ["🎭", "Multipurpose Hall"],
];

const locationHighlights = [
  ["🏢", "Near Financial District"],
  ["🛣️", "Connectivity to IT Hubs"],
  ["🏫", "International Schools Nearby"],
  ["🛍️", "Restaurants and Malls Nearby"],
];

const faqs = [
  {
    question: "Where is Myscape Songs Of The Sun located?",
    answer:
      "The supplied project information places Myscape Songs Of The Sun on ISB Road, Kokapet, near the Financial District of Hyderabad, Telangana.",
  },
  {
    question: "What apartment configurations are available?",
    answer:
      "The supplied details list 3 BHK apartments measuring 2,900 sq. ft. and 4 BHK apartments measuring 3,300 sq. ft. Confirm current availability with the project team.",
  },
  {
    question: "What is the project size?",
    answer:
      "The project is described as covering 6 acres, with 592 residences across four towers, each stated to have 37 floors.",
  },
  {
    question: "What is the RERA registration number?",
    answer:
      "The supplied source lists RERA registration number P02400008721. Verify the registration and current project status with Telangana RERA.",
  },
  {
    question: "What amenities are listed?",
    answer:
      "The listed amenities include a business lounge, café, indoor games, children's play area, guest rooms, clubhouse, terrace swimming pool and multipurpose hall.",
  },
  {
    question: "Are bank loans available?",
    answer:
      "The supplied project details state that bank loans are available. Eligibility and approval depend on the lending institution.",
  },
  {
    question: "How can I arrange a site visit?",
    answer:
      "Call or WhatsApp Aarna Infra Developers at +91 99593 54255 to enquire about availability and arrange a site visit.",
  },
];

export const metadata: Metadata = {
  title:
    "Myscape Songs Of The Sun | 3 & 4 BHK Apartments in Kokapet",
  description:
    "Explore Myscape Songs Of The Sun in Kokapet, Hyderabad. View 3 BHK and 4 BHK apartment configurations, project details, amenities and location near Financial District.",
  keywords: [
    "Myscape Songs Of The Sun",
    "apartments in Kokapet",
    "3 BHK flats in Kokapet",
    "4 BHK flats in Kokapet",
    "luxury apartments in Hyderabad",
    "apartments near Financial District",
    "flats on ISB Road",
    "Aarna Infra Developers",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Myscape Songs Of The Sun | Kokapet, Hyderabad",
    description:
      "Explore luxury 3 BHK and 4 BHK apartment configurations, amenities and project information in Kokapet.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${siteUrl}${images[0].src}`,
        width: 1200,
        height: 630,
        alt: images[0].alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Myscape Songs Of The Sun | Kokapet",
    description:
      "Discover apartment configurations, amenities and location details in Kokapet, Hyderabad.",
    images: [`${siteUrl}${images[0].src}`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "Aarna Infra Developers",
    url: siteUrl,
    telephone: "+91-9959354255",
    logo: `${siteUrl}/assets/img/Logo.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Premnagar, Khairtabad",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500004",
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
        name: "Apartments",
        item: `${siteUrl}/apartments`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Myscape Songs Of The Sun",
        item: pageUrl,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    name: "Myscape Songs Of The Sun",
    url: pageUrl,
    description:
      "Apartment project described in the supplied details as a 6-acre development in Kokapet, Hyderabad, with 3 BHK and 4 BHK configurations.",
    image: images.map((image) => `${siteUrl}${image.src}`),
    numberOfAccommodationUnits: 592,
    address: {
      "@type": "PostalAddress",
      streetAddress: "ISB Road, Kokapet, near Financial District",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500075",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 17.409059,
      longitude: 78.341651,
    },
    amenityFeature: amenities.map(([, name]) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  },
];

export default function MyscapeSongsOfTheSunPage() {
  return (
    <main
      id="top"
      className="overflow-hidden bg-[#F7F6F2] text-black"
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
      <section className="relative isolate overflow-hidden">
        <div className="absolute -right-24 top-10 -z-10 h-64 w-64 rounded-full border border-[#800000]/10 sm:h-96 sm:w-96" />
        <div className="absolute -bottom-10 -left-20 -z-10 h-64 w-64 rounded-full bg-[#FFFF00]/20 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:pb-24">
          <div>
            <span className="inline-flex items-center gap-3 rounded-full border border-[#800000]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#800000] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#800000]" />
              Aarna Infra Developers
            </span>

            <p className="mb-3 mt-7 text-sm font-semibold uppercase tracking-[0.15em] text-black/60">
              Luxury Apartments · Kokapet
            </p>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Myscape Songs Of The Sun
              <span className="mt-2 block text-[#800000]">
                3 &amp; 4 BHK Apartments
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-black/75 sm:text-lg">
              Explore a residential project on ISB Road, Kokapet, near
              Hyderabad&apos;s Financial District. The supplied project
              details list 592 residences across four towers, with spacious
              3 BHK and 4 BHK configurations.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#800000] px-7 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-black"
              >
                Enquire on WhatsApp ↗
              </a>
              <a
                href="tel:+919959354255"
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
              <Link href="/apartments" className="hover:text-[#800000]">
                Apartments
              </Link>
              <span>/</span>
              <span className="text-[#800000]">
                Myscape Songs Of The Sun
              </span>
            </nav>
          </div>

          <div className="relative">
            <div className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-3xl border-l-4 border-t-4 border-[#FFFF00] sm:-left-5 sm:-top-5 sm:h-32 sm:w-32" />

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

              <div className="absolute left-4 top-4 rounded-xl border border-white/50 bg-white/95 p-3 shadow-lg sm:left-6 sm:top-6">
                <div className="relative h-10 w-32">
                  <Image
                    src="/assets/img/logos/Myscape-Songs-Of-The-Sun.png"
                    alt="Myscape Songs Of The Sun logo"
                    fill
                    sizes="128px"
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/20 bg-black/60 p-5 text-white backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFFF00]">
                  Featured Project
                </p>
                <p className="mt-2 text-xl font-extrabold sm:text-2xl">
                  Myscape Songs Of The Sun
                </p>
                <p className="mt-1 text-sm text-white/80">
                  ISB Road, Kokapet · Hyderabad
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-2 -z-10 h-28 w-28 rounded-2xl bg-[#FFFF00] sm:-bottom-7 sm:-right-5 sm:h-40 sm:w-40" />
          </div>
        </div>

        <div className="h-1 bg-gradient-to-r from-[#800000] via-[#FFFF00] to-[#800000]" />
      </section>

      {/* PROJECT STATS */}
      <section className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-lg md:grid-cols-4">
          {[
            ["6 Acres", "Project Area"],
            ["4 Towers", "37 Floors Each"],
            ["592", "Listed Residences"],
            ["3 & 4 BHK", "Apartment Types"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="border-b border-r border-black/10 px-4 py-6 text-center transition hover:bg-[#FFFF00]/20 sm:px-6 sm:py-8 md:border-b-0"
            >
              <p className="text-xl font-black text-[#800000] sm:text-2xl">
                {value}
              </p>
              <p className="mt-2 text-xs text-black/65 sm:text-sm">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY AND SUMMARY */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-start lg:gap-16 lg:px-12 lg:py-24">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
            Project Gallery
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Explore the Project
          </h2>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {images.map((image, index) => (
              <figure
                key={image.src}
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
                    src={image.src}
                    alt={image.alt}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover transition duration-500 hover:scale-105"
                  />
                </div>
                <figcaption className="p-3 text-xs font-semibold sm:text-sm">
                  {image.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
            Quick Summary
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#800000] sm:text-4xl">
            Project Details
          </h2>

          <div className="mt-6 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
            {summary.map(([label, value], index) => (
              <div
                key={label}
                className={`grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[140px_1fr] sm:gap-4 ${
                  index < summary.length - 1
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

          <div className="mt-8 rounded-2xl border border-black/10 bg-white p-6 sm:p-8">
            <h3 className="text-xl font-extrabold text-[#800000] sm:text-2xl">
              Project Description
            </h3>
            <div className="mt-4 space-y-4 text-sm leading-7 text-black/75 sm:text-base sm:leading-8">
              <p>
                Myscape Songs Of The Sun is described in the supplied
                project information as a luxury residential development on
                ISB Road, Kokapet, near the Financial District of Hyderabad.
              </p>
              <p>
                The project details list a 6-acre site with 592 residences
                across four towers, each with 37 floors. The listed
                apartment configurations are 3 BHK at 2,900 sq. ft. and
                4 BHK at 3,300 sq. ft.
              </p>
              <p>
                The project&apos;s listed amenities include a business
                lounge, café, indoor games, children&apos;s play area,
                guest rooms, clubhouse, terrace swimming pool and
                multipurpose hall.
              </p>
              <p className="font-semibold text-[#800000]">
                Contact the project team to confirm current pricing,
                availability, approvals and apartment specifications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* APARTMENT TYPES */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
              Apartment Configurations
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#800000] sm:text-4xl">
              Two Spacious Formats
            </h2>
            <p className="mt-4 text-sm leading-7 text-black/65 sm:text-base">
              Explore the configurations listed in the supplied project
              information.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {unitTypes.map((unit) => (
              <article
                key={unit.name}
                className="rounded-2xl border border-black/10 bg-[#F7F6F2] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#800000]/30 hover:shadow-xl sm:p-8"
              >
                <span className="inline-flex rounded-full bg-[#FFFF00] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#800000]">
                  {unit.name}
                </span>
                <h3 className="mt-5 text-3xl font-black text-[#800000] sm:text-4xl">
                  {unit.area}
                </h3>
                <p className="mt-4 text-sm leading-7 text-black/70 sm:text-base">
                  {unit.description}
                </p>
                <a
                  href="https://wa.me/919959354255"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 font-bold text-[#800000] hover:gap-3"
                >
                  Enquire on WhatsApp →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
          Facilities
        </p>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          Project Amenities
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-black/65 sm:text-base">
          The amenities listed in the supplied project information.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map(([icon, name]) => (
            <div
              key={name}
              className="flex items-center gap-4 rounded-xl border border-black/10 bg-white p-4 transition hover:-translate-y-0.5 hover:border-[#800000]/30 hover:shadow-md"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFFF00]/40 text-xl">
                {icon}
              </span>
              <span className="text-sm font-semibold sm:text-base">
                {name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* LOCATION */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
            Connectivity
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Location Highlights
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-black/65 sm:text-base">
            Kokapet is the stated project location, near the Financial
            District of Hyderabad. Confirm specific distances and travel
            times before making a purchase decision.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {locationHighlights.map(([icon, label]) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-xl border border-black/10 bg-[#F7F6F2] p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFFF00]/40 text-xl">
                  {icon}
                </span>
                <span className="text-sm font-semibold">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO, MASTER PLAN AND MAP */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
            Explore
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#800000] sm:text-4xl">
            Project Video, Master Plan &amp; Location
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
            <div className="border-b border-black/10 px-5 py-4 font-bold text-[#800000]">
              Project Video
            </div>
            <div className="aspect-video w-full">
              <iframe
                src="https://www.youtube.com/embed/Om1yQiCzwcU"
                title="Myscape Songs Of The Sun project video"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
            <div className="border-b border-black/10 px-5 py-4 font-bold text-[#800000]">
              Master Plan
            </div>
            <div className="relative h-[300px] w-full sm:h-[420px]">
              <Image
                src="/assets/img/layouts/Myscape-Songs-of-the-Sun Layout.jpg"
                alt="Myscape Songs Of The Sun master plan"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-black/10 bg-white lg:col-span-2">
            <div className="border-b border-black/10 px-5 py-4 font-bold text-[#800000]">
              Location on Map
            </div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2612.2278761849852!2d78.34165186541199!3d17.409059787875446!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb95002ab2d7ff%3A0x70bb134e7af5765c!2sExperience%20Centre%2C%20Myscape%20Songs%20of%20the%20Sun!5e1!3m2!1sen!2sin!4v1743487517284!5m2!1sen!2sin"
              title="Myscape Songs Of The Sun location map"
              width="100%"
              height="420"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full border-0"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
              Answers
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#800000] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group rounded-2xl border border-black/10 bg-[#F7F6F2] px-5 py-4 sm:px-6 sm:py-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#800000]">
                  <span>{faq.question}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFFF00] text-xl transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-7 text-black/75">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#800000] px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-16">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/15 sm:h-96 sm:w-96" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#FFFF00]">
                Aarna Infra Developers
              </p>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
                Interested in Myscape Songs Of The Sun?
              </h2>
              <p className="mt-4 leading-7 text-white/80">
                Contact our team to enquire about apartment availability,
                pricing, documentation and site visits.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="tel:+919959354255"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 py-3 font-bold text-[#800000] transition hover:bg-[#FFFF00]"
              >
                Call 99593 54255
              </a>
              <a
                href="https://wa.me/919959354255"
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

      {/* PROPERTY CATEGORY LINKS */}
      <nav
        aria-label="Property categories"
        className="px-5 pb-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 rounded-2xl border border-black/10 bg-white p-5">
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
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-xs font-extrabold text-white shadow-lg transition hover:scale-110"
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
