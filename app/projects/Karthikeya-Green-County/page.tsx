import type { Metadata } from "next";
import SoldOutProjectPage, {
  type SoldOutProjectConfig,
} from "../../components/SoldOutProjectPage";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/Karthikeya-Green-County`;

const project: SoldOutProjectConfig = {
  slug: "Karthikeya-Green-County",
  name: "Karthikeya Green County",
  category: "Open Plots",
  parentLabel: "Open Plots",
  parentHref: "/openplots",
  eyebrow: "Sold Out · Jadcherla Corridor",
  subtitle: "Open Plots Beside Bangalore Highway, Jadcherla",
  location: "Beside Bangalore Highway, Jadcherla",
  spec: "100 Acres · 150–500 Sq. Yds.",
  image: "/img/projects/Karthikeya.jpg",
  alt: "Karthikeya Green County plots near Jadcherla",
  description:
    "Karthikeya Green County is a 100-acre residential open plot layout situated beside the Bangalore Highway (NH-44) in Jadcherla, with plot sizes ranging from 150 to 500 Sq. Yds. (Currently Sold Out).",
  stats: [
    ["100 Acres", "Project Area"],
    ["150–500", "Sq. Yds. Plots"],
    ["Jadcherla", "Bangalore Highway"],
    ["Sold Out", "Current Status"],
  ],
  summary: [
    ["Project Name", "Karthikeya Green County"],
    ["Category", "Open Plots"],
    ["Location", "Beside Bangalore Highway, Jadcherla"],
    ["Project Area", "100 Acres"],
    ["Plot Sizes", "150–500 Sq. Yds."],
    ["Status", "Sold Out"],
  ],
  overview: [
    "Karthikeya Green County covers 100 acres directly beside the Hyderabad–Bengaluru Highway (NH-44) near Jadcherla, planned with 150 to 500 Square Yard residential open plots.",
    "This project is marked Sold Out. Visitors exploring active NH-44 corridor plots can review Golden Terra near Shadnagar Tollgate or Green Meadows in Balanagar.",
  ],
  corridorLinks: [
    { label: "Golden Terra (Shadnagar)", href: "/projects/Golden-Terra" },
    { label: "Green Meadows (Balanagar)", href: "/projects/Green-Meadows" },
    { label: "Plots on Bangalore Highway", href: "/plots-on-bangalore-highway" },
  ],
};

export const metadata: Metadata = {
  title: "Karthikeya Green County – Open Plots Near Jadcherla",
  description: project.description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Karthikeya Green County | Aarna Infra Developers",
    description: project.description,
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
  },
};

export default function KarthikeyaGreenCountyPage() {
  return <SoldOutProjectPage project={project} />;
}
