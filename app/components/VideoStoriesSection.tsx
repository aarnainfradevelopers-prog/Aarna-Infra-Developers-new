"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";

type InvestorVideo = {
  id: string;
  start: number;
  name: string;
  role: string;
  location: string;
};

type YTPlayerInstance = {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  destroy: () => void;
};

type YTNamespace = {
  Player: new (
    element: HTMLElement | string,
    options: {
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: {
          data: number;
          target: YTPlayerInstance;
        }) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
  };
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace | null> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve) => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    const previousReady = window.onYouTubeIframeAPIReady;

    window.onYouTubeIframeAPIReady = () => {
      if (typeof previousReady === "function") {
        previousReady();
      }
      resolve(window.YT ?? null);
    };

    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => resolve(null);
      document.head.appendChild(script);
    }

    window.setTimeout(() => {
      if (window.YT?.Player) resolve(window.YT);
    }, 4000);
  });

  return ytApiPromise;
}

function formatSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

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

function InPlaceVideoPlayer({
  video,
  onClose,
}: {
  video: InvestorVideo;
  onClose: () => void;
}) {
  const playerDomId = useId().replace(/:/g, "");
  const mountRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [hasPlaybackStarted, setHasPlaybackStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [currentTime, setCurrentTime] = useState(video.start);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let disposed = false;
    let autoplayCheckTimer: number | undefined;
    container.innerHTML = "";

    const iframe = document.createElement("iframe");
    iframe.id = `aarna-yt-${playerDomId}`;
    iframe.title = `Investor testimonial by ${video.name}`;
    iframe.className = "pointer-events-none h-full w-full border-0";
    iframe.tabIndex = -1;
    iframe.setAttribute(
      "sandbox",
      "allow-scripts allow-same-origin allow-presentation"
    );
    iframe.setAttribute(
      "allow",
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    );

    const params = new URLSearchParams({
      enablejsapi: "1",
      autoplay: "1",
      mute: "1",
      controls: "0",
      modestbranding: "1",
      rel: "0",
      playsinline: "1",
      iv_load_policy: "3",
      disablekb: "1",
      fs: "0",
      start: String(video.start),
      origin: window.location.origin,
    });
    iframe.src = `https://www.youtube-nocookie.com/embed/${video.id}?${params.toString()}`;
    container.appendChild(iframe);
    iframeRef.current = iframe;

    loadYouTubeIframeApi().then((YT) => {
      if (disposed || !YT?.Player || !iframe.isConnected) return;

      const player = new YT.Player(iframe, {
        events: {
          onReady: (event) => {
            if (disposed) return;
            setDuration(event.target.getDuration() || 0);
            // Attempt unmuted playback first; fall back to muted playback if browser policy blocks audio autoplay
            try {
              event.target.unMute();
            } catch {
              // Ignore
            }
            event.target.playVideo();

            autoplayCheckTimer = window.setTimeout(() => {
              if (disposed) return;
              try {
                const st = event.target.getPlayerState();
                if (st !== 1 && st !== 3) {
                  event.target.mute();
                  setIsMuted(true);
                  event.target.playVideo();
                } else {
                  setIsMuted(Boolean(event.target.isMuted()));
                }
              } catch {
                // Ignore
              }
            }, 450);
          },
          onStateChange: (event) => {
            if (disposed) return;
            // 0 = ENDED, 1 = PLAYING, 2 = PAUSED, 3 = BUFFERING
            if (event.data === 0) {
              setIsPlaying(false);
              setHasEnded(true);
            } else if (event.data === 1) {
              setIsPlaying(true);
              setHasPlaybackStarted(true);
              setHasEnded(false);
              setIsMuted(Boolean(event.target.isMuted()));
              const d = event.target.getDuration();
              if (d) setDuration(d);
            } else if (event.data === 3) {
              setIsPlaying(true);
              setHasEnded(false);
            } else if (event.data === 2) {
              setIsPlaying(false);
            }
          },
        },
      });
      playerRef.current = player;
    });

    const timer = window.setInterval(() => {
      const player = playerRef.current;
      if (!player) return;
      try {
        const cur = player.getCurrentTime();
        const dur = player.getDuration();
        const st = player.getPlayerState();
        if (st === 1) setHasPlaybackStarted(true);
        if (typeof cur === "number" && !Number.isNaN(cur)) setCurrentTime(cur);
        if (typeof dur === "number" && dur > 0) setDuration(dur);
      } catch {
        // Ignore transient readiness errors while player initializes
      }
    }, 350);

    return () => {
      disposed = true;
      if (autoplayCheckTimer) window.clearTimeout(autoplayCheckTimer);
      window.clearInterval(timer);
      try {
        playerRef.current?.destroy();
      } catch {
        // Ignore cleanup errors
      }
      playerRef.current = null;
      iframeRef.current = null;
      container.innerHTML = "";
    };
  }, [playerDomId, video.id, video.start]);

  const sendRawCommand = (func: string, args: unknown[] = []) => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func, args }),
      "https://www.youtube-nocookie.com"
    );
  };

  const togglePlayPause = () => {
    if (hasEnded) {
      setHasEnded(false);
      setIsPlaying(true);
      if (playerRef.current) {
        playerRef.current.seekTo(video.start, true);
        playerRef.current.playVideo();
      } else {
        sendRawCommand("seekTo", [video.start, true]);
        sendRawCommand("playVideo");
      }
      return;
    }

    if (isPlaying) {
      setIsPlaying(false);
      if (playerRef.current) {
        playerRef.current.pauseVideo();
      } else {
        sendRawCommand("pauseVideo");
      }
    } else {
      setIsPlaying(true);
      if (playerRef.current) {
        playerRef.current.playVideo();
      } else {
        sendRawCommand("playVideo");
      }
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (playerRef.current) {
      if (nextMuted) playerRef.current.mute();
      else playerRef.current.unMute();
    } else {
      sendRawCommand(nextMuted ? "mute" : "unMute");
    }
  };

  const handleSeek = (nextTime: number) => {
    setCurrentTime(nextTime);
    setHasEnded(false);
    if (playerRef.current) {
      playerRef.current.seekTo(nextTime, true);
    } else {
      sendRawCommand("seekTo", [nextTime, true]);
    }
  };

  // Cover YouTube's pre-play, paused, and end-screen "Watch on YouTube" overlays cleanly
  const showCover = !hasPlaybackStarted || !isPlaying || hasEnded;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#1b221e]">
      {/* Non-interactive sandboxed iframe container: blocks all clicks & redirects to YouTube */}
      <div
        ref={mountRef}
        className="pointer-events-none h-full w-full select-none"
      />

      {/* Branded cover hiding YouTube pre-play, pause, and end-screen overlays */}
      {showCover && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5]"
        >
          <Image
            src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
            alt=""
            fill
            sizes="(max-width: 640px) 280px, 340px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/45" />
        </div>
      )}

      {/* Full-surface click shield to play/pause in place without touching YouTube links */}
      <button
        type="button"
        onClick={togglePlayPause}
        aria-label={
          hasEnded
            ? `Replay testimonial video by ${video.name}`
            : isPlaying
              ? `Pause testimonial video by ${video.name}`
              : `Play testimonial video by ${video.name}`
        }
        className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center bg-transparent focus:outline-none"
      >
        {!hasPlaybackStarted && isPlaying ? (
          <span className="rounded-full bg-black/75 px-3 py-1.5 text-[11px] font-semibold text-white shadow ring-1 ring-white/20">
            Starting video...
          </span>
        ) : showCover ? (
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/75 text-white shadow-lg ring-1 ring-white/25 transition hover:bg-[#751d32]">
            {hasEnded ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v5h5" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 h-6 w-6" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </span>
        ) : null}
      </button>

      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        aria-label={`Close video by ${video.name}`}
        className="absolute right-2 top-2 z-20 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-black/75 text-sm font-bold text-white transition hover:bg-[#751d32]"
      >
        ×
      </button>

      {/* Custom in-place control bar */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center gap-2 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-2.5 pb-2 pt-4 text-white">
        <button
          type="button"
          onClick={togglePlayPause}
          aria-label={isPlaying ? "Pause video" : "Play video"}
          className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/15 hover:bg-[#751d32]"
        >
          {isPlaying ? (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
              <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 h-3.5 w-3.5" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        <input
          type="range"
          min={0}
          max={Math.max(duration, 1)}
          value={Math.min(currentTime, Math.max(duration, 1))}
          onChange={(e) => handleSeek(Number(e.target.value))}
          aria-label={`Seek testimonial video by ${video.name}`}
          className="h-1 flex-1 cursor-pointer accent-[#aa8961]"
        />

        {duration > 0 && (
          <span className="shrink-0 text-[10px] font-medium tabular-nums text-white/85">
            {formatSeconds(currentTime)}/{formatSeconds(duration)}
          </span>
        )}

        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          className={`flex h-6 shrink-0 cursor-pointer items-center justify-center gap-1 rounded-full transition ${
            isMuted
              ? "bg-[#751d32] px-2 text-[10px] font-semibold text-white hover:bg-[#5c1627]"
              : "w-6 bg-white/15 hover:bg-[#751d32]"
          }`}
        >
          {isMuted ? (
            <>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5 6 9H2v6h4l5 4V5Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="m22 9-6 6m0-6 6 6" />
              </svg>
              <span>Unmute</span>
            </>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5 6 9H2v6h4l5 4V5Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}

export default function VideoStoriesSection() {
  const [playingKey, setPlayingKey] = useState<string | null>(null);

  useEffect(() => {
    void loadYouTubeIframeApi();
  }, []);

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
                    <InPlaceVideoPlayer
                      video={video}
                      onClose={() => setPlayingKey(null)}
                    />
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
