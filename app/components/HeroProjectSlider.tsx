"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface HeroSlide {
  name: string;
  location: string;
  image: string;
  href: string;
  alt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    name: "Golden Terra",
    location: "Shadnagar · Bangalore Highway",
    image: "/img/golden-terra/drone-1.jpg",
    href: "/projects/Golden-Terra",
    alt: "Golden Terra aerial site view beside Shadnagar Tollgate on NH-44",
  },
  {
    name: "Magadha",
    location: "Kadthal · Near Future City, Srisailam Highway",
    image: "/assets/img/projects/openplots/Magadha-1.jpg",
    href: "/projects/Magadha",
    alt: "Magadha residential open plots in Kadthal near Future City",
  },
  {
    name: "Golden City",
    location: "Sadashivpet · Mumbai Highway",
    image: "/img/golden-city/image-1.jpg",
    href: "/projects/Golden-City",
    alt: "Golden City villa open plots along Mumbai Highway in Sadashivpet",
  },
  {
    name: "Green Meadows",
    location: "Balanagar · Near RRR",
    image: "/img/green-meadows/image-1.jpg",
    href: "/projects/Green-Meadows",
    alt: "Green Meadows luxury villa plots in Balanagar",
  },
  {
    name: "Fortune Sonthalia Sky Villas",
    location: "Kokapet · Financial District",
    image: "/img/skyvillasflat1.jpg",
    href: "/projects/fortune-sonthalia-sky-villas",
    alt: "Fortune Sonthalia Sky Villas in Kokapet, Hyderabad",
  },
  {
    name: "SLN Sundaram Palm Villas",
    location: "Bonguluru · ORR Exit",
    image: "/assets/img/projects/villas/SLN-Sundaram-1.jpg",
    href: "/projects/SLN-Sundaram-Palm-Villas",
    alt: "SLN Sundaram Palm Villas gated community in Bonguluru",
  },
  {
    name: "Golden Farm",
    location: "Balanagar · Bangalore Highway",
    image: "/img/sanjeevani-golden-farm/image-1.jpg",
    href: "/projects/Golden-Farm",
    alt: "Golden Farm managed farmland plantations near Balanagar",
  },
  {
    name: "Oxy Flora",
    location: "Nednur · Near Pharma City",
    image: "/assets/img/projects/farmlands/Oxy-Flora-1.jpg",
    href: "/projects/Oxy-Flora",
    alt: "Oxy Flora managed farmlands along Srisailam Highway",
  },
  {
    name: "The Prestige City",
    location: "Rajendra Nagar · Hyderabad",
    image: "/assets/img/projects/apartments/The-Prestige-City-1.jpg",
    href: "/projects/The-Prestige-City",
    alt: "The Prestige City luxury apartments in Rajendra Nagar",
  },
];

// Clone first slide at the end for seamless forward infinite scrolling
const LOOP_SLIDES = [...HERO_SLIDES, HERO_SLIDES[0]];
const SLIDE_INTERVAL_MS = 1500;

export default function HeroProjectSlider() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [instantReset, setInstantReset] = useState(false);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setInstantReset(false);
      setTrackIndex((prev) => (prev >= HERO_SLIDES.length ? 1 : prev + 1));
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, []);

  const handleTransitionEnd = () => {
    if (trackIndex === HERO_SLIDES.length) {
      setInstantReset(true);
      setTrackIndex(0);
    }
  };

  const activeIndex = trackIndex % HERO_SLIDES.length;
  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <div className="aa-hero-visual">
      <div className="relative w-full overflow-hidden rounded-[2px_80px_2px_2px] bg-[var(--aarna-sage)] max-[850px]:rounded-[2px_55px_2px_2px]">
        <div
          onTransitionEnd={handleTransitionEnd}
          className={`flex ${
            instantReset
              ? "transition-none"
              : "transition-transform duration-500 ease-out"
          }`}
          style={{ transform: `translateX(-${trackIndex * 100}%)` }}
        >
          {LOOP_SLIDES.map((slide, index) => (
            <Link
              key={`${slide.name}-${index}`}
              href={slide.href}
              tabIndex={index === HERO_SLIDES.length ? -1 : undefined}
              aria-hidden={index === HERO_SLIDES.length ? true : undefined}
              className="relative block h-[clamp(390px,44vw,580px)] w-full shrink-0 max-[850px]:h-[clamp(280px,54vw,450px)]"
              aria-label={`Explore ${slide.name} (${slide.location})`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="(max-width: 850px) 100vw, 56vw"
                className="!h-full !rounded-none object-cover"
              />
            </Link>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex items-end justify-between gap-3">
          {/* Floating slide badge */}
          <Link
            href={currentSlide.href}
            className="pointer-events-auto inline-flex min-w-0 max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-[#E6C98A]/65 bg-[#18211C]/95 px-3.5 py-1.5 text-xs tracking-wide !text-white shadow-xl ring-1 ring-black/25 backdrop-blur-md transition hover:border-[#F3D792] hover:bg-[#24322A] sm:text-[13px]"
          >
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#F3D792] shadow-[0_0_8px_rgba(243,215,146,0.75)]" />
            <span className="font-extrabold !text-[#F3D792]">
              {currentSlide.name}
            </span>
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-semibold !text-white">
              {currentSlide.location}
            </span>
          </Link>

          {/* Slide progress dots */}
          <div
            className="pointer-events-auto hidden shrink-0 items-center gap-1.5 rounded-full bg-[#28332d]/70 px-2.5 py-1.5 backdrop-blur-md sm:flex"
            role="tablist"
            aria-label="Hero project slides"
          >
            {HERO_SLIDES.map((slide, index) => (
              <button
                key={slide.name}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Show ${slide.name}`}
                onClick={() => {
                  setInstantReset(false);
                  setTrackIndex(index);
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "w-5 bg-[#E6C98A]"
                    : "w-2 bg-white/55 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="aa-hero-caption">
        <span>Building Dreams. Delivering Excellence.</span>
        <Link
          href={currentSlide.href}
          className="transition-colors hover:text-[var(--aarna-olive)]"
        >
          {currentSlide.name} · {currentSlide.location}
        </Link>
      </div>
    </div>
  );
}
