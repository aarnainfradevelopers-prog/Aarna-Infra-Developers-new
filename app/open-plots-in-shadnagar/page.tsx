import type { Metadata } from "next";
import LocationLandingPage from "../components/LocationLandingPage";

const pageUrl = "https://aarnainfradevelopers.com/open-plots-in-shadnagar";

export const metadata: Metadata = {
  title: "Open Plots for Sale in Shadnagar",
  description:
    "Explore HMDA, DTCP & RERA approved residential and commercial open plots in Shadnagar along Bangalore Highway (NH-44) and the Regional Ring Road (RRR). Book a site visit with Aarna Infra Developers.",
  keywords: [
    "open plots for sale in Shadnagar",
    "HMDA approved plots in Shadnagar",
    "plots near Shadnagar toll gate",
    "plots on Bangalore Highway Hyderabad",
    "Golden Terra Shadnagar",
    "Green Meadows Balanagar",
    "plots near Regional Ring Road Shadnagar",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Open Plots for Sale in Shadnagar | Aarna Infra Developers",
    description:
      "Compare HMDA & DTCP approved open plots along Bangalore Highway (NH-44) near Shadnagar Tollgate and Balanagar.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
  },
};

export default function OpenPlotsShadnagarPage() {
  return (
    <LocationLandingPage
      slug="/open-plots-in-shadnagar"
      kicker="Bangalore Highway (NH-44) Corridor"
      h1="Open Plots for Sale in Shadnagar"
      subtitle="Explore HMDA and DTCP approved residential and commercial open plots near Shadnagar Tollgate and Balanagar along Hyderabad–Bengaluru Highway (NH-44) and the Regional Ring Road (RRR) corridor."
      heroImage="/img/golden-terra/drone-3.jpg"
      heroAlt="Open plots in Shadnagar along Bangalore Highway NH-44 near Tollgate"
      heroCaptionTitle="Shadnagar · NH-44 Highway Corridor"
      heroCaptionSub="HMDA & RERA Listed Layouts"
      corridorStats={[
        { value: "NH-44 Facing", label: "Bangalore Highway" },
        { value: "147–1200", label: "Sq. Yards Options" },
        { value: "HMDA / DTCP", label: "Listed Approvals" },
        { value: "Bank Loans", label: "Subject to Eligibility" },
      ]}
      overviewTitle="Why homebuyers & investors evaluate Shadnagar."
      overviewParagraphs={[
        "Shadnagar sits directly along Hyderabad–Bengaluru National Highway 44 (NH-44), connecting South Hyderabad, Shamshabad Airport, Kothur and Balanagar toward Jadcherla. Because of existing railway connectivity, nearby NRSC/ISRO campus, warehouse parks and residential expansion, buyers consider the belt for both end-use construction and long-term holding.",
        "When choosing a plot in Shadnagar, verify whether a specific layout falls under HMDA or DTCP/MUDA jurisdiction, check TG RERA registration on the official portal, inspect road widths on site and review original link documents with an independent legal advisor.",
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
          approvals: "HMDA & RERA",
          description:
            "Highway-facing residential and commercial plotted layout beside Shadnagar Tollgate near RRR, featuring 33 ft BT roads, CCTV security, avenue plantation and entrance arch.",
        },
        {
          name: "Green Meadows",
          href: "/projects/Green-Meadows",
          image: "/img/green-meadows/image-1.jpg",
          alt: "Green Meadows villa open plots in Balanagar Town near Shadnagar",
          location: "Balanagar Town · Near Shadnagar & RRR",
          extent: "Villa Open Plots",
          plotSizes: "200 – 500 sq. yds.",
          approvals: "DTCP (MUDA) & RERA",
          description:
            "Villa open plot community near NH-44 (approx. 200 m) and RRR (approx. 300 m) featuring 80 ft & 60 ft CC roads, underground drainage and individual water connections.",
        },
      ]}
      infrastructureTitle="Shadnagar corridor connectivity & infrastructure."
      infrastructureUpdates={[
        {
          title: "Hyderabad–Bengaluru Highway (NH-44)",
          status: "Operational",
          note: "Six-lane national highway corridor providing direct road access between RGIA Shamshabad, Kothur, Shadnagar and Balanagar.",
          verifiedDate: "Dec 2026",
        },
        {
          title: "Shadnagar Railway Station & Town",
          status: "Operational",
          note: "Existing rail connectivity, municipal schools, banks and local healthcare supporting residential livability.",
          verifiedDate: "Dec 2026",
        },
        {
          title: "Regional Ring Road (RRR) – Southern Section",
          status: "Proposed",
          note: "Planned orbital corridor near Shadnagar/Balanagar; buyers should rely on official NHAI/state notifications rather than unofficial alignments.",
          verifiedDate: "Dec 2026",
        },
      ]}
      dueDiligenceItems={[
        "Verify HMDA LP No. or DTCP/MUDA layout sanction copy for the exact survey numbers.",
        "Cross-check Telangana RERA project registration on rera.telangana.gov.in.",
        "Confirm 100% layout mortgage release status, road widths and park gifting deeds.",
        "Verify 30-year Encumbrance Certificate (EC) and link deeds independently.",
        "Visit the physical site beside Shadnagar Tollgate / Balanagar before booking.",
      ]}
      faqs={[
        {
          question: "Which Aarna Infra projects offer open plots in Shadnagar?",
          answer:
            "Golden Terra beside Shadnagar Tollgate on NH-44 and Green Meadows in nearby Balanagar Town near RRR offer residential open plot options (alongside commercial frontage plots at Golden Terra).",
        },
        {
          question: "What approvals apply to plots in Shadnagar and Balanagar?",
          answer:
            "Golden Terra carries HMDA LP No. 0466/HMDA/SWDL/2025 and RERA No. P02400010212, while Green Meadows carries DTCP (MUDA) LP No. 398091/LP/GP/204883/0017/2024 and RERA No. P01400008728.",
        },
        {
          question: "Are bank loans available for open plots in Shadnagar?",
          answer:
            "Yes, approved layouts are eligible for bank plot loans subject to individual lender policies and borrower eligibility.",
        },
        {
          question: "Can NRIs schedule a remote review or family site visit?",
          answer:
            "Yes, our team assists NRIs with layout document walkthroughs and coordinates site visits for visiting family members.",
        },
      ]}
      relatedLinks={[
        { label: "Shadnagar Buying Guide", href: "/blogs/plots-in-shadnagar-buying-guide" },
        { label: "Golden Terra Project Page", href: "/projects/Golden-Terra" },
        { label: "Open Plots in Kadthal", href: "/open-plots-in-kadthal" },
      ]}
    />
  );
}
