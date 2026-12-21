
import type { Metadata } from "next";
import Link from "next/link";
import Container from "../components/Container";

export const metadata: Metadata = {
  title: "Terms of Service | Aarna Infra Developers",
  description:
    "Read the Terms of Service for using the Aarna Infra Developers website, exploring real estate projects and submitting property enquiries.",
  alternates: {
    canonical: "/terms-of-service",
  },
  openGraph: {
    title: "Terms of Service | Aarna Infra Developers",
    description:
      "Review the terms for using the Aarna Infra Developers website and submitting property enquiries.",
    url: "https://aarnainfradevelopers.com/terms-of-service",
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Terms of Service | Aarna Infra Developers",
    description:
      "Read the website terms for Aarna Infra Developers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const terms = [
  {
    title: "1. Acceptance of These Terms",
    body: (
      <p>
        By accessing or using the Aarna Infra Developers website, you
        agree to these Terms of Service and applicable laws. If you do
        not agree, please discontinue use of the website. These terms
        apply to website use and do not replace any separate written
        agreement signed for a property transaction.
      </p>
    ),
  },
  {
    title: "2. Website Information and Property Listings",
    body: (
      <p>
        We aim to present useful information about real estate projects,
        open plots, farm lands, apartments, villas and related services.
        Project details, prices, sizes, availability, amenities,
        approvals, timelines and other specifications may change and
        should be independently verified before making a decision.
        Images, illustrations and sample layouts may be representative
        rather than exact depictions of the final property.
      </p>
    ),
  },
  {
    title: "3. No Guarantee of Availability or Returns",
    body: (
      <p>
        Website content is provided for general informational purposes.
        Unless expressly confirmed in a valid written agreement, we do
        not guarantee that a property will remain available at a
        particular price or that an investment will produce a specific
        return, appreciation or rental income. Past performance or
        projected returns should not be treated as a guarantee of
        future results.
      </p>
    ),
  },
  {
    title: "4. Enquiries and Communication",
    body: (
      <p>
        Submitting a form, calling our team or contacting us through
        WhatsApp does not by itself create a booking, sale agreement,
        brokerage arrangement or other binding property contract.
        Any booking, payment, allotment or transaction is subject to
        the relevant documents, verified terms and applicable law.
      </p>
    ),
  },
  {
    title: "5. User Responsibilities",
    body: (
      <ul className="list-disc space-y-2 pl-6">
        <li>Provide accurate information when submitting an enquiry.</li>
        <li>Use the website only for lawful purposes.</li>
        <li>Do not attempt to disrupt, damage or gain unauthorised access to the website.</li>
        <li>Do not upload malicious code or misuse website forms.</li>
        <li>Respect applicable intellectual property rights.</li>
      </ul>
    ),
  },
  {
    title: "6. Intellectual Property",
    body: (
      <p>
        Website text, branding, logos, design elements, photographs
        and other materials may be owned by Aarna Infra Developers or
        their respective rights holders. You may not reproduce,
        redistribute or commercially exploit protected materials
        without permission, except where permitted by applicable law.
      </p>
    ),
  },
  {
    title: "7. Third-Party Links and Services",
    body: (
      <p>
        Our website may link to external websites, social media
        platforms, maps or messaging services. These services are
        controlled by their respective providers. We are not
        responsible for their content, availability or privacy
        practices. Your use of those services is subject to their
        own terms and policies.
      </p>
    ),
  },
  {
    title: "8. Limitation of Liability",
    body: (
      <p>
        To the extent permitted by applicable law, Aarna Infra
        Developers will not be responsible for losses arising solely
        from reliance on incomplete or outdated general website
        information, temporary website interruptions or third-party
        services outside our reasonable control. Nothing in these
        terms excludes or limits liability where such exclusion or
        limitation is prohibited by law.
      </p>
    ),
  },
  {
    title: "9. Property Due Diligence",
    body: (
      <p>
        Before making a property purchase or payment, users should
        independently verify ownership and title, applicable land-use
        permissions, approvals, encumbrances, project registration
        where applicable, exact measurements, payment conditions and
        contractual documents with the appropriate authorities and
        qualified professionals. Website information alone should not
        be treated as legal or financial advice.
      </p>
    ),
  },
  {
    title: "10. Privacy",
    body: (
      <p>
        Information submitted through our website and enquiry channels
        is handled in accordance with our{" "}
        <Link
          href="/privacy-policy"
          className="font-semibold text-[#292321] underline decoration-[#b6b600] underline-offset-4 hover:text-green-700"
        >
          Privacy Policy
        </Link>
        . Please review that policy to understand our information
        handling practices.
      </p>
    ),
  },
  {
    title: "11. Changes to These Terms",
    body: (
      <p>
        We may revise these terms to reflect changes in our website,
        services or legal requirements. Updates will be published on
        this page with a revised date. Your use of the website after
        an update constitutes acceptance only to the extent recognised
        by applicable law.
      </p>
    ),
  },
  {
    title: "12. Governing Law",
    body: (
      <p>
        These terms are subject to applicable laws of India. Any
        dispute concerning website use will be handled by the
        competent courts or forums having jurisdiction, as determined
        under applicable law.
      </p>
    ),
  },
];

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-[#f7f8f4] text-slate-800">
      <section className="relative overflow-hidden bg-[#1A1617] py-16 text-white sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#B59054]/10 blur-3xl"
        />

        <Container className="relative">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 text-sm text-white/65"
          >
            <Link href="/" className="hover:text-[#B59054]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#B59054]">Terms of Service</span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B59054]">
            Website Terms
          </p>

          <h1 className="mt-4 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">
            Terms of Service
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Please review these terms before using our website,
            exploring property listings or submitting an enquiry.
          </p>

          <p className="mt-5 text-xs text-white/50">
            Last updated: 21 October 2026
          </p>
        </Container>
      </section>

      <Container className="py-10 sm:py-14 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-12">
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
            <h2 className="font-extrabold text-[#292321]">
              On this page
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#857A70]">
              {terms.map((term, index) => (
                <li key={term.title}>
                  <a
                    href={`#terms-${index + 1}`}
                    className="transition hover:text-[#292321]"
                  >
                    {term.title.replace(/^\d+\.\s*/, "")}
                  </a>
                </li>
              ))}
              <li>
                <a href="#terms-contact" className="hover:text-[#292321]">
                  Contact Us
                </a>
              </li>
            </ul>
          </aside>

          <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
            <p className="text-sm leading-8 text-[#857A70]">
              These terms describe the general conditions for using
              the Aarna Infra Developers website. Please read them
              carefully. Specific property transactions remain subject
              to their own applicable agreements and documentation.
            </p>

            <div className="mt-8 space-y-9">
              {terms.map((term, index) => (
                <section
                  key={term.title}
                  id={`terms-${index + 1}`}
                  className="scroll-mt-24 border-b border-slate-100 pb-8 last:border-0"
                >
                  <h2 className="text-lg font-extrabold leading-snug text-[#292321] sm:text-xl">
                    {term.title}
                  </h2>
                  <div className="mt-4 space-y-3 text-sm leading-8 text-[#857A70] sm:text-base">
                    {term.body}
                  </div>
                </section>
              ))}
            </div>

            <section
              id="terms-contact"
              className="mt-4 scroll-mt-24 rounded-2xl bg-[#1A1617] p-6 text-white sm:p-8"
            >
              <h2 className="text-xl font-extrabold">
                Questions About These Terms?
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/75">
                Contact our team if you have questions about website
                use or property enquiries.
              </p>
              <div className="mt-5 space-y-3 text-sm">
                <p>
                  Email:{" "}
                  <a
                    href="mailto:info@aarnainfradevelopers.com"
                    className="break-all font-semibold text-[#B59054] hover:underline"
                  >
                    info@aarnainfradevelopers.com
                  </a>
                </p>
                <p>
                  Support:{" "}
                  <Link href="/contact" className="text-[#B59054]">
                    Contact Us Page
                  </Link>
                </p>
              </div>

              <Link
                href="/contact"
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#780202] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#780202]"
              >
                Contact Our Team
              </Link>
            </section>

            <p className="mt-8 text-xs leading-6 text-slate-500">
              These terms are a general website-use template and
              should be reviewed by a qualified legal professional
              before publication.
            </p>
          </article>
        </div>
      </Container>
    </main>
  );
}
