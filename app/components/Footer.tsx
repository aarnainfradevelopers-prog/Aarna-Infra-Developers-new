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

const contactLinks = [
  { label: "Contact Advisory Desk", href: "/contact" },
  { label: "info@aarnainfradevelopers.com", href: "mailto:info@aarnainfradevelopers.com" },
  { label: "Madhapur, Hyderabad · Telangana", href: "/contact" },
];

const seoSearchColumns = [
  {
    title: "Popular Open Plot Searches",
    links: [
      { label: "Open Plots for Sale in Shadnagar", href: "/projects/Golden-Terra" },
      { label: "Open Plots for Sale in Kadthal", href: "/projects/Magadha" },
      { label: "Open Plots for Sale in Kothur", href: "/hmda-master-plan" },
      { label: "Open Plots for Sale in Sadashivpet", href: "/projects/Golden-City" },
      { label: "Open Plots for Sale in Maheshwaram", href: "/hmda-master-plan" },
      { label: "Open Plots for Sale in Yacharam", href: "/hmda-master-plan" },
      { label: "Open Plots for Sale in Shamshabad", href: "/hmda-master-plan" },
      { label: "Open Plots for Sale in Kollur", href: "/openplots" },
      { label: "Open Plots for Sale in Shankarpally", href: "/hmda-master-plan" },
    ],
  },
  {
    title: "Villas & Farm Lands",
    links: [
      { label: "4 BHK Sky Villas in Kokapet", href: "/projects/fortune-sonthalia-sky-villas" },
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
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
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

          {/* Contact */}
          <div>
            <h3 className="font-sans text-[13px] font-bold tracking-0 uppercase text-muted mb-3">
              Contact
            </h3>
            <nav className="grid gap-2 text-[13px] text-muted" aria-label="Contact links">
              {contactLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="hover:text-maroon transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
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
