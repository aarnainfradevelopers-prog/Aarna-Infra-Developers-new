import Link from "next/link";
import { Lora } from "next/font/google";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const benefits = [
  {
    number: "01",
    icon: "🎯",
    title: "Strategic Locations",
    description:
      "Prime properties on major growth corridors with excellent connectivity and infrastructure development potential.",
  },
  {
    number: "02",
    icon: "🏆",
    title: "Expert Guidance",
    description:
      "Professional property advisors help you evaluate options, understand market trends, and make informed investment decisions.",
  },
  {
    number: "03",
    icon: "✓",
    title: "Complete Documentation",
    description:
      "Comprehensive support with RERA compliance, title verification, approvals, and all legal documentation for peace of mind.",
  },
  {
    number: "04",
    icon: "🤝",
    title: "Transparent Process",
    description:
      "Clear communication, honest pricing, no hidden costs. We believe in building long-term relationships based on trust.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      {/* Decorative background - Sage accents */}
      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-sage-soft blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-32 bottom-20 h-80 w-80 rounded-full bg-sage/20 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left content */}
          <div>
            <span className="badge-nature inline-flex items-center gap-2 animate-gentle-float">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-white" />
              Why Choose Aarna
            </span>

            <h2 className={`${lora.className} mt-6 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl`}>
              Your Trusted Partner in{" "}
              <span className="text-sage-dark">Hyderabad Real Estate</span>
            </h2>
            
            <div className="sage-accent-line mt-4"></div>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-700">
              With years of experience in Hyderabad's real estate market, we specialize in 
              connecting buyers with premium properties. Our commitment to transparency, 
              quality, and customer satisfaction sets us apart.
            </p>
            
            {/* Quick Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="stat-card">
                <div className="stat-number text-sage-dark">15+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-card">
                <div className="stat-number text-sage-dark">5000+</div>
                <div className="stat-label">Happy Families</div>
              </div>
              <div className="stat-card">
                <div className="stat-number text-sage-dark">100%</div>
                <div className="stat-label">RERA Approved</div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-maroon px-6 py-3.5 font-semibold text-white shadow-lg shadow-maroon/25 transition-all hover:-translate-y-0.5 hover:bg-maroon-dark hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
              >
                About Our Company
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-gold bg-white px-6 py-3.5 font-semibold text-maroon transition-all hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
              >
                Schedule Site Visit
              </Link>
            </div>

            {/* Trust badge */}
            <div className="mt-10 flex items-start gap-4 rounded-xl border-2 border-gold/30 bg-gradient-to-br from-ivory to-white p-5 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gold/20 text-2xl">
                🏅
              </div>
              <div>
                <h3 className={`${lora.className} font-bold text-gray-900`}>
                  RERA Registered Projects
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">
                  All our projects comply with RERA regulations. We provide complete 
                  documentation and legal verification for every property.
                </p>
              </div>
            </div>
          </div>

          {/* Right benefits grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <article
                key={benefit.number}
                className="group relative overflow-hidden rounded-2xl border-2 border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-maroon/30 hover:shadow-xl"
              >
                {/* Number badge */}
                <div className="absolute right-4 top-4 text-xs font-bold text-maroon/20">
                  {benefit.number}
                </div>

                {/* Icon */}
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-ivory to-gold/20 text-3xl transition-transform group-hover:scale-110">
                  {benefit.icon}
                </div>

                {/* Content */}
                <h3 className={`${lora.className} mt-5 text-lg font-bold leading-snug text-gray-900`}>
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {benefit.description}
                </p>

                {/* Accent bar */}
                <div className="mt-5 h-1 w-12 rounded-full bg-gradient-to-r from-maroon to-gold transition-all duration-300 group-hover:w-20" />
              </article>
            ))}
          </div>
        </div>

        {/* Bottom CTA banner */}
        <div className="mt-16 overflow-hidden rounded-2xl bg-gradient-to-r from-maroon to-maroon-dark p-8 shadow-xl sm:p-10 lg:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-gold backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                Get Started Today
              </div>
              <h3 className={`${lora.className} mt-4 text-3xl font-bold text-white sm:text-4xl`}>
                Ready to find your dream property?
              </h3>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/90">
                Our property experts are ready to guide you through every step. From location 
                selection to documentation, we ensure a smooth and transparent process.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-gold px-8 py-4 font-bold text-maroon-dark shadow-lg shadow-black/20 transition-all hover:-translate-y-1 hover:bg-gold-light hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-maroon"
            >
              Contact Our Team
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