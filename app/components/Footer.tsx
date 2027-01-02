import Link from "next/link";
import Image from "next/image";

const propertyLinks = [
  { label: "Open plots", href: "/openplots" },
  { label: "Villas & houses", href: "/villas-houses" },
  { label: "Apartments", href: "/apartments" },
  { label: "Farm lands", href: "/farmlands" },
  { label: "All projects", href: "/projects" },
];

const companyLinks = [
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Channel partners", href: "/channel-partner" },
  { label: "Careers", href: "/career" },
  { label: "Insights", href: "/blogs" },
];

const propertyCategoryColumns = [
  {
    title: "Open Plots & Approvals",
    links: [
      { label: "HMDA Plots for Sale", href: "/openplots" },
      { label: "HMDA Plots for Sale in Hyderabad", href: "/openplots#projects" },
      { label: "RERA Approved Plots for Sale", href: "/projects?category=open-plots#projects" },
      { label: "DTCP Approved Plots for Sale", href: "/open-plots-in-kadthal" },
      { label: "Government Approved Plots for Sale", href: "/hmda-master-plan" },
      { label: "GHMC Plots for Sale", href: "/projects#projects" },
      { label: "Residential Plots for Sale", href: "/open-plots-in-shadnagar" },
      { label: "Plots Near Regional Ring Road", href: "/plots-on-bangalore-highway" },
      { label: "Plots for Sale Near RRR", href: "/open-plots-in-balanagar" },
    ],
  },
  {
    title: "Villas & Regions",
    links: [
      { label: "Villa for Sale", href: "/villas-houses" },
      { label: "Villa for Sale in Hyderabad", href: "/villas-houses#villa-projects" },
      { label: "Villa Plots for Sale", href: "/open-plots-in-sadashivpet" },
      { label: "Villas in Bonguluru · ORR Exit", href: "/projects/SLN-Sundaram-Palm-Villas" },
      { label: "Sky Villas in Kokapet", href: "/sky-villas-in-kokapet" },
      { label: "Villas in Tellapur & Mokila", href: "/villas-houses#villa-locations" },
      { label: "Shamshabad Airport Villa Region", href: "/plots-on-bangalore-highway" },
    ],
  },
  {
    title: "Farm Lands & Regions",
    links: [
      { label: "Farmland for Sale", href: "/farmlands" },
      { label: "Agriculture Land for Sale", href: "/farmlands#farm-projects" },
      { label: "Balanagar & Kallepally Farmlands", href: "/projects/Golden-Farm" },
      { label: "Nednur & Pharma City Farmlands", href: "/projects/Oxy-Flora" },
      { label: "Srisailam Highway Region", href: "/plots-on-srisailam-highway" },
      { label: "Bangalore Highway (NH-44) Region", href: "/plots-on-bangalore-highway" },
      { label: "Shadnagar & RRR Farmland Belt", href: "/farmlands#farm-locations" },
    ],
  },
  {
    title: "Apartments & Flats",
    links: [
      { label: "Apartment for Sale", href: "/apartments" },
      { label: "Apartment for Sale in Hyderabad", href: "/apartments#apartment-projects" },
      { label: "Flat for Sale", href: "/projects?category=apartments#projects" },
      { label: "Flat for Sale in Hyderabad", href: "/projects/Prestige-Spring-Heights" },
      { label: "Flat for Sale Near ORR", href: "/projects/The-Prestige-City" },
      { label: "Apartment for Sale in Kokapet", href: "/sky-villas-in-kokapet" },
      { label: "Flat for Sale in Kokapet", href: "/projects/Myscape-Songs-Of-The-Sun" },
    ],
  },
  {
    title: "Commercial Properties",
    links: [
      { label: "Commercial Property for Sale", href: "/projects" },
      { label: "Commercial Land for Sale", href: "/projects/Golden-Terra" },
      { label: "Commercial Land in Hyderabad", href: "/openplots" },
      { label: "Commercial Building for Sale", href: "/contact" },
    ],
  },
];

const corridorLinks = [
  { label: "Shadnagar", href: "/open-plots-in-shadnagar" },
  { label: "Kadthal", href: "/open-plots-in-kadthal" },
  { label: "Future City", href: "/plots-near-future-city-hyderabad" },
  { label: "Sadashivpet", href: "/open-plots-in-sadashivpet" },
  { label: "Balanagar", href: "/open-plots-in-balanagar" },
  { label: "Kokapet", href: "/sky-villas-in-kokapet" },
  { label: "NH-44 Bangalore Hwy", href: "/plots-on-bangalore-highway" },
  { label: "NH-765 Srisailam Hwy", href: "/plots-on-srisailam-highway" },
  { label: "NH-65 Mumbai Hwy", href: "/plots-on-mumbai-highway" },
  { label: "HMDA Master Plan 2031", href: "/hmda-master-plan" },
];

export default function Footer() {
  return (
    <footer className="bg-ivory py-6">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-20">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.05fr_.75fr_.75fr_1.45fr] lg:gap-7">
          {/* Brand */}
          <div>
            <Link
              href="/"
              aria-label="Aarna Infra Developers home"
              className="inline-flex items-center gap-3"
            >
              <Image
                src="/img/Logo.jpg"
                alt="Aarna Infra Developers logo"
                width={54}
                height={54}
                unoptimized
                className="h-[54px] w-[54px] shrink-0 rounded-xl object-cover shadow-sm"
              />
              <span className="flex flex-col items-center text-center leading-none">
                <strong className="font-sans block text-base font-extrabold uppercase tracking-[0.1em] text-ink">
                  Aarna Infra
                </strong>
                <span className="mt-1 flex items-center justify-center gap-1.5">
                  <span aria-hidden="true" className="h-px w-3 bg-bronze/70" />
                  <small className="font-sans text-[9px] font-bold uppercase tracking-[0.24em] text-maroon">
                    Developers
                  </small>
                  <span aria-hidden="true" className="h-px w-3 bg-bronze/70" />
                </span>
                <span className="mt-1.5 block whitespace-nowrap text-[10.5px] font-extrabold tracking-[0.02em] text-[#14532d]">
                  Building Dreams. Delivering Excellence.
                </span>
              </span>
            </Link>
          </div>

          {/* Properties */}
          <div>
            <h3 className="font-sans text-[13px] font-bold tracking-0 uppercase text-muted mb-3">
              Properties
            </h3>
            <nav className="grid gap-2 text-[13px] text-muted" aria-label="Property links">
              {propertyLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:text-maroon transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-sans text-[13px] font-bold tracking-0 uppercase text-muted mb-3">
              Company
            </h3>
            <nav className="grid gap-2 text-[13px] text-muted" aria-label="Company links">
              {companyLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:text-maroon transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Address */}
          <div>
            <h3 className="font-sans text-[13px] font-bold tracking-[0.06em] uppercase text-ink mb-3.5">
              Address
            </h3>
            <div className="grid gap-3 text-[13px] leading-snug text-muted">
              <div className="flex items-start gap-2.5">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-olive" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
                  <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
                  <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
                  <path d="M10 6h4" />
                  <path d="M10 10h4" />
                  <path d="M10 14h4" />
                  <path d="M10 18h4" />
                </svg>
                <div>
                  <div className="font-bold uppercase tracking-wide text-ink">
                    AARNA INFRA DEVELOPERS
                  </div>
                  <div className="mt-0.5 text-[12.5px] text-muted">
                    Building Dreams. Delivering Excellence.
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <svg className="h-4 w-4 shrink-0 text-olive" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <div className="flex flex-wrap items-center gap-x-1.5">
                  <a href="tel:+919959354255" className="hover:text-maroon transition-colors">
                    099593 54255
                  </a>
                  <span>,</span>
                  <a href="tel:+917337317289" className="hover:text-maroon transition-colors">
                    +91 73373 17289
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <svg className="h-4 w-4 shrink-0 text-olive" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <a
                  href="mailto:info@aarnainfradevelopers.com"
                  className="break-all hover:text-maroon transition-colors"
                >
                  info@aarnainfradevelopers.com
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-olive" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <div>
                  <div className="font-semibold text-ink">Office Address</div>
                  <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted">
                    #101, Road No: 10, Jaya Kesav Avenue,
                    <br />
                    Kakatiya Hills, Madhapur, Hyderabad, Telangana 500081.
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=101+Road+No.+10+Jaya+Kesav+Avenue+Kakatiya+Hills+Madhapur+Hyderabad+Telangana+500081"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-[12.5px] font-bold text-olive hover:text-maroon transition-colors"
                  >
                    Get Directions ↗
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-olive" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                  <line x1="16" x2="16" y1="2" y2="6" />
                  <line x1="8" x2="8" y1="2" y2="6" />
                  <line x1="3" x2="21" y1="10" y2="10" />
                </svg>
                <div>
                  <div className="font-semibold text-ink">Book Consultation</div>
                  <div className="mt-0.5 text-[12.5px] text-muted">
                    Mon – Sat: 9:00 AM – 9:00 PM IST
                  </div>
                  <div className="mt-0.5 text-[12.5px] text-muted">
                    Sunday: 9:00 AM – 6:00 PM IST
                  </div>
                </div>
              </div>

              <div className="pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-paper px-4 py-2 text-[13px] font-bold text-olive shadow-xs hover:border-olive hover:bg-sage/40 hover:text-olive-dark transition-colors"
                >
                  Contact Our Team ↗
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Properties by Category & Regions */}
        <div
          className="mt-6 rounded-2xl border border-line bg-paper p-5 sm:p-6"
          role="region"
          aria-label="Properties for sale by category in Hyderabad"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-bronze">
              Curated Portfolio · Hyderabad &amp; Growth Corridors
            </span>
            <Link
              href="/projects"
              className="text-[12px] font-bold text-olive transition-colors hover:text-maroon"
            >
              View All Projects ↗
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-[1.18fr_1.1fr_1.15fr_1fr_1fr] lg:gap-5">
            {propertyCategoryColumns.map((col) => (
              <div key={col.title}>
                <h3 className="font-sans text-[13.5px] font-bold tracking-tight text-[#14532d] pb-2 mb-2.5 border-b border-bronze/35">
                  {col.title}
                </h3>
                <nav aria-label={col.title}>
                  <ul className="space-y-1.5">
                    {col.links.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="text-[13px] leading-snug text-ink/80 hover:text-maroon transition-colors"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2 border-t border-line pt-4">
            <span className="mr-1 text-[11px] font-bold uppercase tracking-[0.14em] text-olive">
              Corridors:
            </span>
            {corridorLinks.map((corridor) => (
              <Link
                key={corridor.label}
                href={corridor.href}
                className="rounded-full border border-line bg-ivory px-3 py-1 text-[11.5px] font-semibold text-ink/85 transition-colors hover:border-olive hover:bg-sage/60 hover:text-olive-dark"
              >
                {corridor.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Buyer Guidelines */}
        <div
          className="mt-5 rounded-xl border border-line bg-paper px-4 py-3 text-[12px] leading-relaxed text-muted"
          role="region"
          aria-label="Property buying guidelines"
        >
          <p className="font-bold uppercase tracking-[0.12em] text-[#14532d]">
            Property Buying Guidelines
          </p>
          <p className="mt-1">
            Before booking any open plot, villa, apartment, or farmland, review
            the{" "}
            <Link
              href="/blogs/documents-to-check-before-buying-a-plot"
              className="font-semibold text-olive underline underline-offset-2 hover:text-maroon"
            >
              document verification checklist
            </Link>
            , confirm{" "}
            <Link
              href="/blogs/how-to-verify-telangana-rera-registration"
              className="font-semibold text-olive underline underline-offset-2 hover:text-maroon"
            >
              official registration and layout approvals
            </Link>
            , inspect land-use zoning via the{" "}
            <Link
              href="/hmda-master-plan"
              className="font-semibold text-olive underline underline-offset-2 hover:text-maroon"
            >
              HMDA Master Plan directory
            </Link>
            , and obtain independent legal verification of title deeds,
            link documents, and Encumbrance Certificate prior to registration.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line py-3 text-[11px] text-muted">
          <span>© Aarna Infra Developers. All rights reserved.</span>
          <nav className="flex flex-wrap gap-2" aria-label="Legal links">
            <Link
              href="/privacy-policy"
              className="hover:text-maroon transition-colors"
            >
              Privacy policy
            </Link>
            <span>&nbsp;·&nbsp;</span>
            <Link
              href="/terms-of-service"
              className="hover:text-maroon transition-colors"
            >
              Terms of service
            </Link>
            <span>&nbsp;·&nbsp;</span>
            <a
              href="/sitemap.xml"
              className="hover:text-maroon transition-colors"
            >
              Sitemap
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
