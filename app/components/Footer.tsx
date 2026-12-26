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

const seoSearchColumns = [
  {
    title: "Corridors & Master Plan Zones",
    links: [
      { label: "Open Plots for Sale in Shadnagar", href: "/open-plots-in-shadnagar" },
      { label: "Open Plots for Sale in Kadthal", href: "/open-plots-in-kadthal" },
      { label: "Open Plots Near Future City", href: "/plots-near-future-city-hyderabad" },
      { label: "Open Plots for Sale in Sadashivpet", href: "/open-plots-in-sadashivpet" },
      { label: "Open Plots on Bangalore Highway", href: "/plots-on-bangalore-highway" },
      { label: "Open Plots on Srisailam Highway", href: "/plots-on-srisailam-highway" },
      { label: "Open Plots on Mumbai Highway", href: "/plots-on-mumbai-highway" },
      { label: "Open Plots in Hyderabad", href: "/openplots" },
      { label: "HMDA Master Plan – Kothur Zone", href: "/hmda-master-plan" },
      { label: "HMDA Master Plan – Maheshwaram Zone", href: "/hmda-master-plan" },
      { label: "HMDA Master Plan – Shamshabad Zone", href: "/hmda-master-plan" },
      { label: "HMDA Master Plan – Shankarpally & Yacharam", href: "/hmda-master-plan" },
    ],
  },
  {
    title: "Villas & Farm Lands",
    links: [
      { label: "4 BHK Sky Villas in Kokapet", href: "/sky-villas-in-kokapet" },
      { label: "Palm Villas in Bonguluru", href: "/projects/SLN-Sundaram-Palm-Villas" },
      { label: "Gated Community Villas in Hyderabad", href: "/villas-houses" },
      { label: "Managed Farmlands in Balanagar", href: "/projects/Golden-Farm" },
      { label: "Farmlands Near Pharma City", href: "/projects/Oxy-Flora" },
      { label: "Agricultural Lands in Hyderabad", href: "/farmlands" },
      { label: "Open Plots Near Future City", href: "/projects/srinivasam-open-plots-kadthal" },
      { label: "Open Plots in Balanagar", href: "/projects/Green-Meadows" },
    ],
  },
  {
    title: "Apartments & Approved Projects",
    links: [
      { label: "Apartments Near Financial District", href: "/projects/Myscape-Songs-Of-The-Sun" },
      { label: "Luxury Flats in Budvel", href: "/projects/Prestige-Spring-Heights" },
      { label: "The Prestige City Rajendra Nagar", href: "/projects/The-Prestige-City" },
      { label: "2 BHK & 3 BHK Apartments in Hyderabad", href: "/apartments" },
      { label: "HMDA & DTCP Approved Open Plots", href: "/openplots" },
      { label: "RERA Registered Projects", href: "/projects" },
      { label: "HMDA Master Plan 2031 Maps", href: "/hmda-master-plan" },
    ],
  },
  {
    title: "Buying & Approval Guides",
    links: [
      { label: "Open Plots Investment Guide", href: "/blogs/open-plots-investment-guide" },
      { label: "Documents to Check Before Buying a Plot", href: "/blogs/documents-to-check-before-buying-a-plot" },
      { label: "Plots in Shadnagar Buying Guide", href: "/blogs/plots-in-shadnagar-buying-guide" },
      { label: "DTCP & RERA Plot Buyers Guide", href: "/blogs/dtcp-rera-guide-for-plot-buyers" },
      { label: "Plot Loan & Home Loan Guide", href: "/blogs/plot-loan-home-loan-guide-hyderabad" },
      { label: "Book a Site Visit", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ivory py-[54px_20px]">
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
            <div className="grid gap-3 text-[13px] leading-snug text-muted" aria-label="Address and contact details">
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
                    Mon – Sat, 9:00 AM – 7:00 PM IST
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

        {/* Popular SEO Searches */}
        <div
          className="mt-10 border-t border-line pt-8"
          aria-label="Popular real estate searches across Hyderabad"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {seoSearchColumns.map((col) => (
              <div key={col.title}>
                <h3 className="font-sans text-[15px] font-bold text-[#14532d] pb-2.5 mb-3 border-b border-[#bbf7d0]">
                  {col.title}
                </h3>
                <nav aria-label={col.title}>
                  <ul className="space-y-1.5">
                    {col.links.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="text-[13.5px] leading-relaxed text-ink/80 hover:text-[#14532d] transition-colors"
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
        </div>

        {/* Bottom bar */}
        <div className="mt-9 flex flex flex-wrap items-center justify-between gap-3 border-t border-line py-[18px_2px] text-[11px] text-muted">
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
          </nav>
        </div>
      </div>
    </footer>
  );
}
