
import type { Metadata } from "next";
import Openplots from "./openplotsClient";

const siteUrl = "https://aarnainfradevelopers.com";
const canonicalUrl = `${siteUrl}/openplots`;

export const metadata: Metadata = {
  title: "Open Plots for Sale Near Hyderabad",
  description:
    "Explore premium real estate projects in Hyderabad by Aarna Infra Developers. Open plots, luxury apartments, farm lands, villas & Commercial Properties in prime locations including Shadnagar, Attapur, Kokapet, and more.",
  keywords: [
    "real estate projects Hyderabad",
    "residential plots Hyderabad",
    "apartments for sale",
    "luxury villas",
    "farm lands",
    "Aarna Infra Developers projects",
    "open plots Shadnagar",
    "apartments Attapur",
    "property investment Hyderabad",
    "gated community plots",
    "HMDA approved plots",
    "DTCP plots",
    "real estate developers Hyderabad",
  ],
  authors: [{ name: "Aarna Infra Developers" }],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: "Real Estate Projects in Hyderabad | Aarna Infra Developers",
    description:
      "Explore premium open plots, luxury apartments, farm lands, villas & Commercial Properties in prime Hyderabad locations.",
    url: canonicalUrl,
    siteName: "Aarna Infra Developers",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${siteUrl}/assets/img/Logo.jpg`,
        width: 1200,
        height: 630,
        alt: "Aarna Infra Developers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Estate Projects in Hyderabad | Aarna Infra Developers",
    description:
      "Explore gated community plots, luxury apartments, farm lands, premium villas & Commercial Properties in prime Hyderabad locations.",
    images: [`${siteUrl}/assets/img/Logo.jpg`],
    site: "@Aarnainfradev",
  },
};

const projects: ReadonlyArray<readonly [string, string, string]> = [
  ["Yuva Park", "/projects/Yuva-Park", "Near NRSC & Shadnagar"],
  ["Magadha", "/projects/Magadha", "Near Maisigandi Temple, Kadthal"],
  ["Karthikeya Green County", "/projects/Karthikeya-Green-County", "Beside Bangalore Highway, Jadcherla"],
  ["Golden City", "/projects/Golden-City", "Near MRO Office, Sadashivpet"],
  ["Golden Terra", "/projects/Golden-Terra", "Beside Shadnagar Tollgate, near RRR"],
  ["Golden Valley", "/projects/Golden-Valley", "Near Microsoft Data Center, Kothur"],
  ["Sanjeevani County", "/projects/Sanjeevani-County", "Kothur, beside Natco Pharma"],
  ["Green Meadows", "/projects/Green-Meadows", "Balanagar Town and beside RRR (Shadnagar)"],
  ["Srinivasam", "/projects/srinivasam-open-plots-kadthal", "Near Future City, Srisailam Highway"],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RealEstateAgent",
      "@id": `${siteUrl}/#organization`,
      name: "Aarna Infra Developers",
      description:
        "Real estate developer in Hyderabad offering premium residential plots, apartments, farm lands, villas & Commercial Properties.",
      url: siteUrl,
      logo: `${siteUrl}/assets/img/Logo.jpg`,
      image: `${siteUrl}/assets/img/Logo.jpg`,
      telephone: "+91-9959354255",
      address: {
        "@type": "PostalAddress",
        streetAddress: "101, Road No. 10, Kakatiya Hills, Guttala_Begumpet, Jayakesav Avenue, Madhapur",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        postalCode: "500081",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 17.385044,
        longitude: 78.486671,
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-9959354255",
        contactType: "Customer Support",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Telugu"],
      },
      sameAs: [
        "https://www.facebook.com/aarnainfradevelopers",
        "https://twitter.com/Aarnainfradev",
        "https://www.instagram.com/aarnainfradevelopers/",
        "https://www.youtube.com/@aarnainfradevelopers",
        "https://www.linkedin.com/in/aarnainfra-developers-29ab30200",
      ],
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
          name: "Projects",
          item: canonicalUrl,
        },
      ],
    },
    {
      "@type": "ItemList",
      name: "Open Plot Projects in Hyderabad",
      numberOfItems: projects.length,
      itemListElement: projects.map(([name, path, location], index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Residence",
          name,
          ...(path ? { url: `${siteUrl}${path}` } : {}),
          address: {
            "@type": "PostalAddress",
            addressLocality: location,
            addressRegion: "Telangana",
            addressCountry: "IN",
          },
        },
      })),
    },
  ],
};

export default function openplots() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Openplots />
    </>
  );
}
