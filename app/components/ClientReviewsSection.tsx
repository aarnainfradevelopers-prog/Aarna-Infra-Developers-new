"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

export type ClientReview = {
  name: string;
  initials: string;
  avatarBg: string;
  meta: string;
  date: string;
  highlights?: string;
  paragraphs: string[];
};

function GoogleBadge() {
  return (
    <span
      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#ddd8ce] bg-[#fffdfa]"
      role="img"
      aria-label="Google review"
      title="Google Review"
    >
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" aria-hidden="true">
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
  );
}

function StarsRow({ sizeClass = "h-3 w-3" }: { sizeClass?: string }) {
  return (
    <span
      className="flex items-center gap-0.5 text-[#aa8961]"
      role="img"
      aria-label="5 out of 5 stars"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`${sizeClass} fill-current`}
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.447a1 1 0 00-1.175 0l-3.368 2.447c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.06 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.289-3.957z" />
        </svg>
      ))}
    </span>
  );
}

export default function ClientReviewsSection({
  reviews,
}: {
  reviews: ClientReview[];
}) {
  const [selectedReview, setSelectedReview] = useState<ClientReview | null>(
    null
  );

  useEffect(() => {
    if (!selectedReview) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedReview(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedReview]);

  return (
    <section id="reviews" className="aa-section aa-guide">
      <div className="aa-wrap">
        <div className="aa-heading">
          <div>
            <div className="aa-kicker">Verified Google reviews</div>
            <h2>Trusted by property buyers &amp; investors.</h2>
            <p>
              Hear directly from families and investors who purchased open plots
              and properties with Aarna Infra Developers.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 border border-[#ddd8ce] bg-[#fffdfa] px-4 py-2 text-xs font-semibold text-[#28332d]">
            <StarsRow sizeClass="h-3.5 w-3.5" />
            <span>5.0 Google Client Reviews</span>
          </div>
        </div>
      </div>

      <div
        className="aa-reviews-marquee mt-3"
        role="region"
        aria-label="Client testimonials scrolling carousel"
      >
        <div
          className="aa-reviews-track"
          style={selectedReview ? { animationPlayState: "paused" } : undefined}
        >
          {[...reviews, ...reviews].map((review, index) => {
            const isDuplicate = index >= reviews.length;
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
                        <p className="!text-[11px] leading-tight text-[#5c6860]">
                          {review.meta}
                        </p>
                      </div>
                    </div>
                    <GoogleBadge />
                  </div>

                  <div className="mt-2 flex items-center gap-1.5">
                    <StarsRow />
                    <span className="text-[11px] text-[#5c6860]">
                      {review.date}
                    </span>
                  </div>

                  <blockquote
                    className="mt-2.5"
                    title={review.paragraphs.join(" ")}
                  >
                    <p className="line-clamp-5 !text-[12.5px] !leading-relaxed !text-[#28332d]">
                      {review.paragraphs.join(" ")}
                    </p>
                  </blockquote>

                  <button
                    type="button"
                    onClick={() => setSelectedReview(review)}
                    tabIndex={isDuplicate ? -1 : undefined}
                    className="mt-2 inline-flex cursor-pointer items-center gap-1 text-[11.5px] font-bold text-[#780202] underline underline-offset-4 transition hover:text-[#405448]"
                  >
                    View more ↗
                  </button>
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

      {selectedReview && (
        <div
          className="fixed inset-0 z-[105] flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedReview(null);
            }
          }}
        >
          <section
            id="review-detail-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-modal-title"
            className="relative max-h-[85dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-2xl border border-[#B59054]/45 bg-[#fffdfa] p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedReview(null)}
              aria-label="Close full review"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-[#5c6860] transition hover:bg-black/5 hover:text-[#28332d]"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>

            <div className="flex items-start gap-3 pr-10">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-[#fffdfa]"
                style={{ backgroundColor: selectedReview.avatarBg }}
                aria-hidden="true"
              >
                {selectedReview.initials}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3
                    id="review-modal-title"
                    className="!font-sans !text-base !font-bold !leading-snug text-[#28332d]"
                  >
                    {selectedReview.name}
                  </h3>
                  <GoogleBadge />
                </div>
                <p className="mt-0.5 text-xs text-[#5c6860]">
                  {selectedReview.meta}
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <StarsRow sizeClass="h-3.5 w-3.5" />
              <span className="text-xs text-[#5c6860]">
                {selectedReview.date}
              </span>
            </div>

            <blockquote className="mt-4 space-y-3 text-sm leading-7 text-[#28332d]">
              {selectedReview.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="!text-sm !leading-7 !text-[#28332d]">
                  {paragraph}
                </p>
              ))}
            </blockquote>

            {selectedReview.highlights && (
              <div className="mt-4 border-t border-[#ddd8ce] pt-3 text-xs font-semibold text-[#405448]">
                {selectedReview.highlights}
              </div>
            )}
          </section>
        </div>
      )}
    </section>
  );
}
