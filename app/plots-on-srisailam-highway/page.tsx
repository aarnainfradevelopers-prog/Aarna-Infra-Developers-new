import type { Metadata } from "next";
import LocationLandingPage from "../components/LocationLandingPage";

const pageUrl = "https://aarnainfradevelopers.com/plots-on-srisailam-highway";

export const metadata: Metadata = {
  title: "Plots on Srisailam Highway (NH-765), Hyderabad",
  description:
    "Explore DTCP & RERA approved residential plots and managed farmlands along Srisailam Highway (NH-765) in Kadthal and Nednur near Future City. View Magadha, Srinivasam and Oxy Flora.",
  keywords: [
    "plots on Srisailam Highway",
    "open plots Srisailam Highway Hyderabad",
    "Magadha Srisailam Highway",
    "Srinivasam Kadthal",
    "Oxy Flora Nednur",
    "plots near Future City Srisailam Highway",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Plots on Srisailam Highway (NH-765) | Aarna Infra",
    description:
      "Compare approved open plots and farm plots along Srisailam Highway near Future City, Kadthal and Nednur.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
  },
};

export default function PlotsSrisailamHighwayPage() {
  return (
    <LocationLandingPage
      slug="/plots-on-srisailam-highway"
      kicker="NH-765 Srisailam Highway Portfolio"
      h1="Open Plots on Srisailam Highway (NH-765)"
      subtitle="Compare residential plotted communities and managed farmlands along the Srisailam Highway corridor across Nednur, Maisigandi and Kadthal near Future City."
      heroImage="/assets/img/projects/openplots/Magadha-2.jpg"
      heroAlt="Open plots along Srisailam Highway NH-765 in Kadthal"
      heroCaptionTitle="Srisailam Highway · NH-765 Belt"
      heroCaptionSub="Kadthal & Nednur Corridor"
      corridorStats={[
        { value: "NH-765", label: "Srisailam Highway" },
        { value: "3 Projects", label: "Plots & Farmlands" },
        { value: "Clear Title", label: "Approved Layouts" },
        { value: "ORR Exit 14", label: "Direct South Access" },
      ]}
      overviewTitle="South-East Hyderabad along Srisailam Highway."
      overviewParagraphs={[
        "Running south from Tukkuguda ORR Exit 14 through Maheshwaram, Nednur, Maisigandi and Kadthal, Srisailam Highway (NH-765) connects South Hyderabad residential layouts to Shamshabad Airport and Adibatla's aerospace corridor.",
        "Buyers along this corridor can compare 32-acre Magadha at Maisigandi, 21-acre Srinivasam behind Kadthal Police Station, and Oxy Flora managed farmlands at Nednur — inspecting finished BT roads and DTCP/RERA sanctions directly.",
      ]}
      projects={[
        {
          name: "Magadha",
          href: "/projects/Magadha",
          image: "/img/projects/Magadha.jpg",
          alt: "Magadha residential open plots near Maisigandi Temple on Srisailam Highway",
          location: "Maisigandi, Kadthal · Near Future City",
          extent: "32 Acres (435 Plots)",
          plotSizes: "165 – 500 sq. yds.",
          approvals: "Clubhouse & Shivoham Park",
          description:
            "Gated open plots featuring Shivoham Theme Park, grand clubhouse, all BT roads and 24/7 security near Maisigandi Temple.",
        },
        {
          name: "Srinivasam",
          href: "/projects/srinivasam-open-plots-kadthal",
          image: "/img/srinivasplot4.jpeg",
          alt: "Srinivasam open plots behind Kadthal Police Station",
          location: "Kadthal · Behind Police Station & Near Future City",
          extent: "21 Acres",
          plotSizes: "150 – 500 sq. yds.",
          approvals: "BT Roads · Gated Security",
          description:
            "Residential plotted layout with BT roads, avenue plantation, water infrastructure and gated security near Future City.",
        },
        {
          name: "Oxy Flora",
          href: "/projects/Oxy-Flora",
          image: "/assets/img/projects/farmlands/Oxy-Flora-1.jpg",
          alt: "Oxy Flora managed farm lands in Nednur on Srisailam Highway",
          location: "Nednur · Near Pharma City & Srisailam Hwy",
          extent: "8.22 Acres (Phase 1)",
          plotSizes: "2 – 5 Guntas",
          approvals: "Managed Farmland",
          description:
            "Red sandy soil farm plots with 20 fruit shrubs and 5 trees per plot, drip irrigation, weekend cottage options and 24/7 security.",
        },
      ]}
      infrastructureTitle="Srisailam Highway connectivity & corridor status."
      infrastructureUpdates={[
        {
          title: "Srisailam Highway (NH-765) & Tukkuguda ORR Exit 14",
          status: "Operational",
          note: "Established highway link connecting Nednur, Maisigandi and Kadthal to Outer Ring Road and RGIA Airport.",
          verifiedDate: "Dec 2026",
        },
        {
          title: "Adibatla TCS & Aerospace Parks",
          status: "Operational",
          note: "Operational technology and manufacturing hubs accessible from the Srisailam Highway corridor.",
          verifiedDate: "Dec 2026",
        },
        {
          title: "Future City / Bharat Future City Planning Zone",
          status: "Proposed",
          note: "State master-plan corridor around Kadthal/Mucherla; evaluate plots on verified current DTCP/RERA records.",
          verifiedDate: "Dec 2026",
        },
      ]}
      dueDiligenceItems={[
        "Verify DTCP LP No. and RERA number (Magadha: P02400008668; Srinivasam: P02400004793).",
        "Confirm Srisailam Highway approach distance and internal road finishing during a physical site visit.",
        "Distinguish residential DTCP/RERA plots from agricultural farm plots (Oxy Flora).",
      ]}
      faqs={[
        {
          question: "What options are listed on Srisailam Highway?",
          answer:
            "We list two DTCP & RERA approved residential open-plot layouts in Kadthal (Magadha and Srinivasam) and one managed farmland project in Nednur (Oxy Flora).",
        },
        {
          question: "How far is Srisailam Highway Kadthal from ORR Exit 14?",
          answer:
            "ORR Exit 14 at Tukkuguda is directly connected along NH-765, making Kadthal reachable within roughly 15–30 minutes depending on project location and traffic.",
        },
      ]}
      relatedLinks={[
        { label: "Open Plots in Kadthal", href: "/open-plots-in-kadthal" },
        { label: "Plots Near Future City", href: "/plots-near-future-city-hyderabad" },
        { label: "Plots on Bangalore Highway", href: "/plots-on-bangalore-highway" },
      ]}
    />
  );
}
