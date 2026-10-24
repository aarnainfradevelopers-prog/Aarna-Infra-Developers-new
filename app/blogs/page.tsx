import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Real Estate Blogs & Property Investment Tips",
  description:
    "Explore real estate blogs, open plot buying guides, property investment tips, HMDA and DTCP information, and property market insights.",
  alternates: {
    canonical: "https://aarnainfradevelopers.com/blogs",
  },
};


const blogs = [
  {
    category: "Investment",
    title: "Why Investing in Open Plots Can Be a Long-Term Opportunity",
    description:
      "Understand important factors to evaluate before investing in open plots, including location, infrastructure, approvals, and future development.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
    date: "Investment Guide",
    slug: "open-plots-investment-guide",
  },
  {
    category: "Buying Guide",
    title: "Important Documents to Check Before Buying a Plot",
    description:
      "Learn which ownership records, layout permissions, encumbrance details, and registration documents to verify before purchasing land.",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=85",
    date: "Property Guide",
    slug: "documents-to-check-before-buying-a-plot",
  },
  {
    category: "Locations",
    title: "Things to Consider When Buying Plots in Shadnagar",
    description:
      "Explore the factors that matter when comparing plot locations, including road access, infrastructure, nearby facilities, and connectivity.",
    image:
      "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1200&q=85",
    date: "Location Guide",
    slug: "plots-in-shadnagar-buying-guide",
  },
  {
    category: "Legal Guide",
    title: "DTCP and RERA: What Plot Buyers Should Understand",
    description:
      "Understand the purpose of planning permissions and applicable real estate registrations, and learn how to verify project details.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    date: "Legal Guide",
    slug: "dtcp-rera-guide-for-plot-buyers",
  },
  {
    category: "Investment",
    title: "How to Evaluate a Property Location Before Investing",
    description:
      "Compare access roads, employment hubs, public infrastructure, local development, and the documents available for a property.",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=85",
    date: "Investment Guide",
    slug: "how-to-evaluate-property-location",
  },
  {
    category: "Buying Guide",
    title: "A Practical Checklist for First-Time Plot Buyers",
    description:
      "Use this checklist to compare budgets, plot dimensions, legal documents, registration costs, and site conditions before making a decision.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",
    date: "Buyer Checklist",
    slug: "first-time-plot-buyers-checklist",
  },
];


const categories = [
  "All",
  "Investment",
  "Buying Guide",
  "Locations",
  "Legal Guide",
];

export default function BlogsPage() {
  return (
    <main
      className={`${montserrat.className} min-h-screen bg-white text-slate-900`}
    >
      {/* Hero */}


<section
  className={`${montserrat.className} relative isolate overflow-hidden bg-white text-white`}
>
  {/* Decorative background */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -right-20 -top-28 -z-10 h-80 w-80 rounded-full border-[40px] border-white/[0.04]"
  />

  <div
    aria-hidden="true"
    className="pointer-events-none absolute -bottom-36 -left-20 -z-10 h-80 w-80 rounded-full bg-yellow-400/10 blur-3xl"
  />

  <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
    {/* Breadcrumb */}
    <nav
      aria-label="Breadcrumb"
      className="mb-8 flex items-center gap-3 text-sm font-medium text-white/65"
    >
      <Link
        href="/"
        className="transition-colors duration-200 hover:text-yellow-300"
      >
        Home
      </Link>

      <span aria-hidden="true" className="text-white/35">
        /
      </span>

      <span aria-current="page" className="font-semibold text-yellow-300">
        Blogs
      </span>
    </nav>

    {/* Section label */}
    
    {/* Main heading */}
   <h1 className="max-w-4xl text-3xl font-extrabold leading-[1.2] tracking-tight sm:text-5xl lg:text-5xl">
  <span className="block text-black">Real Estate Insights</span>
  <span className="mt-1 block text-[#800000]">
    for Smarter Decisions
  </span>
</h1>

    {/* Description */}
    <p className="mt-6 max-w-2xl text-sm font-normal leading-7 text-black sm:text-base sm:leading-8 lg:text-lg">
      Discover property buying guides, plot investment insights,
      documentation tips, and practical information to help you make
      informed real estate decisions.
    </p>

    {/* CTA */}
    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
      <a
        href="#latest-blogs"
        className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-yellow-300 px-7 py-3.5 text-sm font-extrabold text-[#350000] shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#183323] sm:text-base"
      >
        Explore Articles
        <span aria-hidden="true" className="text-lg">
          →
        </span>
      </a>

      <span className="text-sm font-medium text-white/55">
        Property knowledge. Better decisions.
      </span>
    </div>

    {/* Bottom brand accent */}
    <div className="mt-12 h-px w-full max-w-4xl bg-gradient-to-r from-yellow-300/50 via-white/15 to-transparent sm:mt-16" />
  </div>
</section>


      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-black/5 bg-white p-6">
            <span className="text-3xl">🏡</span>
            <h2 className="mt-4 text-xl font-bold">Property Guides</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Learn about plot selection, documentation, and the buying
              process.
            </p>
          </div>

          <div className="rounded-2xl border border-black/5 bg-white p-6">
            <span className="text-3xl">📈</span>
            <h2 className="mt-4 text-xl font-bold">Investment Insights</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Evaluate location, connectivity, and other property investment
              factors.
            </p>
          </div>

          <div className="rounded-2xl border border-black/5 bg-white p-6">
            <span className="text-3xl">📋</span>
            <h2 className="mt-4 text-xl font-bold">Buyer Resources</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Find practical checklists and questions to ask before purchasing
              land.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section
        id="latest-blogs"
        className="mx-auto max-w-7xl scroll-mt-8 px-5 pb-20 sm:px-8 lg:px-12"
      >
        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#800000]">
            Our Blog
          </p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            Latest Real Estate Articles
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Browse our guides to learn about property documentation, plot
            selection, and real estate investment considerations.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <article
              key={blog.slug}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Link
                href={`/blogs/${blog.slug}`}
                aria-label={`Read ${blog.title}`}
                className="relative block h-56 overflow-hidden bg-slate-200"
              >
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-[#800000]">
                    {blog.category}
                  </span>
                  <span className="text-xs text-slate-500">{blog.date}</span>
                </div>

                <h3 className="mt-5 text-xl font-bold leading-snug transition group-hover:text-[#800000]">
                  <Link href={`/blogs/${blog.slug}`}>
                    {blog.title}
                  </Link>
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                  {blog.description}
                </p>

                <Link
                  href={`/blogs/${blog.slug}`}
                  className="mt-6 inline-flex items-center gap-2 font-bold text-[#800000]"
                >
                  Read Article <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-3xl bg-[#800000] p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-300">
              Planning to Buy a Plot?
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Let&apos;s Help You Explore Your Options
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/80">
              Contact Aarna Infra Developers to enquire about available
              projects and arrange a site visit.
            </p>
          </div>

          <a
            href="https://wa.me/919959354255"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-yellow-300 px-7 py-4 font-bold text-[#3B0909] transition hover:bg-white"
          >
            Enquire on WhatsApp ↗
          </a>
        </div>
      </section>
    </main>
  );
}