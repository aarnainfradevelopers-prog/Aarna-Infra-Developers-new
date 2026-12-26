import Image from "next/image";
import Link from "next/link";

export type CorridorProject = {
  name: string;
  href: string;
  image: string;
  alt: string;
  location: string;
  extent: string;
  plotSizes: string;
  approvals: string;
  description: string;
};

export type CorridorUpdate = {
  title: string;
  status: "Operational" | "Under construction" | "Officially approved" | "Proposed";
  note: string;
  verifiedDate: string;
};

export type CorridorFaq = {
  question: string;
  answer: string;
};

export type LocationLandingProps = {
  slug: string;
  kicker: string;
  h1: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  heroCaptionTitle: string;
  heroCaptionSub: string;
  corridorStats: { label: string; value: string }[];
  overviewTitle: string;
  overviewParagraphs: string[];
  projects: CorridorProject[];
  infrastructureTitle: string;
  infrastructureUpdates: CorridorUpdate[];
  dueDiligenceItems: string[];
  faqs: CorridorFaq[];
  relatedLinks: { label: string; href: string }[];
};

const statusBadgeStyles: Record<CorridorUpdate["status"], string> = {
  Operational: "border-[#b3c2b0] bg-[#e5e9e0] text-[#304237]",
  "Under construction": "border-[#93b4d0] bg-[#eef4f8] text-[#274b69]",
  "Officially approved": "border-[#d8c196] bg-[#faf4e8] text-[#78571e]",
  Proposed: "border-[#ddd8ce] bg-[#f5f1e9] text-[#5c6860]",
};

export default function LocationLandingPage({
  slug,
  kicker,
  h1,
  subtitle,
  heroImage,
  heroAlt,
  heroCaptionTitle,
  heroCaptionSub,
  corridorStats,
  overviewTitle,
  overviewParagraphs,
  projects,
  infrastructureTitle,
  infrastructureUpdates,
  dueDiligenceItems,
  faqs,
  relatedLinks,
}: LocationLandingProps) {
  const siteUrl = "https://aarnainfradevelopers.com";
  const pageUrl = `${siteUrl}${slug}`;

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Open Plots",
          item: `${siteUrl}/openplots`,
        },
        { "@type": "ListItem", position: 3, name: h1, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <div className="aarna-site">
      {schemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}

      {/* Hero */}
      <section className="aa-hero">
        <div className="aa-wrap aa-hero-grid">
          <div className="aa-hero-copy">
            <div className="aa-kicker">{kicker}</div>
            <h1>{h1}</h1>
            <p>{subtitle}</p>
            <div className="aa-actions">
              <a className="aa-btn" href="#corridor-projects">
                View listed projects <span aria-hidden="true">↗</span>
              </a>
              <Link className="aa-btn aa-outline" href="/contact">
                Book a site visit
              </Link>
            </div>
          </div>

          <div className="aa-hero-visual">
            <Image
              src={heroImage}
              alt={heroAlt}
              width={900}
              height={620}
              priority
            />
            <div className="aa-hero-caption">
              <span>{heroCaptionTitle}</span>
              <span>{heroCaptionSub}</span>
            </div>
          </div>
        </div>

        <div className="aa-quick">
          <div className="aa-wrap aa-quick-grid">
            <span>Corridor snapshot</span>
            {corridorStats.map((stat) => (
              <div className="aa-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Listed Projects */}
      <section id="corridor-projects" className="aa-section aa-wrap">
        <div className="aa-heading">
          <div>
            <div className="aa-kicker">Available projects</div>
            <h2>Projects in this corridor.</h2>
            <p>
              Explore listed open plot opportunities with layout approvals, plot
              dimensions and site visit options.
            </p>
          </div>
          <Link className="aa-text-link" href="/projects">
            All Aarna projects ↗
          </Link>
        </div>

        <div className="aa-grid-2">
          {projects.map((project) => (
            <article className="aa-card flex flex-col justify-between" key={project.name}>
              <div>
                <Link href={project.href} aria-label={`View ${project.name}`}>
                  <div className="relative mb-5 h-60 w-full overflow-hidden bg-[#e5e9e0]">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 850px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </Link>
                <span className="aa-label">{project.location}</span>
                <h3>{project.name}</h3>
                <p className="mt-2">{project.description}</p>

                <dl className="mt-4 grid grid-cols-1 gap-2 border-t border-[#ddd8ce] pt-4 text-[13px] sm:grid-cols-3">
                  <div>
                    <dt className="font-semibold text-[#5c6860]">Extent</dt>
                    <dd className="font-bold text-[#28332d]">{project.extent}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#5c6860]">Plot Sizes</dt>
                    <dd className="font-bold text-[#28332d]">{project.plotSizes}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#5c6860]">Highlights</dt>
                    <dd className="font-bold text-[#405448]">{project.approvals}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#ddd8ce] pt-4">
                <Link className="aa-text-link" href={project.href}>
                  Explore {project.name} ↗
                </Link>
                <Link className="aa-text-link" href="/contact">
                  Book site visit ↗
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Corridor Overview & Due Diligence */}
      <section className="aa-section aa-band">
        <div className="aa-wrap aa-story-grid">
          <div className="aa-story-copy">
            <div className="aa-kicker">Location intelligence</div>
            <h2>{overviewTitle}</h2>
            {overviewParagraphs.map((paragraph, idx) => (
              <p key={idx} className={idx > 0 ? "mt-4" : ""}>
                {paragraph}
              </p>
            ))}
            <div className="mt-6 flex flex-wrap gap-5">
              {relatedLinks.map((item) => (
                <Link className="aa-text-link" href={item.href} key={item.href}>
                  {item.label} ↗
                </Link>
              ))}
            </div>
          </div>

          <div className="aa-card">
            <span className="aa-label">Buyer checklist</span>
            <h3>Documents &amp; Verification</h3>
            <p className="mb-4">
              Verify these core layout records and site essentials before
              completing any plot purchase:
            </p>
            <ul className="aa-points">
              {dueDiligenceItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Infrastructure Tracker */}
      <section className="aa-section aa-wrap">
        <div className="aa-heading">
          <div>
            <div className="aa-kicker">Aarna Market Intelligence</div>
            <h2>{infrastructureTitle}</h2>
            <p>
              Status classification distinguishes operational highways and
              towns from proposed infrastructure so buyers can evaluate timelines
              realistically.
            </p>
          </div>
          <Link className="aa-text-link" href="/hmda-master-plan">
            HMDA Master Plan maps ↗
          </Link>
        </div>

        <div className="aa-grid-3">
          {infrastructureUpdates.map((item) => (
            <article className="aa-card" key={item.title}>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                    statusBadgeStyles[item.status]
                  }`}
                >
                  {item.status}
                </span>
                <span className="text-[11px] text-[#5c6860]">{item.verifiedDate}</span>
              </div>
              <h3 className="mt-3 !text-[19px]">{item.title}</h3>
              <p className="mt-2">{item.note}</p>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="aa-section aa-guide">
        <div className="aa-wrap aa-faq">
          <div>
            <div className="aa-kicker">Corridor FAQ</div>
            <h2>Questions about buying here.</h2>
            <p>
              Practical answers on approvals, connectivity and site visits.
            </p>
          </div>
          <div>
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="aa-contact">
        <div className="aa-wrap aa-contact-grid">
          <div>
            <h2>Arrange a guided site visit.</h2>
            <p>
              Compare plots in person, review approval copies and discuss loan
              coordination with Aarna Infra Developers.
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
  );
}
