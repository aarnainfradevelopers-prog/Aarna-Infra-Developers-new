import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import HeroProjectSlider from "./components/HeroProjectSlider";

export const metadata: Metadata = {
  title: "Open Plots for Sale in Hyderabad | HMDA & RERA Approved | Aarna Infra Developers",
  description: "Buy HMDA & RERA approved open plots, villas, farmlands & apartments in Hyderabad. Aarna Infra Developers - 15+ years trusted real estate developer offering premium properties in Shadnagar, Kadthal, Balanagar, Sadashivpet. ✓ Clear Titles ✓ High ROI ✓ Prime Locations on Bangalore, Srisailam & Mumbai Highways.",
  keywords: [
    "open plots for sale in hyderabad",
    "hmda approved plots hyderabad",
    "rera approved plots hyderabad",
    "plots in shadnagar",
    "plots in kadthal",
    "plots on bangalore highway",
    "plots on srisailam highway",
    "villa plots hyderabad",
    "farm lands hyderabad",
    "investment plots hyderabad",
    "aarna infra developers",
    "golden terra",
    "magadha kadthal",
    "green meadows",
    "golden city sadashivpet",
    "dtcp approved plots",
    "gated community plots",
    "plots near future city",
    "plots near pharma city",
    "real estate hyderabad",
  ],
  alternates: {
    canonical: "https://aarnainfradevelopers.com/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const projects = [
  {
    name: "Golden Terra",
    location: "Shadnagar · Bangalore Highway",
    description: "Residential and commercial open plots beside Shadnagar Tollgate.",
    image: "/img/golden-terra/drone-2.jpg",
    href: "/projects/Golden-Terra",
    alt: "Golden Terra aerial site photograph in Shadnagar",
  },
  {
    name: "Srinivasam",
    location: "Kadthal · Near Future City",
    description:
      "DTCP & RERA approved residential open plots near Future City on Srisailam Highway.",
    image: "/img/srinivasplot2.jpeg",
    imageClass: "object-[50%_22%]",
    href: "/projects/srinivasam-open-plots-kadthal",
    alt: "Srinivasam open plots entrance pillars, BT road and avenue plantation near Kadthal",
  },
  {
    name: "Golden City",
    location: "Sadashivpet · Mumbai Highway",
    description: "Explore residential land in the Sadashivpet area.",
    image: "/img/golden-city/image-1.jpg",
    href: "/projects/Golden-City",
    alt: "Golden City developed plot avenue road in Sadashivpet",
  },
  {
    name: "Fortune Sonthalia Sky Villas",
    location: "Kokapet · Financial District",
    description: "Ultra-luxury 4 BHK sky villas in Kokapet with a 45,000 sq.ft. clubhouse.",
    image: "/img/skyvillasflat1.jpg",
    href: "/projects/fortune-sonthalia-sky-villas",
    alt: "Fortune Sonthalia Sky Villas in Kokapet, Hyderabad",
  },
];

const locations = [
  {
    name: "Kokapet",
    corridor: "Financial District",
    project: "Explore Fortune Sonthalia Sky Villas",
    image: "/img/skyvillasflat1.jpg",
    href: "/projects/fortune-sonthalia-sky-villas",
    alt: "Fortune Sonthalia Sky Villas in Kokapet",
  },
  {
    name: "Sadashivpet",
    corridor: "Mumbai Highway",
    project: "Explore Golden City",
    image: "/img/golden-city/image-2.jpg",
    href: "/projects/Golden-City",
    alt: "Golden City developed residential plot road in Sadashivpet",
  },
  {
    name: "Future City vicinity",
    corridor: "Srisailam Highway",
    project: "Explore Srinivasam",
    image: "/img/srinivasplot4.jpeg",
    href: "/projects/srinivasam-open-plots-kadthal",
    alt: "Srinivasam open plots imagery",
  },
];

const values = [
  { title: "Location-focused guidance", text: "Understand the area and your options." },
  { title: "Registration & document support", text: "Request project documents and registration guidance." },
  { title: "Personalized assistance", text: "Discuss your requirements directly." },
  { title: "Site visit coordination", text: "Experience the property in person." },
  { title: "Home loan assistance", text: "Coordinate plot and home loan enquiries with partner banks." },
  { title: "RERA & approval guidance", text: "Verify HMDA, DTCP and RERA details upfront." },
  { title: "NRI & outstation support", text: "Smooth remote coordination and documentation assistance." },
];

const guideItems = [
  {
    title: "Explore the location",
    text: "Compare connectivity, surroundings and project information before shortlisting a property.",
    href: "/#locations",
    link: "Explore corridors",
  },
  {
    title: "Review project documents",
    text: "Ask for applicable approvals, title and layout details, and seek independent professional review.",
    href: "/hmda-master-plan",
    link: "Explore approval information",
  },
  {
    title: "Visit before you decide",
    text: "Arrange a site visit to assess access, surroundings and the property itself.",
    href: "/contact",
    link: "Plan a site visit",
  },
];

const faqs = [
  {
    q: "What types of properties can I explore?",
    a: "Open plots, villas, apartments and farmland in Hyderabad and surrounding locations. Contact our team for current options.",
  },
  {
    q: "Can I arrange a site visit?",
    a: "Yes. Contact our team to discuss a convenient date, preferred property and location, subject to availability.",
  },
  {
    q: "How do I check a project's approvals?",
    a: "Ask for project-specific documents and review the relevant approval and registration details with a qualified professional before buying.",
  },
  {
    q: "Are bank loans available for the properties?",
    a: "Bank loans are available for approved layouts subject to lender eligibility. Contact our team for bank loan coordination assistance.",
  },
  {
    q: "What documents should I check before buying?",
    a: "Layout approval (HMDA/DTCP), LP number, mother deed, encumbrance certificate, revenue records, layout plan, RERA registration (where applicable), and title documentation. Independent legal review is recommended.",
  },
  {
    q: "Can NRIs buy properties from Aarna Infra Developers?",
    a: "Yes, NRIs can purchase residential properties subject to FEMA/RBI regulations. We provide NRI property services with remote coordination and documentation assistance.",
  },
  {
    q: "What are the key locations where Aarna has projects?",
    a: "Shadnagar (Bangalore Highway), Kadthal (Srisailam Highway), Balanagar, Sadashivpet (Mumbai Highway), Kothur, Kollur, Mokila, Tellapur, Shamshabad, and near Financial District, Kokapet, Attapur, Budvel, and Rajendra Nagar.",
  },
  {
    q: "How long has Aarna Infra Developers been in business?",
    a: "Aarna Infra Developers was founded in 2008 and has 15+ years of experience in Hyderabad real estate, serving 5000+ families.",
  },
];

const quickLinks = [
  { label: "Open plots", href: "/openplots" },
  { label: "Villas & houses", href: "/villas-houses" },
  { label: "Apartments", href: "/apartments" },
  { label: "Farm lands", href: "/farmlands" },
];

export default function Home() {
  return (
    <div className="aarna-site">
      <div>
        {/* Hero */}
        <section className="aa-hero">
          <div className="aa-wrap aa-hero-grid">
            <div className="aa-hero-copy">
              <div className="aa-kicker">Real estate in Hyderabad</div>
              <h1>
                Find your place.
                <br />
                Build your future.
              </h1>
              <p>
                Explore thoughtfully selected open plots, villas, apartments and
                farmland across Hyderabad and its emerging growth corridors. Find
                a property that reflects your plans for tomorrow.
              </p>
              <div className="aa-actions">
                <Link className="aa-btn" href="/projects">
                  Explore projects <span aria-hidden="true">↗</span>
                </Link>
                <Link className="aa-btn aa-outline" href="/contact">
                  Speak to our team
                </Link>
              </div>
            </div>
            <HeroProjectSlider />
          </div>
          <div className="aa-quick">
            <div className="aa-wrap aa-quick-grid">
              <span>Find your property</span>
              {quickLinks.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label} <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="aa-section aa-wrap" id="projects">
          <div className="aa-heading">
            <div>
              <div className="aa-kicker">Selected portfolio</div>
              <h2>Discover our projects.</h2>
              <p>
                Explore residential land and luxury home opportunities across
                our key Hyderabad growth corridors.
              </p>
            </div>
            <Link className="aa-text-link" href="/projects">
              View all projects ↗
            </Link>
          </div>
          <div className="aa-projects">
            {projects.map((project) => (
              <article className="aa-project" key={project.name}>
                <Link href={project.href} aria-label={`View ${project.name}`}>
                  <Image
                    src={project.image}
                    alt={project.alt}
                    width={800}
                    height={530}
                    quality={90}
                    loading="lazy"
                    className={"imageClass" in project ? project.imageClass : undefined}
                  />
                </Link>
                <div className="aa-project-info">
                  <span className="aa-label">{project.location}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <Link className="aa-text-link" href={project.href}>
                    Explore project ↗
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className="aa-rule">
            Contact our team to confirm current availability,
            applicable approvals and project documentation.
          </p>
        </section>

        {/* Locations */}
        <section id="locations" className="aa-section aa-locations">
          <div className="aa-wrap">
            <div className="aa-heading">
              <div>
                <div className="aa-kicker">Aarna&apos;s locations</div>
                <h2>Discover Hyderabad&apos;s growth corridors.</h2>
                <p>
                  Explore property options by location, connectivity and your
                  individual requirements.
                </p>
              </div>
            </div>
            <div className="aa-location-grid">
              <Link
                className="aa-location-feature"
                href="/projects/Golden-Terra"
              >
                <Image
                  src="/img/golden-terra/drone-3.jpg"
                  alt="Golden Terra Bangalore Highway facing plots near RRR beside Shadnagar Tollgate"
                  fill
                  sizes="(max-width: 850px) 100vw, 50vw"
                  loading="lazy"
                />
                <div>
                  <h3>Shadnagar</h3>
                  <p>Hyderabad–Bengaluru Highway</p>
                  <strong>Discover Golden Terra ↗</strong>
                </div>
              </Link>
              <div className="aa-location-list">
                {locations.map((location) => (
                  <Link className="aa-location-row" href={location.href} key={location.name}>
                    <Image
                      src={location.image}
                      alt={location.alt}
                      width={160}
                      height={140}
                      loading="lazy"
                    />
                    <div>
                      <span className="aa-label">{location.corridor}</span>
                      <h3>{location.name}</h3>
                      <p>{location.project}</p>
                    </div>
                    <span aria-hidden="true">↗</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="aa-section aa-wrap aa-story-grid">
          <div className="aa-story-img">
            <Image
              src="/img/villas-houses-lands.webp"
              alt="Contemporary residential architecture, illustrative property imagery"
              width={900}
              height={800}
              loading="lazy"
            />
          </div>
          <div className="aa-story-copy">
            <div className="aa-kicker">The Aarna difference</div>
            <h2>Real estate with a personal approach.</h2>
            <p>
              Aarna Infra Developers helps property buyers in Hyderabad explore
              land and residential property options, compare project details and
              plan site visits. We believe that a property decision deserves
              clear communication and informed guidance.
            </p>
            <div className="aa-values">
              {values.map((value) => (
                <div key={value.title}>
                  <strong>{value.title}</strong>
                  <span>{value.text}</span>
                </div>
              ))}
            </div>
            <Link className="aa-text-link" href="/about">
              Our company &amp; leadership ↗
            </Link>
          </div>
        </section>

        {/* Buying guide */}
        <section className="aa-section aa-guide">
          <div className="aa-wrap">
            <div className="aa-heading">
              <div>
                <div className="aa-kicker">Property buying guidance</div>
                <h2>Make your next move with clarity.</h2>
              </div>
              <Link className="aa-text-link" href="/blogs">
                Read our insights ↗
              </Link>
            </div>
            <div className="aa-guide-grid">
              {guideItems.map((item) => (
                <article className="aa-guide-item" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <Link className="aa-text-link" href={item.href}>
                    {item.link} ↗
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="aa-section aa-wrap aa-faq">
          <div>
            <div className="aa-kicker">Frequently asked questions</div>
            <h2>A little more clarity.</h2>
            <p>Helpful answers before you start your search.</p>
          </div>
          <div>
            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <section className="aa-contact">
          <div className="aa-wrap aa-contact-grid">
            <div>
              <h2>Let&apos;s find your next property.</h2>
              <p>
                Tell us your preferred location and requirements. We&apos;ll help
                you explore your options.
              </p>
            </div>
            <div className="aa-actions">
              <Link className="aa-btn" href="/contact">
                Book a site visit ↗
              </Link>
              <a
                className="aa-btn aa-outline"
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us ↗
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
