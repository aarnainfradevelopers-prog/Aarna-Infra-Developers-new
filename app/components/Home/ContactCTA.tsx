import Link from "next/link";
import { Lora } from "next/font/google";
import { Phone, Mail, MapPin, Calendar } from "lucide-react";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function ContactCTA() {
  return (
    <section className="bg-gradient-to-b from-white to-ivory/50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-maroon via-maroon-dark to-maroon px-8 py-12 shadow-2xl sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          {/* Decorative elements */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full border-[40px] border-gold/10" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Main Content */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/10 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-gold backdrop-blur-sm">
                <Calendar className="h-4 w-4" />
                Start Your Journey Today
              </span>

              <h2 className={`${lora.className} mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl`}>
                Ready to Invest in{" "}
                <span className="text-gold">Your Future?</span>
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">
                Whether you're looking for open plots, luxury villas, or farmland, 
                our expert team is here to guide you every step of the way. Schedule 
                a site visit and discover your perfect property today.
              </p>

              {/* Quick contact info */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold">
                    <Phone className="h-5 w-5 text-maroon-dark" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gold">Call Us</div>
                    <div className="text-sm font-bold text-white">+91 XXX XXX XXXX</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold">
                    <Mail className="h-5 w-5 text-maroon-dark" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gold">Email Us</div>
                    <div className="text-sm font-bold text-white">info@aarna.com</div>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-8 py-4 font-bold text-maroon-dark shadow-lg shadow-black/20 transition-all hover:-translate-y-1 hover:bg-gold-light hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-maroon"
                >
                  Schedule Site Visit
                  <Calendar className="h-5 w-5" />
                </Link>

                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white/30 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-maroon"
                >
                  View All Projects
                  <MapPin className="h-5 w-5" />
                </Link>
              </div>
            </div>

            {/* Info Card */}
            <div className="rounded-2xl border-2 border-gold/30 bg-white p-8 shadow-2xl">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-maroon to-maroon-dark text-3xl">
                🏠
              </div>

              <h3 className={`${lora.className} mt-6 text-2xl font-bold text-gray-900`}>
                Let's Find Your Perfect Property
              </h3>

              <p className="mt-4 leading-relaxed text-gray-700">
                Our experienced team will help you explore options, understand market 
                trends, and make confident investment decisions.
              </p>

              <div className="my-6 h-px bg-gray-200" />

              {/* Features list */}
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-maroon">
                    <span className="text-xs">✓</span>
                  </div>
                  <span className="text-sm text-gray-700">Free site visit with expert guidance</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-maroon">
                    <span className="text-xs">✓</span>
                  </div>
                  <span className="text-sm text-gray-700">Complete RERA documentation support</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-maroon">
                    <span className="text-xs">✓</span>
                  </div>
                  <span className="text-sm text-gray-700">Transparent pricing & no hidden costs</span>
                </li>
              </ul>

              <Link
                href="/contact"
                className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-maroon px-6 py-3 font-semibold text-white transition-all hover:bg-maroon-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
              >
                Get Started Now
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}