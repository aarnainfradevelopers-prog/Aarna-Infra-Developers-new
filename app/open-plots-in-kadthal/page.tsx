import type { Metadata } from "next";
import LocationLandingPage from "../components/LocationLandingPage";

const pageUrl = "https://aarnainfradevelopers.com/open-plots-in-kadthal";

export const metadata: Metadata = {
  title: "Open Plots for Sale in Kadthal Near Future City",
  description:
    "Explore DTCP & RERA approved residential open plots in Kadthal along Srisailam Highway near Future City and Maisigandi Temple. View Magadha & Srinivasam with Aarna Infra Developers.",
  keywords: [
    "open plots in Kadthal",
    "plots near Future City Hyderabad",
    "plots on Srisailam Highway",
    "Magadha Kadthal",
    "Srinivasam Kadthal",
    "DTCP approved plots Kadthal",
    "plots near Maisigandi",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Open Plots in Kadthal Near Future City | Aarna Infra Developers",
    description:
      "Compare DTCP & RERA approved residential open plots in Kadthal along Srisailam Highway near Future City.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
  },
};

export default function OpenPlotsKadthalPage() {
  return (
    <LocationLandingPage
      slug="/open-plots-in-kadthal"
      kicker="Srisailam Highway · Future City Corridor"
      h1="Open Plots in Kadthal Near Future City"
      subtitle="Explore DTCP and RERA listed residential plotted developments in Kadthal along the Srisailam Highway, close to Maisigandi Temple and the Future City growth zone."
      heroImage="/assets/img/projects/openplots/Magadha-1.jpg"
      heroAlt="Open plots in Kadthal along Srisailam Highway near Future City"
      heroCaptionTitle="Kadthal · Srisailam Highway Corridor"
      heroCaptionSub="DTCP & TG RERA Listed Layouts"
      corridorStats={[
        { value: "Srisailam Hwy", label: "Direct Access" },
        { value: "150–500", label: "Sq. Yards Options" },
        { value: "DTCP & RERA", label: "Approved Layouts" },
        { value: "Near Future City", label: "Growth Zone" },
      ]}
      overviewTitle="Evaluating Kadthal along Srisailam Highway."
      overviewParagraphs={[
        "Kadthal lies along the Srisailam Highway (NH-765) corridor south of Tukkuguda (ORR Exit 14) and Maheshwaram, offering direct connectivity toward Shamshabad International Airport, Adibatla and South Hyderabad employment hubs.",
        "Interest in Kadthal has grown alongside planned developments around Future City and Pharma City. As always, Aarna Infra Developers advises buyers to separate confirmed infrastructure from proposed developments and verify DTCP layout sanction and TG RERA numbers directly before committing.",
      ]}
      projects={[
        {
          name: "Magadha",
          href: "/projects/Magadha",
          image: "/img/projects/Magadha.jpg",
          alt: "Magadha residential plots near Maisigandi Temple in Kadthal",
          location: "Maisigandi, Kadthal · Srisailam Highway",
          extent: "32 Acres (435 Plots)",
          plotSizes: "165 – 500 sq. yds.",
          approvals: "DTCP & RERA",
          description:
            "32-acre gated plotted community beside Maisigandi Temple near Future City, featuring Shivoham Theme Park, grand clubhouse, all BT roads and 24/7 security.",
        },
        {
          name: "Srinivasam",
          href: "/projects/srinivasam-open-plots-kadthal",
          image: "/img/srinivasplot4.jpeg",
          alt: "Srinivasam open plots behind Kadthal Police Station near Future City",
          location: "Behind Kadthal Police Station · Near Future City",
          extent: "21 Acres",
          plotSizes: "150 – 500 sq. yds.",
          approvals: "DTCP & RERA",
          description:
            "21-acre DTCP & RERA listed residential plotted layout on Srisailam Highway behind Kadthal Police Station with BT roads, avenue plantation and children's play area.",
        },
      ]}
      infrastructureTitle="Kadthal & Srisailam Highway connectivity."
      infrastructureUpdates={[
        {
          title: "Srisailam Highway (NH-765) & ORR Exit 14",
          status: "Operational",
          note: "Established highway route linking Kadthal directly to Tukkuguda ORR Exit 14 and Rajiv Gandhi International Airport.",
          verifiedDate: "Dec 2026",
        },
        {
          title: "Adibatla Aerospace & IT Corridor",
          status: "Operational",
          note: "Operational industrial and technology campuses around Kongara Kalan and Adibatla within commuting reach.",
          verifiedDate: "Dec 2026",
        },
        {
          title: "Future City / Fourth City Master Planning",
          status: "Proposed",
          note: "Planned state urban corridor near Kadthal/Mucherla; buyers should track official HMDA/FCDA notifications for phased timelines.",
          verifiedDate: "Dec 2026",
        },
      ]}
      dueDiligenceItems={[
        "Verify DTCP LP No. (Magadha: 261/2023/H; Srinivasam: 382/2021/H) on official records.",
        "Confirm Telangana RERA registration numbers on rera.telangana.gov.in.",
        "Inspect approach roads from Srisailam Highway and plot demarcation stones on site.",
        "Check HMDA/DTCP land-use zoning before long-term construction planning.",
        "Review clear title chain and bank loan eligibility with a qualified advocate.",
      ]}
      faqs={[
        {
          question: "Which open plot projects does Aarna list in Kadthal?",
          answer:
            "We showcase Magadha at Maisigandi (32 acres, 165–500 sq. yds.) and Srinivasam behind Kadthal Police Station (21 acres, 150–500 sq. yds.) along Srisailam Highway near Future City.",
        },
        {
          question: "How well connected is Kadthal to ORR and Airport?",
          answer:
            "Kadthal connects via Srisailam Highway directly to Tukkuguda ORR Exit 14 and RGIA Airport, with travel time typically dependent on traffic conditions.",
        },
        {
          question: "What approvals do Magadha and Srinivasam hold?",
          answer:
            "Magadha lists DTCP No. 261/2023/H and RERA No. P02400008668, and Srinivasam lists DTCP LP No. 382/2021/H and RERA No. P02400004793.",
        },
      ]}
      relatedLinks={[
        { label: "Magadha Project Page", href: "/projects/Magadha" },
        { label: "Srinivasam Project Page", href: "/projects/srinivasam-open-plots-kadthal" },
        { label: "Open Plots in Shadnagar", href: "/open-plots-in-shadnagar" },
      ]}
    />
  );
}
