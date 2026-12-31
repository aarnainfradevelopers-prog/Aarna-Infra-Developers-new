import type { Metadata } from "next";
import SoldOutProjectPage, {
  type SoldOutProjectConfig,
} from "../../components/SoldOutProjectPage";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/Golden-Valley`;

const project: SoldOutProjectConfig = {
  slug: "Golden-Valley",
  name: "Golden Valley",
  category: "Open Plots",
  parentLabel: "Open Plots",
  parentHref: "/openplots",
  eyebrow: "Sold Out · Kothur Corridor",
  subtitle: "Open Plots Near Microsoft Data Center, Kothur",
  location: "Near Microsoft Data Center, P&G, JP Dargah, Kothur",
  spec: "7 Acres · 150–500 Sq. Yds.",
  image: "/img/projects/Golden-Valley.jpg",
  alt: "Golden Valley plots near Microsoft Data Center Kothur",
  description:
    "Golden Valley is a 7-acre plotted development located near Microsoft Data Center, P&G, and JP Dargah in Kothur, offering plot sizes from 150 to 500 Sq. Yds. (Currently Sold Out).",
  stats: [
    ["7 Acres", "Project Area"],
    ["150–500", "Sq. Yds. Plots"],
    ["Kothur", "NH-44 Tech Belt"],
    ["Sold Out", "Current Status"],
  ],
  summary: [
    ["Project Name", "Golden Valley"],
    ["Category", "Open Plots"],
    ["Location", "Near Microsoft Data Center, P&G, JP Dargah, Kothur"],
    ["Project Area", "7 Acres"],
    ["Plot Sizes", "150–500 Sq. Yds."],
    ["Status", "Sold Out"],
  ],
  overview: [
    "Golden Valley spans 7 acres in Kothur near key industrial and data-center landmarks including Microsoft Data Center, P&G, and JP Dargah along NH-44.",
    "Golden Valley is currently Sold Out. Buyers seeking active open plot layouts along the same Bangalore Highway corridor can explore Golden Terra and Green Meadows.",
  ],
  corridorLinks: [
    { label: "Golden Terra (Shadnagar)", href: "/projects/Golden-Terra" },
    { label: "Green Meadows (Balanagar)", href: "/projects/Green-Meadows" },
    { label: "Plots on Bangalore Highway", href: "/plots-on-bangalore-highway" },
  ],
};

export const metadata: Metadata = {
  title: "Golden Valley – Open Plots Near Kothur",
  description: project.description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Golden Valley | Aarna Infra Developers",
    description: project.description,
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
  },
};

export default function GoldenValleyPage() {
  return <SoldOutProjectPage project={project} />;
}
