import type { Metadata } from "next";
import Link from "next/link";

const siteUrl = "https://aarnainfradevelopers.com";

export const metadata: Metadata = {
  title: "Thank You | Aarna Infra Developers",
  description:
    "Thank you for contacting Aarna Infra Developers. Our team will reach out to you shortly to assist with your plot, villa or property enquiry.",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  alternates: { canonical: `${siteUrl}/thank-you` },
  icons: {
    icon: "/assets/img/favicon.png",
    apple: "/assets/img/apple-touch-icon.png",
  },
};

type Props = {
  searchParams: Promise<{ type?: string }>;
};

const MESSAGES = {
  site_visit: {
    eyebrow: "Site Visit Booked",
    heading: "Your Site Visit is Confirmed!",
    subtext:
      "Our team will call you shortly to confirm your preferred date, time and location details. Get ready to explore your future plot in person.",
    icon: "🚗",
  },
  brochure: {
    eyebrow: "Brochure on the Way",
    heading: "Brochure Request Received!",
    subtext:
      "We've received your details. Our team will email the brochure to you shortly. In the meantime, feel free to explore our projects below.",
    icon: "📄",
  },
  enquiry: {
    eyebrow: "Enquiry Received",
    heading: "Thank You for Your Enquiry!",
    subtext:
      "Our team has received your message and will get back to you within a few hours during business hours. We look forward to helping you find your perfect property.",
    icon: "✉",
  },
  default: {
    eyebrow: "Message Received",
    heading: "Thank You for Contacting Aarna Infra!",
    subtext:
      "We've received your details and our team will reach out to you shortly. In the meantime, explore our premium open plots and villa projects below.",
    icon: "✓",
  },
} as const;

const QUICK_LINKS = [
  {
    name: "Magadha",
    location: "Kadthal · Near Future City",
    href: "/projects/Magadha",
    tag: "Open Plots",
  },
  {
    name: "Golden City",
    location: "Sadashivpet · Mumbai Highway",
    href: "/projects/Golden-City",
    tag: "Villa Plots",
  },
  {
    name: "Golden Terra",
    location: "Shadnagar · NH-44 Highway",
    href: "/projects/Golden-Terra",
    tag: "HMDA & RERA",
  },
  {
    name: "Green Meadows",
    location: "Balanagar · Near RRR",
    href: "/projects/Green-Meadows",
    tag: "MUDA & RERA",
  },
] as const;

export default async function ThankYouPage({ searchParams }: Props) {
  const { type } = await searchParams;
  const key = (
    type && type in MESSAGES ? type : "default"
  ) as keyof typeof MESSAGES;
  const msg = MESSAGES[key];

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "Aarna Infra Developers",
    url: siteUrl,
    logo: `${siteUrl}/assets/img/Logo.jpg`,
    telephone: "+91-9959354255",
  };

  return (
    <div id="top" className="relative min-h-screen overflow-hidden bg-ivory text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-24 top-10 h-64 w-64 rounded-full border border-gold/25 sm:h-96 sm:w-96" />
        <div className="absolute -left-20 bottom-10 h-56 w-56 rounded-full bg-gold-soft/60 blur-3xl" />
      </div>

      {/* HERO / CONFIRMATION */}
      <section className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-3xl flex-col items-center justify-center px-5 py-16 text-center sm:px-8 sm:py-20">
        <div className="relative mb-8">
          <div className="absolute inset-0 -z-10 scale-125 rounded-full bg-gold/25 blur-2xl" />
          <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-gold/50 bg-maroon text-4xl text-pearl shadow-2xl sm:h-28 sm:w-28">
            <span aria-hidden>{msg.icon}</span>
          </div>
          <span className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full border-4 border-ivory bg-gold text-base font-bold text-maroon-deep">
            ✓
          </span>
        </div>

        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-maroon sm:text-sm">
          {msg.eyebrow}
        </p>

        <h1 className="font-serif max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-ink sm:text-5xl md:text-6xl">
          {msg.heading.split("!")[0]}
          <span className="text-maroon">!</span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-8 text-body sm:text-lg">
          {msg.subtext}
        </p>

        <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href="tel:+919959354255" className="btn-royal-primary px-8">
            ☎ Call Our Team
          </a>
          <a
            href="https://wa.me/919959354255"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-royal-outline px-8"
          >
            Chat on WhatsApp
          </a>
        </div>

        <div className="mt-10 flex w-full max-w-md items-center gap-4">
          <div className="h-px flex-1 bg-gold/30" />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
            What Happens Next
          </span>
          <div className="h-px flex-1 bg-gold/30" />
        </div>

        <ol className="mt-6 grid w-full max-w-2xl gap-3 text-left sm:grid-cols-3">
          {[
            {
              step: "01",
              title: "We review your request",
              text: "Our team reviews your details within minutes.",
            },
            {
              step: "02",
              title: "We call you back",
              text: "A property expert will call you to discuss requirements.",
            },
            {
              step: "03",
              title: "You visit the project",
              text: "We arrange a personalised site visit at your convenience.",
            },
          ].map((s) => (
            <li
              key={s.step}
              className="rounded-2xl border border-gold/30 bg-pearl p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-maroon/35 hover:shadow-md"
            >
              <p className="text-xs font-bold tracking-widest text-gold-dark tabular-nums">
                STEP {s.step}
              </p>
              <p className="font-serif mt-2 text-sm font-bold text-maroon">
                {s.title}
              </p>
              <p className="mt-1 text-xs leading-5 text-body">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* EXPLORE PROJECTS */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-maroon sm:text-sm">
              Explore
            </p>
            <h2 className="font-serif mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              While You Wait — Browse Our Premium Projects
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-body sm:text-base">
              Take a look at our open plots and villa projects across Hyderabad
              and its fast-growing suburbs.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_LINKS.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="royal-card group p-6"
              >
                <span className="inline-block rounded-full border border-gold/40 bg-gold-soft px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-maroon">
                  {p.tag}
                </span>
                <h3 className="font-serif mt-4 text-xl font-bold text-ink group-hover:text-maroon">
                  {p.name}
                </h3>
                <p className="mt-2 text-xs leading-5 text-muted">
                  {p.location}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-maroon transition group-hover:gap-2">
                  View project →
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link href="/projects" className="btn-royal-outline">
              View All Projects
            </Link>
            <Link href="/" className="btn-royal-primary">
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
