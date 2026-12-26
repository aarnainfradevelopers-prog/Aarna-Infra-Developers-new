import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const siteUrl = "https://aarnainfradevelopers.com";

export const metadata: Metadata = {
  title: "About Aarna Infra Developers – Hyderabad Real Estate",
  description:
    "Discover Aarna Infra Developers, offering residential open plots, villas, apartments and farmland options in Hyderabad, Shadnagar, Kothur, Kadthal, Kollur, Mokila, Tellapur and nearby locations. Explore projects and arrange a site visit.",
  keywords: [
    "Aarna Infra Developers",
    "real estate developers in Hyderabad",
    "real estate company in Hyderabad",
    "open plots for sale in Hyderabad",
    "residential plots in Hyderabad",
    "plots for sale in Hyderabad",
    "HMDA plots in Hyderabad",
    "HMDA approved plots in Hyderabad",
    "villa plots in Hyderabad",
    "villas for sale in Hyderabad",
    "apartments in Hyderabad",
    "farm land for sale near Hyderabad",
    "property investment in Hyderabad",
    "open plots in Shadnagar",
    "plots in Kothur",
    "plots in Kadthal",
    "plots in Kollur",
    "plots in Mokila",
    "plots in Tellapur",
    "plots in Shamshabad",
    "DTCP approved plots in Hyderabad",
    "gated community plots in Hyderabad",
    "real estate investment in Hyderabad",
    "best real estate company in Hyderabad",
    "top builders in Hyderabad",
    "site visit Hyderabad plots",
    "NRI property investment Hyderabad",
  ],
  alternates: {
    canonical: `${siteUrl}/about`,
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
  openGraph: {
    title:
      "About Aarna Infra Developers | Real Estate Company in Hyderabad",
    description:
      "Learn about Aarna Infra Developers and explore residential plots, villas, apartments and farmland options in Hyderabad and nearby locations.",
    url: `${siteUrl}/about`,
    siteName: "Aarna Infra Developers",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${siteUrl}/assets/img/Logo.jpg`,
        width: 1200,
        height: 630,
        alt: "Aarna Infra Developers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "About Aarna Infra Developers | Real Estate Company in Hyderabad",
    description:
      "Explore residential plots, villas, apartments and farmland options with Aarna Infra Developers.",
    images: [`${siteUrl}/assets/img/Logo.jpg`],
  },
};

const companyValues = [
  {
    number: "01",
    title: "About Our Company",
    image: "/img/about-hero.jpg",
    description:
      "Aarna Infra Developers helps homebuyers and property seekers explore residential plots, villas, apartments, independent houses and farmland opportunities across Hyderabad and nearby growth corridors. We aim to make the property search process informative through project details, site visits and customer support, so buyers can compare options and make confident decisions.",
    tag: "Our Foundation",
  },
  {
    number: "02",
    title: "Our Vision",
    image: "/img/vision-architecture.jpg",
    description:
      "Our vision is to build lasting relationships with customers by providing clear property information, responsive service and opportunities that suit different homebuying and investment requirements. We believe that transparency, communication and follow-through are as important as the property itself.",
    tag: "Where We Are Going",
  },
  {
    number: "03",
    title: "Our Team",
    image: "/img/team-advisory.jpg",
    description:
      "Our team supports customers through property enquiries, project information, site visit coordination and booking-related assistance. Buyers should independently review all applicable property documents, approvals and registration details before purchasing so they understand exactly what they are investing in.",
    tag: "People Who Deliver",
  },
  {
    number: "04",
    title: "Our Mission",
    image: "/img/mission-delivery.jpg",
    description:
      "Our mission is to help customers make informed property decisions by focusing on service, communication, project information and ongoing support throughout their property search. From the first enquiry to the final site visit, we aim to keep things straightforward and helpful.",
    tag: "What Drives Us",
  },
];

const highlights = [
  { value: "Open Plots", label: "Residential Land Options", href: "/openplots" },
  { value: "Villas", label: "Independent Living Options", href: "/villas-houses" },
  { value: "Apartments", label: "Residential Property Options", href: "/apartments" },
  { value: "Site Visits", label: "Explore Projects in Person", href: "/contact" },
];

const services = [
  {
    title: "Residential Open Plots",
    description:
      "Explore residential plot opportunities and compare locations, project features and applicable documentation before you decide.",
    href: "/openplots",
  },
  {
    title: "Villas & Independent Houses",
    description:
      "Discover villa and independent-house options for your homebuying requirements across Hyderabad and surrounding areas.",
    href: "/villas-houses",
  },
  {
    title: "Apartments",
    description:
      "Explore apartment options and review available project information, amenities and location details.",
    href: "/apartments",
  },
  {
    title: "Farm Lands",
    description:
      "View farmland opportunities and check land use and relevant documentation before buying agricultural property.",
    href: "/farmlands",
  },
];

const whyChoose = [
  {
    title: "Verified Property Information",
    description:
      "Every project we list is supported with project details, location context and available documentation so you can compare options with clarity.",
  },
  {
    title: "Transparent Documentation Support",
    description:
      "We encourage buyers to review title documents, approvals and registration details, and our team can help coordinate the information you need.",
  },
  {
    title: "Site Visit Coordination",
    description:
      "Book a site visit and our team will coordinate with you to explore the project in person, walk the layout and understand the surrounding infrastructure.",
  },
  {
    title: "Multiple Property Categories",
    description:
      "From residential open plots and villa plots to apartments and farmland, you can explore different categories in one place.",
  },
  {
    title: "Prime Locations in Hyderabad",
    description:
      "Projects across Shadnagar, Kothur, Kadthal, Kollur, Mokila, Tellapur, Shamshabad, Patancheru, Kompally and Adibatla.",
  },
  {
    title: "Customer-Focused Communication",
    description:
      "Our team is available to answer questions, share project details and help you move through the property search at your own pace.",
  },
];

const locations = [
  {
    name: "Shadnagar",
    type: "Open Plots & Farm Lands",
    description:
      "A fast-growing corridor on the Hyderabad–Bengaluru highway with affordable plots and farmland options.",
  },
  {
    name: "Kothur",
    type: "HMDA & DTCP Plots",
    description:
      "Located along the Bengaluru highway near Shadnagar, popular for HMDA-approved layouts and gated ventures.",
  },
  {
    name: "Kadthal",
    type: "DTCP Approved Layouts",
    description:
      "An emerging residential and farm-land corridor with access to the highway and the proposed regional ring road.",
  },
  {
    name: "Kollur",
    type: "HMDA Plots",
    description:
      "One of the strongest plot-appreciation zones near the ORR, with gated communities and villa plots.",
  },
  {
    name: "Mokila",
    type: "HMDA Ventures",
    description:
      "A premium residential corridor with gated layouts, villa plots and proximity to Financial District.",
  },
  {
    name: "Tellapur",
    type: "Premium Plots & Villas",
    description:
      "A high-demand residential zone close to Gachibowli and the Financial District with villa plots and apartments.",
  },
  {
    name: "Shamshabad",
    type: "Plots Near Airport",
    description:
      "A strategic corridor near Rajiv Gandhi International Airport with residential, commercial and industrial land options.",
  },
  {
    name: "Patancheru",
    type: "Industrial & Residential",
    description:
      "An established industrial corridor with residential plot opportunities and strong connectivity.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Explore Projects",
    description:
      "Browse property categories, compare locations and shortlist projects that match your requirements.",
  },
  {
    number: "02",
    title: "Request Details",
    description:
      "Contact our team to request project information, price details and available documentation.",
  },
  {
    number: "03",
    title: "Book a Site Visit",
    description:
      "Coordinate a site visit to explore the project, layout and surrounding infrastructure in person.",
  },
  {
    number: "04",
    title: "Move Forward",
    description:
      "Review documents independently, verify applicable approvals and proceed with booking and registration.",
  },
];

const testimonials = [
  {
    quote:
      "The team shared every project detail clearly and arranged a site visit within a couple of days. It made comparing plots in Shadnagar much easier.",
    name: "Ramesh K.",
    role: "Plot Buyer, Shadnagar",
  },
  {
    quote:
      "I was exploring farmland near Kadthal and appreciated the honest information about land use and documentation. No pushy sales talk.",
    name: "Sneha P.",
    role: "Farmland Buyer, Kadthal",
  },
  {
    quote:
      "As an NRI, I needed someone to coordinate site visits and share documents. Their team was responsive and followed up consistently.",
    name: "Arun V.",
    role: "NRI Investor",
  },
];

const faqs = [
  {
    q: "What types of properties does Aarna Infra Developers list?",
    a: "Aarna Infra Developers lists residential open plots, villa plots, independent houses, apartments and farmland options across Hyderabad and nearby areas. Each category has different documentation and approval requirements, and buyers should review the specific details for the property they are considering.",
  },
  {
    q: "Which locations do you cover in and around Hyderabad?",
    a: "Our listed projects include locations such as Shadnagar, Kothur, Kadthal, Kollur, Mokila, Tellapur, Shamshabad, Patancheru, Kompally and Adibatla. Availability can change, so contact our team to confirm current options in your preferred area.",
  },
  {
    q: "What is the difference between HMDA and DTCP approved plots?",
    a: "HMDA (Hyderabad Metropolitan Development Authority) approvals apply to layouts within the Hyderabad Metropolitan Region, while DTCP (Directorate of Town and Country Planning) approvals apply outside HMDA limits. Both indicate that a layout has been reviewed against applicable regulations, but buyers should always verify the approval copy and LP number for the specific project.",
  },
  {
    q: "Can I get a bank loan for an open plot in Hyderabad?",
    a: "Several banks and housing finance companies offer plot loans for approved layouts. Loan eligibility, funding percentage and approval depend on the bank, the project's approvals and the buyer's profile. Our team can help coordinate information, but buyers should confirm loan terms directly with their preferred lender.",
  },
  {
    q: "Do you offer site visits to projects?",
    a: "Yes. Site visits can be coordinated for listed projects. Contact our team to share your preferred dates and locations, and we can help arrange a visit so you can see the project, layout and surroundings in person.",
  },
  {
    q: "What documents should I check before buying a plot?",
    a: "Buyers should review the layout approval (HMDA/DTCP), LP number, mother deed, encumbrance certificate, revenue records, layout plan, RERA registration (where applicable) and any other project-specific documents. It is advisable to have these reviewed by a qualified legal professional.",
  },
  {
    q: "Are farmlands near Hyderabad a good investment?",
    a: "Farmland can be a long-term investment option, but it comes with specific considerations such as land classification, permitted use, access, water availability and applicable agricultural land rules. Buyers should verify these details for the specific property before proceeding.",
  },
  {
    q: "How do I get in touch with Aarna Infra Developers?",
    a: "You can reach our team through the Contact Us page, message us on WhatsApp, or use the Call button on our website. We are happy to answer questions about listed projects and arrange site visits.",
  },
];

export default function AboutPage() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Aarna Infra Developers",
    url: `${siteUrl}/`,
    description:
      "A real estate company offering residential plots, villas, apartments and farmland options in Hyderabad and nearby locations.",
    logo: `${siteUrl}/assets/img/Logo.jpg`,
    image: `${siteUrl}/assets/img/Logo.jpg`,
    telephone: "+91-9959354255",
    address: {
      "@type": "PostalAddress",
      streetAddress: "101, Road No. 10, Kakatiya Hills, Guttala_Begumpet, Jayakesav Avenue, Madhapur",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500081",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9959354255",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Telugu"],
    },
    sameAs: [
      "https://www.facebook.com/aarnainfradevelopers",
      "https://twitter.com/Aarnainfradev",
      "https://www.instagram.com/aarnainfradevelopers/",
      "https://www.youtube.com/@aarnainfradevelopers",
      "https://www.linkedin.com/in/aarnainfra-developers-29ab30200",
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "About Us",
        item: `${siteUrl}/about`,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <div className="aarna-site">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div>
        {/* HERO */}
        <section className="aa-hero">
          <div className="aa-wrap aa-hero-grid">
            <div className="aa-hero-copy">
              <div className="aa-kicker">About Aarna Infra Developers</div>
              <h1>
                Real estate with
                <br />
                a personal approach.
              </h1>
              <p>
                Aarna Infra Developers helps homebuyers and property seekers
                explore residential plots, villas, apartments and farmland
                options across Hyderabad and nearby growth corridors — with
                clear information, site visits and customer support at every
                step.
              </p>
              <div className="aa-actions">
                <Link className="aa-btn" href="/projects">
                  Explore projects <span aria-hidden="true">↗</span>
                </Link>
                <a className="aa-btn aa-outline" href="tel:+919959354255">
                  Call our team
                </a>
              </div>
            </div>
            <div className="aa-hero-visual">
              <Image
                src="/img/about-hero.jpg"
                alt="Aarna Infra Developers architectural gallery and courtyard in Hyderabad"
                width={1500}
                height={1000}
                priority
              />
              <div className="aa-hero-caption">
                <span>Building Dreams. Delivering Excellence.</span>
                <span>Aarna Infra Developers · Hyderabad</span>
              </div>
            </div>
          </div>
          <div className="aa-quick">
            <div className="aa-wrap aa-quick-grid">
              <span>Aarna at a glance</span>
              {highlights.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.value} <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* WHO WE ARE */}
        <section className="aa-section aa-wrap aa-story-grid">
          <div className="aa-story-img">
            <Image
              src="/img/team-advisory.jpg"
              alt="Aarna Infra Developers advisory team reviewing master plans"
              width={1200}
              height={800}
              loading="lazy"
            />
          </div>
          <div className="aa-story-copy">
            <div className="aa-kicker">Who we are</div>
            <h2>A real estate partner focused on your future.</h2>
            <p>
              Aarna Infra Developers helps customers explore real estate
              opportunities in Hyderabad and surrounding areas. Our property
              categories include residential open plots, villas, independent
              houses, apartments and farmland options, with projects listed
              across both established and emerging growth corridors.
            </p>
            <p>
              We aim to make the property search process easier through project
              information, customer communication, site visit coordination and
              booking-related assistance. Customers should independently verify
              property ownership, applicable approvals and registration
              documents before purchasing so that they are fully informed about
              the property they are considering.
            </p>
            <div className="aa-values">
              <div>
                <strong>Customer-focused services</strong>
                <span>
                  Property enquiries, site visits, project information and
                  booking assistance.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* COMPANY VALUES */}
        <section className="aa-section aa-band">
          <div className="aa-wrap">
            <div className="aa-heading">
              <div>
                <div className="aa-kicker">The Aarna difference</div>
                <h2>Our values. Our vision. Our mission.</h2>
                <p>
                  We focus on customer service, clear communication, helpful
                  property information and support throughout the property
                  search.
                </p>
              </div>
            </div>
            <div className="aa-grid-4">
              {companyValues.map((item) => (
                <article className="aa-project" key={item.title}>
                  <Image
                    src={item.image}
                    alt={`${item.title} at Aarna Infra Developers`}
                    width={800}
                    height={530}
                    loading="lazy"
                  />
                  <div className="aa-project-info">
                    <span className="aa-label">
                      {item.number} · {item.tag}
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROPERTY SERVICES */}
        <section className="aa-section aa-wrap">
          <div className="aa-heading">
            <div>
              <div className="aa-kicker">Property portfolio</div>
              <h2>Explore our real estate options.</h2>
              <p>
                Explore the property categories listed by Aarna Infra
                Developers and review the details available for each project.
              </p>
            </div>
            <Link className="aa-text-link" href="/projects">
              View all projects ↗
            </Link>
          </div>
          <div className="aa-grid-4">
            {services.map((service) => (
              <Link className="aa-card" href={service.href} key={service.title}>
                <span className="aa-label">Property category</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="aa-text-link">Explore ↗</span>
              </Link>
            ))}
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="aa-section aa-band-sage">
          <div className="aa-wrap">
            <div className="aa-heading">
              <div>
                <div className="aa-kicker">Why Aarna Infra</div>
                <h2>A property search that feels clear.</h2>
                <p>
                  Buying property is a significant decision. We try to make the
                  process informative, well-coordinated and easy to follow from
                  enquiry to site visit.
                </p>
              </div>
            </div>
            <div className="aa-grid-3">
              {whyChoose.map((item) => (
                <article className="aa-card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* LOCATIONS */}
        <section className="aa-section aa-wrap">
          <div className="aa-heading">
            <div>
              <div className="aa-kicker">Where we operate</div>
              <h2>Locations we serve in Hyderabad &amp; nearby.</h2>
              <p>
                From highway corridors to premium residential zones, we list
                projects across established and emerging plot destinations
                around Hyderabad.
              </p>
            </div>
            <Link className="aa-text-link" href="/projects">
              View all locations ↗
            </Link>
          </div>
          <div className="aa-grid-4">
            {locations.map((loc) => (
              <article className="aa-card" key={loc.name}>
                <span className="aa-label">{loc.type}</span>
                <h3>{loc.name}</h3>
                <p>{loc.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* PROCESS */}
        <section className="aa-section aa-band">
          <div className="aa-wrap">
            <div className="aa-heading">
              <div>
                <div className="aa-kicker">Simple &amp; clear</div>
                <h2>How working with us usually works.</h2>
                <p>
                  A straightforward process from exploring projects to
                  arranging a site visit and reviewing documents.
                </p>
              </div>
            </div>
            <div className="aa-grid-4">
              {processSteps.map((step) => (
                <article className="aa-card" key={step.number}>
                  <span className="aa-label">Step {step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* LEADERSHIP */}
        <section className="aa-section aa-wrap">
          <div className="aa-heading">
            <div>
              <div className="aa-kicker">Founder &amp; Leadership</div>
              <h2>The leadership behind Aarna Infra Developers.</h2>
              <p>
                Built on local market knowledge, transparent documentation
                guidance, and long-term customer relationships across
                Hyderabad&apos;s real estate corridors.
              </p>
            </div>
          </div>
          <div className="aa-grid-2">
            <article className="aa-card">
              <span className="aa-label">Founder &amp; CEO · Aarna Infra Developers</span>
              <h3>Arjun Kommalapati</h3>
              <p>
                Arjun Kommalapati is a real estate entrepreneur and technology
                business leader focused on transparent property discovery,
                customer experience, and emerging growth opportunities across
                Hyderabad&apos;s highway corridors. Alongside leading Aarna Infra
                Developers&apos; vision, partnerships, and buyer advisory since
                2008, he is the founder of OPV – Open Plots and Villas and
                Founder &amp; CMD of OPV AI Realty Tech Private Limited.
              </p>
            </article>
            <article className="aa-card">
              <span className="aa-label">Director · Aarna Infra Developers</span>
              <h3>Sandhya Rani Kommalapati</h3>
              <p>
                Sandhya Rani Kommalapati oversees corporate governance, client
                coordination, and operational excellence at Aarna Infra
                Developers, ensuring structured documentation workflows, responsive
                customer communication, and dependable post-booking and
                registration support for families and NRI buyers.
              </p>
            </article>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="aa-section aa-wrap">
          <div className="aa-heading">
            <div>
              <div className="aa-kicker">Customer voices</div>
              <h2>What buyers say about us.</h2>
              <p>
                A few words from customers who explored projects through our
                team.
              </p>
            </div>
          </div>
          <div className="aa-grid-3">
            {testimonials.map((t) => (
              <figure className="aa-card" key={t.name}>
                <div className="aa-label" aria-label="5 out of 5">
                  ★★★★★
                </div>
                <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption style={{ marginTop: 20, borderTop: "1px solid var(--aarna-line)", paddingTop: 16 }}>
                  <p style={{ fontSize: 14, fontWeight: 700, color: "var(--aarna-ink)", margin: 0 }}>
                    {t.name}
                  </p>
                  <p style={{ fontSize: 12, color: "var(--aarna-muted)", margin: "4px 0 0" }}>
                    {t.role}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="aa-section aa-wrap">
          <div className="aa-faq aa-faq--single" style={{ gridTemplateColumns: "1fr" }}>
            <div>
              <div className="aa-kicker">Answers</div>
              <h2>Frequently asked questions.</h2>
              <p>Quick answers to common questions about plots, documentation and the property search process.</p>
            </div>
            <div>
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* SEO CONTENT */}
        <section className="aa-section aa-wrap">
          <div className="aa-prose">
            <div className="aa-kicker">Aarna Infra Developers</div>
            <h2>Real estate opportunities in Hyderabad.</h2>

            <p>
              Aarna Infra Developers helps homebuyers and property seekers
              explore real estate opportunities in Hyderabad and nearby
              locations. Our property categories include residential open
              plots, apartments, villas, independent houses and farmland.
              Customers can explore available listings, compare project
              information and contact our team to arrange a site visit.
            </p>

            <p>
              Hyderabad has grown rapidly over the last decade, with expanding
              IT corridors, new infrastructure and evolving residential demand.
              Buyers exploring plots and properties today often consider
              factors such as location, connectivity, approvals, project
              quality and long-term potential. Our goal is to make that
              research easier by presenting clear project information and
              helping customers coordinate site visits and documentation
              discussions.
            </p>

            <h3>Open plots for sale in Hyderabad</h3>

            <p>
              If you are searching for open plots for sale in Hyderabad,
              compare the location, connectivity, plot dimensions, available
              infrastructure, price and applicable approvals for each project.
              Before buying residential land, review the title documents, land
              use, encumbrance details and registration eligibility with
              qualified professionals.
            </p>

            <p>
              Plot prices vary widely depending on location. Premium zones near
              the Financial District and ORR corridors tend to be higher, while
              emerging corridors along the Bengaluru highway and regional ring
              road offer more affordable options. Buyers should think about
              their budget, intended use and time frame before shortlisting a
              location.
            </p>

            <p>
              Explore our{" "}
              <Link href="/openplots">residential open plots</Link> and{" "}
              <Link href="/projects">property projects</Link> to learn more
              about the options listed on our website.
            </p>

            <h3>HMDA approved plots and DTCP layouts</h3>

            <p>
              HMDA (Hyderabad Metropolitan Development Authority) approvals
              apply to layouts within the Hyderabad Metropolitan Region, while
              DTCP (Directorate of Town and Country Planning) approvals apply
              outside HMDA limits. Both indicate that a layout has been
              reviewed against applicable regulations, but buyers should always
              verify the approval copy, LP number and project documentation
              for the specific layout they are considering.
            </p>

            <p>
              When evaluating HMDA-approved plots or DTCP layouts, check the
              approval status, layout plan, road widths, open spaces, project
              amenities and any conditions attached to the approval. For plots
              marketed as part of a gated community, also review the
              maintenance agreements and common-area arrangements.
            </p>

            <h3>Residential plots, villa plots and gated communities</h3>

            <p>
              Residential plots and villa plots are available in a range of
              sizes across Hyderabad and nearby corridors. Gated-community
              plots usually include shared amenities, internal roads and common
              infrastructure, and they often come with specific design
              guidelines for future construction.
            </p>

            <p>
              Before buying a plot in a gated community, review the approved
              layout, internal road widths, amenity provisions and any
              maintenance charges. Confirm the plot dimensions, boundary
              markings and access to the plot from internal roads during your
              site visit.
            </p>

            <h3>Villas and apartments in Hyderabad</h3>

            <p>
              Buyers looking for a home can compare villas, independent houses
              and apartments according to their preferred location, budget,
              layout and lifestyle requirements. Review the specifications and
              documentation of each property rather than relying only on
              promotional descriptions.
            </p>

            <p>
              For apartments, check the project approvals, carpet area,
              amenities, maintenance charges and possession timelines. For
              villas and independent houses, verify the plot ownership,
              building approvals and construction quality where relevant.
            </p>

            <p>
              Discover our{" "}
              <Link href="/villas-houses">villas and independent houses</Link>{" "}
              and <Link href="/apartments">apartments</Link> to explore the
              property categories available on our website.
            </p>

            <h3>Farm lands near Hyderabad</h3>

            <p>
              When exploring farmland for sale near Hyderabad, buyers should
              check the land classification, ownership, access, permitted use,
              water availability where relevant and applicable legal
              requirements. Agricultural land rules can vary, so verify the
              details of the specific property before making an investment
              decision.
            </p>

            <p>
              Farmland near corridors such as Shadnagar and Kadthal has
              attracted interest from buyers looking for long-term land
              holdings. As with any land purchase, confirm the survey numbers,
              extent, approach road and land-use classification before
              proceeding.
            </p>

            <p>
              Visit our <Link href="/farmlands">farmland page</Link> to explore
              the information available about this category.
            </p>

            <h3>
              Locations we serve: Shadnagar, Kothur, Kadthal, Kollur, Mokila,
              Tellapur and more
            </h3>

            <p>
              We list projects across multiple locations in and around
              Hyderabad. Some of the areas buyers often ask about include:
            </p>

            <ul>
              <li>
                <strong>Shadnagar:</strong> A highway corridor with affordable
                plots and farmland options.
              </li>
              <li>
                <strong>Kothur:</strong> Located near Shadnagar along the
                Bengaluru highway, with HMDA-approved layouts and gated
                ventures.
              </li>
              <li>
                <strong>Kadthal:</strong> An emerging residential and farmland
                corridor with DTCP-approved layouts.
              </li>
              <li>
                <strong>Kollur:</strong> A strong plot-appreciation zone near
                the ORR with gated communities and villa plots.
              </li>
              <li>
                <strong>Mokila:</strong> A premium residential corridor with
                gated layouts and villa plots.
              </li>
              <li>
                <strong>Tellapur:</strong> A high-demand residential zone close
                to Gachibowli and the Financial District.
              </li>
              <li>
                <strong>Shamshabad:</strong> A strategic corridor near the
                airport with residential and commercial land options.
              </li>
              <li>
                <strong>Patancheru and Kompally:</strong> Established corridors
                with residential plot opportunities and strong connectivity.
              </li>
            </ul>

            <p>
              Availability in each location can change based on new launches
              and ongoing projects. Contact our team to confirm current options
              in your preferred area.
            </p>

            <h3>Understanding property approvals and documentation</h3>

            <p>
              Property approvals depend on the individual project, location
              and applicable regulations. Before booking, verify the relevant
              layout or building permissions, title documents, registration
              details and RERA information where applicable. Confirm any HMDA,
              DTCP or other approval claim against the official documents for
              the specific project.
            </p>

            <p>
              Documentation typically reviewed for a plot purchase includes
              the sale deed, mother deed, encumbrance certificate, revenue
              records, approved layout plan, and the developer&apos;s
              registration details. Buyers should have these documents
              reviewed by a qualified legal professional and independently
              verify the property before making any payment.
            </p>

            <h3>Property investment considerations for buyers</h3>

            <p>
              Real estate decisions depend on individual goals. Some buyers
              are looking for a future home, some for a long-term investment,
              and others for a specific category such as farmland or a
              gated-community plot. Before investing, consider the location,
              access, surrounding infrastructure, approvals, documentation and
              overall budget including registration and development charges.
            </p>

            <p>
              Investors should also review the local growth plans and
              connectivity for the area, and avoid relying solely on
              promotional projections. Independent research and legal advice
              are always recommended before making a property purchase
              decision.
            </p>

            <h3>NRI buyers and out-of-state customers</h3>

            <p>
              Many NRI and out-of-state buyers explore property in Hyderabad
              remotely. In such cases, it helps to coordinate site visits
              through a trusted contact, request documented project information
              and have documents reviewed by a legal professional in India
              before proceeding. Our team can share project details and
              coordinate site visits to support your property search.
            </p>

            <h3>Contact Aarna Infra Developers</h3>

            <p>
              Looking for property information in Hyderabad or nearby areas?
              Contact Aarna Infra Developers to enquire about listed projects,
              request further details or arrange a site visit with our team.
            </p>

            <p>
              Reach out via WhatsApp or visit our{" "}
              <Link href="/contact">contact page</Link> to get in touch.
            </p>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="aa-contact">
          <div className="aa-wrap aa-contact-grid">
            <div>
              <h2>Let&apos;s find your next property.</h2>
              <p>
                Tell us your preferred location and requirements. We&apos;ll
                help you explore your options.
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
