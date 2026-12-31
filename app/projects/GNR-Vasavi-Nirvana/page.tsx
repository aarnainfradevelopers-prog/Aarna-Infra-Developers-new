import type { Metadata } from "next";
import SoldOutProjectPage, {
  type SoldOutProjectConfig,
} from "../../components/SoldOutProjectPage";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/GNR-Vasavi-Nirvana`;

const project: SoldOutProjectConfig = {
  slug: "GNR-Vasavi-Nirvana",
  name: "GNR's Vasavi Nirvana",
  category: "Apartments",
  parentLabel: "Apartments",
  parentHref: "/apartments",
  eyebrow: "Sold Out · Attapur Residential Apartments",
  subtitle: "Residential Apartments in Attapur, Hyderabad",
  location: "Attapur, Hyderabad",
  spec: "Residential Apartments · Attapur",
  image: "/img/projects/GNR-Vasavi.jpg",
  alt: "GNR's Vasavi Nirvana residential apartments in Attapur, Hyderabad",
  description:
    "GNR's Vasavi Nirvana is a residential apartment project located in Attapur, Hyderabad with connectivity toward Rajendra Nagar and Mehdipatnam. (Currently Sold Out).",
  stats: [
    ["Attapur", "Prime Location"],
    ["Apartments", "Residential Living"],
    ["Hyderabad", "South-West Belt"],
    ["Sold Out", "Current Status"],
  ],
  summary: [
    ["Project Name", "GNR's Vasavi Nirvana"],
    ["Category", "Apartments"],
    ["Location", "Attapur, Hyderabad"],
    ["Configuration", "Residential Apartments"],
    ["Status", "Sold Out"],
  ],
  overview: [
    "GNR's Vasavi Nirvana is positioned in Attapur, a well-established residential locality in south-west Hyderabad offering convenient access toward Rajendra Nagar, PVNR Expressway, and Mehdipatnam.",
    "Units listed under this project are currently Sold Out. Buyers comparing active residential apartment projects can explore Prestige Spring Heights in Budvel or The Prestige City in Rajendra Nagar.",
  ],
  corridorLinks: [
    { label: "Prestige Spring Heights (Budvel)", href: "/projects/Prestige-Spring-Heights" },
    { label: "The Prestige City (Rajendra Nagar)", href: "/projects/The-Prestige-City" },
    { label: "All Apartments in Hyderabad", href: "/apartments" },
  ],
};

export const metadata: Metadata = {
  title: "GNR's Vasavi Nirvana – Apartments in Attapur, Hyderabad",
  description: project.description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "GNR's Vasavi Nirvana | Aarna Infra Developers",
    description: project.description,
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
  },
};

export default function GnrVasaviNirvanaPage() {
  return <SoldOutProjectPage project={project} />;
}
