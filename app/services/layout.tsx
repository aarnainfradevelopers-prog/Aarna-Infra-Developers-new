import type { Metadata } from "next";
import type { ReactNode } from "react";

const pageUrl = "https://aarnainfradevelopers.com/services";
const imageUrl =
  "/img/aarna-infra-developers-real-estate-services.png";

export const metadata: Metadata = {
  title: "Real Estate Services in Hyderabad | Aarna Infra Developers",
  description:
    "Explore property appraisal, project guidance, documentation support, loan coordination, site visits, and property services in Hyderabad.",
  keywords: [
    "real estate services Hyderabad",
    "property appraisal Hyderabad",
    "plot buying guidance",
    "property documentation support",
    "Aarna Infra Developers",
  ],
  authors: [{ name: "Aarna Infra Developers" }],
  alternates: { canonical: pageUrl },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Real Estate Services in Hyderabad | Aarna Infra Developers",
    description:
      "Learn about property appraisal, project guidance, documentation support, loan coordination, and site visits in Hyderabad.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
    images: [{ url: imageUrl, alt: "Real estate services in Hyderabad" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Estate Services in Hyderabad | Aarna Infra Developers",
    description:
      "Property appraisal, project guidance, documentation support, and site visits in Hyderabad.",
    images: [imageUrl],
    site: "@Aarnainfradev",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Real Estate Services in Hyderabad",
  description:
    "Property appraisal, project guidance, documentation support, loan coordination, and site visits from Aarna Infra Developers.",
  url: pageUrl,
  inLanguage: "en-IN",
  about: {
    "@type": "RealEstateAgent",
    name: "Aarna Infra Developers",
    url: "https://aarnainfradevelopers.com",
    areaServed: {
      "@type": "City",
      name: "Hyderabad",
    },
  },
};

export default function ServicesLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {children}
    </>
  );
}
