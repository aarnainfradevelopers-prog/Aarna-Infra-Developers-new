import type { Metadata } from "next";
import LocationLandingPage from "../components/LocationLandingPage";

const pageUrl = "https://aarnainfradevelopers.com/open-plots-in-sadashivpet";

export const metadata: Metadata = {
  title: "Open Plots for Sale in Sadashivpet",
  description:
    "Explore DTCP & RERA approved residential villa plots in Sadashivpet along Mumbai Highway (NH-65) near MRO Office and RRR. Discover Golden City with Aarna Infra Developers.",
  keywords: [
    "open plots for sale in Sadashivpet",
    "Golden City Sadashivpet",
    "plots on Mumbai Highway Hyderabad",
    "NH-65 plots Sadashivpet",
    "DTCP approved plots Sadashivpet",
    "villa plots Sadashivpet",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Open Plots in Sadashivpet on Mumbai Highway | Aarna Infra",
    description:
      "Explore DTCP & RERA approved open plots in Sadashivpet town near the MRO Office and Mumbai Highway (NH-65).",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
  },
};

export default function OpenPlotsSadashivpetPage() {
  return (
    <LocationLandingPage
      slug="/open-plots-in-sadashivpet"
      kicker="Mumbai Highway (NH-65) Corridor"
      h1="Open Plots for Sale in Sadashivpet"
      subtitle="Explore DTCP and RERA listed villa open plots in Sadashivpet town along the Hyderabad–Mumbai Highway (NH-65), close to the MRO Office, schools, banks and industrial hubs."
      heroImage="/img/golden-city/image-1.jpg"
      heroAlt="Golden City open plots in Sadashivpet along Mumbai Highway NH-65"
      heroCaptionTitle="Sadashivpet · NH-65 Mumbai Highway"
      heroCaptionSub="DTCP & TG RERA Listed Layout"
      corridorStats={[
        { value: "NH-65 Access", label: "Mumbai Highway" },
        { value: "20 Acres", label: "Proposed Extent" },
        { value: "DTCP & RERA", label: "Listed Approvals" },
        { value: "Town Proximity", label: "Near MRO & Bus Stand" },
      ]}
      overviewTitle="Why West Hyderabad buyers look at Sadashivpet."
      overviewParagraphs={[
        "Sadashivpet is an established municipal town along the Mumbai National Highway (NH-65) west of Sangareddy and Patancheru. Proximity to MRF manufacturing, existing educational institutions, municipal services and Nimz/industrial corridors supports practical town-edge residential growth.",
        "Buyers evaluating plots in Sadashivpet should review DTCP/Municipality layout permissions, confirm TG RERA status on the official portal and inspect actual road widths and plot boundary markings on site.",
      ]}
      projects={[
        {
          name: "Golden City",
          href: "/projects/Golden-City",
          image: "/img/golden-city/image-1.jpg",
          alt: "Golden City villa open plots near MRO Office in Sadashivpet",
          location: "Sadashivpet Town · Near MRO Office & Mumbai Hwy",
          extent: "Proposed 20 Acres",
          plotSizes: "Villa Open Plots",
          approvals: "DTCP & RERA",
          description:
            "Villa open plots within town convenience near Sadashivpet MRO Office and Bus Stand, featuring 60 ft & 33 feet CC roads, mini tankbund view, entrance arch and landscaped parks.",
        },
      ]}
      infrastructureTitle="Sadashivpet & Mumbai Highway connectivity."
      infrastructureUpdates={[
        {
          title: "Mumbai National Highway (NH-65)",
          status: "Operational",
          note: "Major arterial highway connecting Patancheru, Sangareddy, Sadashivpet and Zaheerabad toward Mumbai corridor.",
          verifiedDate: "Dec 2026",
        },
        {
          title: "Sadashivpet Civic & Industrial Hubs",
          status: "Operational",
          note: "Existing town amenities within walking distance (MRO Office, banks, schools, bus stand) plus nearby MRF facility.",
          verifiedDate: "Dec 2026",
        },
        {
          title: "Regional Ring Road (RRR) – Northern Section",
          status: "Officially approved",
          note: "Planned connectivity near Sangareddy / Sadashivpet belt; confirm official alignment notifications for exact interchange distance.",
          verifiedDate: "Dec 2026",
        },
      ]}
      dueDiligenceItems={[
        "Verify DTCP LP No. 007/LO/3054/2024 and RERA No. P01100009959 on official portals.",
        "Confirm municipal access, CC road widths (60 ft & 33 ft) and drainage connections on site.",
        "Inspect mother deed, encumbrance certificate and plot boundary markings.",
        "Confirm bank loan availability and lender terms before signing booking documents.",
      ]}
      faqs={[
        {
          question: "Which Aarna Infra project is located in Sadashivpet?",
          answer:
            "Golden City offers villa open plots in Sadashivpet town near the MRO Office, Bus Stand and Mumbai Highway (NH-65).",
        },
        {
          question: "What approvals apply to Golden City Sadashivpet?",
          answer:
            "Golden City lists DTCP No. 007/LO/3054/2024 and RERA No. P01100009959.",
        },
        {
          question: "Can I visit Golden City in Sadashivpet before deciding?",
          answer:
            "Yes. Reach out to Aarna Infra Developers to arrange a guided site visit and inspect plot locations and layout records.",
        },
      ]}
      relatedLinks={[
        { label: "Golden City Project Page", href: "/projects/Golden-City" },
        { label: "Open Plots in Shadnagar", href: "/open-plots-in-shadnagar" },
        { label: "Open Plots in Kadthal", href: "/open-plots-in-kadthal" },
      ]}
    />
  );
}
