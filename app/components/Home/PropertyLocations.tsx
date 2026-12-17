import Link from "next/link";
import { Lora } from "next/font/google";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const locations = [
  {
    number: "01",
    name: "Shadnagar – Bangalore Highway",
    keyword: "Open Plots in Shadnagar",
    description:
      "Strategic location on NH-44 Bangalore Highway with excellent connectivity. Growing infrastructure and proximity to Pharma City make this corridor ideal for investment.",
    href: "/projects/Golden-Terra",
    icon: "🏢",
    highlight: "Pharma City Corridor",
  },
  {
    number: "02",
    name: "Kadthal – Srisailam Highway",
    keyword: "Open Plots in Kadthal",
    description:
      "Prime location near Future City on Srisailam Highway. Rapidly developing area with upcoming IT hubs and excellent road connectivity to Hyderabad.",
    href: "/projects/Magadha",
    icon: "🌆",
    highlight: "Future City Proximity",
  },
  {
    number: "03",
    name: "Sadashivpet – Mumbai Highway",
    keyword: "Plots in Sadashivpet",
    description:
      "Located on NH-65 Mumbai Highway with direct access to Outer Ring Road. Peaceful surroundings with growing residential and commercial development.",
    href: "/projects/Golden-City",
    icon: "🏘️",
    highlight: "ORR Connectivity",
  },
  {
    number: "04",
    name: "Balanagar – Bangalore Highway",
    keyword: "Residential Plots Balanagar",
    description:
      "Well-established location with mature infrastructure. Close to industrial areas and excellent transport links make this a stable investment choice.",
    href: "/projects/Green-Meadows",
    icon: "🏗️",
    highlight: "Established Location",
  },
];

export default function PropertyLocations() {
  return (
    <section
      aria-labelledby="property-locations-heading"
      className="overflow-hidden bg-gradient-to-b from-white via-ivory/30 to-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-maroon/15 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-maroon shadow-sm">
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            Prime Corridors
          </span>

          <h2
            id="property-locations-heading"
            className={`${lora.className} mt-6 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl`}
          >
            Explore Properties Across{" "}
            <span className="text-maroon">Hyderabad's Growth Corridors</span>
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-gray-700">
            Strategically located projects on major highways connecting Hyderabad. 
            Compare locations, infrastructure, and investment potential to find your ideal property.
          </p>
        </div>

        {/* Corridor comparison cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {locations.map((location) => (
            <article
              key={location.number}
              className="group relative flex flex-col overflow-hidden rounded-2xl border-2 border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-maroon/30 hover:shadow-xl"
            >
              {/* Highlight badge */}
              <div className="absolute right-4 top-4 z-10">
                <span className="inline-flex rounded-full bg-gold/90 px-3 py-1 text-xs font-semibold text-maroon-dark backdrop-blur-sm">
                  {location.highlight}
                </span>
              </div>

              {/* Card header with icon */}
              <div className="bg-gradient-to-br from-ivory to-white p-6">
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-3xl shadow-md transition-transform group-hover:scale-110">
                    {location.icon}
                  </div>
                  <span className="text-sm font-bold text-maroon/30">
                    {location.number}
                  </span>
                </div>

                <h3 className={`${lora.className} mt-5 text-xl font-bold leading-snug text-gray-900`}>
                  {location.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-maroon">
                  {location.keyword}
                </p>
              </div>

              {/* Card content */}
              <div className="flex flex-1 flex-col p-6 pt-4">
                <p className="flex-1 text-sm leading-relaxed text-gray-600">
                  {location.description}
                </p>

                <Link
                  href={location.href}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg border-2 border-maroon/20 bg-white px-4 py-3 text-sm font-semibold text-maroon transition-all hover:border-maroon hover:bg-maroon hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
                >
                  View Projects
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>

              {/* Decorative accent */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-maroon to-gold transition-all duration-300 group-hover:w-full" />
            </article>
          ))}
        </div>

        {/* Comparison CTA section */}
        <div className="mt-16 overflow-hidden rounded-2xl border-2 border-maroon/10 bg-gradient-to-br from-white to-ivory/50 p-8 shadow-md lg:p-12">
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h3 className={`${lora.className} text-2xl font-bold text-gray-900 sm:text-3xl`}>
                  Not sure which corridor suits you best?
                </h3>
                <p className="mt-4 leading-relaxed text-gray-700">
                  Our property experts can help you compare locations based on your budget, 
                  investment goals, and lifestyle preferences. Get detailed corridor analysis 
                  including infrastructure development, connectivity, and future growth potential.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-maroon px-6 py-3.5 font-semibold text-white shadow-lg shadow-maroon/25 transition-all hover:-translate-y-0.5 hover:bg-maroon-dark hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
                  >
                    Schedule Expert Consultation
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>

                  <Link
                    href="/projects"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-gold bg-white px-6 py-3.5 font-semibold text-maroon transition-all hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
                  >
                    View All Projects
                  </Link>
                </div>
              </div>

              {/* Quick facts */}
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-white p-5 shadow-sm">
                  <div className="text-3xl font-bold text-maroon">4+</div>
                  <div className="mt-1 text-sm font-medium text-gray-600">Growth Corridors</div>
                </div>
                <div className="rounded-xl bg-white p-5 shadow-sm">
                  <div className="text-3xl font-bold text-maroon">15+</div>
                  <div className="mt-1 text-sm font-medium text-gray-600">Active Projects</div>
                </div>
                <div className="rounded-xl bg-white p-5 shadow-sm">
                  <div className="text-3xl font-bold text-maroon">100%</div>
                  <div className="mt-1 text-sm font-medium text-gray-600">RERA Approved</div>
                </div>
                <div className="rounded-xl bg-white p-5 shadow-sm">
                  <div className="text-3xl font-bold text-maroon">5000+</div>
                  <div className="mt-1 text-sm font-medium text-gray-600">Happy Customers</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SEO-rich content */}
        <div className="mt-10 text-center">
          <p className="mx-auto max-w-4xl text-sm leading-relaxed text-gray-600">
            <strong className="font-semibold text-gray-900">About Hyderabad Real Estate:</strong>{" "}
            Aarna Infra Developers specializes in open plots and residential properties across Hyderabad's major growth corridors. 
            Whether you're looking for open plots in Shadnagar on the Bangalore Highway, residential land in Kadthal near Future City, 
            or investment opportunities in Sadashivpet on the Mumbai Highway, we provide comprehensive property information, 
            site visit arrangements, and expert guidance on RERA compliance, title verification, and documentation.
          </p>
        </div>
      </div>
    </section>
  );
}