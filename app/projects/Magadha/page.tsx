// app/projects/Magadha/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
export const dynamic = 'force-dynamic'; 

/* ============================================================
   CONSTANTS
   ============================================================ */
const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/Magadha`;

/* ============================================================
   STATIC DATA — module scope, computed once
   ============================================================ */
const images = [
  {
    src: "/assets/img/projects/openplots/Magadha-1.jpg",
    alt: "Magadha residential plots Kadthal — entrance view",
  },
  {
    src: "/assets/img/projects/openplots/Magadha-2.jpg",
    alt: "Magadha open plots Kadthal — road view",
  },
  {
    src: "/assets/img/projects/openplots/Magadha-3.jpg",
    alt: "Magadha gated community plots near Future City Hyderabad",
  },
  {
    src: "/assets/img/projects/openplots/Magadha-4.jpg",
    alt: "Magadha DTCP approved plots Kadthal layout",
  },
  {
    src: "/assets/img/projects/openplots/Magadha-5.jpg",
    alt: "Magadha RERA approved plots Kadthal Hyderabad",
  },
] as const;

const summary = [
  { label: "Location", value: "Near Future City, Maisigandi, Kadthal" },
  { label: "Project Type", value: "Open Plots" },
  { label: "Approval", value: "DTCP & RERA" },
  { label: "DTCP No.", value: "261/2023/H" },
  { label: "RERA No.", value: "B02400008668" },
  { label: "Project Size", value: "32 Acres" },
  { label: "Total Units", value: "435 Plots" },
  { label: "Bank Loan", value: "Available" },
] as const;

const amenities = [
  { icon: "🌳", label: "Shivoham Theme Park" },
  { icon: "🏛", label: "Grand Clubhouse" },
  { icon: "🚪", label: "Iconic Entrance Arch" },
  { icon: "🛣", label: "All BT Roads" },
  { icon: "💧", label: "Overhead Water Tank" },
  { icon: "🛡", label: "24/7 Security" },
  { icon: "🌿", label: "Avenue Plantation" },
  { icon: "🎠", label: "Children Play Area" },
  { icon: "⚡", label: "Electric Lines" },
  { icon: "💡", label: "Street Lights" },
] as const;

const highlights = [
  { icon: "🏥", label: "Pharma City — 2 Min" },
  { icon: "✈", label: "RGIA Airport — 25 Min" },
  { icon: "🎢", label: "Wonderla — 25 Min" },
  { icon: "🛣", label: "ORR Exit 14 — 15 Min" },
  { icon: "🏢", label: "E-City & Fab-City — 15 Min" },
  { icon: "💼", label: "TCS Adibatla — 30 Min" },
  { icon: "🖥", label: "Amazon Data Center — 15 Min" },
  { icon: "🛕", label: "Maisigandi Temple — 1 Min" },
] as const;

const stats = [
  { value: "32", label: "Acres Project" },
  { value: "435", label: "Premium Plots" },
  { value: "DTCP", label: "& RERA Approved" },
  { value: "165–500", label: "Sq. Yds. Sizes" },
] as const;

const faqs = [
  {
    q: "Where is Magadha located?",
    a: "Magadha is located at Near Future City, Maisigandi, Kadthal on the Srisailam Highway — just 1 minute from Maisigandi Temple and 15 minutes from ORR Exit 14.",
  },
  {
    q: "Is Magadha DTCP and RERA approved?",
    a: "Yes. Magadha is fully approved by DTCP (No. 261/2023/H) and RERA (No. B02400008668), ensuring legal compliance and buyer protection.",
  },
  {
    q: "What plot sizes are available in Magadha?",
    a: "Magadha offers 435 well-planned plots ranging from 165 sq. yards to 500 sq. yards, suitable for both residential construction and long-term investment.",
  },
  {
    q: "Is bank loan available for Magadha plots?",
    a: "Yes, bank loans are available for plots at Magadha. Our team can assist you with the documentation required for loan processing with leading banks.",
  },
  {
    q: "How far is Magadha from RGIA Airport?",
    a: "Magadha is approximately 25 minutes from Rajiv Gandhi International Airport (RGIA) via Srisailam Highway, making it ideal for frequent flyers and NRI investors.",
  },
  {
    q: "What amenities does Magadha offer?",
    a: "Magadha features a Shivoham theme park, clubhouse, iconic entrance arch, all BT roads, overhead water tank, 24/7 security, avenue plantation, children's play area, electric lines, and street lights.",
  },
  {
    q: "Can NRIs buy plots in Magadha?",
    a: "Yes, NRIs can purchase plots at Magadha subject to applicable FEMA and RBI regulations. Our team can guide you through the process with proper legal assistance and Power of Attorney arrangements if required.",
  },
  {
    q: "How do I book a site visit to Magadha?",
    a: "Call us at +91 99593 54255 or message us on WhatsApp. Our team will coordinate your visit at your preferred date and time.",
  },
] as const;

/* ============================================================
   JSON-LD — built ONCE at module load
   ============================================================ */
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "Aarna Infra Developers",
    url: siteUrl,
    logo: `${siteUrl}/assets/img/Logo.jpg`,
    image: `${siteUrl}/assets/img/Logo.jpg`,
    telephone: "+91-9959354255",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Premnagar, Khairtabad",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500004",
      addressCountry: "IN",
    },
    sameAs: [
      "https://www.facebook.com/aarnainfradevelopers",
      "https://twitter.com/Aarnainfradev",
      "https://www.instagram.com/aarnainfradevelopers/",
      "https://www.youtube.com/@aarnainfradevelopers",
      "https://www.linkedin.com/in/aarnainfra-developers-29ab30200",
    ],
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
        name: "Magadha",
        item: pageUrl,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: "Magadha — Residential Open Plots in Kadthal",
    description:
      "32-acre DTCP & RERA approved open plots community near Future City, Maisigandi, Kadthal. 435 plots ranging 165–500 sq.yds with clubhouse, Shivoham theme park, and modern amenities.",
    url: pageUrl,
    image: images.map((i) => `${siteUrl}${i.src}`),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Near Future City, Maisigandi",
      addressLocality: "Kadthal",
      addressRegion: "Telangana",
      postalCode: "509358",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 16.9533998,
      longitude: 78.506271,
    },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "INR",
      url: pageUrl,
      seller: { "@type": "Organization", name: "Aarna Infra Developers" },
    },
    amenityFeature: amenities.map((a) => ({
      "@type": "LocationFeatureSpecification",
      name: a.label,
      value: true,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
].map((s) => JSON.stringify(s).replace(/</g, "\\u003c"));

/* ============================================================
   SEO METADATA
   ============================================================ */
export const metadata: Metadata = {
  title:
    "Residential Plots in Kadthal | Magadha by Aarna Infra Developers",
  description:
    "Buy premium DTCP & RERA approved residential open plots in Kadthal near Future City, Srisailam Highway. 32-acre gated community with 435 plots (165–500 sq.yds), clubhouse, Shivoham theme park. Contact Aarna Infra Developers today.",
  keywords: [
    "residential plots in Kadthal",
    "open plots in Kadthal",
    "plots for sale in Kadthal",
    "plots near Hyderabad",
    "investment plots in Kadthal",
    "Kadthal plots for sale",
    "gated community plots Kadthal",
    "villa plots Kadthal",
    "open plots near Future City",
    "DTCP approved plots Kadthal",
    "RERA approved plots Hyderabad",
    "HMDA approved plots Kadthal",
    "DTCP plots near Hyderabad",
    "Magadha plots",
    "Magadha Kadthal",
    "IndoQatar Magadha",
    "Magadha Aarna Infra",
    "Magadha open plots",
    "Magadha Kadthal price",
    "Magadha layout Kadthal",
    "Magadha RERA B02400008668",
    "plots near Pharma City",
    "plots near RGIA airport",
    "plots near ORR Exit 14",
    "plots near Amazon Data Center Hyderabad",
    "plots near TCS Adibatla",
    "plots near Maisigandi Temple",
    "plots near Srisailam Highway",
    "plots near Wonderla Hyderabad",
    "plots near E-City Fab City",
    "plots near Future City Hyderabad",
    "best plots to invest in Hyderabad",
    "plots for investment near Hyderabad",
    "plot buying guide Hyderabad",
    "buy open plots Kadthal",
    "best residential plots Hyderabad 2025",
    "plot price in Kadthal",
    "Aarna Infra Developers",
    "Aarna Infra plots Kadthal",
    "Aarna Infra open plots",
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
  alternates: { canonical: pageUrl },
  openGraph: {
    title:
      "Magadha — Premium Residential Plots in Kadthal | Aarna Infra Developers",
    description:
      "32-acre DTCP & RERA approved open plots community in Kadthal near Future City. 435 premium plots with clubhouse, Shivoham theme park, 24/7 security.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${siteUrl}${images[0].src}`,
        width: 1200,
        height: 630,
        alt: "Magadha residential plots in Kadthal — Aarna Infra Developers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Magadha — Residential Plots in Kadthal | Aarna Infra Developers",
    description:
      "DTCP & RERA approved 32-acre open plots community near Future City, Kadthal.",
    images: [`${siteUrl}${images[0].src}`],
    site: "@Aarnainfradev",
  },
  icons: {
    icon: "/assets/img/favicon.png",
    apple: "/assets/img/apple-touch-icon.png",
  },
  verification: {
    google: "iBwMBa3KwGOiLtlJxVgpLHHA4TTXxanwvcLxn1DjVf8",
  },
};

/* ============================================================
   PAGE
   ============================================================ */
export default function MagadhaPage() {
  return (
    <main id="top" className="overflow-hidden bg-[#F7F6F2] text-black">
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: schema }}
        />
      ))}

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
              DTCP &amp; RERA Approved Open Plots
            </p>

            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight text-black sm:text-5xl md:text-6xl lg:text-7xl">
              Residential Plots
              <span className="mt-2 block text-[#800000]">
                in Kadthal — Magadha
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-black/80 sm:text-lg">
              A thoughtfully crafted 32-acre open plots community near Future
              City, Maisigandi, Kadthal on Srisailam Highway. 435 premium
              plots (165–500 sq.yds) with a grand clubhouse, Shivoham theme
              park, and world-class amenities.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#800000] px-7 py-3 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-black"
              >
                Contact on WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </div>

            <nav
              aria-label="Breadcrumb"
              className="mt-10 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-black/50"
            >
              <Link href="/" className="transition hover:text-[#800000]">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/projects" className="transition hover:text-[#800000]">Projects</Link>
              <span aria-hidden="true">/</span>
              <Link href="/openplots" className="transition hover:text-[#800000]">Open Plots</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#800000]">Magadha</span>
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

              <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/20 bg-black/50 p-5 text-white backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFFF00]">
                  Featured Project
                </p>
                <p className="mt-2 text-xl font-bold sm:text-2xl">Magadha</p>
                <p className="mt-1 text-sm text-white/80">
                  Maisigandi, Kadthal · Near Future City
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-2 -z-10 h-28 w-28 rounded-2xl bg-[#FFFF00] sm:-bottom-7 sm:-right-5 sm:h-40 sm:w-40" />
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-[#800000] via-[#FFFF00] to-[#800000]" />
      </section>

      {/* STATS */}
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

      {/* CAROUSEL + SUMMARY */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:items-start lg:gap-16 lg:px-12 lg:py-28">
        <div>
          <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl shadow-black/10">
            <div
              className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth"
              style={{ scrollBehavior: "smooth", scrollbarWidth: "none" }}
            >
              {images.map((img, i) => (
                <div
                  key={img.src}
                  className="relative h-[300px] w-full shrink-0 snap-center sm:h-[420px] lg:h-[480px]"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 640px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
          <p className="mt-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-black/40">
            ← Swipe / scroll to view gallery →
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#800000]">Quick Summary</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#800000] sm:text-4xl">
            Magadha at a Glance
          </h2>

          <ul className="mt-6 divide-y divide-black/10 rounded-2xl border border-black/10 bg-white shadow-sm">
            {summary.map((item) => (
              <li
                key={item.label}
                className="flex items-center justify-between gap-4 px-5 py-3 text-sm sm:px-6 sm:text-base"
              >
                <strong className="font-bold text-black/70">{item.label}</strong>
                <span className="text-right text-black/80">{item.value}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl border border-black/10 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="text-xl font-extrabold text-[#800000] sm:text-2xl">
              Project Description
            </h3>
            <div className="mt-4 space-y-4 text-sm leading-7 text-black/80 sm:text-base sm:leading-8">
              <p className="font-bold text-black">
                Experience Serene Living at Magadha
              </p>
              <p>
                Nestled in the peaceful surroundings of Maisigandi Temple,
                Kadthal, near <strong>Future City</strong> on Srisailam
                Highway, Magadha is a thoughtfully crafted open plots
                community spread across 32 acres of lush greenery.
              </p>
              <p>
                This premium project offers 435 well-planned plots ranging
                from 165 to 500 square yards, designed for those who seek a
                perfect blend of comfort, nature, and spiritual serenity.
              </p>
              <p>
                Fully approved by <strong>DTCP and RERA</strong>, Magadha
                stands as a symbol of trust and quality — enriched with a
                grand clubhouse, a unique{" "}
                <strong>Lord Shiva Shivoham-themed park</strong>, landscaped
                gardens, avenue plantations, and underground drainage.
              </p>
              <p className="font-bold text-[#800000]">
                Invest in Magadha — where life flows in harmony with nature
                and spirituality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AMENITIES + HIGHLIGHTS */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#800000]">Amenities</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#800000] sm:text-4xl">
              Project Amenities
            </h2>
            <p className="mt-4 text-sm leading-7 text-black/70 sm:text-base">
              Every corner of Magadha is crafted to offer peace, luxury, and a strong connection to nature.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {amenities.map((a) => (
                <li
                  key={a.label}
                  className="group flex items-center gap-3 rounded-xl border border-black/10 bg-white px-4 py-3 text-sm font-medium text-black/80 shadow-sm transition hover:-translate-y-0.5 hover:border-[#800000]/30 hover:shadow-md"
                >
                  <span
                    aria-hidden
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFFF00]/30 text-lg"
                  >
                    {a.icon}
                  </span>
                  {a.label}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#800000]">Location</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#800000] sm:text-4xl">
              Location Highlights
            </h2>
            <p className="mt-4 text-sm leading-7 text-black/70 sm:text-base">
              Strategically located near major growth corridors, employment hubs and the international airport.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {highlights.map((h) => (
                <li
                  key={h.label}
                  className="group flex items-center gap-3 rounded-xl border border-black/10 bg-white px-4 py-3 text-sm font-medium text-black/80 shadow-sm transition hover:-translate-y-0.5 hover:border-[#800000]/30 hover:shadow-md"
                >
                  <span
                    aria-hidden
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFFF00]/30 text-lg"
                  >
                    {h.icon}
                  </span>
                  {h.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* MEDIA */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#800000]">Explore</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#800000] sm:text-4xl lg:text-5xl">
              Project Video, Layout &amp; Location
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-black/70 sm:text-lg">
              Watch the walkthrough, review the layout plan, and see exactly where Magadha is on the map.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
              <div className="border-b border-black/10 px-5 py-3 text-sm font-bold uppercase tracking-wider text-[#800000]">
                Project Video
              </div>
              <video controls className="aspect-video w-full bg-black" preload="metadata">
                <source src="/assets/img/videos/Magadha.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
              <div className="border-b border-black/10 px-5 py-3 text-sm font-bold uppercase tracking-wider text-[#800000]">
                Layout Plan
              </div>
              <div className="relative h-[460px] w-full">
                <Image
                  src="/assets/img/layouts/Magadha Layout.jpg"
                  alt="Magadha open plots layout plan in Kadthal"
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
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3816.4297270707734!2d78.506271!3d16.9533998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bca53763ff178ef%3A0x307970d5c43d9c3e!2sIndoQatar%20Magadha!5e0!3m2!1sen!2sin!4v1708250659183!5m2!1sen!2sin"
                width="100%"
                height="420"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Magadha location on map — Kadthal, Telangana"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28">
        <div className="mx-auto max-w-4xl">
          <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#800000]">Answers</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#800000] sm:text-4xl lg:text-5xl">
              Frequently Asked Questions
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-black/70 sm:text-lg">
              Common questions about Magadha plots, approvals, amenities and site visits.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-black/10 bg-white px-5 py-4 sm:px-6 sm:py-5"
                open={i === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-bold text-[#800000] marker:hidden">
                  <span>{f.q}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFFF00] text-lg font-black text-[#800000] transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-7 text-black/80">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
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
                Ready to Own a Plot at Magadha?
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-black/70 sm:text-lg">
                Contact our team to know availability, pricing, or to book a site visit. Limited plots at this prime Kadthal location.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href="tel:+919959354255"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#800000] px-7 py-3 font-extrabold text-white transition hover:-translate-y-1 hover:bg-black"
              >
                ☎ Call 9959354255
              </a>
              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#800000]/30 bg-white px-7 py-3 font-bold text-[#800000] transition hover:border-[#800000] hover:bg-[#800000] hover:text-white"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY NAV */}
      <nav aria-label="Property categories" className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 rounded-2xl border border-black/10 bg-white p-5 sm:p-6">
          <Link
            href="/apartments"
            className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:border-[#800000] hover:text-[#800000]"
          >
            Apartments
          </Link>
          <span
            aria-current="page"
            className="rounded-full bg-[#800000] px-5 py-2.5 text-sm font-bold text-white"
          >
            Open Plots
          </span>
          <Link
            href="/farmlands"
            className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:border-[#800000] hover:text-[#800000]"
          >
            Farm Lands
          </Link>
          <Link
            href="/villas-houses"
            className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:border-[#800000] hover:text-[#800000]"
          >
            Villas &amp; Houses
          </Link>
        </div>
      </nav>

      {/* FLOATING CONTACT */}
      <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3 sm:bottom-7 sm:right-6">
        <a
          href="https://wa.me/919959354255"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Aarna Infra Developers on WhatsApp"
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