import type { Metadata } from "next";
import LocationLandingPage from "../components/LocationLandingPage";

const pageUrl = "https://aarnainfradevelopers.com/plots-on-mumbai-highway";

export const metadata: Metadata = {
  title: "Plots on Mumbai Highway (NH-65), Hyderabad",
  description:
    "Explore DTCP & RERA approved villa open plots along Hyderabad–Mumbai Highway (NH-65) in Sadashivpet near MRO Office and RRR. View Golden City with Aarna Infra Developers.",
  keywords: [
    "plots on Mumbai Highway Hyderabad",
    "open plots NH-65 Hyderabad",
    "Golden City Mumbai Highway",
    "plots in Sadashivpet town",
    "residential plots near Sangareddy",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Plots on Mumbai Highway (NH-65) | Aarna Infra",
    description:
      "Compare villa open plots along Mumbai National Highway (NH-65) in Sadashivpet.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
  },
};

export default function PlotsMumbaiHighwayPage() {
  return (
    <LocationLandingPage
      slug="/plots-on-mumbai-highway"
      kicker="NH-65 Mumbai Highway Corridor"
      h1="Open Plots on Mumbai Highway (NH-65)"
      subtitle="Explore villa open plots along the Hyderabad–Mumbai Highway (NH-65) belt across Patancheru, Sangareddy and Sadashivpet Town."
      heroImage="/img/golden-city/image-2.jpg"
      heroAlt="Golden City open plots near Mumbai Highway NH-65 in Sadashivpet"
      heroCaptionTitle="Mumbai Highway · NH-65 Corridor"
      heroCaptionSub="Sadashivpet & Sangareddy Belt"
      corridorStats={[
        { value: "NH-65", label: "Mumbai Highway" },
        { value: "20 Acres", label: "Golden City Layout" },
        { value: "60 & 33 ft", label: "CC Internal Roads" },
        { value: "Clear Title", label: "Town Proximity" },
      ]}
      overviewTitle="Western growth along Mumbai National Highway (NH-65)."
      overviewParagraphs={[
        "The Hyderabad–Mumbai Highway (NH-65) carries heavy daily commuter and industrial traffic westward from Miyapur and Patancheru through Sangareddy to Sadashivpet and Zaheerabad.",
        "Sadashivpet combines established civic conveniences — municipal offices, schools, banks and bus connectivity — with proximity to MRF, manufacturing corridors and the officially approved northern Regional Ring Road stretch.",
      ]}
      projects={[
        {
          name: "Golden City",
          href: "/projects/Golden-City",
          image: "/img/golden-city/image-1.jpg",
          alt: "Golden City villa open plots near MRO Office and Mumbai Highway",
          location: "Sadashivpet Town · Near MRO Office & NH-65",
          extent: "Proposed 20 Acres",
          plotSizes: "Villa Open Plots",
          approvals: "60 & 33 ft CC Roads · Parks",
          description:
            "Villa open plots within walking reach of Sadashivpet Bus Stand, banks and MRO Office, with 60 & 33 ft CC roads and mini tankbund view.",
        },
      ]}
      infrastructureTitle="NH-65 Mumbai Highway & West corridor status."
      infrastructureUpdates={[
        {
          title: "Mumbai National Highway (NH-65)",
          status: "Operational",
          note: "Major operational west-bound highway linking Patancheru ORR Exit 3, Sangareddy and Sadashivpet.",
          verifiedDate: "Dec 2026",
        },
        {
          title: "Sadashivpet Municipal Town & Industrial Base",
          status: "Operational",
          note: "Operational MRO Office, schools, hospitals, SBI Bank, Bus Stand and MRF facility nearby.",
          verifiedDate: "Dec 2026",
        },
        {
          title: "Northern Regional Ring Road (RRR) Alignment",
          status: "Officially approved",
          note: "Approved northern orbital highway section passing near Sangareddy / Sadashivpet belt.",
          verifiedDate: "Dec 2026",
        },
      ]}
      dueDiligenceItems={[
        "Review Golden City permit No. 007/LO/3054/2024 and registration No. P01100009959.",
        "Inspect finished 60 ft & 33 ft CC roads, entrance arch and plot name boards on site.",
        "Verify Encumbrance Certificate and mother deed independently.",
      ]}
      faqs={[
        {
          question: "Which approved project is listed on Mumbai Highway?",
          answer:
            "Golden City in Sadashivpet Town (near MRO Office and Mumbai Highway NH-65) offers DTCP & RERA listed villa open plots.",
        },
        {
          question: "How well connected is Sadashivpet to ORR and Sangareddy?",
          answer:
            "Sadashivpet connects directly along NH-65 to Sangareddy and the Patancheru ORR junction, roughly 20 minutes to ORR depending on traffic.",
        },
      ]}
      relatedLinks={[
        { label: "Open Plots in Sadashivpet", href: "/open-plots-in-sadashivpet" },
        { label: "Golden City Project", href: "/projects/Golden-City" },
        { label: "Plots on Bangalore Highway", href: "/plots-on-bangalore-highway" },
      ]}
    />
  );
}
