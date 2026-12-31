import type { Metadata } from "next";
import SoldOutProjectPage, {
  type SoldOutProjectConfig,
} from "../../components/SoldOutProjectPage";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/Godrej-Madison-Avenue`;

const project: SoldOutProjectConfig = {
  slug: "Godrej-Madison-Avenue",
  name: "Godrej Madison Avenue",
  category: "Apartments",
  parentLabel: "Apartments",
  parentHref: "/apartments",
  eyebrow: "Sold Out · Kokapet Residential Apartments",
  subtitle: "Luxury Apartments in Kokapet, Hyderabad",
  location: "Kokapet, Hyderabad",
  spec: "Luxury Apartments · Kokapet",
  image: "/img/projects/Godrej-Madison-Avenue.jpg",
  alt: "Godrej Madison Avenue luxury apartments in Kokapet, Hyderabad",
  description:
    "Godrej Madison Avenue is a luxury residential apartment project located in Kokapet, Hyderabad near the Financial District and Outer Ring Road. (Currently Sold Out).",
  stats: [
    ["Kokapet", "ORR Corridor"],
    ["Apartments", "Luxury Living"],
    ["West Hyd", "Financial District"],
    ["Sold Out", "Current Status"],
  ],
  summary: [
    ["Project Name", "Godrej Madison Avenue"],
    ["Category", "Apartments"],
    ["Location", "Kokapet, Hyderabad"],
    ["Configuration", "Luxury Apartments"],
    ["Status", "Sold Out"],
  ],
  overview: [
    "Godrej Madison Avenue is situated in Kokapet, one of West Hyderabad's flagship residential corridors near the Financial District and ORR connectivity.",
    "Listings under Godrej Madison Avenue are currently Sold Out. Buyers seeking active luxury homes in Kokapet can view Fortune Sonthalia Sky Villas or Myscape Songs Of The Sun.",
  ],
  corridorLinks: [
    { label: "Fortune Sonthalia Sky Villas (Kokapet)", href: "/projects/fortune-sonthalia-sky-villas" },
    { label: "Myscape Songs Of The Sun (Kokapet)", href: "/projects/Myscape-Songs-Of-The-Sun" },
    { label: "All Apartments in Hyderabad", href: "/apartments" },
  ],
};

export const metadata: Metadata = {
  title: "Godrej Madison Avenue – Apartments in Kokapet, Hyderabad",
  description: project.description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Godrej Madison Avenue | Aarna Infra Developers",
    description: project.description,
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
  },
};

export default function GodrejMadisonAvenuePage() {
  return <SoldOutProjectPage project={project} />;
}
