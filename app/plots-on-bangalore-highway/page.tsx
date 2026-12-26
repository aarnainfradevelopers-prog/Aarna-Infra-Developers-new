import type { Metadata } from "next";
import LocationLandingPage from "../components/LocationLandingPage";

const pageUrl = "https://aarnainfradevelopers.com/plots-on-bangalore-highway";

export const metadata: Metadata = {
  title: "Plots on Bangalore Highway (NH-44), Hyderabad",
  description:
    "Explore HMDA & DTCP approved open plots and managed farm lands along Hyderabad–Bengaluru Highway (NH-44) in Shadnagar & Balanagar. Compare Golden Terra, Green Meadows and Golden Farm.",
  keywords: [
    "plots on Bangalore Highway Hyderabad",
    "open plots near NH-44 Hyderabad",
    "HMDA plots on Bangalore Highway",
    "Golden Terra NH-44",
    "Green Meadows Balanagar",
    "plots near Shadnagar Tollgate",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Plots on Bangalore Highway (NH-44) | Aarna Infra",
    description:
      "Compare approved open plots and managed farmlands along Hyderabad–Bengaluru Highway (NH-44) near Shadnagar and Balanagar.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
  },
};

export default function PlotsBangaloreHighwayPage() {
  return (
    <LocationLandingPage
      slug="/plots-on-bangalore-highway"
      kicker="NH-44 Highway Portfolio"
      h1="Open Plots on Bangalore Highway (NH-44)"
      subtitle="Compare residential plots, commercial highway plots and managed farmlands across Shadnagar Tollgate and Balanagar along Hyderabad–Bengaluru National Highway 44."
      heroImage="/img/golden-terra/drone-4.jpg"
      heroAlt="Bangalore Highway NH-44 facing plots at Golden Terra beside Shadnagar Tollgate"
      heroCaptionTitle="Bangalore Highway · NH-44 Corridor"
      heroCaptionSub="Shadnagar & Balanagar Projects"
      corridorStats={[
        { value: "NH-44 Frontage", label: "Direct Highway Access" },
        { value: "3 Projects", label: "Open & Farm Options" },
        { value: "Clear Title", label: "Verified Documentation" },
        { value: "RGIA Airport", label: "Direct Southern Link" },
      ]}
      overviewTitle="Why Bangalore Highway (NH-44) anchors South Hyderabad."
      overviewParagraphs={[
        "Hyderabad–Bengaluru National Highway 44 (NH-44) is one of South India's busiest arterial highways, connecting Shamshabad International Airport, Kothur, Shadnagar, Balanagar and Jadcherla with operational six-lane infrastructure and logistics clusters.",
        "Buyers along NH-44 can compare commercial-zone highway frontage at Golden Terra, gated villa plots at Green Meadows in Balanagar and managed plantation plots at Golden Farm in Kallepally — verifying exact HMDA/DTCP sanction letters before booking.",
      ]}
      projects={[
        {
          name: "Golden Terra",
          href: "/projects/Golden-Terra",
          image: "/img/golden-terra/drone-2.jpg",
          alt: "Golden Terra open plots beside Shadnagar Tollgate on NH-44",
          location: "Beside Shadnagar Tollgate · NH-44 Facing",
          extent: "15 Acres",
          plotSizes: "147 – 1200 sq. yds.",
          approvals: "Highway Facing · 33 ft BT Roads",
          description:
            "Residential and commercial highway-facing plots beside Shadnagar Tollgate with 33 ft BT roads, CCTV security, entrance arch and overhead tank.",
        },
        {
          name: "Green Meadows",
          href: "/projects/Green-Meadows",
          image: "/img/green-meadows/image-1.jpg",
          alt: "Green Meadows villa plots near NH-44 and RRR in Balanagar",
          location: "Balanagar Town · Approx. 200 m from NH-44",
          extent: "Villa Open Plots",
          plotSizes: "200 – 500 sq. yds.",
          approvals: "80 & 60 ft CC Roads · Drainage",
          description:
            "Villa open plots with 80 ft & 60 ft CC roads, underground drainage, individual plot water connections and walking track.",
        },
        {
          name: "Golden Farm",
          href: "/projects/Golden-Farm",
          image: "/img/projects/Golden-Farm.jpg",
          alt: "Golden Farm managed farmland near Bangalore Highway",
          location: "Kallepally, Balanagar · 5 min from NH-44",
          extent: "14.16 Acres",
          plotSizes: "2 – 5 Guntas",
          approvals: "Managed Farmland",
          description:
            "Gated managed farmland with Agarwood, Mahogany & Avocado plantations, clubhouse, swimming pool and drip irrigation.",
        },
      ]}
      infrastructureTitle="NH-44 Bangalore Highway connectivity & status."
      infrastructureUpdates={[
        {
          title: "NH-44 Six-Lane National Highway",
          status: "Operational",
          note: "Operational multi-lane corridor linking Shamshabad Airport, Shadnagar Tollgate, Balanagar and Jadcherla.",
          verifiedDate: "Dec 2026",
        },
        {
          title: "NRSC (ISRO) & Logistics Clusters",
          status: "Operational",
          note: "Established research centers, warehousing hubs and railway connectivity anchored around Shadnagar & Balanagar.",
          verifiedDate: "Dec 2026",
        },
        {
          title: "Regional Ring Road (RRR) – NH-44 Junction",
          status: "Proposed",
          note: "Planned RRR intersection near Shadnagar/Balanagar; buyers should rely on official NHAI notifications for alignment.",
          verifiedDate: "Dec 2026",
        },
      ]}
      dueDiligenceItems={[
        "Check layout permit references (Golden Terra: 0466/HMDA/SWDL/2025; Green Meadows: 398091/LP/GP/204883/0017/2024).",
        "Confirm project registration documents with our advisory team.",
        "Verify direct highway approach road permissions for NH-44 facing plots.",
        "Complete legal link-document review and on-site boundary inspection.",
      ]}
      faqs={[
        {
          question: "Which open plot projects lie directly on or near Bangalore Highway?",
          answer:
            "Golden Terra sits beside Shadnagar Tollgate with direct NH-44 frontage, Green Meadows is located in Balanagar Town near NH-44, and Golden Farm offers managed farmland at Kallepally 5 minutes off the highway.",
        },
        {
          question: "Are commercial plots available on Bangalore Highway?",
          answer:
            "Yes, Golden Terra includes both residential and commercial highway-facing open plots ranging from 147 to 1200 sq. yards.",
        },
      ]}
      relatedLinks={[
        { label: "Open Plots in Shadnagar", href: "/open-plots-in-shadnagar" },
        { label: "Open Plots in Balanagar", href: "/open-plots-in-balanagar" },
        { label: "Plots on Srisailam Highway", href: "/plots-on-srisailam-highway" },
      ]}
    />
  );
}
