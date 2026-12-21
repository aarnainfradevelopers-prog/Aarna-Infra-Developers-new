import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogArticles } from "./articles";

export const metadata: Metadata = {
  title: "Real Estate Blogs & Property Investment Tips",
  description:
    "Explore real estate blogs, open plot buying guides, property investment tips, HMDA and DTCP information, and property market insights.",
  keywords: [
    "real estate blogs Hyderabad",
    "open plot buying guide",
    "property investment tips Telangana",
    "plot documents checklist",
    "Aarna Infra Developers",
  ],
  authors: [{ name: "Aarna Infra Developers" }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://aarnainfradevelopers.com/blogs",
  },
  openGraph: {
    title: "Real Estate Blogs & Property Investment Tips",
    description:
      "Read practical property guides for plot buyers, with information about documents, location checks, approvals, and investment risks.",
    url: "https://aarnainfradevelopers.com/blogs",
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/img/projects/hyderabad-real-estate-projects.jpeg",
        alt: "Property buying guides and real estate articles by Aarna Infra Developers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Estate Blogs & Property Investment Tips",
    description:
      "Practical guides to buying plots, checking property documents, and assessing locations in Hyderabad and Telangana.",
    images: ["/img/projects/hyderabad-real-estate-projects.jpeg"],
    site: "@Aarnainfradev",
  },
};

const categories = [
  {
    title: "Property Guides",
    text: "Learn about plot selection, documentation, and the buying process.",
  },
  {
    title: "Investment Insights",
    text: "Evaluate location, connectivity, and other property investment factors.",
  },
  {
    title: "Buyer Resources",
    text: "Find practical checklists and questions to ask before purchasing land.",
  },
];

export default function BlogsPage() {
  return (
    <div className="aarna-site">
      <div>
        {/* HERO */}
        <section className="aa-hero">
          <div className="aa-wrap aa-hero-grid">
            <div className="aa-hero-copy">
              <div className="aa-kicker">Insights &amp; guidance</div>
              <h1>
                Real estate insights
                <br />
                for smarter decisions.
              </h1>
              <p>
                Discover property buying guides, plot investment insights,
                documentation tips, and practical information to help you make
                informed real estate decisions.
              </p>
              <div className="aa-actions">
                <a className="aa-btn" href="#latest-blogs">
                  Explore articles <span aria-hidden="true">↓</span>
                </a>
                <Link className="aa-btn aa-outline" href="/contact">
                  Speak to our team
                </Link>
              </div>
            </div>
            <div className="aa-hero-visual">
              <Image
                src="/img/legal-docs-editorial.jpg"
                alt="Property buying guides, layout plans and documentation insights by Aarna Infra Developers"
                width={1600}
                height={900}
                priority
              />
              <div className="aa-hero-caption">
                <span>Building Dreams. Delivering Excellence.</span>
                <span>Aarna Property Insights · Hyderabad</span>
              </div>
            </div>
          </div>
        </section>

        {/* INTRO CARDS */}
        <section className="aa-section aa-wrap">
          <div className="aa-grid-3">
            {categories.map((item) => (
              <article className="aa-card" key={item.title}>
                <span className="aa-label">Aarna insights</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* BLOG GRID */}
        <section id="latest-blogs" className="aa-section aa-wrap">
          <div className="aa-heading">
            <div>
              <div className="aa-kicker">Our blog</div>
              <h2>Latest real estate articles.</h2>
              <p>
                Browse our guides to learn about property documentation, plot
                selection, and real estate investment considerations.
              </p>
            </div>
          </div>
          <div className="aa-projects">
            {blogArticles.map((blog) => (
              <article className="aa-project" key={blog.slug}>
                <Link href={`/blogs/${blog.slug}`} aria-label={`Read ${blog.title}`}>
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    width={800}
                    height={530}
                    loading="lazy"
                  />
                </Link>
                <div className="aa-project-info">
                  <span className="aa-label">{blog.category}</span>
                  <h3>{blog.title}</h3>
                  <p>{blog.description}</p>
                  <Link className="aa-text-link" href={`/blogs/${blog.slug}`}>
                    Read article ↗
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="aa-contact">
          <div className="aa-wrap aa-contact-grid">
            <div>
              <h2>Planning to buy a plot?</h2>
              <p>
                Contact Aarna Infra Developers to enquire about available
                projects and arrange a site visit.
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
