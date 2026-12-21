
import type { Metadata } from "next";
import Link from "next/link";
import Container from "../components/Container";

export const metadata: Metadata = {
  title: "Privacy Policy | Aarna Infra Developers",
  description:
    "Read the Aarna Infra Developers Privacy Policy to understand how we handle property enquiries, contact information, website usage and personal data.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Aarna Infra Developers",
    description:
      "Learn how Aarna Infra Developers handles personal information submitted through property enquiries and website forms.",
    url: "https://aarnainfradevelopers.com/privacy-policy",
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Privacy Policy | Aarna Infra Developers",
    description:
      "Read the privacy policy for Aarna Infra Developers' website and property enquiries.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const sections = [
  {
    title: "1. Information We Collect",
    content: (
      <>
        <p>
          When you contact Aarna Infra Developers through our website,
          enquiry forms, telephone or WhatsApp, we may collect information
          you voluntarily provide, such as your name, mobile number, email
          address, preferred property location, property requirements and
          message.
        </p>
        <p>
          Our website hosting, security and analytics tools may also
          process technical information, such as browser type, device
          information, pages visited and approximate usage data, depending
          on the tools enabled on our website.
        </p>
      </>
    ),
  },
  {
    title: "2. How We Use Your Information",
    content: (
      <ul className="list-disc space-y-2 pl-6">
        <li>To respond to property enquiries and requests for information.</li>
        <li>To share relevant project details and property availability.</li>
        <li>To arrange callbacks, site visits or follow-up communications.</li>
        <li>To maintain website security and improve our services.</li>
        <li>To meet applicable legal and regulatory requirements.</li>
      </ul>
    ),
  },
  {
    title: "3. Calls, WhatsApp and Enquiry Forms",
    content: (
      <p>
        If you call us, send a WhatsApp message or submit an enquiry,
        we may use the contact details you provide to respond to your
        request. WhatsApp and telephone services are operated by third
        parties and are subject to their respective privacy policies.
        Please avoid sending sensitive personal or financial information
        through ordinary enquiry channels.
      </p>
    ),
  },
  {
    title: "4. Sharing of Information",
    content: (
      <p>
        We do not sell personal information as a business practice. We
        may share relevant information with authorised team members,
        project representatives, service providers supporting our
        website or communications, or other parties where necessary
        for your request, permitted by applicable law, or required by
        a lawful authority. We expect service providers to handle
        information appropriately.
      </p>
    ),
  },
  {
    title: "5. Cookies and Analytics",
    content: (
      <p>
        Our website may use cookies or similar technologies for
        essential website functionality, performance measurement and
        analytics if these tools are enabled. You can manage cookies
        through your browser settings. Disabling certain cookies may
        affect some website features. Where required, we will seek
        the appropriate consent for non-essential tracking technologies.
      </p>
    ),
  },
  {
    title: "6. Data Security and Retention",
    content: (
      <p>
        We take reasonable measures designed to protect information
        against unauthorised access, misuse, loss or disclosure.
        No online system can guarantee absolute security. We retain
        personal information only for as long as reasonably necessary
        for the purpose for which it was collected, legitimate business
        needs and applicable legal obligations.
      </p>
    ),
  },
  {
    title: "7. Your Privacy Choices",
    content: (
      <p>
        Subject to applicable law, you may contact us to request access
        to, correction of or deletion of personal information you have
        provided, or to raise a concern about its use. We may need to
        verify your identity before acting on a request. Certain records
        may need to be retained where required by law.
      </p>
    ),
  },
  {
    title: "8. Third-Party Websites",
    content: (
      <p>
        Our website may link to social media platforms, messaging
        services, maps or other external websites. We do not control
        the privacy practices of those services. Please review their
        respective policies before sharing information with them.
      </p>
    ),
  },
  {
    title: "9. Children's Privacy",
    content: (
      <p>
        Our website is intended for people seeking real estate
        information, not for children to independently submit personal
        information. If you believe a child has provided personal
        information inappropriately, please contact us so that we
        can review the matter.
      </p>
    ),
  },
  {
    title: "10. Changes to This Policy",
    content: (
      <p>
        We may update this Privacy Policy when our services, website
        practices or legal requirements change. The latest version
        will be published on this page with its updated revision date.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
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
            <span className="text-[#B59054]">Privacy Policy</span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B59054]">
            Your Privacy Matters
          </p>

          <h1 className="mt-4 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Learn how Aarna Infra Developers handles the information
            you share when exploring properties or contacting our team.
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
              {sections.map((section, index) => (
                <li key={section.title}>
                  <a
                    href={`#privacy-${index + 1}`}
                    className="transition hover:text-[#292321]"
                  >
                    {section.title.replace(/^\d+\.\s*/, "")}
                  </a>
                </li>
              ))}
              <li>
                <a href="#privacy-contact" className="hover:text-[#292321]">
                  Contact Us
                </a>
              </li>
            </ul>
          </aside>

          <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
            <p className="text-sm leading-8 text-[#857A70]">
              This policy explains how we handle information in connection
              with our website and property enquiry services. Information
              is collected and used according to our actual business
              practices and applicable law. Please contact us if you have
              questions about this policy.
            </p>

            <div className="mt-8 space-y-9">
              {sections.map((section, index) => (
                <section
                  key={section.title}
                  id={`privacy-${index + 1}`}
                  className="scroll-mt-24 border-b border-slate-100 pb-8 last:border-0"
                >
                  <h2 className="text-lg font-extrabold leading-snug text-[#292321] sm:text-xl">
                    {section.title}
                  </h2>
                  <div className="mt-4 space-y-3 text-sm leading-8 text-[#857A70] sm:text-base">
                    {section.content}
                  </div>
                </section>
              ))}
            </div>

            <section
              id="privacy-contact"
              className="mt-4 scroll-mt-24 rounded-2xl bg-[#1A1617] p-6 text-white sm:p-8"
            >
              <h2 className="text-xl font-extrabold">
                Contact Us About Privacy
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/75">
                For privacy-related questions or requests, contact
                Aarna Infra Developers using the details below.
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
            </section>

            <p className="mt-8 text-xs leading-6 text-slate-500">
              This page provides general privacy information and is not
              a substitute for legal advice.
            </p>
          </article>
        </div>
      </Container>
    </main>
  );
}
