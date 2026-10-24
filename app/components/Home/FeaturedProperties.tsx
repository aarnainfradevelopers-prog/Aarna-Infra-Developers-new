import Image from "next/image";
import Link from "next/link";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const properties = [
  {
    title: "Open Plots",
    location: "Hyderabad & surrounding locations",
    description:
      "Explore residential plot options for your future home or property investment.",
    image: "/img/open-plots.webp",
    href: "/openplots",
    tag: "RESIDENTIAL LAND",
    icon: "⌂",
  },
  {
    title: "Farm Lands",
    location: "Explore available locations",
    description:
      "Discover farm land options for buyers looking for space and a greener lifestyle.",
    image: "/img/farm-lands.webp",
    href: "/farmlands",
    tag: "LAND & NATURE",
    icon: "♧",
  },
  {
    title: "Villas & Houses",
    location: "Explore residential properties",
    description:
      "Find residential property options that match your lifestyle and requirements.",
    image: "/img/villas.jpg",
    href: "/villas-houses",
    tag: "YOUR NEXT HOME",
    icon: "⌂",
  },
  {
    title: "Apartments",
    location: "Hyderabad & surrounding locations",
    description:
      "Explore apartments with modern amenities and residential options to suit your lifestyle, budget, and family needs.",
    image: "/img/apartments.jpg",
    href: "/apartments",
    tag: "MODERN LIVING",
    icon: "▥",
  },
];

export default function FeaturedProperties() {
  return (
    <section
      className={`${montserrat.className} relative overflow-hidden bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-14`}
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#800000]/15 bg-white/70 px-4 py-2 text-xs font-extrabold tracking-[0.16em] text-[#800000] sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-[#800000]" />
            EXPLORE OUR PROPERTY OPTIONS
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#183323] sm:text-4xl md:text-5xl">
            Find the Right Property
            <span className="mt-1 block text-[#800000]">
              For Your Future
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#355442] sm:text-base sm:leading-8">
            Explore Open Plots, Farm lands, Villas, Apartments, and other
            property opportunities with Aarna Infra Developers. Find options
            that fit your home-building plans and investment goals.
          </p>
        </div>

        {/* Responsive property cards: 1 mobile, 2 tablet, 4 desktop */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {properties.map((property) => (
            <article
              key={property.title}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#183323]/10 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#183323]/10"
            >
              {/* Property image */}
              <Link
                href={property.href}
                aria-label={`Explore ${property.title}`}
                className="relative block h-56 shrink-0 overflow-hidden sm:h-60 lg:h-48 xl:h-56"
              >
                <Image
                  src={property.image}
                  alt={`${property.title} property options from Aarna Infra Developers`}
                  fill
                  sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(50vw - 32px), (max-width: 1279px) 23vw, 300px"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />

                <span className="absolute left-3 top-3 rounded-full bg-[#FFFF00] px-3 py-2 text-[10px] font-extrabold tracking-wider text-[#350000] sm:text-xs">
                  {property.tag}
                </span>

                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl text-[#800000] shadow-lg transition duration-300 group-hover:rotate-[-35deg]"
                >
                  ↗
                </span>
              </Link>

              {/* Property details */}
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D9FBE0] text-xl font-bold text-[#800000]"
                  >
                    {property.icon}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-extrabold leading-tight text-[#183323] xl:text-xl">
                      {property.title}
                    </h3>

                    <p className="mt-1 text-xs font-medium leading-5 text-[#55715E]">
                      {property.location}
                    </p>
                  </div>
                </div>

                <p className="mt-4 flex-1 text-sm leading-6 text-gray-600">
                  {property.description}
                </p>

                <div className="my-4 h-px bg-[#183323]/10" />

                <Link
                  href={property.href}
                  className="flex min-h-11 items-center justify-between gap-2 rounded-xl border border-[#800000]/15 px-3 py-3 text-sm font-extrabold text-[#800000] transition hover:border-[#800000] hover:bg-[#D9FBE0] hover:text-[#183323] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800000] focus-visible:ring-offset-2"
                >
                  <span>Explore Properties</span>
                  <span aria-hidden="true" className="text-lg">
                    →
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-6 flex flex-col items-center justify-between gap-5 rounded-3xl bg-[#D9FBE0] p-6 text-center sm:mt-8 sm:p-8 md:flex-row md:text-left">
          <div>
            <h3 className="text-xl font-extrabold text-[#183323] sm:text-2xl">
              Looking for a specific property?
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#800000]">
              Contact our team to discuss your requirements.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#FFFF00] px-6 py-3 font-extrabold text-[#350000] transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800000] focus-visible:ring-offset-2 sm:w-auto"
          >
            Contact Our Team
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}