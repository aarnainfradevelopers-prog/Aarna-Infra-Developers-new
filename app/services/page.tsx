import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/services`;

export const metadata: Metadata = {
  title: "Real Estate Services in Hyderabad | Property Valuation & Documentation",
  description:
    "Explore real estate services by Aarna Infra Developers. Property appraisal, documentation assistance, site visits, home loan coordination, NRI property services and maintenance support for plots, villas, apartments, farmlands & Commercial Properties in Hyderabad.",
  keywords: [
    "real estate services Hyderabad",
    "property valuation Hyderabad",
    "property appraisal Hyderabad",
    "documentation assistance Hyderabad",
    "site visit coordination Hyderabad",
    "home loan assistance Hyderabad",
    "NRI property services Hyderabad",
    "property maintenance Hyderabad",
    "real estate advisory Hyderabad",
    "title verification Hyderabad",
    "RERA compliance assistance",
    "HMDA documentation support",
    "legal documentation support",
    "property investment guidance",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Real Estate Services in Hyderabad | Aarna Infra Developers",
    description: "Property appraisal, documentation, site visits and maintenance support for Hyderabad real estate.",
    url: pageUrl,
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
};

const services = [
  {
    title: "Real Estate Appraisal",
    tagline: "Property Valuation & Advisory",
    description:
      "Professional property valuation and appraisal support to help you understand market value, location potential and pricing trends before you commit to a purchase.",
  },
  {
    title: "Premium Quality Projects",
    tagline: "RERA Registered & Verified",
    description:
      "RERA registered properties and approved layouts that support buyer protection and long-term investment security across Hyderabad and nearby corridors.",
  },
  {
    title: "Customer Support",
    tagline: "End-to-End Assistance",
    description:
      "Experienced support for enquiries, documentation guidance, site visits and booking coordination so your property journey stays smooth from start to finish.",
  },
  {
    title: "Property Maintenance",
    tagline: "In-House Maintenance Team",
    description:
      "In-house maintenance assistance for property improvements and specification support, helping plot and villa owners keep their investment in good shape.",
  },
];

const highlights = [
  { value: "15+ Years", label: "Industry Experience" },
  { value: "RERA", label: "Registered Projects" },
  { value: "End-to-End", label: "Customer Support" },
  { value: "Hyderabad & Across India", label: "Local & National Expertise" },
];

const coreServices = [
  {
    number: "01",
    title: "Property Appraisal & Valuation",
    description:
      "Our appraisal support helps buyers understand the market value of a plot, villa or apartment by reviewing location, infrastructure, approvals and comparable pricing. This gives you a clearer picture before negotiating or booking.",
    points: [
      "Comparative market analysis for target locations",
      "Location, connectivity and infrastructure review",
      "Approval and documentation context",
      "Pricing guidance for shortlisted projects",
    ],
  },
  {
    number: "02",
    title: "Premium Quality Property Projects",
    description:
      "We list RERA registered projects and approved layouts across Hyderabad. Each project is presented with the details available so you can compare layout features, amenities and location potential side by side.",
    points: [
      "RERA registered projects and approved layouts",
      "Gated communities, villa plots and open plots",
      "Apartment and independent house options",
      "Farmland and long-term land holdings",
    ],
  },
  {
    number: "03",
    title: "Customer Support & Advisory",
    description:
      "Our team is available to answer questions, share project information, coordinate site visits and help you move through the property search at a comfortable pace — with no pressure to decide before you are ready.",
    points: [
      "Project information and price sheet sharing",
      "Site visit coordination and scheduling",
      "Documentation guidance and next-step support",
      "Post-booking coordination assistance",
    ],
  },
  {
    number: "04",
    title: "Property Maintenance Assistance",
    description:
      "An in-house maintenance team can support property improvements and specification requirements after purchase. This is useful for plot owners planning construction and for villa owners managing ongoing upkeep.",
    points: [
      "Property improvement and specification support",
      "Construction planning assistance",
      "Ongoing upkeep coordination",
      "Local vendor and contractor guidance",
    ],
  },
];

const additionalServices = [
  {
    title: "Legal Documentation Support",
    description:
      "Guidance on the documents typically reviewed during a plot purchase — sale deed, mother deed, encumbrance certificate, revenue records and approved layout plans.",
  },
  {
    title: "Home Loan & EMI Assistance",
    description:
      "Coordination with banks and housing finance companies for plot loans, EMI options and documentation support where applicable.",
  },
  {
    title: "NRI Property Services",
    description:
      "Support for NRI and out-of-state buyers through documented project information, site visit coordination and legal review guidance.",
  },
  {
    title: "Plot Investment Guidance",
    description:
      "Location-based insights on growth corridors, connectivity and long-term potential to help you shortlist plots that match your goals.",
  },
  {
    title: "Site Visit Coordination",
    description:
      "Scheduling and coordination for project site visits so you can see the layout, surroundings and access roads in person.",
  },
  {
    title: "Registration Coordination",
    description:
      "Support through the registration process, including coordination on documentation and applicable charges, so the final steps stay organized.",
  },
];

const whyChoose = [
  {
    title: "12+ Years of Experience",
    description:
      "Over a decade of local experience in Hyderabad real estate, with knowledge of emerging corridors, pricing trends and project quality.",
  },
  {
    title: "RERA Registered Projects",
    description:
      "Projects listed with RERA registration where applicable, supporting buyer protection and clearer project accountability.",
  },
  {
    title: "Local Market Expertise",
    description:
      "Deep familiarity with areas like Shadnagar, Kothur, Kadthal, Kollur, Mokila, Tellapur, Shamshabad and Patancheru.",
  },
  {
    title: "Transparent Communication",
    description:
      "Project details, pricing context and available documentation shared openly so you can compare options with clarity.",
  },
  {
    title: "End-to-End Support",
    description:
      "From the first enquiry to site visit, documentation and post-booking coordination, the process stays organized.",
  },
  {
    title: "Hassle-Free Transactions",
    description:
      "Support at each stage so buyers can move through the property search with fewer surprises and clearer next steps.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Share Requirements",
    description:
      "Tell us your preferred location, budget, property type and time frame so we can shortlist relevant options.",
  },
  {
    number: "02",
    title: "Review Project Details",
    description:
      "Receive project information, pricing context and available documentation for shortlisted options.",
  },
  {
    number: "03",
    title: "Book a Site Visit",
    description:
      "Coordinate a site visit to explore the project, layout, surroundings and access roads in person.",
  },
  {
    number: "04",
    title: "Proceed with Confidence",
    description:
      "Review documents independently, verify approvals and move ahead with booking and registration.",
  },
];

const faqs = [
  {
    q: "What real estate services does Aarna Infra Developers offer?",
    a: "Aarna Infra Developers offers property appraisal and valuation support, access to RERA registered projects and approved layouts, customer support through enquiries and site visits, and in-house property maintenance assistance. We also help with documentation guidance, loan coordination, NRI services and registration support.",
  },
  {
    q: "Do you help with property valuation or appraisal?",
    a: "Yes. Our appraisal support helps buyers understand the market value of a property by reviewing location, infrastructure, approvals and comparable pricing. This is guidance for your decision-making and does not replace a formal valuation report from a licensed valuer.",
  },
  {
    q: "Are the projects listed by Aarna Infra Developers RERA registered?",
    a: "We list projects with RERA registration where applicable. Buyers should independently confirm the RERA registration number, project details and approvals for the specific property before proceeding.",
  },
  {
    q: "Can you help me get a home loan or plot loan?",
    a: "We can help coordinate information with banks and housing finance companies for plot loans and EMI options. Loan eligibility, funding percentage and approval depend on the lender and your profile, so final terms should be confirmed directly with your preferred lender.",
  },
  {
    q: "Do you offer site visits to projects?",
    a: "Yes. Site visits can be coordinated for listed projects. Contact our team with your preferred dates and locations, and we can help arrange a visit so you can see the project, layout and surroundings in person.",
  },
  {
    q: "Do you charge any brokerage or service fee?",
    a: "Service-related charges, if applicable, are communicated upfront. We aim to keep pricing and process transparent so buyers understand what they are paying for before proceeding.",
  },
  {
    q: "Do you support NRI buyers?",
    a: "Yes. Many NRI and out-of-state buyers explore property in Hyderabad remotely. We can share documented project information, coordinate site visits through a trusted contact and help guide the documentation review process.",
  },
  {
    q: "What documents should I check before buying a property?",
    a: "Buyers should review the layout approval (HMDA/DTCP), LP number, mother deed, encumbrance certificate, revenue records, layout plan, RERA registration where applicable and any other project-specific documents. It is advisable to have these reviewed by a qualified legal professional.",
  },
];

const seoFaqs = [
  {
    q: "What is a Power of Attorney in a property transaction?",
    a: "A Power of Attorney (POA) is a registered legal instrument authorizing a trusted representative to act on an owner's behalf for specified property matters, such as signing sale deeds or completing registration when the principal is unavailable or residing abroad.",
  },
  {
    q: "Who can witness a property document?",
    a: "Any adult of sound mind who is legally competent to contract (typically two witnesses for a sale deed or conveyance deed) can witness a property document by signing with valid identity details at the sub-registrar office.",
  },
  {
    q: "Can NRIs purchase property in India?",
    a: "Yes. Non-Resident Indians (NRIs) can purchase residential or Commercial Properties in India under FEMA guidelines using funds remitted through banking channels or NRE/NRO/FCNR accounts, though agricultural land generally requires prior RBI permission.",
  },
  {
    q: "What is an Encumbrance Certificate (EC)?",
    a: "An Encumbrance Certificate (EC) is an official sub-registrar record showing whether a property is free from legal or financial liabilities such as active mortgages, liens, or registered encumbrances over a specified period.",
  },
  {
    q: "What is property appraisal and why does it matter?",
    a: "Property appraisal evaluates location, infrastructure, layout approvals and comparable locality benchmarks to help buyers make well-informed decisions.",
  },
  {
    q: "How do I choose the right real estate service in Hyderabad?",
    a: "Look for an advisory team offering clear documentation support, responsive communication, local corridor knowledge and transparent guidance from site visits through registration.",
  },
  {
    q: "What makes a property a good long-term investment?",
    a: "Location, connectivity, infrastructure growth, clear title, applicable approvals and surrounding development are key factors. Independent legal review is always recommended before purchase.",
  },
];

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [...faqs, ...seoFaqs].map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: {
      "@type": "Answer",
      text: a,
    },
  })),
};

export default function ServicesClient() {
  return (
    <div className="aarna-site">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData),
        }}
      />
      <div>
        {/* HERO */}
        <section className="aa-hero">
          <div className="aa-wrap aa-hero-grid">
            <div className="aa-hero-copy">
              <div className="aa-kicker">Real estate services</div>
              <h1>
                Services built
                <br />
                around your search.
              </h1>
              <p>
                From property valuation and RERA-registered project access to
                guided site visits, documentation coordination, and ongoing
                maintenance support — Aarna Infra Developers helps buyers across
                Hyderabad explore open plots, farmlands, villas, apartments
                &amp; Commercial Properties with complete clarity.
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
                src="/img/mission-delivery.jpg"
                alt="Guided site visits and property services by Aarna Infra Developers in Hyderabad"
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
              <span>Aarna in numbers</span>
              {highlights.map((item) => (
                <div className="aa-stat" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHAT WE DO */}
        <section className="aa-section aa-wrap aa-story-grid">
          <div className="aa-story-img">
            <Image
              src="/img/vision-architecture.jpg"
              alt="Master-planned plotted communities and residential developments by Aarna Infra Developers"
              width={1200}
              height={675}
              loading="lazy"
            />
          </div>
          <div className="aa-story-copy">
            <div className="aa-kicker">What we do</div>
            <h2>Real estate services designed around you.</h2>
            <p>
              Aarna Infra Developers offers real estate services built around
              clarity, communication and follow-through. From property appraisal
              and premium quality project access to customer support and
              maintenance assistance, we aim to make the property search
              process more organized for buyers across Hyderabad.
            </p>
            <p>
              Our services cover residential open plots, villas, independent
              houses, apartments, farmland &amp; Commercial Properties. Whether
              you are buying your first plot, comparing villa options or
              exploring land for long-term investment, our team can help
              coordinate information and site visits so you can make decisions
              with a clearer picture.
            </p>
            <div className="aa-values">
              <div>
                <strong>Hassle-free transactions</strong>
                <span>
                  From enquiry to site visit, documentation and registration —
                  support at every stage.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* CORE SERVICES GRID */}
        <section className="aa-section aa-band">
          <div className="aa-wrap">
            <div className="aa-heading">
              <div>
                <div className="aa-kicker">Core services</div>
                <h2>Our four pillars of service.</h2>
                <p>
                  Appraisal, premium project access, customer support and
                  maintenance assistance — each designed to make your property
                  journey smoother.
                </p>
              </div>
            </div>
            <div className="aa-grid-4">
              {services.map((service) => (
                <article className="aa-card" key={service.title}>
                  <span className="aa-label">{service.tagline}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DETAILED CORE SERVICES */}
        <section className="aa-section aa-wrap">
          <div className="aa-heading">
            <div>
              <div className="aa-kicker">In detail</div>
              <h2>What each service includes.</h2>
              <p>
                A closer look at how our core services support buyers at each
                stage of the property search.
              </p>
            </div>
          </div>
          <div className="grid gap-6">
            {coreServices.map((service) => (
              <article className="aa-card" key={service.number}>
                <div className="aa-grid-2" style={{ alignItems: "start" }}>
                  <div>
                    <span className="aa-label">Service {service.number}</span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <Link className="aa-text-link" href="/contact">
                      Enquire ↗
                    </Link>
                  </div>
                  <ul className="aa-points">
                    {service.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ADDITIONAL SERVICES */}
        <section className="aa-section aa-band-sage">
          <div className="aa-wrap">
            <div className="aa-heading">
              <div>
                <div className="aa-kicker">More support</div>
                <h2>Additional services we offer.</h2>
                <p>
                  Beyond the core services, our team supports buyers with
                  documentation, loans, site visits and more.
                </p>
              </div>
            </div>
            <div className="aa-grid-3">
              {additionalServices.map((service) => (
                <article className="aa-card" key={service.title}>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="aa-section aa-wrap">
          <div className="aa-heading">
            <div>
              <div className="aa-kicker">Why Aarna Infra</div>
              <h2>Why choose our real estate services.</h2>
              <p>
                Experience, transparency and support that make the property
                search feel clearer from the first enquiry.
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
        </section>

        {/* PROCESS */}
        <section className="aa-section aa-band">
          <div className="aa-wrap">
            <div className="aa-heading">
              <div>
                <div className="aa-kicker">How it works</div>
                <h2>Our service process.</h2>
                <p>
                  Four simple steps from sharing your requirements to moving
                  ahead with confidence.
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

        {/* FAQ */}
        <section className="aa-section aa-wrap">
          <div className="aa-faq aa-faq--single">
            <div>
              <div className="aa-kicker">Answers</div>
              <h2>Frequently asked questions.</h2>
              <p>
                Quick answers to common questions about our real estate
                services, documentation and the property search process.
              </p>
            </div>
            <div>
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}

              <h3
                style={{
                  fontSize: 22,
                  margin: "36px 0 12px",
                }}
              >
                Property service insights
              </h3>

              {seoFaqs.map((f) => (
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
          <div className="aa-prose rounded-3xl border border-black/10 bg-white p-6 shadow-sm sm:p-10 lg:p-14">
            <div className="aa-kicker">Aarna Infra Developers</div>
            <h2>Real estate services in Hyderabad.</h2>

            <p>
              Aarna Infra Developers offers real estate services designed to
              help buyers navigate the property market in Hyderabad with
              clarity. Our services include property appraisal and valuation
              support, access to premium quality RERA registered projects,
              customer support through the buying process and in-house
              maintenance assistance for property owners.
            </p>

            <p>
              Whether you are exploring open plots in growth corridors like
              Shadnagar, Kothur, Kadthal, Kollur, Mokila or Tellapur, or
              comparing villas and apartments closer to the city, our team aims
              to provide the information and coordination you need to make a
              well-informed decision.
            </p>

            <h3>Property appraisal and valuation support</h3>

            <p>
              Property appraisal helps you understand whether the asking price
              of a plot, villa or apartment aligns with the local market. Our
              appraisal support reviews location, connectivity, infrastructure,
              applicable approvals and comparable pricing to give you a clearer
              picture before you negotiate or book.
            </p>

            <p>
              This is guidance to support your decision-making and does not
              replace a formal valuation report from a licensed valuer. For any
              purchase, we encourage buyers to conduct independent research and
              review all relevant documents.
            </p>

            <h3>Premium quality projects and RERA registered properties</h3>

            <p>
              We list projects with RERA registration where applicable and
              present available project details so you can compare layout
              features, amenities, location potential and pricing. RERA
              registration supports buyer protection and clearer project
              accountability, and buyers should always confirm the registration
              details for the specific project they are considering.
            </p>

            <p>
              Our property categories include residential open plots, villa
              plots, gated-community plots, apartments, independent houses,
              farmland &amp; Commercial Properties. Each category has different
              documentation and approval requirements, and we can help
              coordinate the information you need to review.
            </p>

            <h3>Customer support throughout your property search</h3>

            <p>
              Our customer support covers project enquiries, price sheet
              sharing, site visit coordination, documentation guidance and
              post-booking assistance. We aim to keep the process straightforward
              so you can move at your own pace without pressure to decide before
              you are ready.
            </p>

            <p>
              Site visits are a key part of the process. Seeing the layout,
              surrounding infrastructure and access roads in person helps you
              compare projects more realistically than reviewing photos alone.
              Our team can coordinate visit schedules based on your preferred
              dates and locations.
            </p>

            <h3>Property maintenance assistance</h3>

            <p>
              An in-house maintenance team can support property improvements
              and specification requirements after purchase. This is useful
              for plot owners planning construction and for villa owners
              managing ongoing upkeep. Support can include coordination on
              improvement specifications and local vendor guidance.
            </p>

            <h3>Documentation and legal review guidance</h3>

            <p>
              Documentation is a critical part of any property purchase. Buyers
              should review the sale deed, mother deed, encumbrance
              certificate, revenue records, approved layout plan, RERA
              registration where applicable and any project-specific documents
              before proceeding. We can help coordinate the information you
              need, but independent legal review by a qualified professional is
              always recommended.
            </p>

            <h3>Home loan and EMI assistance</h3>

            <p>
              Several banks and housing finance companies offer plot loans and
              home loans for approved projects. We can help coordinate
              information with lenders, but loan eligibility, funding
              percentage and approval terms should be confirmed directly with
              your preferred lender.
            </p>

            <h3>NRI and out-of-state buyer services</h3>

            <p>
              Many NRI and out-of-state buyers explore property in Hyderabad
              remotely. In such cases, it helps to coordinate site visits
              through a trusted contact, request documented project information
              and have documents reviewed by a legal professional in India
              before proceeding. Our team can share project details and
              coordinate site visits to support your property search.
            </p>

            <h3>Choosing the right real estate service in Hyderabad</h3>

            <p>
              When comparing real estate services, look for clear project
              information, transparent pricing, documentation guidance and
              responsive support. Local market experience and familiarity with
              approvals and growth corridors also help. Buyers should avoid
              relying solely on promotional claims and should verify the
              specific details of each property independently.
            </p>

            <h3>Contact Aarna Infra Developers</h3>

            <p>
              Looking for property information or real estate services in
              Hyderabad? Contact Aarna Infra Developers to enquire about
              listed projects, request further details or arrange a site visit
              with our team.
            </p>

            <p>
              Message us on WhatsApp or visit our{" "}
              <Link href="/contact">contact page</Link> to get in touch.
            </p>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="aa-contact">
          <div className="aa-wrap aa-contact-grid">
            <div>
              <h2>Ready to explore our services?</h2>
              <p>
                Contact our team to discuss available property options, request
                project details or arrange a site visit.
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
