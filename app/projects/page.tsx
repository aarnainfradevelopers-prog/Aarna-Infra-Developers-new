import type { Metadata } from "next";
import ProjectsClient from "./ProjectsClient";
import { projectFaqs } from "./projectFaqs";

const pageUrl = "https://aarnainfradevelopers.com/projects";

export const metadata: Metadata = {
  title: "Real Estate Projects Near Hyderabad",
  description:
    "Browse Aarna Infra Developers projects near Hyderabad, including open plots, farmlands, villas, apartments & Commercial Properties across Shadnagar, Kadthal and Sadashivpet. Contact us to confirm current availability.",
  keywords: [
    "real estate projects near Hyderabad",
    "open plots near Hyderabad",
    "residential plots Telangana",
    "Aarna Infra Developers projects",
  ],
  alternates: { canonical: pageUrl },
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
    title: "Real Estate Projects Near Hyderabad | Aarna Infra Developers",
    description:
      "Explore listed projects and open plots around Hyderabad. Contact Aarna Infra Developers to confirm current project details and availability.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/img/projects/Projects-Near-Hyderabad.png",
        alt: "Real estate projects near Hyderabad by Aarna Infra Developers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Estate Projects Near Hyderabad | Aarna Infra Developers",
    description:
      "Explore listed projects and open plots around Hyderabad. Contact the team to confirm current availability.",
    images: ["/img/projects/Projects-Near-Hyderabad.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: projectFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function ProjectsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ProjectsClient />
    </>
  );
}