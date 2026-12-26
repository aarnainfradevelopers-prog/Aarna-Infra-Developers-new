import Link from "next/link";

type FaqItem = {
  q: string;
  a: string;
};

type RelatedLink = {
  label: string;
  href: string;
};

type ProjectStructuredDataProps = {
  name: string;
  pageUrl: string;
  categoryName: string;
  categoryUrl: string;
  faqs: readonly FaqItem[];
  relatedLinks?: readonly RelatedLink[];
};

const siteUrl = "https://aarnainfradevelopers.com";

export function ProjectJsonLd({
  name,
  pageUrl,
  categoryName,
  categoryUrl,
  faqs,
}: Omit<ProjectStructuredDataProps, "relatedLinks">) {
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Projects",
          item: `${siteUrl}/projects`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: categoryName,
          item: `${siteUrl}${categoryUrl}`,
        },
        {
          "@type": "ListItem",
          position: 4,
          name,
          item: pageUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  );
}

export function CorridorRelatedLinks({
  links,
}: {
  links: readonly RelatedLink[];
}) {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-12 sm:px-8 lg:px-12">
      <div className="rounded-2xl border border-black/10 bg-white p-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#405448]">
          Corridor Guides &amp; Related Projects
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#ddd8ce] bg-[#F9F6EF] px-4 py-2 text-xs font-bold text-[#28332d] transition hover:border-[#405448] hover:bg-[#e5e9e0]"
            >
              {item.label} <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
