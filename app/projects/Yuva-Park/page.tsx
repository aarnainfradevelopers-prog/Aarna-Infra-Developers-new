import type { Metadata } from "next";
import SoldOutProjectPage, {
  type SoldOutProjectConfig,
} from "../../components/SoldOutProjectPage";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/projects/Yuva-Park`;

const project: SoldOutProjectConfig = {
  slug: "Yuva-Park",
  name: "Yuva Park",
  category: "Open Plots",
  parentLabel: "Open Plots",
  parentHref: "/openplots",
  eyebrow: "Sold Out · Shadnagar Open Plots",
  subtitle: "Open Plots Near NRSC & Shadnagar",
  location: "Near NRSC & Shadnagar",
  spec: "20 Acres · 150–500 Sq. Yds.",
  image: "/img/projects/Yuva%20Park.jpg",
  alt: "Yuva Park open plots near NRSC Shadnagar",
  description:
    "Yuva Park is a 20-acre residential open plot project located near NRSC & Shadnagar along the Bangalore Highway corridor, featuring plot sizes ranging from 150 to 500 Sq. Yds. (Currently Sold Out).",
  stats: [
    ["20 Acres", "Project Area"],
    ["150–500", "Sq. Yds. Plots"],
    ["Shadnagar", "Near NRSC Corridor"],
    ["Sold Out", "Current Status"],
  ],
  summary: [
    ["Project Name", "Yuva Park"],
    ["Category", "Open Plots"],
    ["Location", "Near NRSC & Shadnagar"],
    ["Project Area", "20 Acres"],
    ["Plot Sizes", "150–500 Sq. Yds."],
    ["Status", "Sold Out"],
  ],
  overview: [
    "Yuva Park spans 20 acres near NRSC & Shadnagar, offering planned residential open plots sized between 150 and 500 Square Yards along the fast-growing Hyderabad–Bengaluru highway belt.",
    "All plots in Yuva Park are currently sold out. Buyers interested in active plotted layouts around Shadnagar and NH-44 can explore Golden Terra or Green Meadows.",
  ],
  corridorLinks: [
    { label: "Golden Terra (Shadnagar)", href: "/projects/Golden-Terra" },
    { label: "Green Meadows (Balanagar)", href: "/projects/Green-Meadows" },
    { label: "Open Plots in Shadnagar", href: "/open-plots-in-shadnagar" },
  ],
};

export const metadata: Metadata = {
  title: "Yuva Park – Open Plots Near NRSC & Shadnagar",
  description: project.description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Yuva Park | Aarna Infra Developers",
    description: project.description,
    url: pageUrl,
    siteName: "Aarna Infra Developers",
    locale: "en_IN",
    type: "website",
  },
};

export default function YuvaParkPage() {
  return <SoldOutProjectPage project={project} />;
}
