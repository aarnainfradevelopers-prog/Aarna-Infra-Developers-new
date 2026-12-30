import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import HeroProjectSlider from "./components/HeroProjectSlider";
import VideoStoriesSection from "./components/VideoStoriesSection";

export const metadata: Metadata = {
  title: {
    absolute:
      "Open Plots, Farmlands, Villas, Apartments & Commercial Properties in Hyderabad | Aarna Infra",
  },
  description:
    "Explore open plots, farmlands, luxury villas, apartments & Commercial Properties near Hyderabad with Aarna Infra Developers. Compare projects in Shadnagar, Kadthal, Sadashivpet and Balanagar, and book a personalized site visit.",
  keywords: [
    "open plots for sale in hyderabad",
    "hmda approved plots hyderabad",
    "rera approved plots hyderabad",
    "plots in shadnagar",
    "plots in kadthal",
    "plots on bangalore highway",
    "plots on srisailam highway",
    "villa plots hyderabad",
    "farm lands hyderabad",
    "investment plots hyderabad",
    "aarna infra developers",
    "golden terra",
    "magadha kadthal",
    "green meadows",
    "golden city sadashivpet",
    "dtcp approved plots",
    "gated community plots",
    "plots near future city",
    "plots near pharma city",
    "real estate hyderabad",
  ],
  alternates: {
    canonical: "https://aarnainfradevelopers.com/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const projects = [
  {
    name: "Golden Terra",
    location: "Shadnagar · Bangalore Highway",
    description: "Residential and commercial open plots beside Shadnagar Tollgate.",
    image: "/img/golden-terra/drone-2.jpg",
    href: "/projects/Golden-Terra",
    alt: "Golden Terra aerial site photograph in Shadnagar",
  },
  {
    name: "Srinivasam",
    location: "Kadthal · Near Future City, Srisailam Highway",
    description:
      "Residential open plots near Future City on Srisailam Highway.",
    image: "/img/srinivasplot2.jpeg",
    imageClass: "object-[50%_22%]",
    href: "/projects/srinivasam-open-plots-kadthal",
    alt: "Srinivasam open plots entrance pillars, BT road and avenue plantation near Kadthal",
  },
  {
    name: "Golden City",
    location: "Sadashivpet · Mumbai Highway",
    description: "Explore residential land in the Sadashivpet area.",
    image: "/img/golden-city/image-1.jpg",
    href: "/projects/Golden-City",
    alt: "Golden City developed plot avenue road in Sadashivpet",
  },
  {
    name: "Fortune Sonthalia Sky Villas",
    location: "Kokapet · Financial District",
    description: "Ultra-luxury 4 BHK sky villas in Kokapet with a 45,000 sq.ft. clubhouse.",
    image: "/img/skyvillasflat1.jpg",
    href: "/projects/fortune-sonthalia-sky-villas",
    alt: "Fortune Sonthalia Sky Villas in Kokapet, Hyderabad",
  },
];

const locations = [
  {
    name: "Kokapet",
    corridor: "Financial District",
    project: "Explore Fortune Sonthalia Sky Villas",
    image: "/img/skyvillasflat1.jpg",
    href: "/projects/fortune-sonthalia-sky-villas",
    alt: "Fortune Sonthalia Sky Villas in Kokapet",
  },
  {
    name: "Sadashivpet",
    corridor: "Mumbai Highway",
    project: "Explore Golden City",
    image: "/img/golden-city/image-2.jpg",
    href: "/projects/Golden-City",
    alt: "Golden City developed residential plot road in Sadashivpet",
  },
  {
    name: "Future City vicinity",
    corridor: "Srisailam Highway",
    project: "Explore Srinivasam",
    image: "/img/srinivasam-statue.jpg",
    href: "/projects/srinivasam-open-plots-kadthal",
    alt: "Srinivasam Lord Venkateswara arch landmark near Future City on Srisailam Highway",
  },
];

const values = [
  { title: "Location-focused guidance", text: "Understand the area and your options." },
  { title: "Registration & document support", text: "Request project documents and registration guidance." },
  { title: "Personalized assistance", text: "Discuss your requirements directly." },
  { title: "Site visit coordination", text: "Experience the property in person." },
  { title: "Home loan assistance", text: "Coordinate plot and home loan enquiries with partner banks." },
  { title: "Approval & document review", text: "Review layout records and ownership details upfront." },
  { title: "NRI & outstation support", text: "Smooth remote coordination and documentation assistance." },
];

const guideItems = [
  {
    title: "Explore the location",
    text: "Compare connectivity, surroundings and project information before shortlisting a property.",
    href: "/#locations",
    link: "Explore corridors",
  },
  {
    title: "Review project documents",
    text: "Ask for applicable approvals, title and layout details, and seek independent professional review.",
    href: "/hmda-master-plan",
    link: "Explore approval information",
  },
  {
    title: "Visit before you decide",
    text: "Arrange a site visit to assess access, surroundings and the property itself.",
    href: "/contact",
    link: "Plan a site visit",
  },
];

const corridorGuides = [
  {
    location: "Shadnagar - NH-44",
    status: "Operational",
    title: "Bangalore Highway & Rail Access",
    description: "Operational NH-44 highway frontage beside Shadnagar Tollgate and nearby Shadnagar Railway Station; RRR southern stretch remains proposed.",
    linkText: "Shadnagar Corridor Guide",
    href: "/projects/Golden-Terra",
  },
  {
    location: "Kadthal - Srisailam Hwy",
    status: "Proposed/Operational Mix",
    title: "Future City & Srisailam Corridor",
    description: "Operational Srisailam Highway (NH-765) access via ORR Exit 14; Future City master planning remains in phased governmental planning.",
    linkText: "Kadthal Corridor Guide",
    href: "/projects/Magadha",
  },
  {
    location: "Sadashivpet - NH-65",
    status: "Officially Approved RRR Belt",
    title: "Mumbai Highway Town Expansion",
    description: "Established NH-65 highway corridor near Sangareddy and Sadashivpet MRO Office alongside approved northern Regional Ring Road alignment.",
    linkText: "Sadashivpet Corridor Guide",
    href: "/projects/Golden-City",
  },
];

const faqs = [
  {
    q: "Which real estate categories can I compare on Aarna Infra Developers?",
    a: "You can browse our property categories across our platform: Open Plots (/openplots), Villas & Houses (/villas-houses), Apartments (/apartments), Managed Farmlands (/farmlands), and Commercial Properties spanning Hyderabad's emerging corridors.",
  },
  {
    q: "Who leads Aarna Infra Developers and where is the office located?",
    a: "Founded in 2004 and led by Founder & CEO Arjun Kommalapati alongside Director Sandhya Rani Kommalapati, Aarna Infra Developers operates from Kakatiya Hills, Madhapur, Hyderabad.",
  },
  {
    q: "How do the dedicated Hyderabad growth corridor pages help buyers?",
    a: "Our corridor guides for Shadnagar, Kadthal, Future City, Sadashivpet, Balanagar, NH-44, NH-765, NH-65, and Kokapet bring together listed projects, connectivity snapshots, buyer checklists, and corridor status updates in one place.",
  },
  {
    q: "Does Aarna Infra Developers provide area planning maps online?",
    a: "Yes. Our Master Plan directory (/hmda-master-plan) covers 30+ areas across the Hyderabad Metropolitan Region — including Shamshabad, Kothur, Maheshwaram, Shankarpally, and Yacharam — so you can check statutory land-use zones before visiting a site.",
  },
  {
    q: "Where can buyers review layout approval numbers and project documents?",
    a: "Each project page displays its layout permit references, plot dimensions, and Last Verified date in its quick summary table, and our Madhapur advisory team shares full project document copies for independent legal verification.",
  },
  {
    q: "How does the website distinguish real site photos from architectural renders?",
    a: "Project portfolio cards label verified site photography separately from architectural renders, and flagship plotted developments display a dated Site Progress Tracker covering entrance arches, internal roads, electricity, and water lines.",
  },
  {
    q: "What does Aarna Market Intelligence track across Hyderabad corridors?",
    a: "Aarna Market Intelligence separates operational highways, rail stations, and civic facilities from officially approved or proposed plans (such as Regional Ring Road stretches and Future City corridors) so buyers can make realistic evaluations.",
  },
  {
    q: "How do I schedule a guided property site visit or consultation?",
    a: "Book through our Contact page, message our advisory team via the WhatsApp button, or call 099593 54255 / +91 73373 17289 during office hours (Mon–Sat, 9:00 AM–9:00 PM IST).",
  },
  {
    q: "Can NRI and outstation buyers review layouts and documentation remotely?",
    a: "Yes. Our Madhapur team shares layout plans and approval references digitally, arranges guided site visits for local family members, and coordinates bank plot loans and registration support under FEMA and RBI regulations.",
  },
  {
    q: "Can real estate advisors or job seekers connect with Aarna through the website?",
    a: "Yes. Independent advisors can register through our Channel Partner portal (/channel-partner), while candidates seeking sales, marketing, operations, or site coordination roles can apply directly on our Careers page (/career).",
  },
];

const homepageFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

const quickLinks = [
  { label: "Open plots", href: "/openplots" },
  { label: "Villas & houses", href: "/villas-houses" },
  { label: "Apartments", href: "/apartments" },
  { label: "Farm lands", href: "/farmlands" },
];

type ClientReview = {
  name: string;
  initials: string;
  avatarBg: string;
  meta: string;
  date: string;
  highlights?: string;
  paragraphs: string[];
};

const clientReviews: ClientReview[] = [
  {
    name: "Anuroop Reddy",
    initials: "A",
    avatarBg: "#405448",
    meta: "7 reviews · 2 photos",
    date: "9 months ago",
    paragraphs: [
      "I strongly recommend Mr. Arjun from Aarna Infra Developers. He is very professional, honest, and takes the time to explain every aspect of the property and its long-term value. Unlike many agents, he focuses on giving correct information rather than just closing a deal. Even for properties outside his own projects, he provides useful guidance. Arjun is a humble and trustworthy person – I would happily work with him again.",
    ],
  },
  {
    name: "Sujatha Chidithoti",
    initials: "S",
    avatarBg: "#751d32",
    meta: "1 review",
    date: "8 months ago",
    paragraphs: [
      "I recently purchased a plot in a project by Aarna Infra Developers in Srisailam Highway near Future City. The location is prime, and I am impressed that it is a fully HMDA and RERA-approved project. The entire process was seamless—my bank loan was sanctioned within a week, and Mr. Arjun Kommalapati personally ensured everything was handled professionally right up until the registration. I highly recommend Aarna Infra and Mr. Arjun for anyone seeking a reliable investment destination. I look forward to investing with them again!",
    ],
  },
  {
    name: "Vineetha Sri",
    initials: "V",
    avatarBg: "#304237",
    meta: "3 reviews",
    date: "8 months ago",
    paragraphs: [
      "I had an excellent experience with this Aarna Infra Developers team. They are highly professional, knowledgeable, and customer-focused. The entire process from exploring the website to completing the signup was smooth and well-organized.",
      "Their approach to business is transparent and trustworthy, making it easy to understand investment opportunities in real estate. They provide clear guidance at every step, which builds confidence for buyers and investors alike.",
      "I would highly recommend their services to anyone looking to purchase property or explore real estate investments.",
    ],
  },
  {
    name: "sravan kumar",
    initials: "S",
    avatarBg: "#aa8961",
    meta: "1 review",
    date: "9 months ago",
    paragraphs: [
      "I recently purchased an open plot in Shadnagar with the help of Mr. Arjun Kommalapati, Aarna Infra Developers, Founder & CEO.",
      "Thank you, Arjun Garu, for your constant support and guidance.",
      "Everything was handled clearly and professionally. The legal documents were transparent, the location has excellent future growth potential, the infrastructure is well planned, and the registration process was smooth and hassle-free.",
      "I am very happy and satisfied with my purchase.",
    ],
  },
  {
    name: "sudhakar k",
    initials: "S",
    avatarBg: "#405448",
    meta: "Local Guide · 34 reviews · 22 photos",
    date: "a year ago",
    paragraphs: [
      "I recently purchased an open plot in the Magadha Project by Indoqatar projects, and I am extremely happy with my experience. From the very first conversation until registration, Mr. Arjun Kommalapati, Founder & CEO of Aarna Infra Developers, was personally involved, ensuring a smooth process with complete support and guidance. His personal connect, hospitality, and professionalism made the entire journey truly comfortable.",
      "The project itself is beautifully designed, located on the Srisailam Highway, near Future City and right behind the Maisigandi Maisamma Temple. The surroundings are peaceful, scenic, and ideal both for long-term investment and future living. It is truly a perfect blend of beauty, trust, and future value.",
      "I am very satisfied with my decision to invest here and would strongly recommend Mr. Arjun Kommalapati and the Magadha Project to anyone looking for a reliable and beautiful property.",
    ],
  },
  {
    name: "Thatithoti Mallikarjun",
    initials: "T",
    avatarBg: "#304237",
    meta: "1 review",
    date: "3 years ago",
    highlights: "Positive · Responsiveness, Quality, Professionalism, Value",
    paragraphs: [
      "After several projects visits I was quite confused to buy a property in Hyderabad. One fine day i visited Aarna Infra Developers project and met Mr.Arjun. He is very honest and geniune information given. He understood our needs and suggested 300 sq yards plot with very affordable budget. Now my family is so happy my investment got 2x returns within in a year. Thanks my dear brother Arjun you made my kids future secure. All the very best to entire team of Aarna for your future endorsements. I strongly recomend to all the investors Aarna Infra is one of the best real estate company.",
    ],
  },
  {
    name: "Venu Gopal Sambarapu",
    initials: "VG",
    avatarBg: "#751d32",
    meta: "Local Guide · 11 reviews · 55 photos",
    date: "3 years ago",
    paragraphs: [
      "Aarna Infra Developers is a promising real estate venture that prioritizes customer satisfaction by offering valuable plots. When you purchase a plot with Aarna, you can trust that its value will grow significantly due to its prime location.",
      "It is worth mentioning Arjun's remarkable assistance, as he is exceptionally helpful and provides transparent information. He will guide you throughout the process, from showcasing the plot to handling the registration formalities. All the best. -- Venu S",
    ],
  },
  {
    name: "Poja Mythili",
    initials: "P",
    avatarBg: "#aa8961",
    meta: "1 review",
    date: "3 years ago",
    highlights: "Positive · Responsiveness, Quality, Professionalism, Value",
    paragraphs: [
      "Finding and buying a property is not an easy task. Aarna Infra Developers team made it possible in a very easy way. They are so down to earth and soft spoken. Mr. Arjun guided us in a right way and helped us obtain our ready to construct dream plot. We are planing to construct our dream home in next couple of months. I would highly recommend Aarna Infra Developers to all my friends and relatives who are looking to purchase a house/plot property. Thanks Arjun &co.",
    ],
  },
  {
    name: "Praveen Sharma",
    initials: "P",
    avatarBg: "#405448",
    meta: "4 reviews",
    date: "3 years ago",
    paragraphs: [
      "“Aarna Infra Developers” – (AID) Managed By Mr. Arjun Kommalapati.",
      "Entire team of Aarna Infra Developers of course himself (K.Arjun) made me buying / investing in lands with futuristic vision along with a smooth and pleasant experience. He knew exactly what to do at every step of the process and an excellent guidance along the way. He is extremely helpful and responsive. I Could not have been happier working without him. He remained confident when I encountered challenges and always kept me on target. I would highly recommend AID group to anyone for better not ofcourse for the best investments. AID is an ultimate professionals company.",
    ],
  },
  {
    name: "Abhishek G",
    initials: "AG",
    avatarBg: "#304237",
    meta: "Local Guide · 12 reviews",
    date: "a year ago",
    paragraphs: [
      "Mr Arjun was excellent from the first moment we met. He was professional, friendly and was immensely patient with our seemingly endless questions. He was really focused on making sure I was satisfied through the process and with the outcome.",
      "I really appreciate how he went above and beyond to help us during every stage of the process.",
      "I will definitely recommend them to everyone I know!",
    ],
  },
  {
    name: "Gopala Naidu",
    initials: "GN",
    avatarBg: "#405448",
    meta: "3 reviews",
    date: "2 years ago",
    paragraphs: [
      "1) Quite impressed with the narration with necessary facts by K Arjun of Aarna regarding the upcoming Kartikeya project@ Bhoothpur under MUDA limits. Decided to participate as a stake holder.",
      "2) Arjun & his team have scheduled visits to MRO offices, conveniently in a planned way and completed the Dharani procedures for registration / compliances.",
      "3)In a nutshell, Arjun K is excellent in his approach & attitude and is sincere in presentation of the project & also has good comprehension about growth prospects of the investors.",
      "4)I am a satisfied customer of Aarna and wish Arjun the very best in his business endeavours.",
    ],
  },
  {
    name: "Nageshwar Reddy K",
    initials: "NR",
    avatarBg: "#751d32",
    meta: "2 reviews",
    date: "3 years ago",
    paragraphs: [
      "AARNA INFRA DEVELOPERS managed by Arjun Kommalapati. he made me buying/investing in land with futuristic vision along with smooth and pleasant experience.he is extremly helpful&responsive. He remained confident when i encountered challenges&always kept me on target. I would highly recommend AID group to any one for better/best investments. He was treated me like his younger brother. My heartfull thanks to Arjun.",
      "Thanks, Arjun,Aarna Infra Developers. I am Very happy and satisfied with your wonderful services and updates.",
    ],
  },
  {
    name: "Penumuchu Anil kumar",
    initials: "PA",
    avatarBg: "#304237",
    meta: "5 reviews · 1 photo",
    date: "3 years ago",
    paragraphs: [
      'Finding and buying a property was not an easy Today but , "Aarna infra developers" made it possible in a very easy way. Mr Arjun Kommalpati was so down to earth and soft spoken & Trust worthy person. He guided us in a right way and helped us obtain the excellent property. I would highly recommend "Aarna infra developers" to anyone looking to purchase property. Thanks Arjun Garu.',
    ],
  },
  {
    name: "Prasanna Kumar",
    initials: "P",
    avatarBg: "#aa8961",
    meta: "1 review",
    date: "3 years ago",
    paragraphs: [
      "Arjun is an expert in futuristic investments. When I am looking to invest, he recommended me Karthikeya Green County, which is within an hour from airport and 20 mins from Regional Ring Road. When I visited the site, it has everything, I am looking for an investment. Huge upcoming IT park, Olectra electric bus manufacturing unit, Amar Raja gigafactory, Karvena reservoir, SEZs, schools & colleges. I immediately bought 1.5 acres in this venture. Arjun helped me to get best plots for this acre investment. Arjun made the entire process from site visit to registration very smooth and hassle free. In addition, he also gives continuous updates on ongoing developments around this area, so that you know how your investment is growing. Thanks Arjun and Aarna Infra for recommending Karthikeya Green County.",
    ],
  },
  {
    name: "Ricky Shah",
    initials: "R",
    avatarBg: "#405448",
    meta: "3 reviews",
    date: "3 years ago",
    paragraphs: [
      "Mr. Arjun Kommalapati is having excellent knowledge in Hyderabad real estate market. He always provided excellent advice and many investment options. I have taken 1500 sq yards recently. I am really happy with the service.I strongly recommend Aarna Infra Developers to all the investors. Thanks Mr.Arjun.",
    ],
  },
];

export default function Home() {
  return (
    <div className="aarna-site">
      <div>
        {/* Hero */}
        <section className="aa-hero">
          <div className="aa-wrap aa-hero-grid">
            <div className="aa-hero-copy">
              <div className="aa-kicker">Real estate in Hyderabad</div>
              <h1>
                Premium Open Plots, Farmlands, Villas, Apartments &amp; Commercial Properties in Hyderabad
              </h1>
              <p className="mt-2 font-serif text-lg font-bold italic text-[#405448]">
                Find your place. Build your future.
              </p>
              <p>
                Explore residential and commercial open plots, luxury villas,
                modern apartments, managed farmland &amp; Commercial Properties
                across Shadnagar, Kadthal near Future City, Sadashivpet,
                Balanagar and Kokapet with transparent guidance from Aarna Infra
                Developers.
              </p>
              <div className="aa-actions">
                <Link className="aa-btn" href="/projects">
                  Explore properties <span aria-hidden="true">↗</span>
                </Link>
                <Link className="aa-btn aa-outline" href="/contact">
                  Book a site visit
                </Link>
              </div>
            </div>
            <HeroProjectSlider />
          </div>
          <div className="aa-quick">
            <div className="aa-wrap aa-quick-grid">
              <span>Find your property</span>
              {quickLinks.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label} <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="border-b border-[#ddd8ce] bg-[#f5f1e9]">
            <div className="aa-wrap grid grid-cols-2 gap-3 py-3 text-[12.5px] font-semibold text-[#28332d] md:grid-cols-4 md:gap-6">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#405448]" aria-hidden="true" />
                <span>Trusted Since 2004</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#405448]" aria-hidden="true" />
                <span>Verified Layout Documentation</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#405448]" aria-hidden="true" />
                <span>Transparent Title &amp; Loan Support</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#405448]" aria-hidden="true" />
                <span>Guided Site Visit Assistance</span>
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="aa-section aa-wrap" id="projects">
          <div className="aa-heading">
            <div>
              <div className="aa-kicker">Selected portfolio</div>
              <h2>Discover our projects.</h2>
              <p>
                Explore residential land and luxury home opportunities across
                our key Hyderabad growth corridors.
              </p>
            </div>
            <Link className="aa-text-link" href="/projects">
              View all projects ↗
            </Link>
          </div>
          <div className="aa-projects">
            {projects.map((project) => (
              <article className="aa-project" key={project.name}>
                <Link href={project.href} aria-label={`View ${project.name}`}>
                  <Image
                    src={project.image}
                    alt={project.alt}
                    width={800}
                    height={530}
                    quality={90}
                    loading="lazy"
                    className={"imageClass" in project ? project.imageClass : undefined}
                  />
                </Link>
                <div className="aa-project-info">
                  <span className="aa-label">{project.location}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <Link className="aa-text-link" href={project.href}>
                    Explore project ↗
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className="aa-rule">
            Contact our team to confirm current availability,
            applicable approvals and project documentation.
          </p>
        </section>

        {/* Locations */}
        <section id="locations" className="aa-section aa-locations">
          <div className="aa-wrap">
            <div className="aa-heading">
              <div>
                <div className="aa-kicker">Aarna&apos;s locations</div>
                <h2>Discover Hyderabad&apos;s growth corridors.</h2>
                <p>
                  Explore property options by location, connectivity and your
                  individual requirements.
                </p>
              </div>
              <Link className="aa-text-link" href="/open-plots-in-shadnagar">
                Explore corridor guides ↗
              </Link>
            </div>
            <div className="aa-location-grid">
              <Link
                className="aa-location-feature"
                href="/open-plots-in-shadnagar"
              >
                <Image
                  src="/img/golden-terra/drone-3.jpg"
                  alt="Golden Terra Bangalore Highway facing plots near RRR beside Shadnagar Tollgate"
                  fill
                  sizes="(max-width: 850px) 100vw, 50vw"
                  loading="lazy"
                />
                <div>
                  <h3>Shadnagar</h3>
                  <p>Hyderabad–Bengaluru Highway (NH-44)</p>
                  <strong>Explore Shadnagar Corridor ↗</strong>
                </div>
              </Link>
              <div className="aa-location-list">
                {locations.map((location) => (
                  <Link className="aa-location-row" href={location.href} key={location.name}>
                    <Image
                      src={location.image}
                      alt={location.alt}
                      width={160}
                      height={140}
                      loading="lazy"
                      className={
                        location.image === "/img/srinivasam-statue.jpg"
                          ? "object-top"
                          : undefined
                      }
                    />
                    <div>
                      <span className="aa-label">{location.corridor}</span>
                      <h3>{location.name}</h3>
                      <p>{location.project}</p>
                    </div>
                    <span aria-hidden="true">↗</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Aarna Market Intelligence */}
            <div id="market-intelligence" className="mt-14 border-t border-[#ddd8ce] pt-6">
              <div className="aa-heading">
                <div>
                  <div className="aa-kicker">Aarna Market Intelligence</div>
                  <h2 className="!text-[28px] sm:!text-[36px]">
                    Corridor updates &amp; verified status.
                  </h2>
                  <p>
                    Objective infrastructure status across Shadnagar, Kadthal and
                    Sadashivpet — distinguishing operational highways from
                    proposed developments.
                  </p>
                </div>
                <Link className="aa-text-link" href="/hmda-master-plan">
                  View HMDA Master Plan maps ↗
                </Link>
              </div>
              <div className="aa-grid-3">
                {[
                  {
                    corridor: "Shadnagar · NH-44",
                    status: "Operational",
                    badgeClass: "border-[#b3c2b0] bg-[#e5e9e0] text-[#304237]",
                    title: "Bangalore Highway & Rail Access",
                    detail:
                      "Operational NH-44 highway frontage beside Shadnagar Tollgate and nearby Shadnagar Railway Station; RRR southern stretch remains proposed.",
                    href: "/open-plots-in-shadnagar",
                    linkLabel: "Shadnagar Corridor Guide",
                  },
                  {
                    corridor: "Kadthal · Srisailam Hwy",
                    status: "Proposed / Operational Mix",
                    badgeClass: "border-[#d8c196] bg-[#faf4e8] text-[#78571e]",
                    title: "Future City & Srisailam Corridor",
                    detail:
                      "Operational Srisailam Highway (NH-765) access via ORR Exit 14; Future City master planning remains in phased governmental planning.",
                    href: "/open-plots-in-kadthal",
                    linkLabel: "Kadthal Corridor Guide",
                  },
                  {
                    corridor: "Sadashivpet · NH-65",
                    status: "Officially Approved RRR Belt",
                    badgeClass: "border-[#93b4d0] bg-[#eef4f8] text-[#274b69]",
                    title: "Mumbai Highway Town Expansion",
                    detail:
                      "Established NH-65 highway corridor near Sangareddy and Sadashivpet MRO Office alongside approved northern Regional Ring Road alignment.",
                    href: "/open-plots-in-sadashivpet",
                    linkLabel: "Sadashivpet Corridor Guide",
                  },
                ].map((item) => (
                  <article className="aa-card flex flex-col justify-between" key={item.corridor}>
                    <div>
                      <div className="flex flex-col items-start gap-2">
                        <span className="aa-label">{item.corridor}</span>
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${item.badgeClass}`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <h3 className="!text-[20px] mt-3">{item.title}</h3>
                      <p className="mt-2">{item.detail}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#ddd8ce]">
                      <Link className="aa-text-link" href={item.href}>
                        {item.linkLabel} ↗
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="aa-section aa-wrap aa-story-grid">
          <div className="aa-story-img">
            <Image
              src="/img/villas-houses-lands.webp"
              alt="Contemporary residential architecture, illustrative property imagery"
              width={900}
              height={800}
              loading="lazy"
            />
          </div>
          <div className="aa-story-copy">
            <div className="aa-kicker">The Aarna difference</div>
            <h2>Real estate with a personal approach.</h2>
            <p>
              Aarna Infra Developers is a Hyderabad-based real estate company
              founded in 2004 and led by Founder &amp; CEO Arjun Kommalapati
              alongside Director Sandhya Rani Kommalapati. With a strong focus
              on Hyderabad&apos;s emerging growth corridors, we help property
              buyers, families and NRIs compare approved projects, review
              available documentation and coordinate guided site visits.
            </p>
            <div className="aa-values">
              {values.map((value) => (
                <div key={value.title}>
                  <strong>{value.title}</strong>
                  <span>{value.text}</span>
                </div>
              ))}
            </div>
            <Link className="aa-text-link" href="/about">
              Our company &amp; leadership ↗
            </Link>
          </div>
        </section>

        {/* Buying guide */}
        <section className="aa-section aa-guide">
          <div className="aa-wrap">
            <div className="aa-heading">
              <div>
                <div className="aa-kicker">Property buying guidance</div>
                <h2>Make your next move with clarity.</h2>
              </div>
              <Link className="aa-text-link" href="/blogs">
                Read our insights ↗
              </Link>
            </div>
            <div className="aa-guide-grid">
              {guideItems.map((item) => (
                <article className="aa-guide-item" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <Link className="aa-text-link" href={item.href}>
                    {item.link} ↗
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Corridor Guides */}
        <section className="aa-section aa-wrap">
          <div className="aa-heading">
            <div>
              <div className="aa-kicker">Growth corridor guides</div>
              <h2>Explore Hyderabad&apos;s key corridors.</h2>
              <p>
                Detailed insights on connectivity, infrastructure status, and investment potential across strategic highway locations.
              </p>
            </div>
          </div>
          <div className="aa-guide-grid">
            {corridorGuides.map((guide) => (
              <article className="aa-card" key={guide.location}>
                <h3>{guide.title}</h3>
                <p className="text-xs text-[#5c6860] mb-1">{guide.location}</p>
                <span className="aa-label inline-block mb-4">{guide.status}</span>
                <p className="text-sm mb-4">{guide.description}</p>
                <Link className="aa-text-link" href={guide.href}>
                  {guide.linkText} ↗
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="aa-section aa-wrap aa-faq">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(homepageFaqSchema).replace(/</g, "\\u003c"),
            }}
          />
          <div>
            <div className="aa-kicker">Frequently asked questions</div>
            <h2>A little more clarity.</h2>
            <p>Helpful answers about our platform, approvals and site visits.</p>
          </div>
          <div>
            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Video Stories */}
        <VideoStoriesSection />

        {/* Client Reviews */}
        <section id="reviews" className="aa-section aa-guide">
          <div className="aa-wrap">
            <div className="aa-heading">
              <div>
                <div className="aa-kicker">Verified Google reviews</div>
                <h2>Trusted by property buyers &amp; investors.</h2>
                <p>
                  Hear directly from families and investors who purchased open
                  plots and properties with Aarna Infra Developers.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 border border-[#ddd8ce] bg-[#fffdfa] px-4 py-2 text-xs font-semibold text-[#28332d]">
                <span className="flex items-center gap-0.5 text-[#aa8961]" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className="h-3.5 w-3.5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.447a1 1 0 00-1.175 0l-3.368 2.447c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.06 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.289-3.957z" />
                    </svg>
                  ))}
                </span>
                <span>5.0 Google Client Reviews</span>
              </div>
            </div>
          </div>

          <div className="aa-reviews-marquee mt-3" role="region" aria-label="Client testimonials scrolling carousel">
            <div className="aa-reviews-track">
              {[...clientReviews, ...clientReviews].map((review, index) => {
                const isDuplicate = index >= clientReviews.length;
                return (
                  <article
                    key={`${review.name}-${index}`}
                    aria-hidden={isDuplicate ? "true" : undefined}
                    className="aa-review-card"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex items-center gap-2.5">
                          <span
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-[#fffdfa]"
                            style={{ backgroundColor: review.avatarBg }}
                            aria-hidden="true"
                          >
                            {review.initials}
                          </span>
                          <div>
                            <h3 className="!font-sans !text-[13.5px] !font-bold !leading-snug !tracking-normal text-[#28332d]">
                              {review.name}
                            </h3>
                            <p className="!text-[11px] leading-tight text-[#5c6860]">{review.meta}</p>
                          </div>
                        </div>
                        <span
                          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#ddd8ce] bg-[#fffdfa]"
                          role="img"
                          aria-label="Google review"
                          title="Google Review"
                        >
                          <svg
                            className="h-3.5 w-3.5"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              fill="#4285F4"
                              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                            />
                            <path
                              fill="#34A853"
                              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                            />
                            <path
                              fill="#FBBC05"
                              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                            />
                            <path
                              fill="#EA4335"
                              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                            />
                          </svg>
                        </span>
                      </div>

                      <div className="mt-2 flex items-center gap-1.5">
                        <span className="flex items-center gap-0.5 text-[#aa8961]" role="img" aria-label="5 out of 5 stars">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <svg key={i} className="h-3 w-3 fill-current" viewBox="0 0 20 20" aria-hidden="true">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.447a1 1 0 00-1.175 0l-3.368 2.447c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.06 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.289-3.957z" />
                            </svg>
                          ))}
                        </span>
                        <span className="text-[11px] text-[#5c6860]">{review.date}</span>
                      </div>

                      <blockquote className="mt-2.5" title={review.paragraphs.join(" ")}>
                        <p className="line-clamp-5 !text-[12.5px] !leading-relaxed !text-[#28332d]">
                          {review.paragraphs.join(" ")}
                        </p>
                      </blockquote>
                    </div>

                    {review.highlights && (
                      <div className="mt-2.5 border-t border-[#ddd8ce] pt-2 text-[10.5px] font-semibold text-[#405448]">
                        {review.highlights}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="aa-contact">
          <div className="aa-wrap aa-contact-grid">
            <div>
              <h2>Let&apos;s find your next property.</h2>
              <p>
                Tell us your preferred location and requirements. We&apos;ll help
                you explore your options.
              </p>
            </div>
            <div className="aa-actions">
              <Link className="aa-btn" href="/contact">
                Book a site visit ↗
              </Link>
              <a
                className="aa-btn aa-outline"
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us ↗
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
