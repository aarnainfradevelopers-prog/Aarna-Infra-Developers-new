"use client";

import Image from "next/image";
import { useState } from "react";

type InvestorVideo = {
  id: string;
  start: number;
  name: string;
  role: string;
  location: string;
};

const INVESTOR_VIDEOS: InvestorVideo[] = [
  {
    id: "kBZdeKnqKRo",
    start: 8,
    name: "Srinivas",
    role: "SOFTWARE",
    location: "Germany",
  },
  {
    id: "7a98pci5Pqk",
    start: 8,
    name: "Pankaj Sharma",
    role: "CORPORATE EMPLOYEE",
    location: "Hyderabad, Telangana",
  },
  {
    id: "46o_C2gv_Ec",
    start: 1,
    name: "Prasanna Kumar Pattam",
    role: "SOFTWARE",
    location: "Hyderabad, Telangana",
  },
  {
    id: "1_wd6QOt6Xg",
    start: 2,
    name: "K.V.Bhaskara Rao",
    role: "GOVT RTD BANK OFFICER",
    location: "Vijayawada, Andhra Pradesh",
  },
];

export default function VideoStoriesSection() {
  const [playingKey, setPlayingKey] = useState<string | null>(null);

  return (
    <section
      id="video-stories"
      aria-labelledby="video-stories-heading"
      className="aa-section bg-[#fffdfa]"
    >
      <div className="aa-wrap">
        <div className="aa-heading">
          <div>
            <div className="aa-kicker">Video stories</div>
            <h2 id="video-stories-heading" className="!text-[#751d32]">
              What Our Investors Say
            </h2>
          </div>
          <p className="text-sm text-[#5c6860]">
            Real video testimonials from our property buyers and NRI investors.
          </p>
        </div>
      </div>

      <div
        className="aa-videos-marquee mt-2"
        role="region"
        aria-label="Investor video stories scrolling carousel"
      >
        <div
          className="aa-videos-track"
          style={playingKey ? { animationPlayState: "paused" } : undefined}
        >
          {[...INVESTOR_VIDEOS, ...INVESTOR_VIDEOS].map((video, index) => {
            const isDuplicate = index >= INVESTOR_VIDEOS.length;
            const cardKey = `${video.id}-${index}`;
            const isPlaying = playingKey === cardKey;

            return (
              <article
                key={cardKey}
                aria-hidden={isDuplicate ? "true" : undefined}
                className="aa-video-card"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#1b221e]">
                  {isPlaying ? (
                    <>
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&start=${video.start}`}
                        title={`Investor testimonial by ${video.name}`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                      <button
                        type="button"
                        onClick={() => setPlayingKey(null)}
                        aria-label={`Close video by ${video.name}`}
                        className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-black/75 text-sm font-bold text-white transition hover:bg-[#751d32]"
                      >
                        ×
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      tabIndex={isDuplicate ? -1 : undefined}
                      onClick={() => setPlayingKey(cardKey)}
                      aria-label={`Play testimonial video by ${video.name}`}
                      className="group relative block h-full w-full cursor-pointer text-left"
                    >
                      <Image
                        src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                        alt={`${video.name} video testimonial thumbnail`}
                        fill
                        sizes="(max-width: 640px) 280px, 340px"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-black/20 transition group-hover:bg-black/10"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute left-1/2 top-1/2 flex h-12 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-black/75 text-white shadow-lg transition group-hover:scale-110 group-hover:bg-[#751d32]"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="ml-0.5 h-6 w-6"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </button>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div
                      className="flex items-center gap-0.5 text-[#aa8961]"
                      role="img"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <svg
                          key={i}
                          className="h-3.5 w-3.5 fill-current"
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.447a1 1 0 00-1.175 0l-3.368 2.447c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.06 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.289-3.957z" />
                        </svg>
                      ))}
                    </div>

                    <h3 className="!mt-2 !font-serif !text-[17px] !font-bold !leading-snug !tracking-normal !text-[#28332d]">
                      {video.name}
                    </h3>
                    <p className="mt-1 !text-[11px] font-semibold uppercase tracking-wider !text-[#857A70]">
                      {video.role}
                    </p>
                  </div>

                  <p className="mt-3 flex items-center gap-1.5 !text-[12px] !text-[#5c6860]">
                    <span
                      aria-hidden="true"
                      className="inline-block h-1.5 w-1.5 rounded-full bg-[#aa8961]"
                    />
                    <span>{video.location}</span>
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
