import Image from "next/image";
import Link from "next/link";
import { Lora } from "next/font/google";
import { Home, MapPin, ArrowRight } from "lucide-react";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const properties = [
  {
    title: "Open Plots",
    location: "DTCP & RERA Approved",
    description:
      "Build your dream home on DTCP and RERA approved residential plots. Clear titles, complete documentation, and strategic locations.",
    image: "/img/open-plots.webp",
    href: "/openplots",
    tag: "MOST POPULAR",
    icon: "🏞️",
    featured: true,
  },
  {
    title: "Farm Lands",
    location: "Agricultural Investment",
    description:
      "Premium agricultural land with verified classification. Perfect for farming, investment, or creating your countryside retreat.",
    image: "/img/farm-lands.webp",
    href: "/farmlands",
    tag: "INVESTMENT",
    icon: "🌾",
    featured: false,
  },
  {
    title: "Villas & Houses",
    location: "Gated Communities",
    description:
      "Luxury villas and independent houses in premium gated communities. Modern amenities with excellent connectivity.",
    image: "/img/villas.jpg",
    href: "/villas-houses",
    tag: "PREMIUM",
    icon: "🏡",
    featured: true,
  },
  {
    title: "Apartments",
    location: "Ready to Move",
    description:
      "Modern apartments with world-class amenities. RERA registered projects with transparent pricing and timely delivery.",
    image: "/img/apartments.jpg",
    href: "/apartments",
    tag: "READY TO MOVE",
    icon: "🏢",
    featured: false,
  },
];

export default function FeaturedProperties() {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="badge-nature inline-flex items-center gap-2">
            <Home className="h-4 w-4" />
            Property Categories
          </span>

          <h2 className={`${lora.className} mt-6 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl`}>
            Discover Your Ideal{" "}
            <span className="text-sage-gradient">Property Type</span>
          </h2>
          
          <div className="sage-accent-line mx-auto"></div>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-700">
            From residential plots to luxury villas, explore diverse property options 
            across Hyderabad's prime locations. All projects are RERA approved with 
            complete documentation support.
          </p>
        </div>

        {/* Property cards grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {properties.map((property, index) => (
            <article
              key={property.title}
              className="card-fresh hover-fresh group relative flex h-full flex-col overflow-hidden animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Featured/Tag badge */}
              <div className="absolute left-4 top-4 z-10 animate-gentle-float">
                <span className={property.featured ? 'badge-nature' : 'badge-nature opacity-90'}>
                  {property.tag}
                </span>
              </div>

              {/* Property image */}
              <Link
                href={property.href}
                className="relative block h-56 shrink-0 overflow-hidden sm:h-64"
              >
                <Image
                  src={property.image}
                  alt={`${property.title} - ${property.location}`}
                  fill
                  sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(50vw - 40px), 300px"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                
                {/* Gradient overlay - Sage themed */}
                <div className="absolute inset-0 bg-gradient-to-t from-sage-dark/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </Link>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6">
                {/* Icon */}
                <div className="icon-sage mb-4 text-3xl">
                  {property.icon}
                </div>

                {/* Title */}
                <h3 className={`${lora.className} text-2xl font-bold text-gray-900`}>
                  {property.title}
                </h3>

                {/* Location */}
                <div className="mt-2 flex items-center gap-1.5 text-sm text-sage-text">
                  <MapPin className="h-4 w-4" />
                  {property.location}
                </div>

                {/* Description */}
                <p className="mt-4 flex-1 text-sm leading-relaxed text-gray-600">
                  {property.description}
                </p>

                {/* CTA Link */}
                <Link
                  href={property.href}
                  className="btn-sage-primary mt-6 text-sm"
                >
                  Explore Properties
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-lg text-gray-700">
            Not sure which property type is right for you?
          </p>
          <Link
            href="/contact"
            className="btn-maroon-accent mt-6"
          >
            Get Expert Guidance
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}