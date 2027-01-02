"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

const projects = [
  {
    name: "Yuva Park",
    image: "/img/projects/Yuva%20Park.jpg",
    alt: "Yuva Park open plots near NRSC Shadnagar",
    location: "Near NRSC & Shadnagar",
    spec: "20 Acres · 150–500 Sq. Yds.",
    sold: true,
    href: "/projects/Yuva-Park",
  },
  {
    name: "Magadha",
    image: "/img/projects/Magadha.jpg",
    imageClass: "object-top",
    alt: "Magadha open plots near Maisigandi Temple Kadthal",
    location: "Near Maisigandi Temple, Kadthal",
    spec: "32 Acres · 167–500 Sq. Yds.",
    sold: false,
    href: "/projects/Magadha",
  },
  {
    name: "Karthikeya Green County",
    image: "/img/projects/Karthikeya.jpg",
    alt: "Karthikeya Green County plots near Jadcherla",
    location: "Beside Bangalore Highway, Jadcherla",
    spec: "100 Acres · 150–500 Sq. Yds.",
    sold: true,
    href: "/projects/Karthikeya-Green-County",
  },
  {
    name: "Golden City",
    image: "/img/golden-city/image-1.jpg",
    alt: "Golden City open plots near MRO Office Sadashivpet",
    location: "Near MRO Office, Sadashivpet",
    spec: "7 Acres · 150–500 Sq. Yds.",
    sold: false,
    href: "/projects/Golden-City",
  },
  {
    name: "Golden Terra",
    image: "/img/golden-terra/drone-2.jpg",
    alt: "Golden Terra open plots beside Shadnagar Tollgate",
    location: "Beside Shadnagar Tollgate, near RRR",
    spec: "15 Acres · 147–1200 Sq. Yds.",
    sold: false,
    href: "/projects/Golden-Terra",
  },
  {
    name: "Golden Valley",
    image: "/img/projects/Golden-Valley.jpg",
    alt: "Golden Valley plots near Microsoft Data Center Kothur",
    location: "Near Microsoft Data Center, P&G, JP Dargah, Kothur",
    spec: "7 Acres · 150–500 Sq. Yds.",
    sold: true,
    href: "/projects/Golden-Valley",
  },
  {
    name: "Sanjeevani County",
    image: "/img/sanjeevani-county/site-1.jpg",
    alt: "Sanjeevani County HMDA approved open plots in Kothur beside Natco Pharma",
    location: "Kothur, beside Natco Pharma",
    spec: "2 Acres · HMDA L.P. No. 52/LO/Plg/HMDA/2008",
    sold: true,
    href: "/projects/Sanjeevani-County",
  },
  {
    name: "Green Meadows",
    image: "/img/green-meadows/image-1.jpg",
    alt: "Green Meadows open plots in Balanagar and Shadnagar",
    location: "Balanagar Town and beside RRR (Shadnagar)",
    spec: "60 Acres · 150–1000 Sq. Yds.",
    sold: false,
    href: "/projects/Green-Meadows",
  },

  {
    name: "Srinivasam",
    image: "/img/srinivasplot4.jpeg",
    imageClass: "object-top",
    alt: "Srinivasam open plots near Future City on Srisailam Highway",
    location: "Near Future City, Srisailam Highway",
    spec: "21 Acres · 150–500 Sq. Yds.",
    sold: false,
    href: "/projects/srinivasam-open-plots-kadthal",
  }
];

const highlights = [
  { value: `${projects.length} Projects`, label: "Open Plot Ventures" },
  { value: "6 Locations", label: "Across Hyderabad" },
  { value: "HMDA & DTCP", label: "Approved Layouts" },
  { value: "Site Visits", label: "Explore In Person" },
];

const locations = [
  {
    name: "Shadnagar",
    type: "Open Plots",
    description:
      "A fast-growing corridor on the Hyderabad–Bengaluru highway with projects like Yuva Park, Golden Terra and Green Meadows.",
  },
  {
    name: "Kadthal",
    type: "Open Plots",
    description:
      "An emerging residential and farmland corridor with access to the highway and the proposed regional ring road.",
  },
  {
    name: "Sadashivpet",
    type: "Open Plots",
    description:
      "A developing corridor along NH-65 with Golden City located near the MRO Office.",
  },
  {
    name: "Jadcherla",
    type: "Open Plots",
    description:
      "A highway corridor near Mahbubnagar with Karthikeya Green County beside the Bangalore Highway.",
  },
  {
    name: "Kothur",
    type: "Open Plots",
    description:
      "Located along the Bengaluru highway near Shadnagar, with Golden Valley near the Microsoft Data Center and JP Dargah.",
  },
  {
    name: "Balanagar",
    type: "Open Plots",
    description:
      "Green Meadows is listed in Balanagar town and beside the RRR in the Shadnagar area.",
  },
];

const faqs = [
  {
    q: "Where can I find open plots for sale near Hyderabad?",
    a: "You can explore the project listings on this page, including projects in the Shadnagar, Kadthal, Sadashivpet, Jadcherla, Kothur and Balanagar areas. Contact the team to confirm current availability and project details.",
  },
  {
    q: "Which projects are listed near Shadnagar?",
    a: "The listings include Yuva Park near NRSC and Shadnagar, Golden Terra beside Shadnagar Tollgate, and Green Meadows in Balanagar and the Shadnagar area. Check the project cards for their displayed status and available details.",
  },
  {
    q: "What should I verify before buying a residential plot?",
    a: "Verify ownership, title documents, applicable layout approvals, land use, plot boundaries, road access, total cost and registration requirements. Seek independent legal advice before completing the purchase.",
  },
  {
    q: "How do I check plot availability and project details?",
    a: "Use the Enquire Now button or contact our team via our Contact page to request current project information, availability, and approved layout documentation.",
  },
  {
    q: "Are all projects shown on this page available for purchase?",
    a: "No. Some project cards are marked SOLD. Check each card's status and contact the team to clarify whether any plots are currently available.",
  },
  {
    q: "What is an HMDA-approved plot?",
    a: "An HMDA-approved plot belongs to a residential or commercial layout sanctioned by the Hyderabad Metropolitan Development Authority within the Hyderabad Metropolitan Region, meeting statutory norms for road widths, open spaces and infrastructure.",
  },
  {
    q: "What is a DTCP-approved plot?",
    a: "A DTCP-approved plot belongs to a layout sanctioned by the Directorate of Town and Country Planning in Telangana areas outside HMDA jurisdiction, confirming that layout planning, roads and public open spaces comply with state planning rules.",
  },
  {
    q: "How can I verify a property's RERA registration?",
    a: "Review the registration ID and Layout Permit (LP) number listed on the project page and cross-check the developer name, approved project name, survey numbers and sanction copies with state regulatory records before booking.",
  },
  {
    q: "Is RERA registration mandatory for every open plot?",
    a: "RERA registration applies to real estate projects that exceed statutory land-area or unit thresholds (over 500 sq. metres or more than 8 units/plots). Projects below threshold limits or completed before the Act's commencement may follow local layout rules.",
  },
  {
    q: "What documents should I verify before buying an open plot?",
    a: "Inspect the sanctioned layout approval copy, LP number, mother deed and link documents, 30-year Encumbrance Certificate (EC), revenue records (pahani/passbook), plot boundary demarcation, and project registration details with a legal professional.",
  },
  {
    q: "Can I get a bank loan for an open plot in Hyderabad?",
    a: "Several banks and housing finance companies offer plot loans for approved layouts. Loan eligibility, funding percentage and approval depend on the bank, the project's approvals and the buyer's profile. Confirm loan terms directly with your preferred lender.",
  },
  {
    q: "Do you offer site visits to open plot projects?",
    a: "Yes. Site visits can be coordinated for listed projects. Contact our team with your preferred dates and locations, and we can help arrange a visit so you can see the project, layout and surroundings in person.",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
    >
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function OpenPlotsPage() {
  const [activeFilter, setActiveFilter] = useState<"all" | "available" | "sold">(
    "all"
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === "available")
      return projects.filter((p) => !p.sold);
    if (activeFilter === "sold") return projects.filter((p) => p.sold);
    return projects;
  }, [activeFilter]);

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "Aarna Infra Developers",
    url: "https://aarnainfradevelopers.com",
    logo: "https://aarnainfradevelopers.com/assets/img/Logo.jpg",
    image: "https://aarnainfradevelopers.com/assets/img/Logo.jpg",
    telephone: "+91-9959354255",
    address: {
      "@type": "PostalAddress",
      streetAddress: "101, Road No. 10, Kakatiya Hills, Guttala_Begumpet, Jayakesav Avenue, Madhapur",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500081",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9959354255",
      contactType: "Customer Support",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Telugu"],
    },
    sameAs: [
      "https://www.facebook.com/aarnainfradevelopers",
      "https://twitter.com/Aarnainfradev",
      "https://www.instagram.com/aarnainfradevelopers/",
      "https://www.youtube.com/@aarnainfradevelopers",
      "https://www.linkedin.com/in/aarnainfra-developers-29ab30200",
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://aarnainfradevelopers.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: "https://aarnainfradevelopers.com/projects",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Open Plots",
        item: "https://aarnainfradevelopers.com/openplots",
      },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Open Plot Projects Near Hyderabad",
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Place",
        name: project.name,
        image: `https://aarnainfradevelopers.com${project.image}`,
        ...(project.href
          ? { url: `https://aarnainfradevelopers.com${project.href}` }
          : {}),
        address: {
          "@type": "PostalAddress",
          addressLocality: project.location,
          addressRegion: "Telangana",
          addressCountry: "IN",
        },
      },
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const schemas = [
    organizationSchema,
    breadcrumbSchema,
    itemListSchema,
    faqSchema,
  ];

  return (
    <main className="overflow-hidden bg-[#F9F6EF] text-[#292321]">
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
      <section className="relative isolate overflow-hidden pt-5 sm:pt-6 lg:pt-8">
        <div className="absolute -right-24 top-10 -z-10 h-64 w-64 rounded-full border border-[#780202]/10 sm:h-96 sm:w-96" />
        <div className="absolute -left-20 bottom-0 -z-10 h-56 w-56 rounded-full bg-[#EFF3EF]/80 blur-3xl" />

        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 pb-5 sm:px-8 sm:pb-6 lg:grid-cols-2 lg:items-center lg:gap-10 lg:px-12 lg:pb-8">
          <div>
            <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-[#780202]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#780202] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#780202]" />
              Aarna Infra Developers
            </div>

            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#857A70]">
              Residential Open Plots Near Hyderabad
            </p>

            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#292321] sm:text-4xl md:text-5xl lg:text-5xl">
              Open Plots for Sale
              <span className="mt-2 block text-[#780202]">Near Hyderabad</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#5D554F] sm:text-lg">
              Explore open plots for sale in Shadnagar, Kadthal, Sadashivpet,
              Jadcherla, Kothur and Balanagar. Aarna Infra Developers lists
              approved layouts including Magadha, Golden City, Golden Terra
              and Green Meadows.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#780202] px-7 py-3 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#780202]"
              >
                Explore Projects <ArrowIcon />
              </a>

              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-black/20 bg-white px-7 py-3 font-semibold text-[#292321] transition hover:border-[#780202] hover:text-[#780202]"
              >
                <span aria-hidden="true">☎</span>
                Request Callback
              </Link>
            </div>

            <nav
              aria-label="Breadcrumb"
              className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#857A70]"
            >
              <Link href="/" className="transition hover:text-[#780202]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/projects" className="transition hover:text-[#780202]">
                Projects
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#780202]">Open Plots</span>
            </nav>
          </div>

          <div className="relative">
            <div className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-3xl border-l-4 border-t-4 border-[#B59054] sm:-left-5 sm:-top-5 sm:h-32 sm:w-32" />

            <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl shadow-black/10">
              <img
                src="/img/Residential-Open-Plots.png"
                alt="Open plots near Hyderabad by Aarna Infra Developers"
                className="h-[300px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[430px] lg:h-[500px]"
                fetchPriority="high"
              />

              <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/20 bg-black/50 p-5 text-white backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B59054]">
                  Featured Project
                </p>
                <p className="mt-2 text-xl font-bold sm:text-2xl">Golden Terra</p>
                <p className="mt-1 text-sm text-white/80">
                  Beside Shadnagar Tollgate
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-2 -z-10 h-28 w-28 rounded-2xl bg-[#B59054] sm:-bottom-7 sm:-right-5 sm:h-40 sm:w-40" />
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-[#780202] via-[#B59054] to-[#780202]" />
      </section>

      {/* HIGHLIGHTS */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 pt-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-xl shadow-black/5 md:grid-cols-4">
          {highlights.map((item, index) => (
            <div
              key={item.value}
              className={`px-4 py-6 text-center transition hover:bg-[#B59054]/20 sm:px-6 sm:py-6 ${
                index !== 0 ? "border-l border-black/10" : ""
              }`}
            >
              <p className="text-xl font-black tracking-tight text-[#780202] sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-2 text-xs font-medium leading-5 text-[#5D554F] sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-5 sm:px-8 sm:py-7 lg:grid-cols-2 lg:items-center lg:gap-10 lg:px-12 lg:py-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E6E3B]">
            Who We Serve
          </p>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#292321] sm:text-4xl lg:text-4xl">
            Open Plots for Sale Near Hyderabad
          </h2>

          <div className="mt-6 space-y-5 text-base leading-8 text-[#5D554F]">
            <p>
              Looking for open plots for sale near Hyderabad? Aarna Infra
              Developers showcases real estate projects in locations including
              Shadnagar, Kadthal, Sadashivpet, Jadcherla, Kothur and Balanagar.
              Explore the available project listings to compare locations and
              request information about plot availability and property details.
            </p>

            <p>
              When searching for residential plots in Hyderabad and
              surrounding areas, consider road connectivity, nearby
              infrastructure, development in the locality, plot dimensions,
              documentation and your intended use. Comparing these factors
              can help you shortlist a property that matches your needs and
              budget.
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-4 border-t border-black/10 pt-7 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#B59054]/40 bg-[#F4ECDD] text-2xl font-black text-[#780202]">
              ⌂
            </div>
            <div>
              <h3 className="font-bold text-[#292321]">
                HMDA &amp; DTCP Approved Layouts
              </h3>
              <p className="mt-1 text-sm leading-6 text-[#5D554F]">
                Verified documentation with site-visit support and clear
                guidance.
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl shadow-black/10">
            <img
              src="/img/green-meadows/image-1.jpg"
              alt="Approved open plots and paved avenue roads by Aarna Infra Developers"
              className="h-[300px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[430px] lg:h-[500px]"
            />
          </div>
        </div>
      </section>

      {/* PROJECT CARDS */}
      <section
        id="projects"
        className="scroll-mt-24 px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12 lg:pb-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-5 max-w-3xl text-center sm:mb-4">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E6E3B]">
              Our Property Portfolio
            </p>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#292321] sm:text-4xl lg:text-5xl">
              Our Open Plot Projects
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#5D554F] sm:text-lg">
              Browse Magadha, Golden City, Golden Terra, Green Meadows and
              other listed projects. Each card shows the location and current
              status — some projects are marked sold out.
            </p>
          </div>

          {/* Filter chips */}
          <div className="mb-4 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${
                activeFilter === "all"
                  ? "border-[#780202] bg-[#780202] text-white"
                  : "border-black/15 bg-white text-[#292321] hover:border-[#780202] hover:text-[#780202]"
              }`}
            >
              All Projects ({projects.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter("available")}
              className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${
                activeFilter === "available"
                  ? "border-maroon bg-maroon text-pearl shadow-sm"
                  : "border-maroon/30 bg-white text-maroon hover:border-maroon hover:bg-maroon/5"
              }`}
            >
              Available ({projects.filter((p) => !p.sold).length})
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter("sold")}
              className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${
                activeFilter === "sold"
                  ? "border-[#780202] bg-[#780202] text-white"
                  : "border-black/15 bg-white text-[#292321] hover:border-[#780202] hover:text-[#780202]"
              }`}
            >
              Sold Out ({projects.filter((p) => p.sold).length})
            </button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 sm:auto-rows-fr lg:grid-cols-3">
            {filteredProjects.map((project, index) => {
              const card = (
                <article className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:border-[#780202]/30 hover:shadow-xl">
                  <div className="relative aspect-[4/3] shrink-0 overflow-hidden bg-gray-200">
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading={index === 0 ? "eager" : "lazy"}
                      className={`h-full w-full object-cover transition duration-700 group-hover:scale-105 ${
                        "imageClass" in project && project.imageClass
                          ? project.imageClass
                          : ""
                      } ${project.sold ? "brightness-75" : ""}`}
                    />

                    <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/30 to-transparent" />

                    <span className="absolute left-4 top-4 rounded-full bg-[#F4ECDD] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#780202]">
                      Open Plots
                    </span>

                    {project.sold && (
                      <span className="absolute right-4 top-4 rounded-full bg-maroon px-4 py-1.5 text-xs font-extrabold tracking-widest text-pearl shadow-lg">
                        SOLD OUT
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between border-t border-black/10 bg-white p-5">
                    <div>
                      <h3 className="font-serif text-xl font-extrabold text-[#28332d] sm:text-2xl">
                        {project.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-6 text-[#5c6860]">
                        {project.location}
                      </p>
                      <p className="mt-1.5 text-xs font-bold tracking-wide text-[#405448]">
                        {project.spec}
                      </p>
                    </div>

                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#751d32]">
                      View Project ↗
                    </span>
                  </div>
                </article>
              );

              return (
                <div key={project.name} className="h-full">
                  {project.href ? (
                    <Link
                      href={project.href}
                      aria-label={`View ${project.name} project details`}
                      className="block h-full rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#780202] focus:ring-offset-4"
                    >
                      {card}
                    </Link>
                  ) : (
                    <div className="h-full">
                      {card}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {filteredProjects.length === 0 && (
            <div className="rounded-2xl border border-dashed border-black/20 bg-white px-5 py-6 text-center">
              <h3 className="text-lg font-extrabold text-[#292321]">
                No projects found
              </h3>
              <p className="mt-2 text-sm text-[#857A70]">
                Try a different filter.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                className="mt-4 rounded-full bg-[#780202] px-5 py-2.5 font-semibold text-white transition hover:bg-[#780202]"
              >
                Show All Projects
              </button>
            </div>
          )}
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12 lg:pb-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-4 max-w-3xl text-center sm:mb-5">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E6E3B]">
              Where We Operate
            </p>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#292321] sm:text-4xl lg:text-5xl">
              Plot Locations Near Hyderabad
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#5D554F] sm:text-lg">
              Compare highway corridors and emerging residential areas across
              the Hyderabad Metropolitan Region.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {locations.map((loc) => (
              <article
                key={loc.name}
                className="group rounded-2xl border border-black/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#780202]/30 hover:shadow-xl"
              >
                <span className="inline-block rounded-full bg-[#F4ECDD] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#780202]">
                  {loc.type}
                </span>

                <h3 className="mt-4 text-xl font-extrabold text-[#292321]">
                  {loc.name}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#5D554F]">
                  {loc.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SEO CONTENT */}
      <section className="px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12 lg:pb-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-4xl rounded-3xl border border-black/10 bg-white p-6 sm:p-10 lg:p-14">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
              Open Plots Buying Guide
            </p>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#292321] sm:text-4xl lg:text-5xl">
              Corridor &amp; Approval Overview Across Hyderabad
            </h2>

            <div className="mt-5 space-y-6 text-base leading-8 text-[#5D554F]">
              <h3 className="pt-2 text-xl font-bold text-[#292321] sm:text-2xl">
                Open Plots in Shadnagar and Near the Regional Ring Road
              </h3>

              <p>
                Shadnagar is one of the locations buyers explore when
                researching plots near Hyderabad. If you are searching for
                open plots in Shadnagar, plots near the Regional Ring Road
                (RRR), or land in nearby developing areas, review each
                project&apos;s exact location, road access, approved layout
                details and current availability before making a decision.
              </p>

              <p>
                The projects listed on this page include Yuva Park near NRSC
                and Shadnagar, Golden Terra beside Shadnagar Tollgate, and
                Green Meadows in Balanagar and the Shadnagar area.
                Availability may vary by project, so contact the team for the
                latest information.
              </p>

              <h3 className="pt-4 text-xl font-bold text-[#292321] sm:text-2xl">
                Explore Plots in Kadthal, Sadashivpet and Jadcherla
              </h3>

              <p>
                Buyers comparing plots near Kadthal can explore the Magadha
                project, located near Maisigandi Temple. Golden City is
                listed near the MRO Office in Sadashivpet, while Karthikeya
                Green County is listed beside Bangalore Highway in Jadcherla.
                Check the individual project details to understand the
                location and applicable purchase requirements.
              </p>

              <p>
                If you are comparing plots near Bangalore Highway,
                residential plots near Hyderabad, or land in surrounding
                towns, consider accessibility, the distance to your regular
                destinations, local facilities, plot size, total cost and
                the documentation available for the property.
              </p>

              <h3 className="pt-4 text-xl font-bold text-[#292321] sm:text-2xl">
                HMDA Approved Plots and DTCP Layouts
              </h3>

              <p>
                HMDA (Hyderabad Metropolitan Development Authority)
                approvals apply to layouts within the Hyderabad Metropolitan
                Region, while DTCP (Directorate of Town and Country Planning)
                approvals apply outside HMDA limits. Both indicate that a
                layout has been reviewed against applicable regulations, but
                buyers should always verify the approval copy, LP number and
                project documentation for the specific layout.
              </p>

              <h3 className="pt-4 text-xl font-bold text-[#292321] sm:text-2xl">
                What to Check Before Buying an Open Plot
              </h3>

              <ul className="list-disc space-y-3 pl-6">
                <li>
                  <strong>Title and ownership:</strong> Have the ownership
                  history and title documents reviewed by a qualified legal
                  professional.
                </li>
                <li>
                  <strong>Layout approvals:</strong> Verify applicable layout
                  permissions and approvals with the relevant authority.
                </li>
                <li>
                  <strong>Plot details:</strong> Confirm the plot number,
                  dimensions, boundaries, access road and land use.
                </li>
                <li>
                  <strong>Location:</strong> Visit the site and independently
                  check connectivity and nearby facilities.
                </li>
                <li>
                  <strong>Total cost:</strong> Ask about the price,
                  registration charges, taxes and other applicable expenses.
                </li>
                <li>
                  <strong>Availability:</strong> Confirm the current status
                  and written terms before paying any amount.
                </li>
              </ul>

              <h3 className="pt-4 text-xl font-bold text-[#292321] sm:text-2xl">
                Enquire About Open Plots Near Hyderabad
              </h3>

              <p>
                Aarna Infra Developers can help you request information about
                the projects listed on this website. Whether you are
                exploring open plots in Shadnagar, plots near Kadthal, plots
                in Sadashivpet or properties near Jadcherla, contact our team
                to ask about current availability, pricing, location and
                project documents.
              </p>

              <p>
                Call{" "}
                <a
                  href="tel:+919959354255"
                  className="font-bold text-[#780202] underline underline-offset-4"
                >
                  Call Our Team
                </a>{" "}
                or visit our{" "}
                <Link
                  href="/contact"
                  className="font-bold text-[#780202] underline underline-offset-4 hover:text-[#292321]"
                >
                  contact page
                </Link>{" "}
                to get in touch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12 lg:pb-8">
        <div className="mx-auto max-w-4xl">
          <div className="mx-auto mb-4 max-w-3xl text-center sm:mb-5">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E6E3B]">
              Answers
            </p>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#292321] sm:text-4xl lg:text-5xl">
              Frequently Asked Questions About Open Plots
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#5D554F] sm:text-lg">
              Quick answers to common questions about plots, documentation
              and buying near Hyderabad.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-black/10 bg-white px-5 py-4 sm:px-6 sm:py-5"
                open={i === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-bold text-[#292321] marker:hidden">
                  <span>{f.q}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#CBD8CE] bg-[#EFF3EF] text-lg font-bold text-[#285641] transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 text-sm leading-7 text-[#5D554F]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-black/10 bg-white px-6 py-6 sm:px-10 sm:py-6 lg:px-16 lg:py-7">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#780202]/10 sm:h-96 sm:w-96" />
          <div className="absolute -bottom-28 right-24 h-64 w-64 rounded-full bg-[#EFF3EF]/80 blur-3xl" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
                Aarna Infra Developers
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#292321] sm:text-4xl lg:text-5xl">
                Interested in Our Open Plots?
              </h2>

              <p className="mt-5 max-w-xl leading-7 text-[#5D554F] sm:text-lg">
                Request a call back or send us an enquiry — our team can help
                with project details, availability and site visits.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
           
  <Link
    href="/contact"
    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#780202] px-7 py-3 font-extrabold text-white transition hover:-translate-y-1 hover:bg-[#780202]"
  >
    Request a Call Back
  </Link>

  <Link
    href="/contact"
    className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#780202]/35 bg-white px-7 py-3 font-bold text-[#780202] transition hover:border-[#780202] hover:bg-[#780202] hover:text-white"
  >
    Enquire Now
  </Link>

              <a
                href="tel:+919959354255"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#780202]/35 bg-white px-7 py-3 font-bold text-[#780202] transition hover:border-[#780202] hover:bg-[#780202] hover:text-white"
              >
                ☎ Call Our Team
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PROPERTY CATEGORY NAVIGATION */}
      <nav
        aria-label="Property categories"
        className="px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 rounded-2xl border border-black/10 bg-white p-5 sm:p-6">
          <Link
            href="/apartments"
            className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#292321] transition hover:border-[#780202] hover:text-[#780202]"
          >
            Apartments
          </Link>

          <span
            aria-current="page"
            className="rounded-full bg-[#780202] px-5 py-2.5 text-sm font-bold text-white"
          >
            Open Plots
          </span>

          <Link
            href="/farmlands"
            className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#292321] transition hover:border-[#780202] hover:text-[#780202]"
          >
            Farm Lands
          </Link>

          <Link
            href="/villas-houses"
            className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#292321] transition hover:border-[#780202] hover:text-[#780202]"
          >
            Villas &amp; Houses
          </Link>
        </div>
      </nav>

      

     
    </main>
  );
}