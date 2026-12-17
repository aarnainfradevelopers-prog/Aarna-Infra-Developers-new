import Link from "next/link";
import { Lora } from "next/font/google";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const services = [
  {
    number: "01",
    icon: "🏞️",
    title: "Open Plots",
    description:
      "DTCP and RERA approved residential plots with clear titles. Perfect for building your dream home with complete documentation support.",
    href: "/openplots",
    popular: true,
  },
  {
    number: "02",
    icon: "🌾",
    title: "Farm Lands",
    description:
      "Agricultural land opportunities for investment or cultivation. Verified land classification and proper access roads.",
    href: "/farmlands",
    popular: false,
  },
  {
    number: "03",
    icon: "🏡",
    title: "Villas & Houses",
    description:
      "Premium villas and independent houses in gated communities. Modern amenities with excellent connectivity.",
    href: "/villas-houses",
    popular: true,
  },
  {
    number: "04",
    icon: "🏢",
    title: "Apartments",
    description:
      "Ready-to-move and under-construction apartments. RERA registered projects with transparent pricing.",
    href: "/apartments",
    popular: false,
  },
  {
    number: "05",
    icon: "📋",
    title: "Documentation Assistance",
    description:
      "Complete support with title verification, RERA compliance, and legal documentation for hassle-free transactions.",
    href: "/contact",
    popular: false,
  },
  {
    number: "06",
    icon: "🗺️",
    title: "Site Visits & Consultation",
    description:
      "Arranged site visits with expert guidance. Compare locations, assess infrastructure, and make informed decisions.",
    href: "/contact",
    popular: false,
  },
];

export default function RealEstateServices() {
  return (
    <section className="overflow-hidden bg-gradient-to-b from-white to-ivory/30 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-maroon/15 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-maroon shadow-sm">
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            Our Services
          </span>

          <h2 className={`${lora.className} mt-6 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl`}>
            Comprehensive Real Estate{" "}
            <span className="text-maroon">Solutions</span>
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-gray-700">
            From residential plots to premium villas, we offer diverse property options 
            with complete documentation support and expert guidance at every step.
          </p>
        </div>

        {/* Services grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.number}
              className="group relative flex flex-col overflow-hidden rounded-2xl border-2 border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-maroon/30 hover:shadow-xl"
            >
              {/* Popular badge */}
              {service.popular && (
                <div className="absolute right-4 top-4 z-10">
                  <span className="inline-flex rounded-full bg-gold px-3 py-1 text-xs font-semibold text-maroon-dark">
                    Popular
                  </span>
                </div>
              )}

              {/* Icon and number */}
              <div className="bg-gradient-to-br from-ivory to-white p-6">
                <div className="flex items-start justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white text-4xl shadow-md transition-transform group-hover:scale-110">
                    {service.icon}
                  </div>
                  <span className="text-sm font-bold text-maroon/30">
                    {service.number}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6 pt-4">
                <h3 className={`${lora.className} text-xl font-bold text-gray-900`}>
                  {service.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                  {service.description}
                </p>

                {/* Accent bar */}
                <div className="mt-5 h-1 w-12 rounded-full bg-gradient-to-r from-maroon to-gold transition-all duration-300 group-hover:w-20" />

                <Link
                  href={service.href}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg border-2 border-maroon/20 bg-white px-4 py-3 text-sm font-semibold text-maroon transition-all hover:border-maroon hover:bg-maroon hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
                >
                  Learn More
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col items-center gap-6 rounded-2xl border-2 border-maroon/10 bg-gradient-to-br from-white to-ivory/50 p-8 shadow-md sm:flex-row sm:justify-between sm:gap-8">
            <div className="text-left">
              <h3 className={`${lora.className} text-2xl font-bold text-gray-900`}>
                Need help choosing the right property type?
              </h3>
              <p className="mt-2 text-gray-700">
                Our experts can guide you based on your budget, goals, and preferences.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-maroon px-8 py-4 font-semibold text-white shadow-lg shadow-maroon/25 transition-all hover:-translate-y-0.5 hover:bg-maroon-dark hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
            >
              Consult Our Experts
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}