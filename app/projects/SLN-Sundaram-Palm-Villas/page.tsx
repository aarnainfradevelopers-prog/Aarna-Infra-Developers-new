
import type { Metadata } from "next";
import Image from "next/image";
import SiteVisitWhatsAppForm from "./SiteVisitWhatsAppForm";
import Link from "next/link";

const siteUrl = "https://aarnainfradevelopers.com";
const projectUrl = `${siteUrl}/projects/SLN-Sundaram-Palm-Villas`;

export const metadata: Metadata = {
  title: "SLN Sundaram Palm Villas | 4 BHK Luxury Villas in Hyderabad",
  description:
    "Explore SLN Sundaram Palm Villas near Bongloor ORR Exit No. 12, Hyderabad. Discover 4 BHK premium villas, plot sizes of 150–300 square yards, amenities, location highlights, and site visit details.",
  keywords: [
    "SLN Sundaram Palm Villas",
    "villas for sale in Hyderabad",
    "luxury villas Hyderabad",
    "4 BHK villas Hyderabad",
    "villas near Adibatla",
    "villas near Bongloor ORR",
    "gated community villas Hyderabad",
    "premium villas Hyderabad",
    "Aarna Infra Developers",
  ],
  alternates: {
    canonical: projectUrl,
  },
  openGraph: {
    title: "SLN Sundaram Palm Villas | Aarna Infra Developers",
    description:
      "Explore 4 BHK ultra-premium villas near Bongloor ORR Exit No. 12, Hyderabad.",
    url: projectUrl,
    siteName: "Aarna Infra Developers",
    type: "website",
    images: [
      {
        url: `${siteUrl}/assets/img/projects/villas/SLN-Sundaram-1.jpg`,
        alt: "SLN Sundaram Palm Villas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SLN Sundaram Palm Villas | Aarna Infra Developers",
    description:
      "Explore 4 BHK premium villas near Bongloor ORR Exit No. 12, Hyderabad.",
    images: ["/assets/img/projects/villas/SLN-Sundaram-1.jpg"],
    site: "@Aarnainfradev",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const images = [
  {
    src: "/assets/img/projects/villas/SLN-Sundaram-1.jpg",
    alt: "SLN Sundaram Palm Villas exterior",
  },
  {
    src: "/assets/img/projects/villas/SLN-Sundaram-2.jpg",
    alt: "SLN Sundaram Palm Villas residential design",
  },
  {
    src: "/assets/img/projects/villas/SLN-Sundaram-3.jpg",
    alt: "SLN Sundaram Palm Villas project view",
  },
  {
    src: "/assets/img/projects/villas/SLN-Sundaram-4.jpg",
    alt: "SLN Sundaram Palm Villas premium villas",
  },
  {
    src: "/assets/img/projects/villas/SLN-Sundaram-5.jpg",
    alt: "SLN Sundaram Palm Villas community",
  },
] as const;

const projectDetails = [
  ["Location", "Padmavathi Nagar, Bongloor ORR Exit No. 12, Hyderabad"],
  ["Landmark", "Near TCS Adibatla, Kallem Jaga Reddy Function Hall"],
  ["Project Type", "4 BHK Ultra Premium Villas"],
  ["Total Villas", "40"],
  ["Plot Sizes", "150–300 Square Yards"],
  ["Construction Size", "2,595–4,335 Sq. Ft."],
  ["Bank Loan", "Available (as stated in the source)"],
] as const;

const amenities = [
  { icon: "🏡", title: "100% Vastu Compliant" },
  { icon: "🏛️", title: "Clubhouse" },
  { icon: "🚗", title: "Ample Parking Space" },
  { icon: "💧", title: "Rainwater Harvesting" },
  { icon: "🛝", title: "Children's Play Area" },
  { icon: "♻️", title: "Sewage Treatment Plant" },
  { icon: "🧹", title: "Waste Disposal Area" },
  { icon: "🚘", title: "Two Car Parking Spaces" },
  { icon: "🏊", title: "Swimming Pool" },
  { icon: "🎬", title: "Home Theatre" },
] as const;

const locations = [
  { name: "TCS & Tata Sikorsky", time: "5 minutes", icon: "🏢" },
  { name: "Ramoji Film City", time: "15 minutes", icon: "🎬" },
  { name: "E-City / Fab City", time: "15 minutes", icon: "🏭" },
  { name: "Foxconn Manufacturing", time: "10 minutes", icon: "🏢" },
  { name: "Rajiv Gandhi International Airport", time: "20 minutes", icon: "✈️" },
  { name: "Tata Boeing Aerospace", time: "10 minutes", icon: "🛩️" },
] as const;

const faqs = [
  {
    question: "Where is SLN Sundaram Palm Villas located?",
    answer:
      "The supplied project details list the location as Padmavathi Nagar, near Bongloor ORR Exit No. 12, Hyderabad, close to TCS Adibatla and Kallem Jaga Reddy Function Hall.",
  },
  {
    question: "What type of villas are available?",
    answer:
      "The project source describes the villas as 4 BHK ultra-premium villas.",
  },
  {
    question: "How many villas are listed in the project?",
    answer:
      "The supplied HTML lists a total of 40 villas.",
  },
  {
    question: "What are the plot sizes?",
    answer:
      "The source lists plot sizes ranging from 150 to 300 square yards.",
  },
  {
    question: "What is the construction size?",
    answer:
      "The supplied project details list construction sizes ranging from 2,595 to 4,335 square feet.",
  },
  {
    question: "What amenities are listed?",
    answer:
      "The listed amenities include a clubhouse, swimming pool, home theatre, children's play area, rainwater harvesting, sewage treatment plant, and parking facilities.",
  },
  {
    question: "Is bank financing available?",
    answer:
      "The source states that bank loans are available. Confirm current eligibility and project-specific lending terms with the relevant bank.",
  },
  {
    question: "How can I arrange a site visit?",
    answer:
      "Message Aarna Infra Developers on WhatsApp or visit our Contact page to enquire about a site visit.",
  },
];

const projectSchema = {
  "@context": "https://schema.org",
  "@type": "Residence",
  name: "SLN Sundaram Palm Villas",
  description:
    "4 BHK ultra-premium villas in Padmavathi Nagar near Bongloor ORR Exit No. 12, Hyderabad.",
  url: projectUrl,
  image: images.map((image) => `${siteUrl}${image.src}`),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bongloor, Hyderabad",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
  amenityFeature: amenities.map((item) => ({
    "@type": "LocationFeatureSpecification",
    name: item.title,
    value: true,
  })),
};

const faqSchema = {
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
};

export default function SLNSundaramPage() {
  return (
    <main className="overflow-hidden bg-[#F9F6EF] text-[#171717]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-[#780202]/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 -z-10 h-72 w-72 rounded-full bg-[#EFF3EF]/70 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:pb-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#780202]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#780202] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#780202]" />
              Aarna Infra Developers
            </p>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              SLN Sundaram
              <span className="mt-2 block text-[#780202]">
                Palm Villas
              </span>
            </h1>

            <p className="mt-5 text-lg font-semibold text-[#5D554F]">
              4 BHK Ultra Premium Villas in Hyderabad
            </p>

            <p className="mt-5 max-w-xl text-base leading-8 text-[#5D554F] sm:text-lg">
              Discover spacious villa living in Padmavathi Nagar, near
              Bongloor ORR Exit No. 12, Hyderabad. The supplied project
              details list 40 villas, plot sizes from 150 to 300 square
              yards, and construction sizes from 2,595 to 4,335 square
              feet.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#780202] px-7 py-3 font-bold text-white transition hover:-translate-y-1 hover:bg-[#780202]"
              >
                Enquire on WhatsApp ↗
              </a>

              <a
                href="tel:+919959354255"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#780202]/35 bg-white px-7 py-3 font-bold text-[#780202] transition hover:bg-[#780202] hover:text-white"
              >
                Call for Details
              </a>
            </div>

            <nav
              aria-label="Breadcrumb"
              className="mt-8 flex flex-wrap items-center gap-2 text-sm text-[#857A70]"
            >
              <Link href="/" className="hover:text-[#780202]">
                Home
              </Link>
              <span>/</span>
              <Link href="/projects" className="hover:text-[#780202]">
                Projects
              </Link>
              <span>/</span>
              <Link href="/villas-houses" className="hover:text-[#780202]">
                Villas &amp; Houses
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#780202]">
                SLN Sundaram Palm Villas
              </span>
            </nav>
          </div>

          <div className="relative">
            <div className="absolute -left-3 -top-3 h-20 w-20 border-l-4 border-t-4 border-[#B59054] sm:-left-5 sm:-top-5 sm:h-28 sm:w-28" />

            <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-white shadow-2xl shadow-black/10">
              <div className="relative h-[320px] sm:h-[450px]">
                <Image
                  src={images[0].src}
                  alt={images[0].alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/30 bg-black/55 p-5 text-white backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4B57E]">
                  Premium Villa Community
                </p>
                <h2 className="mt-2 text-2xl font-extrabold">
                  Your Space. Your Lifestyle.
                </h2>
                <p className="mt-2 text-sm text-white/80">
                  Padmavathi Nagar · Hyderabad
                </p>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-3 -z-10 h-24 w-24 rounded-2xl bg-[#B59054] sm:-bottom-6 sm:-right-5 sm:h-32 sm:w-32" />
          </div>
        </div>

        <div className="h-1 bg-gradient-to-r from-[#780202] via-[#B59054] to-[#780202]" />
      </section>

      {/* Key facts */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-lg sm:grid-cols-4">
          {[
            ["40", "Villas"],
            ["4 BHK", "Configuration"],
            ["150–300", "Square Yards"],
            ["2,595–4,335", "Square Feet"],
          ].map(([value, label], index) => (
            <div
              key={label}
              className={`px-3 py-6 text-center sm:px-5 sm:py-8 ${
                index > 0 ? "border-l border-black/10" : ""
              }`}
            >
              <p className="text-xl font-black text-[#780202] sm:text-2xl">
                {value}
              </p>
              <p className="mt-2 text-xs font-medium text-[#857A70] sm:text-sm">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Overview */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:px-12">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
            Project Overview
          </p>
          <h2 className="mt-3 text-3xl font-black text-[#292321] sm:text-4xl">
            Project Details
          </h2>
          <p className="mt-5 leading-8 text-[#5D554F]">
            SLN Sundaram Palm Villas is described in the supplied
            project information as a collection of ultra-premium 4 BHK
            villas near the Adibatla technology corridor. The project
            features spacious plot options, modern design, and a range
            of residential amenities.
          </p>

          <div className="mt-8 overflow-hidden rounded-2xl border border-black/10 bg-white">
            {projectDetails.map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-1 gap-1 border-b border-black/10 px-5 py-4 last:border-b-0 sm:grid-cols-[145px_1fr] sm:gap-4"
              >
                <strong className="text-sm text-[#857A70]">{label}</strong>
                <span className="text-sm font-semibold leading-6 text-[#292321]/90">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery */}
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
            Project Gallery
          </p>
          <h2 className="mt-3 text-3xl font-black text-[#292321] sm:text-4xl">
            Explore the Villas
          </h2>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {images.map((image, index) => (
              <div
                key={image.src}
                className={`relative overflow-hidden rounded-2xl bg-white ${
                  index === 0
                    ? "col-span-2 h-[260px] sm:h-[330px]"
                    : "h-[150px] sm:h-[190px]"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={
                    index === 0
                      ? "(max-width: 640px) 100vw, 600px"
                      : "(max-width: 640px) 50vw, 300px"
                  }
                  className="object-cover transition duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
              Lifestyle &amp; Comfort
            </p>
            <h2 className="mt-3 text-3xl font-black text-[#292321] sm:text-4xl">
              Project Amenities
            </h2>
            <p className="mt-4 leading-7 text-[#857A70]">
              Explore the amenities listed in the project information
              for convenience, recreation, and everyday living.
            </p>
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {amenities.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-black/10 bg-[#F9F6EF] p-5 transition hover:-translate-y-1 hover:border-[#780202]/30 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4ECDD] text-2xl">
                  {item.icon}
                </span>
                <h3 className="mt-4 font-bold text-[#292321]">{item.title}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Location */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
              Connectivity
            </p>
            <h2 className="mt-3 text-3xl font-black text-[#292321] sm:text-4xl">
              Location Highlights
            </h2>
            <p className="mt-4 leading-7 text-[#857A70]">
              The uploaded project source lists the following nearby
              locations and estimated travel times. Actual times vary
              with traffic and route.
            </p>

            <ul className="mt-7 space-y-3">
              {locations.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center gap-4 rounded-xl border border-black/10 bg-white p-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F4ECDD] text-xl">
                    {item.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold">{item.name}</p>
                    <p className="mt-1 text-sm text-[#292321]/55">
                      Listed travel time: {item.time}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
              <div className="border-b border-black/10 px-5 py-4">
                <h3 className="font-bold text-[#292321]">
                  Project Location Map
                </h3>
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d974381.4874056701!2d78.6847039!3d17.4512076!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcba75cbdb51525%3A0xd0a7154d7f35f1d8!2sSLN%20Sundaram%20Palm%20Villas!5e0!3m2!1sen!2sin!4v1708254141668!5m2!1sen!2sin"
                title="SLN Sundaram Palm Villas location map"
                width="100%"
                height="350"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0"
              />
            </div>

            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
              <div className="border-b border-black/10 px-5 py-4">
                <h3 className="font-bold text-[#292321]">Layout Plan</h3>
              </div>
              <div className="relative min-h-[280px]">
                <Image
                  src="/assets/img/layouts/SLN-Sundaram%20Layout.jpg"
                  alt="SLN Sundaram Palm Villas layout plan"
                  width={900}
                  height={650}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Site Visit */}
      <section id="site-visit" className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
              Visit the Project
            </p>
            <h2 className="mt-3 text-3xl font-black text-[#292321] sm:text-4xl">
              Book a Site Visit
            </h2>
            <p className="mt-5 leading-8 text-[#857A70]">
              Interested in SLN Sundaram Palm Villas? Contact Aarna
              Infra Developers to enquire about villa availability,
              pricing, and a convenient time for a site visit.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href="tel:+919959354255"
                className="flex items-center gap-4 rounded-xl border border-black/10 p-4 transition hover:border-[#780202]/40"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B59054]/45 bg-[#3C1817] text-xl text-[#D4B57E]">
                  ☎
                </span>
                <span>
                  <span className="block text-sm text-[#292321]/55">
                    Advisory Desk
                  </span>
                  <strong className="mt-1 block">Call Our Team</strong>
                </span>
              </a>

              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-black/10 p-4 transition hover:border-[#780202]/40"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B59054]/45 bg-[#3C1817] text-xl text-[#D4B57E]">
                  💬
                </span>
                <span>
                  <span className="block text-sm text-[#292321]/55">
                    Instant response
                  </span>
                  <strong className="mt-1 block">WhatsApp Advisory</strong>
                </span>
              </a>

              <a
                href="mailto:info@aarnainfradevelopers.com"
                className="flex items-center gap-4 rounded-xl border border-black/10 p-4 transition hover:border-[#780202]/40"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F4ECDD] text-xl">
                  ✉
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-[#292321]/55">
                    Email
                  </span>
                  <strong className="mt-1 block break-all">
                    info@aarnainfradevelopers.com
                  </strong>
                </span>
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-black/10 bg-[#F9F6EF] p-5 sm:p-8">
            <h3 className="text-2xl font-extrabold text-[#292321]">
              Request a Site Visit
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#857A70]">
              Fill in your details below to send your site visit enquiry on
              WhatsApp.
            </p>

            <SiteVisitWhatsAppForm />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
            Need to Know
          </p>
          <h2 className="mt-3 text-3xl font-black text-[#292321] sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              open={index === 0}
              className="group rounded-2xl border border-black/10 bg-white p-5 sm:p-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#780202]">
                <span>{faq.question}</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F4ECDD] text-xl transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 text-sm leading-7 text-[#5D554F] sm:text-base">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#B59054]/45 bg-[#3C1817] px-6 py-12 text-white shadow-xl sm:px-10 sm:py-16 lg:px-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/15 sm:h-96 sm:w-96" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D4B57E]">
                Aarna Infra Developers
              </p>
              <h2 className="mt-4 text-3xl font-black sm:text-4xl lg:text-5xl text-white">
                Find Your Dream Villa
              </h2>
              <p className="mt-4 leading-7 text-white/80 sm:text-lg">
                Contact our team to discuss SLN Sundaram Palm Villas,
                current availability, and arranging a site visit.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href="tel:+919959354255"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#F4ECDD] px-7 py-3 font-extrabold text-[#292321] transition hover:bg-[#D4B57E]"
              >
                Call Our Team
              </a>
              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-7 py-3 font-bold text-white transition hover:bg-white hover:text-[#780202]"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Other project categories */}
      <nav
        aria-label="Other property categories"
        className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12"
      >
        <div className="flex flex-wrap justify-center gap-3 rounded-2xl border border-black/10 bg-white p-5">
          <Link
            href="/apartments"
            className="rounded-full border border-black/15 px-5 py-3 text-sm font-semibold transition hover:border-[#780202] hover:text-[#780202]"
          >
            Apartments
          </Link>
          <Link
            href="/openplots"
            className="rounded-full border border-black/15 px-5 py-3 text-sm font-semibold transition hover:border-[#780202] hover:text-[#780202]"
          >
            Open Plots
          </Link>
          <Link
            href="/farmlands"
            className="rounded-full border border-black/15 px-5 py-3 text-sm font-semibold transition hover:border-[#780202] hover:text-[#780202]"
          >
            Farm Lands
          </Link>
          <Link
            href="/villas-houses"
            className="rounded-full bg-[#780202] px-5 py-3 text-sm font-bold text-white"
            aria-current="page"
          >
            Villas &amp; Houses
          </Link>
        </div>
      </nav>
    </main>
  );
}
