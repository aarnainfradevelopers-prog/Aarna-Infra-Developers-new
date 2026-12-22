
import type { Metadata } from "next";
import ContactClient from "./ContactClient";

const canonicalUrl = "https://aarnainfradevelopers.com/contact";

export const metadata: Metadata = {
  title: "Contact Us | Aarna Infra Developers - Hyderabad",
  description:
    "Contact Aarna Infra Developers for premium residential plots, apartments, and real estate projects in Hyderabad. Call 9959354255 or visit our office.",
  keywords: [
    "contact Aarna Infra",
    "real estate contact Hyderabad",
    "property developers contact",
    "open plots inquiry",
    "apartment inquiry Hyderabad",
    "land purchase contact",
    "real estate office Hyderabad",
    "property investment contact",
  ],
  alternates: { canonical: canonicalUrl },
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
    title: "Contact Us | Aarna Infra Developers - Hyderabad",
    description:
      "Contact Aarna Infra Developers for premium residential plots, apartments, and real estate projects in Hyderabad.",
    url: canonicalUrl,
    siteName: "Aarna Infra Developers",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://aarnainfradevelopers.com/assets/img/Logo.jpg",
        width: 1200,
        height: 630,
        alt: "Aarna Infra Developers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Aarna Infra Developers - Hyderabad",
    description:
      "Contact Aarna Infra Developers for real estate inquiries in Hyderabad.",
    images: ["https://aarnainfradevelopers.com/assets/img/Logo.jpg"],
    site: "@Aarnainfradev",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
