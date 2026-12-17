"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Lora } from "next/font/google";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const locations = [
  {
    name: " Shadnagar – Bangalore Highway",
    href: "/projects/Golden-Terra",
  },
  {
    name: " Balanagar – Bangalore Highway",
    href: "/projects/Green-Meadows",
  },
  {
    name: " Kadthal – Srisailam Highway",
    href: "/projects/Magadha",
  },
  {
    name: "Sadashivpet – Mumbai Highway",
    href: "/projects/Golden-City",
  },
  {
    name: "Near Future City - Srisailam Highway",
    href: "projects/srinivasam-open-plots-kadthal"
  },
  {
    name: "Luxury Villas In Hyderabad",
    href: "/projects/fortune-sonthalia-sky-villas",
  }
];

const heroImages = [
  {
    src: "/img/open-plots.jpg",
    alt: "Open plots near Hyderabad",
  },
  {
    src: "/img/Residential-Open-Plots.png",
    alt: "Residential open plots near Hyderabad",
  },
  {
    src: "/img/Farm-Land-plots.webp",
    alt: "Farm land property opportunities",
  },
  {
    src: "/img/villas-houses-lands.webp",
    alt: "Villas and residential houses",
  },
];

export default function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-ivory to-ivory/50">
      {/* Decorative elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full border-[50px] border-maroon/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-12">
        {/* Left content */}
        <div className="relative z-10">
          {/* Brand badge with tagline */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-maroon/15 bg-pearl px-5 py-2.5 shadow-sm backdrop-blur-sm">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-maroon animate-pulse"
            />
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-maroon sm:text-sm">
              Building Dreams. Delivering Excellence.
            </span>
          </div>

          <h1 className={`${lora.className} max-w-2xl text-4xl font-bold leading-[1.15] text-gray-900 sm:text-5xl lg:text-6xl`}>
            Open plots and homes{" "}
            <span className="text-maroon">in and around Hyderabad</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-700 sm:text-xl">
            Your trusted partner in finding the perfect property. From residential plots to luxury villas, 
            we help you invest in your future with confidence.
          </p>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-lg bg-maroon px-8 py-4 font-semibold text-white shadow-lg shadow-maroon/25 transition-all duration-300 hover:-translate-y-1 hover:bg-maroon-dark hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
            >
              Schedule a Site Visit
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>

            <Link
              href="/projects"
              className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-lg border-2 border-gold bg-white px-8 py-4 font-semibold text-maroon transition-all duration-300 hover:border-maroon hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
            >
              Explore Projects
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Quick location links */}
          <div className="mt-10">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-600">
              Popular Corridors
            </p>
            <div className="flex flex-wrap gap-2.5">
              {locations.slice(0, 4).map((location) => (
                <Link
                  key={location.name}
                  href={location.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-maroon/20 bg-white px-4 py-2 text-sm font-medium text-gray-800 transition-all hover:border-maroon hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
                >
                  <svg className="h-3.5 w-3.5 text-maroon" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  {location.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right side - Image showcase */}
        <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
          {/* Gold accent corner */}
          <div
            aria-hidden="true"
            className="absolute -right-4 -top-4 h-32 w-32 rounded-tr-[48px] bg-gradient-to-br from-gold to-gold-light sm:-right-6 sm:-top-6"
          />

          {/* Main image card */}
          <div className="relative overflow-hidden rounded-3xl border-2 border-white bg-white p-2 shadow-2xl shadow-maroon/10">
            <div className="relative h-[320px] overflow-hidden rounded-2xl sm:h-[420px]">
              {/* Image slider */}
              {heroImages.map((image, index) => (
                <div
                  key={image.src}
                  aria-hidden={currentImage !== index}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    currentImage === index ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 1023px) calc(100vw - 40px), 576px"
                    className="object-cover"
                  />
                </div>
              ))}

              {/* Gradient overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon/90 via-maroon/40 to-transparent"
              />

              {/* Image caption */}
              <div className="absolute bottom-6 left-6 right-6 z-10 text-white">
                <span className="inline-flex rounded-full bg-gold px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-maroon-dark">
                  Prime Locations
                </span>
                <h2 className={`${lora.className} mt-3 text-3xl font-bold !text-white sm:text-4xl`}>
                  Your Dream Property Awaits
                </h2>
                <p className="mt-2 text-sm leading-relaxed !text-white/95">
                  Explore premium real estate opportunities across Hyderabad
                </p>
              </div>

              {/* Image indicators */}
              <div className="absolute right-5 top-5 z-10 flex gap-2">
                {heroImages.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setCurrentImage(index)}
                    aria-label={`View image ${index + 1}`}
                    className={`h-2.5 rounded-full transition-all ${
                      currentImage === index
                        ? "w-8 bg-gold"
                        : "w-2.5 bg-white/70 hover:bg-white"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Property type cards */}
          <div className="relative mx-4 -mt-9 rounded-2xl border-2 border-white bg-white p-5 shadow-xl sm:mx-8">
            <p className={`${lora.className} mb-4 text-center text-sm font-semibold text-gray-900`}>
              What type of property are you looking for?
            </p>

            <div className="grid grid-cols-3 gap-3">
              <Link
                href="/openplots"
                className="group flex flex-col items-center rounded-xl bg-ivory p-4 transition-all hover:bg-gold/20 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
              >
                <span className="text-2xl" aria-hidden="true">🏞️</span>
                <span className="mt-2 text-xs font-semibold text-gray-900 sm:text-sm">
                  Open Plots
                </span>
              </Link>

              <Link
                href="/villas-houses"
                className="group flex flex-col items-center rounded-xl bg-ivory p-4 transition-all hover:bg-gold/20 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
              >
                <span className="text-2xl" aria-hidden="true">🏡</span>
                <span className="mt-2 text-xs font-semibold text-gray-900 sm:text-sm">
                  Villas
                </span>
              </Link>

              <Link
                href="/farmlands"
                className="group flex flex-col items-center rounded-xl bg-ivory p-4 transition-all hover:bg-gold/20 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
              >
                <span className="text-2xl" aria-hidden="true">🌾</span>
                <span className="mt-2 text-xs font-semibold text-gray-900 sm:text-sm">
                  Farm Lands
                </span>
              </Link>
            </div>

            <Link
              href="/contact"
              className="mt-4 flex min-h-[48px] items-center justify-center rounded-xl bg-gold px-5 py-3 text-sm font-bold text-maroon-dark transition-all hover:bg-gold-light hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
            >
              Speak with Property Expert →
            </Link>
          </div>

          {/* Decorative accent */}
          <div
            aria-hidden="true"
            className="absolute -bottom-6 -right-3 -z-10 h-28 w-28 rounded-full border-[20px] border-maroon/10"
          />
        </div>
      </div>

      {/* Bottom brand accent */}
      <div className="h-2 bg-gradient-to-r from-maroon via-gold to-maroon" />
    </section>
  );
}