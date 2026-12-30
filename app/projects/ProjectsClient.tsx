"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Camera, Layers } from "lucide-react";
import { projectFaqs } from "./projectFaqs";

type ProjectCategory =
  | "Open Plots"
  | "Villas & Houses"
  | "Apartments"
  | "Farm Lands";

type ProjectItem = {
  name: string;
  category: ProjectCategory;
  image: string;
  imageClass?: string;
  alt: string;
  location: string;
  spec: string;
  sold: boolean;
  href: string;
  mediaType: "photo" | "render";
  mediaLabel: string;
};

const CATEGORY_TABS: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Open Plots",
  "Villas & Houses",
  "Apartments",
  "Farm Lands",
];

const CATEGORY_SLUG_MAP: Record<string, "All" | ProjectCategory> = {
  all: "All",
  "open-plots": "Open Plots",
  "villas-houses": "Villas & Houses",
  apartments: "Apartments",
  "farm-lands": "Farm Lands",
};

function CategoryQuerySync({
  onSelectCategory,
}: {
  onSelectCategory: (category: "All" | ProjectCategory) => void;
}) {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  useEffect(() => {
    if (!categoryParam) {
      onSelectCategory("All");
      return;
    }
    const mapped = CATEGORY_SLUG_MAP[categoryParam.toLowerCase()];
    if (mapped) {
      onSelectCategory(mapped);
    }
  }, [categoryParam, onSelectCategory]);

  return null;
}

const projects: ProjectItem[] = [
  {
    name: "Yuva Park",
    category: "Open Plots",
    image: "/img/projects/Yuva%20Park.jpg",
    alt: "Yuva Park open plots near NRSC Shadnagar",
    location: "Near NRSC & Shadnagar",
    spec: "20 Acres · 150–500 Sq. Yds.",
    sold: true,
    href: "",
    mediaType: "render",
    mediaLabel: "Architectural Render",
  },
  {
    name: "Magadha",
    category: "Open Plots",
    image: "/img/projects/Magadha.jpg",
    imageClass: "object-top",
    alt: "Magadha open plots near Maisigandi Temple Kadthal",
    location: "Near Maisigandi Temple, Kadthal",
    spec: "32 Acres · 167–500 Sq. Yds.",
    sold: false,
    href: "/projects/Magadha",
    mediaType: "render",
    mediaLabel: "Architectural Render",
  },
  {
    name: "Karthikeya Green County",
    category: "Open Plots",
    image: "/img/projects/Karthikeya.jpg",
    alt: "Karthikeya Green County plots near Jadcherla",
    location: "Beside Bangalore Highway, Jadcherla",
    spec: "100 Acres · 150–500 Sq. Yds.",
    sold: true,
    href: "",
    mediaType: "render",
    mediaLabel: "Architectural Render",
  },
  {
    name: "Golden City",
    category: "Open Plots",
    image: "/img/golden-city/image-1.jpg",
    alt: "Golden City open plots near MRO Office Sadashivpet",
    location: "Near MRO Office, Sadashivpet",
    spec: "7 Acres · 150–500 Sq. Yds.",
    sold: false,
    href: "/projects/Golden-City",
    mediaType: "photo",
    mediaLabel: "Site Photo · Dec 2026",
  },
  {
    name: "Golden Terra",
    category: "Open Plots",
    image: "/img/golden-terra/drone-2.jpg",
    alt: "Golden Terra open plots beside Shadnagar Tollgate",
    location: "Beside Shadnagar Tollgate, near RRR",
    spec: "15 Acres · 147–1200 Sq. Yds.",
    sold: false,
    href: "/projects/Golden-Terra",
    mediaType: "photo",
    mediaLabel: "Site Photo · Dec 2026",
  },
  {
    name: "Golden Valley",
    category: "Open Plots",
    image: "/img/projects/Golden-Valley.jpg",
    alt: "Golden Valley plots near Microsoft Data Center Kothur",
    location: "Near Microsoft Data Center, P&G, JP Dargah, Kothur",
    spec: "7 Acres · 150–500 Sq. Yds.",
    sold: true,
    href: "",
    mediaType: "render",
    mediaLabel: "Architectural Render",
  },
  {
    name: "Green Meadows",
    category: "Open Plots",
    image: "/img/green-meadows/image-1.jpg",
    alt: "Green Meadows open plots in Balanagar and Shadnagar",
    location: "Balanagar Town and beside RRR (Shadnagar)",
    spec: "60 Acres · 150–1000 Sq. Yds.",
    sold: false,
    href: "/projects/Green-Meadows",
    mediaType: "photo",
    mediaLabel: "Site Photo · Dec 2026",
  },
  {
    name: "Srinivasam",
    category: "Open Plots",
    image: "/img/srinivasplot4.jpeg",
    imageClass: "object-top",
    alt: "Srinivasam open plots near Future City, Srisailam Highway",
    location: "Near Future City, Srisailam Highway",
    spec: "21 Acres · 150–500 Sq. Yds.",
    sold: false,
    href: "/projects/srinivasam-open-plots-kadthal",
    mediaType: "photo",
    mediaLabel: "Site Photo · Dec 2026",
  },
  {
    name: "SLN Sundaram Palm Villas",
    category: "Villas & Houses",
    image: "/img/projects/SLN-Sundaram.jpg",
    alt: "SLN Sundaram Palm Villas gated community in Padmavathi Nagar, Bonguluru",
    location: "Padmavathi Nagar, Bonguluru · ORR Exit",
    spec: "Gated Community Villas · Bonguluru",
    sold: false,
    href: "/projects/SLN-Sundaram-Palm-Villas",
    mediaType: "render",
    mediaLabel: "Architectural Render",
  },
  {
    name: "Fortune Sonthalia Sky Villas",
    category: "Apartments",
    image: "/img/skyvillasflat3.jpg",
    alt: "Fortune Sonthalia Sky Villas in Kokapet, Hyderabad",
    location: "Kokapet, Financial District Corridor, Hyderabad",
    spec: "5.2 Acres · 4 BHK · 6,333–7,333 Sq. Ft.",
    sold: false,
    href: "/projects/fortune-sonthalia-sky-villas",
    mediaType: "render",
    mediaLabel: "Architectural Render",
  },
  {
    name: "Myscape Songs Of The Sun",
    category: "Apartments",
    image: "/img/projects/Myscape-Songs-Of-The-Sun.jpg",
    alt: "Myscape Songs Of The Sun luxury apartments near Financial District, Kokapet",
    location: "Kokapet · Near Financial District, Hyderabad",
    spec: "6 Acres · 3 & 4 BHK · 2,900–3,300 Sq. Ft.",
    sold: false,
    href: "/projects/Myscape-Songs-Of-The-Sun",
    mediaType: "render",
    mediaLabel: "Architectural Render",
  },
  {
    name: "Prestige Spring Heights",
    category: "Apartments",
    image: "/img/projects/Prestige-Spring-Heights.jpg",
    alt: "Prestige Spring Heights apartments in Budvel, Hyderabad",
    location: "Budvel, Hyderabad",
    spec: "10.59 Acres · 3 & 4 BHK Apartments",
    sold: false,
    href: "/projects/Prestige-Spring-Heights",
    mediaType: "render",
    mediaLabel: "Architectural Render",
  },
  {
    name: "The Prestige City",
    category: "Apartments",
    image: "/img/projects/The-Prestige-City.jpg",
    alt: "The Prestige City integrated residential township in Rajendra Nagar, Hyderabad",
    location: "Rajendra Nagar, Hyderabad",
    spec: "Luxury Township · Apartments",
    sold: false,
    href: "/projects/The-Prestige-City",
    mediaType: "render",
    mediaLabel: "Architectural Render",
  },
  {
    name: "GNR's Vasavi Nirvana",
    category: "Apartments",
    image: "/img/projects/GNR-Vasavi.jpg",
    alt: "GNR's Vasavi Nirvana residential apartments in Attapur, Hyderabad",
    location: "Attapur, Hyderabad",
    spec: "Residential Apartments · Attapur",
    sold: true,
    href: "",
    mediaType: "render",
    mediaLabel: "Architectural Render",
  },
  {
    name: "Godrej Madison Avenue",
    category: "Apartments",
    image: "/img/projects/Godrej-Madison-Avenue.jpg",
    alt: "Godrej Madison Avenue luxury apartments in Kokapet, Hyderabad",
    location: "Kokapet, Hyderabad",
    spec: "Luxury Apartments · Kokapet",
    sold: true,
    href: "",
    mediaType: "render",
    mediaLabel: "Architectural Render",
  },
  {
    name: "Sanjeevani Golden Farm",
    category: "Farm Lands",
    image: "/img/projects/Golden-Farm.jpg",
    alt: "Sanjeevani Golden Farm managed farmland at Kallepally, Balanagar near Shadnagar RRR",
    location: "Kallepally, Balanagar · Near Shadnagar RRR & NH-44",
    spec: "14.16 Acres · 242–605 Sq. Yds. (2–5 Guntas)",
    sold: false,
    href: "/projects/Golden-Farm",
    mediaType: "render",
    mediaLabel: "Architectural Render",
  },
  {
    name: "Oxy Flora",
    category: "Farm Lands",
    image: "/img/projects/Oxy-Flora.jpg",
    alt: "Oxy Flora managed farmland near Pharma City, Nednur, Srisailam Highway",
    location: "Near Pharma City, Nednur, Srisailam Highway",
    spec: "8.22 Acres (Phase 1) · 242–605 Sq. Yds.",
    sold: false,
    href: "/projects/Oxy-Flora",
    mediaType: "render",
    mediaLabel: "Architectural Render",
  },
];

const locations = [
  {
    name: "Shadnagar",
    type: "Open Plots",
    description:
      "Explore Yuva Park, Golden Terra and Green Meadows, listed in or around the Shadnagar area.",
  },
  {
    name: "Kadthal",
    type: "Open Plots",
    description: "Magadha and Srinivasam are listed near Future City and Maisigandi Temple in Kadthal.",
  },
  {
    name: "Sadashivpet",
    type: "Open Plots",
    description:
      "Golden City is listed near the MRO Office in Sadashivpet.",
  },
  {
    name: "Jadcherla",
    type: "Open Plots",
    description:
      "Karthikeya Green County is listed beside Bangalore Highway.",
  },
  {
    name: "Kothur",
    type: "Open Plots",
    description:
      "Golden Valley is listed near Microsoft Data Center, P&G and JP Dargah.",
  },
  {
    name: "Balanagar",
    type: "Open Plots",
    description:
      "Green Meadows is listed in Balanagar Town and the Shadnagar area beside RRR.",
  },
  {
    name: "Kokapet",
    type: "Sky Villas",
    description:
      "Fortune Sonthalia Sky Villas offers 4 BHK ultra-luxury sky villas in Kokapet, Hyderabad.",
  },
];

const highlights = [
  { value: `${projects.length} Projects`, label: "Across Telangana" },
  { value: `${locations.length} Locations`, label: "Hyderabad Corridors" },
  { value: "Clear Title", label: "Verified Documentation" },
  { value: "Site Visits", label: "Explore In Person" },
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

export default function ProjectsClient() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );
  const [activeFilter, setActiveFilter] = useState<
    "all" | "available" | "sold"
  >("all");

  const handleCategoryFromQuery = useCallback(
    (category: "All" | ProjectCategory) => {
      setActiveCategory(category);
      setActiveFilter("all");
    },
    []
  );

  const categoryScopedProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "available") {
      return categoryScopedProjects.filter((project) => !project.sold);
    }

    if (activeFilter === "sold") {
      return categoryScopedProjects.filter((project) => project.sold);
    }

    return categoryScopedProjects;
  }, [activeFilter, categoryScopedProjects]);

  return (
    <div className="overflow-hidden bg-ivory text-ink">
      <Suspense fallback={null}>
        <CategoryQuerySync onSelectCategory={handleCategoryFromQuery} />
      </Suspense>
      {/* HERO */}
      <section className="relative isolate overflow-hidden pt-6 sm:pt-5 lg:pt-6">
        <div className="absolute -right-24 top-10 -z-10 h-64 w-64 rounded-full border border-gold/25 sm:h-96 sm:w-96" />
        <div className="absolute -left-20 bottom-0 -z-10 h-56 w-56 rounded-full bg-gold-soft/60 blur-3xl" />

        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 pb-5 sm:px-8 sm:pb-6 lg:grid-cols-2 lg:items-center lg:gap-10 lg:px-12 lg:pb-8">
          <div>
            <div className="royal-eyebrow mb-4">
              <span className="h-2 w-2 rotate-45 bg-gold" />
              Aarna Infra Developers
            </div>

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-dark sm:text-sm">
              Real Estate Projects Near Hyderabad
            </p>

            <h1 className="font-serif max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-ink sm:text-5xl">
              Real Estate Projects
              <span className="mt-2 block text-maroon">
                in Hyderabad &amp; Telangana
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-body sm:text-lg">
              Explore open plots and residential real estate projects in
              Shadnagar, Kadthal, Sadashivpet, Jadcherla, Kothur, Balanagar and
              Kokapet. Browse project details and contact Aarna Infra Developers to
              enquire about availability, layouts and property specifications.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#projects" className="btn-royal-primary group rounded-full px-7">
                Explore Projects <ArrowIcon />
              </a>

              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-outline rounded-full px-7"
              >
                Contact on WhatsApp ↗
              </a>
            </div>

            <nav
              aria-label="Breadcrumb"
              className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted"
            >
              <Link href="/" className="transition hover:text-maroon">
                Home
              </Link>
              <span className="text-gold">/</span>
              <span className="text-maroon">Projects</span>
            </nav>
          </div>

          <div className="relative">
            <div className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-3xl border-l-4 border-t-4 border-gold sm:-left-5 sm:-top-5 sm:h-32 sm:w-32" />

            <div className="relative overflow-hidden rounded-2xl border border-gold/35 bg-pearl shadow-2xl">
              <img
                src="/img/projects/hyderabad-real-estate-projects.jpeg"
                alt="Real estate projects near Hyderabad by Aarna Infra Developers (Architectural Render)"
                className="h-[300px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[430px] lg:h-[500px]"
                fetchPriority="high"
              />

              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-pearl/25 bg-ink/75 px-3 py-1 text-[11px] font-semibold text-pearl backdrop-blur-sm">
                <Layers aria-hidden="true" className="h-3.5 w-3.5 text-gold-light" />
                Architectural Render
              </span>

              <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-gold/40 bg-[#3C1817]/90 p-5 text-pearl backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
                  Featured Portfolio
                </p>
                <h2 className="font-serif mt-2 text-2xl font-bold text-pearl">
                  Explore Our Projects
                </h2>
                <p className="mt-2 text-sm text-ivory/85">
                  Open plots across Telangana
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-2 -z-10 h-28 w-28 rounded-2xl bg-gold/30 sm:-bottom-7 sm:-right-5 sm:h-40 sm:w-40" />
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-maroon via-gold to-maroon" />
      </section>

      {/* HIGHLIGHTS */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 pt-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-gold/35 bg-pearl shadow-lg md:grid-cols-4">
          {highlights.map((item, index) => (
            <div
              key={item.value}
              className={`px-4 py-6 text-center transition hover:bg-ivory sm:px-6 sm:py-6 ${
                index !== 0 ? "border-l border-gold/25" : ""
              }`}
            >
              <p className="font-serif text-xl font-bold tracking-tight text-maroon sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-2 text-xs font-medium leading-5 text-body sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-5 sm:px-8 sm:py-7 lg:grid-cols-2 lg:items-center lg:gap-10 lg:px-12 lg:py-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-dark sm:text-sm">
            Explore Our Portfolio
          </p>

          <h2 className="font-serif mt-4 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Explore Real Estate Projects Near Hyderabad
          </h2>

          <div className="mt-6 space-y-5 text-base leading-8 text-body">
            <p>
              Aarna Infra Developers showcases real estate projects in and
              around Hyderabad, including open plots in Shadnagar, Kadthal,
              Sadashivpet, Jadcherla, Kothur and Balanagar. Explore the listed
              projects and contact the team for information about plot sizes,
              availability and applicable documentation.
            </p>

            <p>
              Some listed projects are marked sold out. Check the status
              displayed on each card and contact the team if you need
              clarification about current availability.
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-4 border-t border-gold/25 pt-7 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-forest-border bg-forest-soft text-2xl font-bold text-forest shadow-xs">
              ⌂
            </div>
            <div>
              <h3 className="font-serif font-bold text-forest">
                Open Plots Across Telangana
              </h3>
              <p className="mt-1 text-sm leading-6 text-body">
                Ask about layout approvals, documentation and site visits.
              </p>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-gold/35 bg-pearl shadow-2xl">
          <img
            src="/img/golden-terra/drone-1.jpg"
            alt="Aerial site photograph of Golden Terra plotted layout beside NH-44 Shadnagar Tollgate"
            className="h-[300px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[430px] lg:h-[500px]"
            loading="lazy"
          />
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-pearl/25 bg-ink/80 px-3 py-1 text-[11px] font-semibold text-pearl backdrop-blur-sm">
            <Camera aria-hidden="true" className="h-3.5 w-3.5 text-emerald-300" />
            Site Photo · Dec 2026
          </span>
        </div>
      </section>

      {/* PROJECT CARDS */}
      <section
        id="projects"
        className="scroll-mt-24 px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12 lg:pb-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-5 max-w-3xl text-center sm:mb-4">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-dark sm:text-sm">
              Our Property Portfolio
            </p>

            <h2 className="font-serif mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Our Featured Projects
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-body sm:text-lg">
              Explore our listed projects across Hyderabad growth corridors.
              Contact our team to confirm current availability, approvals and
              site visit slots.
            </p>
          </div>

          {/* Category Filters */}
          <div
            className="mb-3 flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Filter projects by property category"
          >
            {CATEGORY_TABS.map((category) => {
              const count =
                category === "All"
                  ? projects.length
                  : projects.filter((p) => p.category === category).length;
              const isSelected = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setActiveFilter("all");
                  }}
                  aria-pressed={isSelected}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-bold tracking-wide transition sm:px-5 sm:text-sm ${
                    isSelected
                      ? "border-[#14532d] bg-[#14532d] text-white shadow-sm"
                      : "border-black/15 bg-white text-[#28332d] hover:border-[#14532d] hover:text-[#14532d]"
                  }`}
                >
                  {category === "All" ? `All Projects (${count})` : `${category} (${count})`}
                </button>
              );
            })}
          </div>

          {/* Availability Filters */}
          <div
            className="mb-5 flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Filter projects by availability"
          >
            {(
              [
                ["all", `All Status (${categoryScopedProjects.length})`],
                [
                  "available",
                  `Available (${categoryScopedProjects.filter((p) => !p.sold).length})`,
                ],
                [
                  "sold",
                  `Sold Out (${categoryScopedProjects.filter((p) => p.sold).length})`,
                ],
              ] as const
            ).map(([filter, label]) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  activeFilter === filter
                    ? "border-maroon bg-maroon text-pearl shadow-sm"
                    : "border-gold/40 bg-pearl text-ink hover:border-maroon hover:text-maroon"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 sm:auto-rows-fr lg:grid-cols-3">
            {filteredProjects.map((project, index) => {
              const card = (
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#780202]/30 hover:shadow-xl ${
                    project.sold ? "cursor-default" : "cursor-pointer"
                  }`}
                >
                  <div className="relative aspect-[4/3] shrink-0 overflow-hidden bg-ivory-dark">
                    <img
                      src={project.image}
                      alt={`${project.alt} (${project.mediaLabel})`}
                      loading={index === 0 ? "eager" : "lazy"}
                      className={`h-full w-full object-cover transition duration-700 ${
                        "imageClass" in project && project.imageClass
                          ? project.imageClass
                          : ""
                      } ${
                        project.sold ? "brightness-75" : "group-hover:scale-105"
                      }`}
                    />

                    <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/35 to-transparent" />

                    <span className="absolute left-4 top-4 rounded-full border border-gold/50 bg-pearl/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink shadow-xs">
                      {"category" in project && project.category
                        ? project.category
                        : "Open Plots"}
                    </span>

                    <span className="absolute left-4 top-13 inline-flex items-center gap-1 rounded-full border border-pearl/25 bg-ink/80 px-2.5 py-1 text-[10px] font-semibold text-pearl backdrop-blur-sm">
                      {project.mediaType === "photo" ? (
                        <Camera aria-hidden="true" className="h-3 w-3 text-emerald-300" />
                      ) : (
                        <Layers aria-hidden="true" className="h-3 w-3 text-gold-light" />
                      )}
                      {project.mediaLabel}
                    </span>

                    {project.sold ? (
                      <span className="absolute right-4 top-4 rounded-full bg-maroon px-4 py-1.5 text-xs font-bold tracking-widest text-pearl shadow-lg">
                        SOLD OUT
                      </span>
                    ) : (
                      <span className="absolute right-4 top-4 rounded-full border border-forest-border bg-forest-soft/95 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-forest shadow-sm">
                        Available
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between border-t border-black/10 bg-white p-5">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-[#28332d] sm:text-[22px]">
                        {project.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-6 text-[#5c6860]">
                        {project.location}
                      </p>
                      <p className="mt-1.5 text-xs font-bold tracking-wide text-[#405448]">
                        {project.spec}
                      </p>
                    </div>

                    {!project.sold && (
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#751d32]">
                        View Project <ArrowIcon />
                      </span>
                    )}
                  </div>
                </article>
              );

              return (
                <div key={project.name} className="h-full">
                  {project.href && !project.sold ? (
                    <Link
                      href={project.href}
                      aria-label={`View ${project.name} project details`}
                      className="block h-full rounded-2xl focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-4"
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
            <div className="rounded-2xl border border-dashed border-gold/50 bg-pearl px-5 py-6 text-center">
              <h3 className="font-serif text-lg font-bold text-maroon">
                No projects found
              </h3>
              <p className="mt-2 text-sm text-muted">
                Try a different filter.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                className="btn-royal-primary mt-4 rounded-full"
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
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-dark sm:text-sm">
              Where We Operate
            </p>
            <h2 className="font-serif mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Project Locations Across Telangana
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-body sm:text-lg">
              Browse the locations associated with our listed open-plot projects
              and contact us for further details.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {locations.map((location) => (
              <article
                key={location.name}
                className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm transition hover:border-[#780202]/30 hover:shadow-md"
              >
                <span className="inline-block rounded-full border border-forest-border bg-forest-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-forest">
                  {location.type}
                </span>
                <h3 className="font-serif mt-4 text-xl font-bold text-ink">
                  {location.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-body">
                  {location.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SEO CONTENT */}
      <section className="px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12 lg:pb-8">
        <div className="mx-auto max-w-7xl">
          <article className="mx-auto max-w-4xl rounded-3xl border border-gold/35 bg-pearl p-6 shadow-md sm:p-10 lg:p-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark sm:text-sm">
              Projects Buying Guide
            </p>

            <h2 className="font-serif mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-5xl">
              Corridor &amp; Document Checklist for Hyderabad Buyers
            </h2>

            <div className="mt-5 space-y-6 text-base leading-8 text-body">
              <h3 className="font-serif pt-2 text-xl font-bold text-ink sm:text-2xl">
                Open Plots for Sale in Shadnagar
              </h3>
              <p>
                If you are researching open plots near Hyderabad, explore the
                listings for Yuva Park, Golden Terra and Green Meadows, which
                are associated with the Shadnagar area. Check each
                project&apos;s displayed status and confirm current availability
                before proceeding.
              </p>

              <h3 className="font-serif pt-4 text-xl font-bold text-ink sm:text-2xl">
                Plots in Kadthal, Sadashivpet and Jadcherla
              </h3>
              <p>
                Buyers comparing land and residential plots near Hyderabad can
                explore Magadha near Maisigandi Temple in Kadthal, Golden City
                near the MRO Office in Sadashivpet, and Karthikeya Green County
                beside Bangalore Highway in Jadcherla.
              </p>

              <h3 className="font-serif pt-4 text-xl font-bold text-ink sm:text-2xl">
                What to Check Before Buying a Plot
              </h3>
              <ul className="list-disc space-y-3 pl-6">
                <li>
                  Verify ownership and title documents with a qualified legal
                  professional.
                </li>
                <li>
                  Confirm applicable layout approvals and land-use permissions.
                </li>
                <li>
                  Check plot dimensions, boundaries and road access.
                </li>
                <li>Review layout specifications, terms and applicable charges.</li>
                <li>Visit the property and assess its surroundings.</li>
                <li>
                  Confirm availability and written terms before making any
                  payment.
                </li>
              </ul>

              <h3 className="font-serif pt-4 text-xl font-bold text-maroon sm:text-2xl">
                Contact Aarna Infra Developers
              </h3>
              <p>
                Looking for open plots near Hyderabad? Contact Aarna Infra
                Developers for information about listed project locations,
                availability and property specifications.
              </p>
              <p>
                Call{" "}
                <a
                  href="tel:+919959354255"
                  className="font-bold text-maroon underline underline-offset-4"
                >
                  Call Our Team
                </a>{" "}
                or visit our{" "}
                <Link
                  href="/contact"
                  className="font-bold text-maroon underline underline-offset-4 hover:text-ink"
                >
                  contact page
                </Link>
                .
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12 lg:pb-8">
        <div className="mx-auto max-w-4xl">
          <div className="mx-auto mb-4 max-w-3xl text-center sm:mb-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-dark sm:text-sm">
              Answers
            </p>
            <h2 className="font-serif mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Frequently Asked Questions
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-body sm:text-lg">
              Answers to common questions about projects, open plots and buying
              property near Hyderabad.
            </p>
          </div>

          <div className="space-y-3">
            {projectFaqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-gold/30 bg-pearl px-5 py-4 shadow-xs sm:px-6 sm:py-5"
                open={index === 0}
              >
                <summary className="font-serif flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-bold text-ink">
                  <span>{faq.question}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-forest-border bg-forest-soft text-lg font-bold text-forest transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-7 text-body">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-gold/45 bg-pearl px-6 py-6 text-ink shadow-xl sm:px-10 sm:py-6 lg:px-16 lg:py-7">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-gold/20 sm:h-96 sm:w-96" />
          <div className="absolute -bottom-28 right-24 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark sm:text-sm">
                Aarna Infra Developers
              </p>
              <h2 className="font-serif mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-5xl">
                Interested in Our Projects?
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-body sm:text-lg">
                Contact our team for project details, availability, pricing and
                site visits.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href="tel:+919959354255"
                className="btn-royal-primary rounded-full px-7"
              >
                Call Our Team
              </a>
              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-outline rounded-full px-7"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PROPERTY CATEGORIES */}
      <nav
        aria-label="Property categories"
        className="px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 rounded-2xl border border-gold/35 bg-pearl p-5 shadow-sm sm:p-6">
          <Link
            href="/openplots"
            className="rounded-full bg-maroon px-5 py-2.5 text-sm font-bold text-pearl"
          >
            Open Plots
          </Link>
          <Link
            href="/apartments"
            className="rounded-full border border-gold/40 bg-ivory px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-maroon hover:text-maroon"
          >
            Apartments
          </Link>
          <Link
            href="/farmlands"
            className="rounded-full border border-gold/40 bg-ivory px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-maroon hover:text-maroon"
          >
            Farm Lands
          </Link>
          <Link
            href="/villas-houses"
            className="rounded-full border border-gold/40 bg-ivory px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-maroon hover:text-maroon"
          >
            Villas &amp; Houses
          </Link>
        </div>
      </nav>
    </div>
  );
}
