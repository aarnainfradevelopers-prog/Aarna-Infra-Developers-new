
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";
import Container from "./Container";
import CurrentYear from "./CurrentYear";

const usefulLinks = [
  { label: "Home", href: "/" },
  { label: "About Aarna Infra", href: "/about" },
  { label: "Real Estate Services", href: "/services" },
  { label: "All Projects", href: "/projects" },
  { label: "Open Plots in Hyderabad", href: "/openplots" },
  { label: "Farm Lands", href: "/farmlands" },
  { label: "Apartments", href: "/apartments" },
  { label: "Villas & Houses", href: "/villas-houses" },
  { label: "Contact Us", href: "/contact" },
];

const featuredProjects = [
  { label: "Golden Farm", href: "/projects/Golden-Farm" },
  { label: "Green Meadows", href: "/projects/Green-Meadows" },
  { label: "Golden City", href: "/projects/Golden-City" },
  { label: "Magadha", href: "/projects/Magadha" },
  { label: "Golden Terra", href: "/projects/Golden-Terra" },
  {
    label: "Myscape Songs of The Sun",
    href: "/projects/Myscape-Songs-Of-The-Sun",
  },
];

const locations = [
  { label: "Open Plots in Shadnagar", href: "/open-plots-in-shadnagar" },
  { label: "Open Plots in Kothur", href: "/open-plots-in-kothur" },
  { label: "Open Plots in Kadthal", href: "/open-plots-in-kadthal" },
  {
    label: "Open Plots in Sadashivpet",
    href: "/open-plots-in-sadashivpet",
  },
];

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/aarnainfradevelopers",
    icon: FaFacebookF,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/aarnainfradevelopers/",
    icon: FaInstagram,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@aarnainfradevelopers",
    icon: FaYoutube,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aarnainfra-developers-29ab30200",
    icon: FaLinkedinIn,
  },
];

function FooterLinks({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="text-base font-extrabold tracking-wide text-white sm:text-lg">
        {title}
      </h2>

      <div
        aria-hidden="true"
        className="mb-5 mt-3 h-1 w-12 rounded-full bg-[#FFFF00]"
      />

      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group inline-flex items-start gap-2 text-sm leading-6 text-white/70 transition-colors duration-200 hover:text-[#FFFF00]"
            >
              <FaArrowRight
                aria-hidden="true"
                className="mt-1.5 shrink-0 text-[10px] text-[#FFFF00] transition-transform duration-200 group-hover:translate-x-1"
              />
              <span>{link.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#183323] text-white">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 -z-10 h-80 w-80 rounded-full bg-[#FFFF00]/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-80 w-80 rounded-full bg-[#800000]/25 blur-3xl"
      />

      <Container className="relative py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand and contact information */}
          <div>
            <Link
              href="/"
              aria-label="Aarna Infra Developers homepage"
              className="group inline-flex items-center gap-3"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFFF00] text-2xl font-black text-[#183323] shadow-lg transition-transform duration-300 group-hover:scale-105">
                A
              </span>

              <span>
                <span className="block text-lg font-black tracking-wide text-white">
                  Aarna Infra
                </span>
                <span className="mt-0.5 block text-xs font-bold uppercase tracking-[0.2em] text-[#FFFF00]">
                  Developers
                </span>
              </span>
            </Link>

            <div className="mt-5 h-1 w-14 rounded-full bg-[#FFFF00]" />

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
              Aarna Infra Developers helps property buyers explore
              residential plots, open plots, farm lands, apartments and
              villas around Hyderabad. Connect with our team to learn
              more about available projects, locations and property
              options.
            </p>

            <h2 className="mt-6 text-sm font-extrabold text-white">
              Contact Our Team
            </h2>

            <ul className="mt-4 space-y-4 text-sm">
              <li>
                <a
                  href="tel:+919959354255"
                  className="group inline-flex items-center gap-3 text-white/75 transition hover:text-[#FFFF00]"
                  aria-label="Call Aarna Infra at 9959354255"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#FFFF00] transition group-hover:border-[#FFFF00]/50">
                    <FaPhoneAlt aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs text-white/45">
                      Mobile
                    </span>
                    <span className="mt-1 block font-semibold">
                      +91 99593 54255
                    </span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href="tel:+917337317289"
                  className="group inline-flex items-center gap-3 text-white/75 transition hover:text-[#FFFF00]"
                  aria-label="Call Aarna Infra at 7337317289"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#FFFF00] transition group-hover:border-[#FFFF00]/50">
                    <FaPhoneAlt aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs text-white/45">
                      Phone
                    </span>
                    <span className="mt-1 block font-semibold">
                      +91 73373 17289
                    </span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href="mailto:info@aarnainfradevelopers.com"
                  className="group inline-flex items-center gap-3 break-all text-white/75 transition hover:text-[#FFFF00]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#FFFF00] transition group-hover:border-[#FFFF00]/50">
                    <FaEnvelope aria-hidden="true" />
                  </span>
                  <span className="text-sm">
                    info@aarnainfradevelopers.com
                  </span>
                </a>
              </li>
            </ul>

            {/* Social media */}
            <h2 className="mb-3 mt-7 text-xs font-bold uppercase tracking-[0.16em] text-white/55">
              Follow Us
            </h2>

            <ul className="flex flex-wrap gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow Aarna Infra Developers on ${label}`}
                    title={label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/80 transition duration-300 hover:-translate-y-1 hover:border-[#FFFF00] hover:bg-[#FFFF00] hover:text-[#183323]"
                  >
                    <Icon aria-hidden="true" size={17} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <FooterLinks title="Quick Links" links={usefulLinks} />

          {/* Featured projects */}
          <FooterLinks
            title="Featured Projects"
            links={featuredProjects}
          />

          {/* Locations and enquiry */}
          <div>
            <FooterLinks
              title="Explore Locations"
              links={locations}
            />

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.05] p-5 shadow-xl">
              <span className="inline-flex items-center rounded-full border border-[#FFFF00]/25 bg-[#FFFF00]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FFFF00]">
                Property Enquiry
              </span>

              <h2 className="mt-4 text-lg font-extrabold text-white">
                Find Your Ideal Property
              </h2>

              <p className="mt-2 text-sm leading-6 text-white/65">
                Looking for plots, farm lands, apartments or villas?
                Tell our team what you need.
              </p>

              <Link
                href="/contact"
                className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#FFFF00] px-4 py-3 text-sm font-extrabold text-[#183323] transition duration-300 hover:-translate-y-0.5 hover:bg-yellow-300"
              >
                Send an Enquiry
                <FaArrowRight aria-hidden="true" size={12} />
              </Link>

              <a
                href="https://wa.me/919959354255?text=Hi%20Aarna%20Infra%20Developers%2C%20I%20am%20interested%20in%20your%20properties."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#25D366]/40 px-4 py-3 text-sm font-bold text-white transition duration-300 hover:border-[#25D366] hover:bg-[#25D366]/10"
              >
                <FaWhatsapp
                  aria-hidden="true"
                  className="text-[#25D366]"
                  size={18}
                />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Container>

      {/* Copyright and legal navigation */}
      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-5 text-center sm:flex-row sm:text-left">
          <p className="text-xs leading-6 text-white/55">
            © <CurrentYear />{" "}
            <Link
              href="/"
              className="font-bold text-white transition hover:text-[#FFFF00]"
            >
              Aarna Infra Developers
            </Link>
            . All rights reserved.
          </p>

          <nav
            aria-label="Legal links"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs"
          >
            <Link
              href="/privacy-policy"
              className="text-white/60 transition hover:text-[#FFFF00]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-of-service"
              className="text-white/60 transition hover:text-[#FFFF00]"
            >
              Terms of Service
            </Link>
          </nav>
        </Container>
      </div>
    </footer>
  );
}
