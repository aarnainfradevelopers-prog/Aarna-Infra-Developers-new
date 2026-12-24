import type { Metadata } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingContact from "./components/FloatingContact";
import ContactPopup from "./components/ContactPopup";
import CookieConsent from "./components/CookieConsent";
import { DynamicFavicon } from "./components/BrandLogo";
import SnowfallOverlay from "./components/SnowfallOverlay";
import SantaSleighRide from "./components/SantaSleighRide";

export const metadata: Metadata = {
  metadataBase: new URL("https://aarnainfradevelopers.com"),

  title: {
    default: "Open Plots for Sale in Hyderabad | HMDA & RERA Approved | Aarna Infra Developers",
    template: "%s | Aarna Infra Developers",
  },

  description:
    "Buy HMDA & RERA approved open plots, villas, farmlands & apartments in Hyderabad. Aarna Infra Developers - 15+ years trusted real estate developer offering premium residential & investment properties near Shadnagar, Kadthal & major growth corridors. ✓ Clear Titles ✓ High ROI ✓ Prime Locations",

  keywords: [
    // Primary Keywords - High Volume
    "open plots for sale in hyderabad",
    "hmda approved plots hyderabad",
    "rera approved plots hyderabad",
    "residential plots hyderabad",
    "plots for sale in hyderabad",
    "real estate hyderabad",
    "property in hyderabad",
    
    // Location-based Keywords - High Intent
    "plots near shadnagar",
    "plots near kadthal",
    "plots on bangalore highway",
    "plots on srisailam highway",
    "plots on mumbai highway",
    "plots in balanagar",
    "plots in sadashivpet",
    "plots in kothur",
    "plots in kollur",
    "plots in mokila",
    "plots in tellapur",
    "plots in shamshabad",
    "plots near future city",
    "plots near pharma city",
    "plots near airport hyderabad",
    
    // Property Types - Transactional
    "villa plots hyderabad",
    "farm lands hyderabad",
    "investment plots hyderabad",
    "dtcp approved plots",
    "gated community plots",
    "luxury villas hyderabad",
    "apartments for sale hyderabad",
    "independent houses hyderabad",
    "agricultural land hyderabad",
    
    // Investment & Buyer Intent
    "best plots to buy in hyderabad",
    "plots with high appreciation",
    "affordable plots hyderabad",
    "plot investment hyderabad",
    "land for investment hyderabad",
    "real estate investment hyderabad",
    "high roi plots hyderabad",
    
    // Approval & Documentation
    "hmda plots",
    "dtcp plots telangana",
    "rera registered projects",
    "clear title plots hyderabad",
    "approved layouts hyderabad",
    
    // Brand & Trust
    "aarna infra developers",
    "aarna plots",
    "trusted real estate developer hyderabad",
    "top builders in hyderabad",
    "best real estate company hyderabad",
    
    // Project Names
    "golden terra shadnagar",
    "magadha kadthal",
    "green meadows balanagar",
    "golden city sadashivpet",
    "golden farm",
    "oxy flora",
    "sln sundaram palm villas",
    
    // Long-tail Keywords - Specific
    "hmda approved open plots in shadnagar",
    "dtcp approved plots in kadthal",
    "rera approved villa plots hyderabad",
    "farm land near hyderabad",
    "gated community plots near financial district",
    "plots near outer ring road hyderabad",
    "plots near regional ring road",
    "weekend farm plots hyderabad",
    "nri property investment hyderabad",
    
    // Location Corridors
    "bangalore highway plots",
    "srisailam highway plots",
    "mumbai highway plots",
    "nh-44 plots hyderabad",
    "nh-65 plots hyderabad",
  ],

  authors: [{ name: "Aarna Infra Developers", url: "https://aarnainfradevelopers.com" }],
  
  creator: "Aarna Infra Developers",
  publisher: "Aarna Infra Developers",

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  alternates: {
    canonical: "https://aarnainfradevelopers.com/",
    languages: {
      "en-IN": "https://aarnainfradevelopers.com/",
    },
  },

  openGraph: {
    title: "Open Plots for Sale in Hyderabad | HMDA & RERA Approved",
    description:
      "Explore HMDA & RERA approved open plots for sale in Hyderabad. Secure investment & residential plots by Aarna Infra Developers in prime growth corridors with 15+ years experience. ✓ Clear Titles ✓ Documentation Support ✓ High ROI",
    url: "https://aarnainfradevelopers.com/",
    siteName: "Aarna Infra Developers",
    images: [
      {
        url: "/img/Logo.jpg",
        width: 1200,
        height: 630,
        alt: "Aarna Infra Developers - Premium Open Plots in Hyderabad",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Open Plots for Sale in Hyderabad | HMDA & RERA Approved",
    description:
      "Buy HMDA & RERA approved open plots in Hyderabad. Trusted real estate developer offering high-growth investment locations. 15+ Years Experience.",
    images: ["/img/Logo.jpg"],
    creator: "@aarnainfra",
    site: "@aarnainfra",
  },

  icons: {
    icon: [
      { url: "/api/favicon", type: "image/png", sizes: "64x64" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/api/favicon?type=apple", sizes: "180x180", type: "image/png" },
    ],
    other: [],
  },

  manifest: "/manifest.json",

  other: {
    // Geo Location
    "geo.region": "IN-TG",
    "geo.placename": "Hyderabad, Telangana",
    "geo.position": "17.3850;78.4867",
    "ICBM": "17.3850, 78.4867",
    
    // Business Info
    "business:contact_data:street_address": "Hyderabad, Telangana",
    "business:contact_data:locality": "Hyderabad",
    "business:contact_data:region": "Telangana",
    "business:contact_data:postal_code": "500001",
    "business:contact_data:country_name": "India",
    
    // Theme
    "theme-color": "#731D30",
    "msapplication-TileColor": "#731D30",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
  },

  verification: {
    google: "your-google-verification-code-here",
    // yandex: "your-yandex-verification-code",
    // bing: "your-bing-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD Structured Data for SEO
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "Aarna Infra Developers",
    "url": "https://aarnainfradevelopers.com",
    "logo": "https://aarnainfradevelopers.com/img/Logo.jpg",
    "image": "https://aarnainfradevelopers.com/img/Logo.jpg",
    "description": "HMDA & RERA approved open plots, villas, farmlands & apartments in Hyderabad. 15+ years trusted real estate developer.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Hyderabad",
      "addressRegion": "Telangana",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "17.3850",
      "longitude": "78.4867"
    },
    "telephone": "+919959354255",
    "areaServed": [
      {
        "@type": "City",
        "name": "Hyderabad"
      },
      {
        "@type": "City",
        "name": "Shadnagar"
      },
      {
        "@type": "City",
        "name": "Kadthal"
      }
    ],
    "sameAs": [
      "https://www.facebook.com/aarnainfradevelopers",
      "https://www.instagram.com/aarnainfradevelopers",
      "https://www.linkedin.com/company/aarnainfradevelopers"
    ],
    "foundingDate": "2008",
    "slogan": "Building Dreams. Delivering Excellence."
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Aarna Infra Developers",
    "url": "https://aarnainfradevelopers.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://aarnainfradevelopers.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://aarnainfradevelopers.com"
      }
    ]
  };

  return (
    <html
      lang="en-IN"
      className="h-full scroll-smooth antialiased"
      data-scroll-behavior="smooth"
    >
      <head>
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      </head>

      <GoogleTagManager gtmId="GTM-W3L27KQJ" />

      <body
        className="flex min-h-full flex-col bg-ivory text-ink"
      >
        {/* Google Tag Manager noscript fallback */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W3L27KQJ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>

        <Navbar />

        <main className="flex-1">{children}</main>

        <FloatingContact />
        <ContactPopup />
        <Footer />
        <CookieConsent />
        <DynamicFavicon />
        <SnowfallOverlay />
        <SantaSleighRide />
      </body>
    </html>
  );
}
