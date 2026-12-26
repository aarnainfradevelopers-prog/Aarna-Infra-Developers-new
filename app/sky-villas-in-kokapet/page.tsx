import type { Metadata } from "next";
import LocationLandingPage from "../components/LocationLandingPage";

const pageUrl = "https://aarnainfradevelopers.com/sky-villas-in-kokapet";

export const metadata: Metadata = {
  title: "Sky Villas & Luxury Apartments in Kokapet, Hyderabad",
  description:
    "Explore ultra-luxury 4 BHK sky villas and 3 & 4 BHK apartments in Kokapet near Hyderabad's Financial District. Compare Fortune Sonthalia Sky Villas and Myscape Songs Of The Sun.",
  keywords: [
    "sky villas in Kokapet",
    "4 BHK sky villas in Hyderabad",
    "luxury apartments in Kokapet",
    "Fortune Sonthalia Sky Villas",
    "Myscape Songs Of The Sun Kokapet",
    "apartments near Financial District Hyderabad",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Sky Villas & Luxury Homes in Kokapet | Aarna Infra",
    description:
      "Compare ultra-luxury 4 BHK triplex sky villas and high-rise apartments in Kokapet near Financial District.",
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
  },
};

export default function SkyVillasKokapetPage() {
  return (
    <LocationLandingPage
      slug="/sky-villas-in-kokapet"
      kicker="West Hyderabad · Financial District Belt"
      h1="Sky Villas & Luxury Homes in Kokapet"
      subtitle="Compare ultra-luxury 4 BHK triplex sky villas and high-rise residences in Kokapet right beside Hyderabad's Financial District, Neopolis and Outer Ring Road corridors."
      heroImage="/img/skyvillasflat3.jpg"
      heroAlt="Fortune Sonthalia Sky Villas and luxury residential living in Kokapet, Hyderabad"
      heroCaptionTitle="Kokapet · Financial District"
      heroCaptionSub="Ultra-Luxury Sky Villas & Apartments"
      corridorStats={[
        { value: "Kokapet / ORR", label: "West Hyderabad Core" },
        { value: "3 & 4 BHK", label: "Sky Villas & Flats" },
        { value: "5.2 & 6 Ac.", label: "Gated High-Rise Communities" },
        { value: "Financial Dist.", label: "IT Hub Proximity" },
      ]}
      overviewTitle="Ultra-luxury vertical living in Kokapet & Financial District."
      overviewParagraphs={[
        "Kokapet sits immediately adjacent to Hyderabad's Financial District and Outer Ring Road Exit 1, attracting corporate executives, business families and NRIs seeking large-format sky villas and gated high-rise residences close to international schools and IT campuses.",
        "Through Aarna Infra Developers, families can compare Fortune Sonthalia Sky Villas (6,333–7,333 sq. ft. 4 BHK triplex homes) and Myscape Songs Of The Sun (2,900–3,300 sq. ft. 3 & 4 BHK apartments) with coordinated project walkthroughs.",
      ]}
      projects={[
        {
          name: "Fortune Sonthalia Sky Villas",
          href: "/projects/fortune-sonthalia-sky-villas",
          image: "/img/skyvillasflat3.jpg",
          alt: "Fortune Sonthalia Sky Villas in Kokapet, Hyderabad",
          location: "Kokapet, Hyderabad · Near Financial District",
          extent: "5.2 Acres (232 Residences)",
          plotSizes: "6,333 – 7,333 sq. ft. (4 BHK)",
          approvals: "45,000 sq. ft. Clubhouse · Triplex",
          description:
            "Ultra-luxury 4 BHK triplex sky villas featuring a 45,000 sq. ft. clubhouse and expansive skyline views in Kokapet.",
        },
        {
          name: "Myscape Songs Of The Sun",
          href: "/projects/Myscape-Songs-Of-The-Sun",
          image: "/assets/img/projects/apartments/Myscape-Songs-Of-The-Sun-1.jpg",
          alt: "Myscape Songs Of The Sun luxury apartments in Kokapet",
          location: "ISB Road, Kokapet · Near Financial District",
          extent: "6 Acres (592 Residences)",
          plotSizes: "2,900 – 3,300 sq. ft. (3 & 4 BHK)",
          approvals: "4 Towers · Terrace Pool",
          description:
            "Corner-positioned 3 & 4 BHK residences across 4 towers of 37 floors with terrace swimming pool, business lounge and clubhouse.",
        },
      ]}
      infrastructureTitle="Kokapet & Financial District connectivity."
      infrastructureUpdates={[
        {
          title: "Outer Ring Road (ORR) Exit 1 & Radial Roads",
          status: "Operational",
          note: "Direct signal-free ORR connectivity linking Kokapet to Financial District, Gachibowli, HITEC City and RGIA Airport.",
          verifiedDate: "Dec 2026",
        },
        {
          title: "Financial District & Neopolis IT Zone",
          status: "Operational",
          note: "Major corporate campuses, international schools and hospitals clustered within minutes of Kokapet.",
          verifiedDate: "Dec 2026",
        },
        {
          title: "Western Metro Expansion Links",
          status: "Proposed",
          note: "Planned transit expansion corridors toward Kokapet / Neopolis; check official HMRL announcements for timelines.",
          verifiedDate: "Dec 2026",
        },
      ]}
      dueDiligenceItems={[
        "Review project registration references (Myscape: P02400008721) and sanctioned building plans.",
        "Compare carpet area versus super built-up area and UDS (Undivided Share of Land).",
        "Confirm possession timelines, clubhouse delivery schedules and maintenance structure.",
      ]}
      faqs={[
        {
          question: "Which ultra-luxury projects does Aarna feature in Kokapet?",
          answer:
            "Aarna features Fortune Sonthalia Sky Villas (4 BHK triplex sky villas, 6,333–7,333 sq. ft.) and Myscape Songs Of The Sun (3 & 4 BHK residences on ISB Road, Kokapet).",
        },
        {
          question: "Are home loans supported for Kokapet luxury residences?",
          answer:
            "Yes, bank home loans are available for RERA-registered projects subject to lender eligibility and sanctioned plan review.",
        },
      ]}
      relatedLinks={[
        { label: "Fortune Sonthalia Sky Villas", href: "/projects/fortune-sonthalia-sky-villas" },
        { label: "Myscape Songs Of The Sun", href: "/projects/Myscape-Songs-Of-The-Sun" },
        { label: "Villas & Luxury Homes", href: "/villas-houses" },
      ]}
    />
  );
}
