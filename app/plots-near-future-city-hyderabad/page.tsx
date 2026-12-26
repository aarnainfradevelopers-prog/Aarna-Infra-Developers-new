import type { Metadata } from "next";
import LocationLandingPage from "../components/LocationLandingPage";

const pageUrl = "https://aarnainfradevelopers.com/plots-near-future-city-hyderabad";

export const metadata: Metadata = {
  title: "Open Plots Near Future City, Hyderabad",
  description:
    "Explore DTCP & TG RERA approved residential open plots near Future City on Srisailam Highway (Kadthal corridor). Compare Magadha and Srinivasam with Aarna Infra Developers.",
  keywords: [
    "open plots near Future City Hyderabad",
    "plots near Bharat Future City",
    "residential plots near Future City",
    "Magadha Kadthal",
    "Srinivasam Future City",
    "plots on Srisailam Highway",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Open Plots Near Future City, Hyderabad | Aarna Infra",
    description:
      "Compare DTCP & TG RERA listed residential plots along the Future City / Srisailam Highway corridor.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
  },
};

export default function PlotsNearFutureCityPage() {
  return (
    <LocationLandingPage
      slug="/plots-near-future-city-hyderabad"
      kicker="Future City · Srisailam Highway Corridor"
      h1="Open Plots Near Future City, Hyderabad"
      subtitle="Compare DTCP & TG RERA approved open-plot layouts positioned along Srisailam Highway near Future City and Kadthal — backed by transparent approval verification and guided site visits."
      heroImage="/img/srinivasplot4.jpeg"
      heroAlt="Open plots near Future City along Srisailam Highway, Hyderabad"
      heroCaptionTitle="Future City · Srisailam Highway Belt"
      heroCaptionSub="DTCP & RERA Listed Layouts"
      corridorStats={[
        { value: "NH-765", label: "Srisailam Highway" },
        { value: "150–500", label: "Sq. Yards Options" },
        { value: "32 & 21 Ac.", label: "Gated Layouts" },
        { value: "DTCP / RERA", label: "Verified Numbers" },
      ]}
      overviewTitle="Navigating Future City corridor plot decisions carefully."
      overviewParagraphs={[
        "The Future City / Srisailam Highway belt (connecting Tukkuguda ORR Exit 14, Maheshwaram, Kadthal and Maisigandi) attracts strong interest from both residential plot buyers and long-term investors due to planned greenfield urban infrastructure and proximity to Shamshabad Airport and Adibatla.",
        "Because proposed developments often prompt speculative claims in the market, Aarna Infra Developers encourages buyers to focus on fundamentals already in place: clear title, DTCP sanction letters, TG RERA registration, operational Srisailam Highway access and finished internal roads.",
      ]}
      projects={[
        {
          name: "Magadha",
          href: "/projects/Magadha",
          image: "/img/projects/Magadha.jpg",
          alt: "Magadha residential plots near Future City and Maisigandi Temple",
          location: "Maisigandi, Kadthal · Near Future City",
          extent: "32 Acres (435 Plots)",
          plotSizes: "165 – 500 sq. yds.",
          approvals: "DTCP & RERA",
          description:
            "Large gated open-plot community featuring Shivoham Theme Park, grand clubhouse, all BT roads, overhead tank, avenue plantation and 24/7 security.",
        },
        {
          name: "Srinivasam",
          href: "/projects/srinivasam-open-plots-kadthal",
          image: "/img/srinivasplot1.jpeg",
          alt: "Srinivasam residential plots near Future City behind Kadthal Police Station",
          location: "Behind Kadthal Police Station · Near Future City",
          extent: "21 Acres",
          plotSizes: "150 – 500 sq. yds.",
          approvals: "DTCP & RERA",
          description:
            "Residential open plot community offering 150–500 sq. yd. plots with BT roads, avenue plantation, water infrastructure and gated security.",
        },
      ]}
      infrastructureTitle="Future City corridor infrastructure tracker."
      infrastructureUpdates={[
        {
          title: "Srisailam Highway (NH-765) & ORR Exit 14",
          status: "Operational",
          note: "Existing multi-lane highway connectivity directly linking South Hyderabad, RGIA Airport and Kadthal.",
          verifiedDate: "Dec 2026",
        },
        {
          title: "Adibatla IT & Aerospace Ecosystem",
          status: "Operational",
          note: "Active employment centers (TCS Adibatla, aerospace SEZ, Kongara Kalan) supporting south-east housing demand.",
          verifiedDate: "Dec 2026",
        },
        {
          title: "Future City Authority Master Plan & Metro Link",
          status: "Proposed",
          note: "Long-term urban expansion and proposed metro extensions highlighted in regional plans; buyers should verify official gazettes.",
          verifiedDate: "Dec 2026",
        },
      ]}
      dueDiligenceItems={[
        "Cross-check DTCP LP Numbers (Magadha: 261/2023/H; Srinivasam: 382/2021/H) before booking.",
        "Verify TG RERA records on rera.telangana.gov.in (P02400008668 & P02400004793).",
        "Confirm actual drive distance from ORR Exit 14 and Srisailam Highway during a site visit.",
        "Inspect original link documents, EC records and bank loan sanction terms.",
      ]}
      faqs={[
        {
          question: "Which approved plot layouts are closest to Future City?",
          answer:
            "Magadha at Maisigandi (32 acres) and Srinivasam behind Kadthal Police Station (21 acres) are DTCP & RERA listed layouts positioned near Future City along Srisailam Highway.",
        },
        {
          question: "Are Future City infrastructure claims guaranteed?",
          answer:
            "No — proposed government developments and future metro extensions remain subject to official execution timelines. We recommend buying based on verified layout approvals, highway access and clear title.",
        },
      ]}
      relatedLinks={[
        { label: "Open Plots in Kadthal", href: "/open-plots-in-kadthal" },
        { label: "Magadha Project", href: "/projects/Magadha" },
        { label: "Srinivasam Project", href: "/projects/srinivasam-open-plots-kadthal" },
      ]}
    />
  );
}
