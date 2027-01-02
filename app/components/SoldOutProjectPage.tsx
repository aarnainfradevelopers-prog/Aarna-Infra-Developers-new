import Link from "next/link";
import { Camera, Layers } from "lucide-react";
import { ProjectJsonLd, CorridorRelatedLinks } from "./ProjectStructuredData";

export type SoldOutProjectGalleryItem = {
  src: string;
  alt: string;
  label: string;
  fit?: "cover" | "contain";
};

export type SoldOutProjectConfig = {
  slug: string;
  name: string;
  category: "Open Plots" | "Apartments";
  parentLabel: string;
  parentHref: string;
  eyebrow: string;
  subtitle: string;
  location: string;
  spec: string;
  image: string;
  alt: string;
  mediaType?: "photo" | "render";
  mediaLabel?: string;
  description: string;
  stats: readonly [string, string][];
  summary: readonly [string, string][];
  overview: string[];
  highlights?: readonly string[];
  gallery?: readonly SoldOutProjectGalleryItem[];
  corridorLinks: { label: string; href: string }[];
};

const siteUrl = "https://aarnainfradevelopers.com";

export default function SoldOutProjectPage({
  project,
}: {
  project: SoldOutProjectConfig;
}) {
  const pageUrl = `${siteUrl}/projects/${project.slug}`;
  const categoryUrl = `${siteUrl}${project.parentHref}`;
  const faqs = [
    {
      q: `Where is ${project.name} located?`,
      a: `${project.name} is located at ${project.location}.`,
    },
    {
      q: `What are the listed specifications for ${project.name}?`,
      a: `${project.name} falls under ${project.category} with specifications listed as ${project.spec}.`,
    },
    {
      q: `Is ${project.name} currently available for purchase?`,
      a: `${project.name} is currently marked Sold Out. Contact Aarna Infra Developers to explore active projects in nearby Hyderabad corridors.`,
    },
  ];

  return (
    <main className="overflow-hidden bg-[#F9F6EF] text-[#292321]">
      <ProjectJsonLd
        name={project.name}
        pageUrl={pageUrl}
        categoryName={project.parentLabel}
        categoryUrl={categoryUrl}
        faqs={faqs}
      />

      {/* HERO */}
      <section className="relative isolate overflow-hidden pt-5 sm:pt-6 lg:pt-8">
        <div className="absolute -right-24 top-10 -z-10 h-64 w-64 rounded-full border border-[#780202]/10 sm:h-96 sm:w-96" />
        <div className="absolute -left-20 bottom-0 -z-10 h-56 w-56 rounded-full bg-[#EFF3EF]/80 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-5 sm:px-8 sm:pb-6 lg:grid-cols-2 lg:gap-10 lg:px-12 lg:pb-8">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex rounded-full border border-[#780202]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#780202] sm:text-sm">
                Aarna Infra Developers
              </span>
              <span className="inline-flex rounded-full bg-maroon px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-pearl shadow-sm">
                Sold Out
              </span>
            </div>

            <p className="mb-3 mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#857A70]">
              {project.eyebrow}
            </p>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">
              {project.name}
              <span className="mt-2 block text-[#780202]">
                {project.subtitle}
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#5D554F] sm:text-lg">
              {project.description}
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/projects#projects"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#780202] px-7 py-3 font-bold text-white transition hover:-translate-y-1 hover:bg-[#5f0202]"
              >
                Explore Available Projects ↗
              </Link>

              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#780202]/35 bg-white px-7 py-3 font-bold text-[#780202] transition hover:bg-[#780202] hover:text-white"
              >
                Enquire Similar Options ↗
              </a>
            </div>

            <nav
              aria-label="Breadcrumb"
              className="mt-9 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#857A70]"
            >
              <Link href="/" className="hover:text-[#780202]">
                Home
              </Link>
              <span>/</span>
              <Link href="/projects" className="hover:text-[#780202]">
                Projects
              </Link>
              <span>/</span>
              <Link href={project.parentHref} className="hover:text-[#780202]">
                {project.parentLabel}
              </Link>
              <span>/</span>
              <span className="text-[#780202]">{project.name}</span>
            </nav>
          </div>

          <div className="relative">
            <div className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-3xl border-l-4 border-t-4 border-[#B59054] sm:-left-5 sm:-top-5 sm:h-32 sm:w-32" />

            <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl">
              <img
                src={project.image}
                alt={`${project.alt} (${project.mediaLabel ?? "Architectural Render"})`}
                fetchPriority="high"
                className="h-[300px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[430px] lg:h-[500px]"
              />

              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#292321]/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                {project.mediaType === "photo" ? (
                  <Camera aria-hidden="true" className="h-3.5 w-3.5 text-emerald-300" />
                ) : (
                  <Layers aria-hidden="true" className="h-3.5 w-3.5 text-[#E6C98A]" />
                )}
                {project.mediaLabel ?? "Architectural Render"}
              </span>

              <span className="absolute right-4 top-4 rounded-full bg-maroon px-4 py-1.5 text-xs font-extrabold tracking-widest text-pearl shadow-lg">
                SOLD OUT
              </span>

              <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/20 bg-black/65 p-5 text-white backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E6C98A]">
                  Portfolio Archive · Sold Out
                </p>
                <p className="mt-2 text-xl font-bold sm:text-2xl">
                  {project.name}
                </p>
                <p className="mt-1 text-sm text-white/85">
                  {project.location} · {project.spec}
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-2 -z-10 h-28 w-28 rounded-2xl bg-[#B59054] sm:-bottom-7 sm:-right-5 sm:h-40 sm:w-40" />
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-[#780202] via-[#B59054] to-[#780202]" />
      </section>

      {/* PROJECT STATS */}
      <section className="mx-auto max-w-7xl px-5 pt-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-xl md:grid-cols-4">
          {project.stats.map(([value, label], index) => (
            <div
              key={label}
              className={`px-4 py-6 text-center transition hover:bg-[#B59054]/20 sm:px-6 sm:py-6 ${
                index !== 0 ? "border-l border-black/10" : ""
              }`}
            >
              <p className="text-xl font-black text-[#780202] sm:text-2xl">
                {value}
              </p>
              <p className="mt-2 text-xs text-[#5D554F] sm:text-sm">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OVERVIEW & QUICK SUMMARY */}
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-6 sm:px-8 sm:py-8 lg:grid-cols-2 lg:items-start lg:gap-10 lg:px-12">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E6E3B]">
            Project Overview
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#292321] sm:text-4xl">
            {project.name} at a Glance
          </h2>

          <div className="mt-6 space-y-4 leading-8 text-[#5D554F]">
            {project.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-[#780202]/20 bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-[#780202]">
              Looking for active availability in this corridor?
            </p>
            <p className="mt-1.5 text-sm leading-6 text-[#5D554F]">
              {project.name} is currently marked Sold Out. Reach out to our
              advisory desk to compare currently open projects in the same or
              nearby Hyderabad corridors.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-[#780202] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#5f0202]"
              >
                Request Similar Options ↗
              </Link>
              <a
                href="tel:+919959354255"
                className="rounded-full border border-[#780202]/35 px-5 py-2.5 text-xs font-bold text-[#780202] transition hover:bg-[#780202] hover:text-white"
              >
                Call +91 99593 54255
              </a>
            </div>
          </div>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E6E3B]">
            Quick Summary
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#292321] sm:text-4xl">
            Listed Specifications
          </h2>

          <ul className="mt-6 divide-y divide-black/10 rounded-2xl border border-black/10 bg-white shadow-sm">
            {project.summary.map(([label, value]) => (
              <li
                key={label}
                className="flex items-start justify-between gap-4 px-4 py-4 text-sm sm:px-6 sm:text-base"
              >
                <strong className="text-[#5D554F]">{label}</strong>
                <span className="max-w-[60%] text-right font-semibold text-[#292321]">
                  {value}
                </span>
              </li>
            ))}
          </ul>

          {project.highlights && project.highlights.length > 0 && (
            <div className="mt-6 rounded-2xl border border-black/10 bg-white p-5 shadow-sm sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
                Layout Highlights &amp; Amenities
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#CBD8CE] bg-[#EFF3EF] px-3 py-1 text-xs font-semibold text-[#285641]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {project.gallery && project.gallery.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-8 sm:px-8 lg:px-12">
          <div className="mb-5">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E6E3B]">
              Brochure, Layout &amp; Site Photos
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#292321] sm:text-3xl">
              {project.name} Project Visuals
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {project.gallery.map((item) => (
              <figure
                key={item.src}
                className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#f7f4ec]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className={`h-full w-full transition duration-500 hover:scale-105 ${
                      item.fit === "contain" ? "object-contain p-1.5" : "object-cover"
                    }`}
                  />
                </div>
                <figcaption className="border-t border-black/10 px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#5D554F]">
                  {item.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <CorridorRelatedLinks links={project.corridorLinks} />
    </main>
  );
}
