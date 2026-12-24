"use client";

import { useEffect, useRef, useState } from "react";
import { useChristmasActive } from "@/app/lib/useChristmasActive";

interface ThrownGift {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  vr: number;
  landed: boolean;
  bounced: boolean;
  splashProgress: number;
  ageMs: number;
  variant: 0 | 1 | 2;
  scale: number;
}

const GIFT_PALETTES = [
  { box: "#731D30", shade: "#561222", ribbon: "#FBBF24" }, // Aarna Maroon & Gold
  { box: "#14532D", shade: "#0B381E", ribbon: "#FDE68A" }, // Forest Emerald & Gold
  { box: "#D97706", shade: "#B45309", ribbon: "#991B1B" }, // Golden Amber & Crimson
] as const;

const THROW_CYCLE_MS = 1800;
const RELEASE_PROGRESS = 0.56;

function easeInOut(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
}

/**
 * Computes arm throw angle & whether Santa is holding a gift.
 * direction = 1 for Right arm (winds clockwise +, swings counter-clockwise -),
 * direction = -1 for Left arm (winds counter-clockwise -, swings clockwise +).
 */
function evaluateThrowArm(
  p: number,
  direction: 1 | -1
): { angle: number; holdingGift: boolean } {
  let baseAngle = 0;
  let holdingGift = false;

  if (p < 0.28) {
    const t = easeInOut(p / 0.28);
    baseAngle = 8 + 22 * t;
    holdingGift = p > 0.14;
  } else if (p < 0.44) {
    const t = easeInOut((p - 0.28) / 0.16);
    baseAngle = 30 + 6 * t;
    holdingGift = true;
  } else if (p < 0.64) {
    const t = easeInOut((p - 0.44) / 0.2);
    baseAngle = 36 - 62 * t;
    holdingGift = p < RELEASE_PROGRESS;
  } else {
    const t = easeInOut((p - 0.64) / 0.36);
    baseAngle = -26 + 34 * t;
    holdingGift = false;
  }

  return { angle: baseAngle * direction, holdingGift };
}

function GiftSvg({ variant }: { variant: 0 | 1 | 2 }) {
  const palette = GIFT_PALETTES[variant];
  return (
    <g>
      <path
        d="M18 11 C13 4, 8 6, 11 11 C13 13, 17 12, 18 11 Z"
        fill={palette.ribbon}
      />
      <path
        d="M18 11 C23 4, 28 6, 25 11 C23 13, 19 12, 18 11 Z"
        fill={palette.ribbon}
      />
      <rect x="6" y="11" width="24" height="21" rx="3" fill={palette.box} />
      <rect
        x="5"
        y="10"
        width="26"
        height="6"
        rx="2"
        fill={palette.box}
        stroke="#FFFFFF40"
        strokeWidth="0.7"
      />
      <rect x="6" y="16" width="24" height="2" fill={palette.shade} opacity="0.55" />
      <rect x="16" y="10" width="4" height="22" fill={palette.ribbon} />
      <rect x="6" y="20" width="24" height="3.5" fill={palette.ribbon} />
    </g>
  );
}

function GiftSprite({ variant }: { variant: 0 | 1 | 2 }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className="h-6 w-6 drop-shadow-[0_3px_5px_rgba(15,23,42,0.3)] sm:h-7 sm:w-7"
    >
      <GiftSvg variant={variant} />
    </svg>
  );
}

export default function SantaSleighRide() {
  const isChristmasActive = useChristmasActive();
  const sleighRef = useRef<HTMLDivElement | null>(null);
  const leftArmRef = useRef<SVGGElement | null>(null);
  const rightArmRef = useRef<SVGGElement | null>(null);
  const leftHandRef = useRef<SVGCircleElement | null>(null);
  const rightHandRef = useRef<SVGCircleElement | null>(null);

  const [gifts, setGifts] = useState<ThrownGift[]>([]);
  const [heldRight, setHeldRight] = useState<{
    visible: boolean;
    variant: 0 | 1 | 2;
  }>({ visible: false, variant: 0 });
  const [heldLeft, setHeldLeft] = useState<{
    visible: boolean;
    variant: 0 | 1 | 2;
  }>({ visible: false, variant: 1 });

  useEffect(() => {
    if (!isChristmasActive) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let nextId = 1;
    let lastTime = performance.now();
    let elapsedMs = 0;
    let prevPRight = 0;
    let prevPLeft = 0.5;
    let rightCycleCount = 0;
    let leftCycleCount = 0;
    let rightReleased = false;
    let leftReleased = false;
    let frameId = 0;
    let activeGifts: ThrownGift[] = [];

    let lastRightVis = false;
    let lastRightVar: 0 | 1 | 2 = 0;
    let lastLeftVis = false;
    let lastLeftVar: 0 | 1 | 2 = 1;

    const step = (now: number) => {
      const dtMs = Math.min(now - lastTime, 48);
      const dt = dtMs / 16.67;
      lastTime = now;
      elapsedMs += dtMs;

      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const groundY = vh - (vw < 640 ? 9 : 14);

      const pRight = (elapsedMs % THROW_CYCLE_MS) / THROW_CYCLE_MS;
      const pLeft =
        ((elapsedMs + THROW_CYCLE_MS * 0.5) % THROW_CYCLE_MS) / THROW_CYCLE_MS;

      if (pRight < prevPRight) {
        rightCycleCount += 1;
        rightReleased = false;
      }
      if (pLeft < prevPLeft) {
        leftCycleCount += 1;
        leftReleased = false;
      }
      prevPRight = pRight;
      prevPLeft = pLeft;

      const rightVariant = (rightCycleCount % 3) as 0 | 1 | 2;
      const leftVariant = ((leftCycleCount + 1) % 3) as 0 | 1 | 2;

      const rightState = evaluateThrowArm(pRight, 1);
      const leftState = evaluateThrowArm(pLeft, -1);

      if (rightArmRef.current) {
        rightArmRef.current.style.transform = `rotate(${rightState.angle.toFixed(2)}deg)`;
      }
      if (leftArmRef.current) {
        leftArmRef.current.style.transform = `rotate(${leftState.angle.toFixed(2)}deg)`;
      }

      const sleighRect = sleighRef.current?.getBoundingClientRect();
      const sleighOnScreen = Boolean(
        sleighRect && sleighRect.right > 50 && sleighRect.left < vw - 50
      );

      const showRight = rightState.holdingGift && sleighOnScreen;
      if (showRight !== lastRightVis || rightVariant !== lastRightVar) {
        lastRightVis = showRight;
        lastRightVar = rightVariant;
        setHeldRight({ visible: showRight, variant: rightVariant });
      }

      const showLeft = leftState.holdingGift && sleighOnScreen;
      if (showLeft !== lastLeftVis || leftVariant !== lastLeftVar) {
        lastLeftVis = showLeft;
        lastLeftVar = leftVariant;
        setHeldLeft({ visible: showLeft, variant: leftVariant });
      }

      // Release from Right hand (forward throw rightward)
      if (
        !rightReleased &&
        pRight >= RELEASE_PROGRESS &&
        sleighOnScreen &&
        rightHandRef.current
      ) {
        rightReleased = true;
        const r = rightHandRef.current.getBoundingClientRect();
        activeGifts.push({
          id: nextId++,
          x: r.left + r.width / 2,
          y: r.top + r.height / 2,
          vx: 2.2 + Math.random() * 1.4,
          vy: -4.4 - Math.random() * 1.0,
          rotation: -12 + Math.random() * 20,
          vr: 3.2 + Math.random() * 2.5,
          landed: false,
          bounced: false,
          splashProgress: 0,
          ageMs: 0,
          variant: rightVariant,
          scale: 0.92 + Math.random() * 0.16,
        });
      }

      // Release from Left hand (generous toss outward/left onto the snowy street)
      if (
        !leftReleased &&
        pLeft >= RELEASE_PROGRESS &&
        sleighOnScreen &&
        leftHandRef.current
      ) {
        leftReleased = true;
        const r = leftHandRef.current.getBoundingClientRect();
        activeGifts.push({
          id: nextId++,
          x: r.left + r.width / 2,
          y: r.top + r.height / 2,
          vx: -1.4 - Math.random() * 1.3,
          vy: -4.2 - Math.random() * 1.0,
          rotation: -16 + Math.random() * 20,
          vr: -(3.0 + Math.random() * 2.5),
          landed: false,
          bounced: false,
          splashProgress: 0,
          ageMs: 0,
          variant: leftVariant,
          scale: 0.9 + Math.random() * 0.16,
        });
      }

      // Update ballistic arcs, bounces, and snow landing splashes
      activeGifts = activeGifts
        .map((g) => {
          const ageMs = g.ageMs + dtMs;
          const splashProgress =
            g.bounced && g.splashProgress < 1
              ? Math.min(1, g.splashProgress + dtMs / 420)
              : g.splashProgress;

          if (g.landed) {
            return { ...g, ageMs, splashProgress };
          }

          const x = g.x + g.vx * dt;
          let y = g.y + g.vy * dt;
          let vx = g.vx;
          let vy = g.vy + 0.24 * dt;
          let rotation = g.rotation + g.vr * dt;
          let vr = g.vr;
          let bounced = g.bounced;
          let landed = false;

          if (y >= groundY) {
            y = groundY;
            if (!bounced) {
              bounced = true;
              vy = -Math.abs(vy) * 0.26;
              vx *= 0.35;
              vr *= 0.25;
            } else {
              landed = true;
              vy = 0;
              vx = 0;
              vr = 0;
              rotation = Math.max(-12, Math.min(12, (((rotation % 36) + 36) % 36) - 18));
            }
          }

          return {
            ...g,
            x,
            y,
            vx,
            vy,
            rotation,
            vr,
            landed,
            bounced,
            splashProgress,
            ageMs,
          };
        })
        .filter((g) => g.ageMs < 5500);

      setGifts([...activeGifts]);
      frameId = window.requestAnimationFrame(step);
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [isChristmasActive]);

  if (!isChristmasActive) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-0 inset-x-0 z-[75] overflow-hidden select-none"
      style={{ height: "260px" }}
    >
      {/* Back rolling snow street under the sleigh & reindeer */}
      <svg
        viewBox="0 0 1440 52"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 inset-x-0 z-0 h-6 w-full drop-shadow-[0_-2px_8px_rgba(100,116,139,0.2)] sm:h-9"
      >
        <defs>
          <linearGradient id="snowGroundBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E6EEF7" />
            <stop offset="100%" stopColor="#CBD8E6" />
          </linearGradient>
          <linearGradient id="snowGroundMid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="75%" stopColor="#F1F6FB" />
            <stop offset="100%" stopColor="#DCE6F2" />
          </linearGradient>
        </defs>
        <path
          d="M0,24 C160,6 320,34 490,18 C660,2 820,32 990,16 C1150,2 1300,28 1440,14 L1440,52 L0,52 Z"
          fill="url(#snowGroundBack)"
          opacity="0.92"
        />
        <path
          d="M0,32 C190,16 350,40 560,24 C740,10 920,36 1120,22 C1280,10 1370,30 1440,22 L1440,52 L0,52 Z"
          fill="url(#snowGroundMid)"
        />
      </svg>

      {/* Moving Sleigh + Realistic Contact Shadows + Snow Spray */}
      <div className="pointer-events-none absolute bottom-0 inset-x-0 z-10">
        <div className="animate-santa-ltr inline-flex items-end pb-[2px] sm:pb-[3px]">
          <div className="relative flex items-end">
            <div className="pointer-events-none absolute bottom-[2px] left-5 right-3 h-2.5 rounded-full bg-slate-700/25 blur-[4px] sm:bottom-[3px] sm:h-3" />

            {/* Soft snow mist & frost wisps kicked backward by runners & hooves */}
            <div className="pointer-events-none relative -mr-4 mb-1.5 flex items-end sm:mb-2">
              <span className="animate-snow-spray h-3 w-5 rounded-full bg-white/85 blur-[2px]" />
              <span
                className="animate-snow-spray -ml-2 h-2.5 w-3.5 rounded-full bg-slate-100/80 blur-[1.5px]"
                style={{ animationDelay: "-0.32s" }}
              />
              <span
                className="animate-snow-spray -ml-1.5 h-2 w-2.5 rounded-full bg-white/90 blur-[1px]"
                style={{ animationDelay: "-0.64s" }}
              />
            </div>

            <div ref={sleighRef} className="animate-santa-gallop relative">
              <div className="relative drop-shadow-[0_6px_12px_rgba(30,41,59,0.22)]">
                <svg
                  viewBox="0 0 512 260"
                  className="h-[96px] w-[189px] overflow-visible sm:h-[138px] sm:w-[272px]"
                >
                  {/* Layer 1: Rear Far Leg (hip 344, 182) */}
                  <g transform="translate(344, 182)">
                    <g className="animate-deer-walk-back-far">
                      <image
                        href="/img/deer-leg-back-far.png"
                        x="-344"
                        y="-182"
                        width="512"
                        height="260"
                      />
                    </g>
                  </g>

                  {/* Layer 2: Front Far Leg (shoulder 396, 178) */}
                  <g transform="translate(396, 178)">
                    <g className="animate-deer-walk-front-far">
                      <image
                        href="/img/deer-leg-front-far.png"
                        x="-396"
                        y="-178"
                        width="512"
                        height="260"
                      />
                    </g>
                  </g>

                  {/* Layer 3: Fur-Lined Sleigh, Runners, Santa Suit/Legs & Reindeer Torso/Head/Antlers */}
                  <image
                    href="/img/santa-body-ltr.png"
                    x="0"
                    y="0"
                    width="512"
                    height="260"
                  />

                  {/* Layer 4: Rear Near Leg (hip 310, 178) */}
                  <g transform="translate(310, 178)">
                    <g className="animate-deer-walk-back-near">
                      <image
                        href="/img/deer-leg-back-near.png"
                        x="-310"
                        y="-178"
                        width="512"
                        height="260"
                      />
                    </g>
                  </g>

                  {/* Layer 5: Front Near Leg (shoulder 424, 180) */}
                  <g transform="translate(424, 180)">
                    <g className="animate-deer-walk-front-near">
                      <image
                        href="/img/deer-leg-front-near.png"
                        x="-424"
                        y="-180"
                        width="512"
                        height="260"
                      />
                    </g>
                  </g>

                  {/* Layer 6: Santa Left Throwing Arm + Held Gift (shoulder 72, 48) */}
                  <g transform="translate(72, 48)">
                    <g ref={leftArmRef} style={{ transformOrigin: "0px 0px" }}>
                      {heldLeft.visible && (
                        <g transform="translate(-58, -46) scale(1.12)">
                          <GiftSvg variant={heldLeft.variant} />
                        </g>
                      )}
                      <image
                        href="/img/santa-arm-left.png"
                        x="-72"
                        y="-48"
                        width="512"
                        height="260"
                      />
                      <circle
                        ref={leftHandRef}
                        cx="-42"
                        cy="-26"
                        r="2"
                        fill="transparent"
                      />
                    </g>
                  </g>

                  {/* Layer 7: Santa Right Throwing Arm + Held Gift (shoulder 142, 62) */}
                  <g transform="translate(142, 62)">
                    <g ref={rightArmRef} style={{ transformOrigin: "0px 0px" }}>
                      {heldRight.visible && (
                        <g transform="translate(26, -32) scale(1.15)">
                          <GiftSvg variant={heldRight.variant} />
                        </g>
                      )}
                      <image
                        href="/img/santa-arm-right.png"
                        x="-142"
                        y="-62"
                        width="512"
                        height="260"
                      />
                      <circle
                        ref={rightHandRef}
                        cx="46"
                        cy="-14"
                        r="2"
                        fill="transparent"
                      />
                    </g>
                  </g>

                  {/* Layer 8: Santa Head, Hat & Beard (neck 104, 48) */}
                  <g transform="translate(104, 48)">
                    <g className="animate-santa-head">
                      <image
                        href="/img/santa-head.png"
                        x="-104"
                        y="-48"
                        width="512"
                        height="260"
                      />
                    </g>
                  </g>
                </svg>
              </div>

              {/* Subtle soft snow puffs kicked up directly under deer hooves */}
              <div className="pointer-events-none absolute bottom-0 right-5 flex items-center gap-4 sm:right-8">
                <span className="animate-snow-spray h-2 w-3.5 rounded-full bg-white/85 blur-[1.5px]" />
                <span
                  className="animate-snow-spray h-2.5 w-4 rounded-full bg-slate-100/80 blur-[2px]"
                  style={{ animationDelay: "-0.48s" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Thrown Christmas Gifts arching from BOTH of Santa's hands onto the snowy street */}
      {gifts.map((gift) => {
        const fadeOpacity =
          gift.ageMs > 4600 ? Math.max(0, 1 - (gift.ageMs - 4600) / 900) : 1;
        return (
          <div key={gift.id}>
            {gift.bounced && gift.splashProgress < 1 && (
              <div
                className="pointer-events-none fixed z-[14] h-3 w-8 rounded-full bg-white/90 blur-[2px]"
                style={{
                  left: `${gift.x}px`,
                  bottom: "4px",
                  opacity: (1 - gift.splashProgress) * 0.85,
                  transform: `translate(-50%, 0) scale(${0.7 + gift.splashProgress * 0.9})`,
                }}
              />
            )}
            <div
              className="pointer-events-none fixed z-[15]"
              style={{
                left: `${gift.x}px`,
                top: `${gift.y}px`,
                opacity: fadeOpacity,
                transform: `translate(-50%, -85%) rotate(${gift.rotation}deg) scale(${gift.scale})`,
              }}
            >
              <GiftSprite variant={gift.variant} />
            </div>
          </div>
        );
      })}

      {/* Thin foreground fluffy snow crest overlapping bottom edge so gifts & runners sit IN snow */}
      <svg
        viewBox="0 0 1440 20"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 inset-x-0 z-20 h-2.5 w-full sm:h-3.5"
      >
        <path
          d="M0,12 C180,2 380,18 590,7 C790,-2 990,16 1210,6 C1320,1 1390,11 1440,8 L1440,20 L0,20 Z"
          fill="#FFFFFF"
          opacity="0.96"
        />
      </svg>
    </div>
  );
}
