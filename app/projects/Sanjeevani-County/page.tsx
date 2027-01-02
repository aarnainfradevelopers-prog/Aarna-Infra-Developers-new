import type { Metadata } from "next";
import SoldOutProjectPage, {
  type SoldOutProjectConfig,
} from "../../components/SoldOutProjectPage";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/Sanjeevani-County`;

const project: SoldOutProjectConfig = {
  slug: "Sanjeevani-County",
  name: "Sanjeevani County",
  category: "Open Plots",
  parentLabel: "Open Plots",
  parentHref: "/openplots",
  eyebrow: "Sold Out · HMDA Approved · Kothur Open Plots",
  subtitle: "HMDA Approved Open Plots in Kothur, Beside Natco Pharma",
  location: "Kothur, beside Natco Pharma",
  spec: "2 Acres · 240–1263 Sq. Yds. · HMDA L.P. No. 52/LO/Plg/HMDA/2008",
  image: "/img/sanjeevani-county/site-1.jpg",
  alt: "Sanjeevani County HMDA approved plotted layout entrance gate and compound wall in Kothur beside Natco Pharma",
  mediaType: "photo",
  mediaLabel: "Site Photo",
  description:
    "Sanjeevani County is a 2-acre HMDA-approved residential open plot project (L.P. No. 52/LO/Plg/HMDA/2008) in Chakalidanigutta Village, Nandigama Mandal, Rangareddy District, located at Kothur beside Natco Pharma near NH-44 Bangalore Highway. (Currently Sold Out).",
  stats: [
    ["2 Acres", "Project Area"],
    ["HMDA", "L.P. No. 52/LO/Plg/HMDA/2008"],
    ["Kothur", "Beside Natco Pharma"],
    ["Sold Out", "Current Status"],
  ],
  summary: [
    ["Project Name", "Sanjeevani County"],
    ["Category", "Open Plots"],
    ["Location", "Kothur, beside Natco Pharma"],
    ["Revenue Location", "Sy. No. 155/P & 156/P, Chakalidanigutta (V), Nandigama (M), Rangareddy Dist."],
    ["Approval", "HMDA Approved"],
    ["LP No", "L.P. No. 52/LO/Plg/HMDA/2008"],
    ["Project Area", "2 Acres"],
    ["Plot Sizes", "240–1263 Sq. Yds. (11 Plots + Open Space)"],
    ["Status", "Sold Out"],
  ],
  overview: [
    "Sanjeevani County is an HMDA-approved 2-acre residential layout (L.P. No. 52/LO/Plg/HMDA/2008) in Sy. No. 155/P & 156/P at Chakalidanigutta Village, Nandigama Mandal, Rangareddy District, positioned at Kothur right beside Natco Pharma and LV Prasad Eye Institute off the 200-ft NH-44 Bangalore–Hyderabad Highway.",
    "Planned with an existing 100-ft approach road and 40-ft internal BT roads, the boutique layout comprises 11 residential plots sized between 240 and 1,263 Sq. Yds. alongside 912.55 Sq. Yds. of dedicated open space, enclosed by a perimeter compound wall.",
    "All plots in Sanjeevani County are currently sold out. Buyers looking for active plots along NH-44 and South Hyderabad corridors can explore Golden Terra in Shadnagar, Green Meadows in Balanagar, or Srinivasam near Future City.",
  ],
  highlights: [
    "HMDA Approved Layout",
    "100% Clear Title",
    "Perimeter Compound Wall",
    "100 ft & 40 ft BT Roads",
    "Underground Drainage",
    "Jogging Track",
    "Rainwater Harvesting",
    "Avenue Plantation",
    "Children's Play Area",
    "Street Lighting",
  ],
  gallery: [
    {
      src: "/img/sanjeevani-county/site-1.jpg",
      alt: "Sanjeevani County entrance gate, compound wall, and internal road work at Kothur",
      label: "Site Photo · Entrance Gate & Compound Wall",
    },
    {
      src: "/img/sanjeevani-county/site-2.jpg",
      alt: "Sanjeevani County boundary wall and plotted development view beside Natco Pharma, Kothur",
      label: "Site Photo · Layout & Boundary View",
    },
    {
      src: "/img/sanjeevani-county/site-3.jpg",
      alt: "Sanjeevani County front entrance gate, perimeter wall, and central 40-ft layout road at Kothur",
      label: "Site Photo · Front Gate & Central Road",
    },
    {
      src: "/img/sanjeevani-county/site-4.jpg",
      alt: "Sanjeevani County internal 40-ft road with kerbstones, utility poles, and underground drainage work",
      label: "Site Photo · Internal Road & Curbing",
    },
    {
      src: "/img/sanjeevani-county/site-5.jpg",
      alt: "Sanjeevani County yellow compound wall bordering adjoining industrial campus at Kothur",
      label: "Site Photo · Compound Wall & Surroundings",
    },
    {
      src: "/img/sanjeevani-county/site-6.jpg",
      alt: "Sanjeevani County underground drainage pipeline, chamber, and levelled plot area",
      label: "Site Photo · Underground Drainage & Plots",
    },
    {
      src: "/img/sanjeevani-county/site-7.jpg",
      alt: "Sanjeevani County entrance gate alongside highway approach road and newly planted saplings",
      label: "Site Photo · Approach Road & Plantation",
    },
    {
      src: "/img/sanjeevani-county/site-8.jpg",
      alt: "Sanjeevani County perimeter wall, entrance gate, and approach highway at Kothur",
      label: "Site Photo · Highway Frontage & Compound Wall",
    },
    {
      src: "/img/sanjeevani-county/site-9.jpg",
      alt: "Sanjeevani County 40-ft internal road with curbing, street lighting poles, and drainage chambers",
      label: "Site Photo · 40-ft Road & Drainage Work",
    },
    {
      src: "/img/sanjeevani-county/layout-plan.jpg",
      alt: "Sanjeevani County HMDA Final Layout Plan LP No 52/LO/Plg/HMDA/2008 showing plots 1 to 11",
      label: "HMDA Final Layout Plan · L.P. No. 52/LO/Plg/HMDA/2008",
      fit: "contain",
    },
    {
      src: "/img/sanjeevani-county/location-plan.jpg",
      alt: "Sanjeevani County location map near Natco Pharma, P&G, Amazon, LV Prasad Eye Institute, and NH-44",
      label: "Location Plan · Kothur & NH-44 Landmarks",
      fit: "contain",
    },
    {
      src: "/img/sanjeevani-county/brochure-cover.jpg",
      alt: "Sanjeevani County @ Kothur HMDA approved project brochure cover",
      label: "Project Brochure · Sanjeevani County @ Kothur",
      fit: "contain",
    },
  ],
  corridorLinks: [
    { label: "Golden Terra (Shadnagar)", href: "/projects/Golden-Terra" },
    { label: "Green Meadows (Balanagar)", href: "/projects/Green-Meadows" },
    { label: "Plots on Bangalore Highway (NH-44)", href: "/plots-on-bangalore-highway" },
  ],
};

export const metadata: Metadata = {
  title: "Sanjeevani County – HMDA Plots in Kothur Beside Natco Pharma",
  description: project.description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Sanjeevani County | Aarna Infra Developers",
    description: project.description,
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
  },
};

export default function SanjeevaniCountyPage() {
  return <SoldOutProjectPage project={project} />;
}
