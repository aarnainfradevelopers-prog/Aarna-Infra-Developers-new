"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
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
    <section
      className={`${montserrat.className} relative overflow-hidden bg-white text-[#183323]`}
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border-[45px] border-[#800000]/5"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/40 blur-3xl"
      />

      <div className="relative mx-auto grid min-h-[620px] max-w-7xl items-center gap-10 px-5 py-12 sm:gap-12 sm:px-8 sm:py-20 lg:grid-cols-2 lg:px-12">
        {/* Left content */}
        <div className="relative z-10">
          {/* <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#800000]/15 bg-white/70 px-4 py-2 shadow-sm sm:mb-6">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-[#800000]"
            />

            <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#800000] sm:text-sm sm:tracking-[0.16em]">
              Aarna Infra Developers
            </span>
          </div> */}

         <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl md:text-5xl lg:text-5xl">
  <span className="block">Discover Your</span>
  <span className="block whitespace-nowrap text-[#800000] text-[clamp(1.8rem,5vw,3.5rem)]">
    Dream Properties
  </span>
  <span className="mt-2 block text-[#183323]">
    In Hyderabad
  </span>
</h1>

        <p className="mt-5 max-w-xl text-base leading-7 text-[#355442] sm:mt-6 sm:text-lg sm:leading-8">
  Discover premium Real Estate Investment Opportunities in Hyderabad with Aarna
  Infra Developers. Explore Residential Open Plots, Farm Lands, Luxury
  Villas, Modern Apartments, and Commercial Properties in promising
  locations. Find the right property to match your lifestyle, long-term
  investment goals, and vision for the future.
</p>
          {/* Main buttons */}
          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <Link
              href="/projects"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#FFFF00] px-6 py-4 font-bold text-[#800000] shadow-lg shadow-[#800000]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-yellow-300 hover:text-[#600000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800000] focus-visible:ring-offset-2 sm:px-7"
            >
              Explore Properties
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-h-14 items-center justify-center rounded-xl border-2 border-[#800000]/20 bg-white/70 px-6 py-4 font-bold text-[#800000] transition hover:border-[#800000] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800000] focus-visible:ring-offset-2 sm:px-7"
            >
              Enquire Now
            </Link>
          </div>

          {/* Location links */}
          <div className="mt-8 sm:mt-9">
            <p className="mb-3 text-sm font-semibold text-[#355442]">
              Explore locations
            </p>

            <div className="flex flex-wrap gap-2">
              {locations.map((location) => (
                <Link
                  key={location.name}
                  href={location.href}
                  className="rounded-full border border-[#355442]/15 bg-white/65 px-4 py-2 text-sm font-semibold text-[#183323] transition-colors hover:border-[#800000] hover:bg-white hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800000] focus-visible:ring-offset-2"
                >
                  {location.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right image and enquiry card */}
        <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
          <div
            aria-hidden="true"
            className="absolute -right-3 -top-3 h-28 w-28 rounded-tr-[40px] bg-[#FFFF00] sm:-right-5 sm:-top-5"
          />

          <div className="relative overflow-hidden rounded-[28px] border border-white/80 bg-white p-2 shadow-2xl shadow-[#183323]/10">
            <div className="relative h-[300px] overflow-hidden rounded-[22px] sm:h-[390px]">
              {/* Automatic image slider */}
              {heroImages.map((image, index) => (
                <div
                  key={image.src}
                  aria-hidden={currentImage !== index}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    currentImage === index
                      ? "z-0 opacity-100"
                      : "z-0 opacity-0"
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

              {/* Image overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#183323]/80 via-transparent to-transparent"
              />

              {/* Image text */}
              <div className="absolute bottom-5 left-5 right-5 z-[2] text-white sm:bottom-7 sm:left-7">
                <span className="inline-flex rounded-full bg-[#FFFF00] px-3 py-1 text-xs font-bold text-[#350000]">
                  FIND YOUR SPACE
                </span>

                <h2 className="mt-3 text-2xl font-extrabold !text-white sm:text-3xl">
                  A Better Place to Build Your Future
                </h2>

                <p className="mt-2 text-sm leading-6 !text-white/90">
                  Explore available property options with our team.
                </p>
              </div>

              {/* Slider indicators */}
              <div className="absolute right-4 top-4 z-[3] flex items-center gap-2">
                {heroImages.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setCurrentImage(index)}
                    aria-label={`Show image ${index + 1} of ${heroImages.length}`}
                    aria-pressed={currentImage === index}
                    className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#183323] ${
                      currentImage === index
                        ? "w-7 bg-[#FFFF00]"
                        : "w-2.5 bg-white/80 hover:bg-white"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Quick enquiry card */}
          <div className="relative mx-3 -mt-7 rounded-2xl border border-white bg-white p-4 shadow-xl sm:mx-6 sm:p-5">
            <p className="mb-3 text-sm font-bold text-[#183323]">
              What are you looking for?
            </p>

            <div className="grid grid-cols-3 gap-2">
              <Link
                href="/openplots"
                className="rounded-xl bg-[#D9FBE0] px-2 py-4 text-center transition-colors hover:bg-[#baf0c8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800000]"
              >
                <span className="block text-xl" aria-hidden="true">
                  🌳
                </span>
                <span className="mt-2 block text-xs font-bold text-[#183323] sm:text-sm">
                  Open Plots
                </span>
              </Link>

              <Link
                href="/farmlands"
                className="rounded-xl bg-[#D9FBE0] px-2 py-4 text-center transition-colors hover:bg-[#baf0c8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800000]"
              >
                <span className="block text-xl" aria-hidden="true">
                  🌿
                </span>
                <span className="mt-2 block text-xs font-bold text-[#183323] sm:text-sm">
                  Farm Lands
                </span>
              </Link>

              <Link
                href="/villas-houses"
                className="rounded-xl bg-[#D9FBE0] px-2 py-4 text-center transition-colors hover:bg-[#baf0c8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800000]"
              >
                <span className="block text-xl" aria-hidden="true">
                  🏡
                </span>
                <span className="mt-2 block text-xs font-bold text-[#183323] sm:text-sm">
                  Villas
                </span>
              </Link>
            </div>

            <Link
              href="/contact"
              className="mt-3 flex min-h-12 items-center justify-center rounded-xl bg-[#FFFF00] px-4 py-3 text-center font-extrabold text-[#350000] transition-colors hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800000] focus-visible:ring-offset-2"
            >
              Talk to Our Property Team →
            </Link>
          </div>

          <div
            aria-hidden="true"
            className="absolute -bottom-5 -right-2 -z-10 h-24 w-24 rounded-full border-[18px] border-[#800000]/10"
          />
        </div>
      </div>

      {/* Brand accent */}
      <div className="h-1.5 bg-[#800000]" />
    </section>
  );
}