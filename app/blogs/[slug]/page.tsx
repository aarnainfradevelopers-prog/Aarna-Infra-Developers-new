import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogArticles } from "../articles";

const siteUrl = "https://aarnainfradevelopers.com";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return blogArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = blogArticles.find((item) => item.slug === slug);

  if (!article) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `${siteUrl}/blogs/${article.slug}`;

  return {
    title: article.title,
    description: article.description,
    keywords: [
      article.title,
      article.category,
      "property guide Hyderabad",
      "real estate Telangana",
      "Aarna Infra Developers",
    ],
    authors: [{ name: "Aarna Infra Developers" }],
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: article.title,
      description: article.description,
      url: canonicalUrl,
      siteName: "Aarna Infra Developers",
      locale: "en_IN",
      type: "article",
      images: [{ url: article.image, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [article.image],
      site: "@Aarnainfradev",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = blogArticles.find((item) => item.slug === slug);

  if (!article) notFound();

  const canonicalUrl = `${siteUrl}/blogs/${article.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: article.title,
        description: article.description,
        image: article.image,
        url: canonicalUrl,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonicalUrl,
        },
        author: {
          "@type": "Person",
          name: "Arjun Kommalapati",
          jobTitle: "Founder & CEO, Aarna Infra Developers",
          url: `${siteUrl}/about`,
        },
        dateModified: "2026-12-26",
        publisher: {
          "@type": "Organization",
          name: "Aarna Infra Developers",
          logo: {
            "@type": "ImageObject",
            url: `${siteUrl}/img/Logo.jpg`,
          },
        },
        inLanguage: "en-IN",
        articleSection: article.category,
      },
      {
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
            name: "Blogs",
            item: `${siteUrl}/blogs`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: article.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="aarna-site">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <div>
        <article className="aa-section aa-wrap" style={{ paddingTop: "clamp(40px,6vw,80px)" }}>
          <nav
            aria-label="Breadcrumb"
            className="aa-label"
            style={{ display: "flex", gap: 10, marginBottom: 26, textTransform: "none", letterSpacing: ".04em" }}
          >
            <Link href="/" className="aa-text-link" style={{ paddingBottom: 0, borderBottom: "none" }}>
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/blogs" className="aa-text-link" style={{ paddingBottom: 0, borderBottom: "none" }}>
              Blogs
            </Link>
            <span aria-hidden="true">/</span>
            <span>{article.category}</span>
          </nav>

          <header className="aa-prose" style={{ maxWidth: 860 }}>
            <div className="aa-kicker">
              {article.category} · Hyderabad &amp; Telangana
            </div>
            <h1
              style={{
                fontSize: "clamp(34px,4.4vw,56px)",
                lineHeight: 1.12,
                margin: "6px 0 20px",
              }}
            >
              {article.title}
            </h1>
            <p className="mb-4 text-[13px] font-semibold text-[#405448]">
              Editorial Guide · Reviewed by{" "}
              <Link href="/about" className="underline underline-offset-4 hover:text-[#751d32]">
                Arjun Kommalapati
              </Link>{" "}
              (Founder &amp; CEO, Aarna Infra Developers) · Updated December 2026
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.8 }}>{article.lead}</p>
          </header>

          <div
            className="aa-story-img"
            style={{ marginTop: 34, maxWidth: 896, marginInline: "auto" }}
          >
            <Image
              src={article.image}
              alt={article.title}
              width={1200}
              height={675}
              priority
              style={{ height: "auto", borderRadius: "2px 64px 2px 2px" }}
            />
          </div>

          <div className="aa-prose" style={{ marginTop: 48 }}>
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>

        {/* FAQ */}
        <section className="aa-section aa-wrap">
          <div className="aa-faq aa-faq--single" style={{ maxWidth: 860 }}>
            <div>
              <div className="aa-kicker">Answers</div>
              <h2>Frequently asked questions.</h2>
            </div>
            <div>
              {article.faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="aa-contact">
          <div className="aa-wrap aa-contact-grid">
            <div>
              <h2>Have a property question?</h2>
              <p>
                Contact Aarna Infra Developers to ask about listed projects,
                request current information, or arrange a site visit.
              </p>
            </div>
            <div className="aa-actions">
              <Link className="aa-btn" href="/contact">
                Contact our team ↗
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
