import type { Metadata } from "next";
import LocationLandingPage from "../components/LocationLandingPage";

const pageUrl = "https://aarnainfradevelopers.com/open-plots-in-balanagar";

export const metadata: Metadata = {
  title: "Open Plots in Balanagar Near RRR & NH-44",
  description:
    "Explore DTCP & TG RERA approved villa open plots and managed farmlands in Balanagar near Shadnagar, RRR and Bangalore Highway (NH-44). View Green Meadows & Golden Farm with Aarna Infra.",
  keywords: [
    "open plots in Balanagar",
    "plots for sale in Balanagar Town",
    "Green Meadows Balanagar",
    "Golden Farm Balanagar",
    "plots near RRR Balanagar",
    "plots near Bangalore Highway NH-44",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Open Plots in Balanagar Near RRR & NH-44 | Aarna Infra",
    description:
      "Compare DTCP (MUDA) & TG RERA listed villa open plots and managed farm lands in Balanagar Town near Shadnagar.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
  },
};

export default function OpenPlotsBalanagarPage() {
  return (
    <LocationLandingPage
      slug="/open-plots-in-balanagar"
      kicker="Bangalore Highway · RRR Corridor"
      h1="Open Plots in Balanagar Near RRR"
      subtitle="Explore DTCP (MUDA) & TG RERA approved villa open plots and managed plantation farm plots in Balanagar Town near Shadnagar, close to NH-44 and the Regional Ring Road alignment."
      heroImage="/img/green-meadows/image-1.jpg"
      heroAlt="Green Meadows open plots in Balanagar Town near NH-44 and RRR"
      heroCaptionTitle="Balanagar · Shadnagar Growth Belt"
      heroCaptionSub="DTCP / MUDA & TG RERA Listed"
      corridorStats={[
        { value: "200 m", label: "Near NH-44 Highway" },
        { value: "200–500", label: "Sq. Yards Villa Plots" },
        { value: "80 & 60 ft", label: "Internal CC Roads" },
        { value: "TG RERA", label: "Registered Layout" },
      ]}
      overviewTitle="Why homebuyers consider Balanagar near Shadnagar."
      overviewParagraphs={[
        "Balanagar Town lies immediately south of Shadnagar along Bangalore Highway (NH-44), combining operational town infrastructure — local schools, police station, MRO office, government hospital and railway access — with proximity to the planned Regional Ring Road (RRR) junction.",
        "Buyers evaluating open plots or managed farm plots around Balanagar should review DTCP/MUDA layout sanctions, inspect physical road widths (80 ft and 60 ft CC roads at Green Meadows) and confirm title records independently before purchase.",
      ]}
      projects={[
        {
          name: "Green Meadows",
          href: "/projects/Green-Meadows",
          image: "/img/green-meadows/image-1.jpg",
          alt: "Green Meadows villa open plots in Balanagar Town",
          location: "Balanagar Town · Approx. 300 m from RRR & 200 m from NH-44",
          extent: "Villa Open Plots",
          plotSizes: "200 – 500 sq. yds.",
          approvals: "DTCP (MUDA) & RERA",
          description:
            "Gated villa open plots with entrance arch, 80 ft & 60 ft CC roads, underground drainage, plot water connections, walking track and rainwater harvesting pits.",
        },
        {
          name: "Golden Farm",
          href: "/projects/Golden-Farm",
          image: "/img/projects/Golden-Farm.jpg",
          alt: "Golden Farm managed farmland plots at Kallepally, Balanagar",
          location: "Kallepally, Balanagar · Near Shadnagar",
          extent: "14.16 Acres",
          plotSizes: "2 – 5 Guntas (242–605 sq. yds.)",
          approvals: "Managed Farmland",
          description:
            "Managed plantation farmland project featuring Agarwood, Mahogany, Avocado and fruit plantations, drip irrigation, cottages, clubhouse and swimming pool.",
        },
      ]}
      infrastructureTitle="Balanagar Town & NH-44 connectivity."
      infrastructureUpdates={[
        {
          title: "Bangalore Highway (NH-44)",
          status: "Operational",
          note: "Direct national highway route connecting Balanagar to Shadnagar, Kothur, Shamshabad Airport and South Hyderabad.",
          verifiedDate: "Dec 2026",
        },
        {
          title: "Balanagar Civic Hub & Schools",
          status: "Operational",
          note: "Operational local schools, junior college, hospital, MRO office, post office and railway station in town proximity.",
          verifiedDate: "Dec 2026",
        },
        {
          title: "Regional Ring Road (RRR) Connectivity",
          status: "Proposed",
          note: "Southern RRR stretch in proximity to Balanagar/Shadnagar; rely on official NHAI notifications for interchange timelines.",
          verifiedDate: "Dec 2026",
        },
      ]}
      dueDiligenceItems={[
        "Verify DTCP (MUDA) LP No. 398091/LP/GP/204883/0017/2024 and RERA No. P01400008728 for Green Meadows.",
        "For farmland (Golden Farm), review agricultural title, land-use norms and written harvest management terms.",
        "Inspect internal 80 ft / 60 ft CC roads, drainage and plot boundaries in person.",
        "Verify clear link deeds and Encumbrance Certificate before booking.",
      ]}
      faqs={[
        {
          question: "Which open plot & farmland projects are available in Balanagar?",
          answer:
            "Green Meadows offers 200–500 sq. yd. villa open plots in Balanagar Town, and Golden Farm offers 2–5 Gunta managed plantation plots at Kallepally, Balanagar.",
        },
        {
          question: "Is Green Meadows RERA registered?",
          answer:
            "Yes. Green Meadows lists TG RERA Registration No. P01400008728 and DTCP (MUDA) LP No. 398091/LP/GP/204883/0017/2024.",
        },
        {
          question: "Can bank loans be availed for villa plots in Balanagar?",
          answer:
            "Bank plot loans are available for approved layouts subject to lender eligibility and borrower criteria.",
        },
      ]}
      relatedLinks={[
        { label: "Green Meadows Project", href: "/projects/Green-Meadows" },
        { label: "Golden Farm Project", href: "/projects/Golden-Farm" },
        { label: "Open Plots in Shadnagar", href: "/open-plots-in-shadnagar" },
      ]}
    />
  );
}
