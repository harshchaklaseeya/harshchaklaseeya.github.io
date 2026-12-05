"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { readMode, readSeason, type ColorMode, type Season } from "@/lib/theme";

const SNOWFLAKES = [
  { x: 6, delay: 0, dur: 14, size: 3.2, drift: 18 },
  { x: 14, delay: -4, dur: 17, size: 2.2, drift: -14 },
  { x: 22, delay: -9, dur: 13, size: 2.8, drift: 12 },
  { x: 31, delay: -2, dur: 18, size: 2.0, drift: -16 },
  { x: 40, delay: -7, dur: 15, size: 3.4, drift: 15 },
  { x: 51, delay: -11, dur: 16, size: 2.4, drift: -12 },
  { x: 61, delay: -3, dur: 14, size: 3.0, drift: 16 },
  { x: 70, delay: -8, dur: 19, size: 2.1, drift: -18 },
  { x: 79, delay: -5, dur: 15, size: 3.2, drift: 14 },
  { x: 88, delay: -12, dur: 17, size: 2.5, drift: -15 },
  { x: 95, delay: -6, dur: 13, size: 2.8, drift: 10 },
];

const RAINDROPS = [
  { x: 5, delay: -0.4, dur: 1.5, len: 18 },
  { x: 12, delay: -1.1, dur: 1.35, len: 22 },
  { x: 19, delay: -0.7, dur: 1.65, len: 16 },
  { x: 27, delay: -1.4, dur: 1.4, len: 24 },
  { x: 35, delay: -0.2, dur: 1.55, len: 20 },
  { x: 44, delay: -0.9, dur: 1.3, len: 18 },
  { x: 53, delay: -1.6, dur: 1.6, len: 22 },
  { x: 62, delay: -0.5, dur: 1.45, len: 19 },
  { x: 71, delay: -1.2, dur: 1.35, len: 23 },
  { x: 80, delay: -0.8, dur: 1.55, len: 17 },
  { x: 89, delay: -1.5, dur: 1.4, len: 21 },
  { x: 95, delay: -0.3, dur: 1.5, len: 19 },
];

const SUN_MOTES = [
  { x: 10, y: 22, delay: 0, dur: 9, size: 4 },
  { x: 23, y: 45, delay: -3, dur: 11, size: 3 },
  { x: 38, y: 18, delay: -5, dur: 10, size: 4.5 },
  { x: 54, y: 36, delay: -2, dur: 12, size: 3.2 },
  { x: 68, y: 20, delay: -6, dur: 9.5, size: 4 },
  { x: 81, y: 42, delay: -4, dur: 11.5, size: 3.5 },
  { x: 92, y: 26, delay: -7, dur: 10.5, size: 3 },
];

const BURST_CRYSTALS = [
  { x: 8, y: 12, size: 30, delay: 0, dur: 1.85, dx: 28, dy: 160, rot: 95 },
  { x: 18, y: 24, size: 22, delay: 0.08, dur: 1.7, dx: -22, dy: 145, rot: -110 },
  { x: 29, y: 8, size: 36, delay: 0.04, dur: 1.95, dx: 36, dy: 180, rot: 130 },
  { x: 42, y: 18, size: 24, delay: 0.14, dur: 1.75, dx: -18, dy: 155, rot: -85 },
  { x: 55, y: 10, size: 32, delay: 0.06, dur: 1.85, dx: 24, dy: 175, rot: 120 },
  { x: 67, y: 22, size: 26, delay: 0.12, dur: 1.75, dx: -26, dy: 160, rot: -95 },
  { x: 78, y: 14, size: 38, delay: 0.02, dur: 1.9, dx: 30, dy: 185, rot: 140 },
  { x: 89, y: 20, size: 24, delay: 0.16, dur: 1.7, dx: -20, dy: 150, rot: -100 },
  { x: 35, y: 38, size: 20, delay: 0.2, dur: 1.65, dx: 16, dy: 135, rot: 80 },
  { x: 72, y: 40, size: 22, delay: 0.18, dur: 1.65, dx: -14, dy: 140, rot: -90 },
];

const BURST_SPARKLES = [
  { x: 16, y: 22, size: 10, delay: 0.05 },
  { x: 28, y: 34, size: 14, delay: 0.12 },
  { x: 43, y: 18, size: 12, delay: 0.08 },
  { x: 56, y: 28, size: 16, delay: 0.02 },
  { x: 68, y: 16, size: 11, delay: 0.16 },
  { x: 79, y: 32, size: 15, delay: 0.06 },
  { x: 88, y: 22, size: 12, delay: 0.14 },
  { x: 63, y: 46, size: 10, delay: 0.2 },
];

const BURST_RAIN_STREAKS = [
  { x: 6, delay: 0, len: 64 },
  { x: 12, delay: 0.12, len: 52 },
  { x: 18, delay: 0.05, len: 70 },
  { x: 25, delay: 0.18, len: 58 },
  { x: 32, delay: 0.08, len: 74 },
  { x: 39, delay: 0.22, len: 56 },
  { x: 46, delay: 0.03, len: 68 },
  { x: 53, delay: 0.15, len: 60 },
  { x: 60, delay: 0.09, len: 72 },
  { x: 67, delay: 0.2, len: 54 },
  { x: 74, delay: 0.04, len: 66 },
  { x: 81, delay: 0.14, len: 58 },
  { x: 88, delay: 0.07, len: 70 },
  { x: 94, delay: 0.19, len: 52 },
];

const BURST_RIPPLES = [
  { x: 22, y: 30, size: 96, delay: 0.15 },
  { x: 48, y: 52, size: 120, delay: 0.28 },
  { x: 74, y: 36, size: 108, delay: 0.22 },
  { x: 34, y: 70, size: 88, delay: 0.36 },
  { x: 64, y: 68, size: 112, delay: 0.42 },
];

const SNOWFLAKE_ARMS = [0, 60, 120, 180, 240, 300];

function WinterSnowflakeSvg({ outlined = true }: { outlined?: boolean }) {
  return (
    <svg viewBox="0 0 120 120" fill="none">
      {outlined && (
        <g
          stroke="var(--ink)"
          strokeOpacity="0.45"
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="60,48 70.4,54 70.4,66 60,72 49.6,66 49.6,54" />
          {SNOWFLAKE_ARMS.map((deg) => (
            <g key={deg} transform={`rotate(${deg} 60 60)`}>
              <path d="M60 48V11M46.5 23 60 35.5 73.5 23M51.5 14 60 22.5 68.5 14" />
            </g>
          ))}
        </g>
      )}
      <g
        stroke="currentColor"
        strokeWidth={outlined ? "3.6" : "6.5"}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="60,48 70.4,54 70.4,66 60,72 49.6,66 49.6,54" />
        {SNOWFLAKE_ARMS.map((deg) => (
          <g key={deg} transform={`rotate(${deg} 60 60)`}>
            <path d="M60 48V11M46.5 23 60 35.5 73.5 23M51.5 14 60 22.5 68.5 14" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function SeasonalAtmosphere() {
  const [season, setSeason] = useState<Season | null>(null);
  const [settled, setSettled] = useState(false);
  const [burst, setBurst] = useState<{
    id: number;
    season: Season;
    mode: ColorMode;
  } | null>(null);
  const settleTimerRef = useRef<number | null>(null);
  const cleanupTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const triggerTransition = (nextSeason: Season, nextMode: ColorMode) => {
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
      if (cleanupTimerRef.current !== null) {
        window.clearTimeout(cleanupTimerRef.current);
      }

      const reduced =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduced) {
        setBurst(null);
        setSettled(true);
        return;
      }

      const id = Date.now() + Math.random();
      setSettled(false);
      setBurst({ id, season: nextSeason, mode: nextMode });

      // Smoothly reveal the steady sky motif & ambient particles as the one-shot burst fades out.
      settleTimerRef.current = window.setTimeout(() => {
        setSettled(true);
      }, 1350);

      cleanupTimerRef.current = window.setTimeout(() => {
        setBurst((curr) => (curr && curr.id === id ? null : curr));
      }, 2150);
    };

    const sync = () => {
      const nextSeason = readSeason();
      const nextMode = readMode();
      setSeason(nextSeason);
      triggerTransition(nextSeason, nextMode);
    };

    sync();
    window.addEventListener("themechange", sync);
    return () => {
      window.removeEventListener("themechange", sync);
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
      if (cleanupTimerRef.current !== null) {
        window.clearTimeout(cleanupTimerRef.current);
      }
    };
  }, []);

  if (!season) return null;

  return (
    <div
      className={
        settled
          ? "seasonal-atmosphere seasonal-atmosphere--settled"
          : "seasonal-atmosphere"
      }
      data-season={season}
      aria-hidden="true"
    >
      <div className="seasonal-glow" />

      <div className="seasonal-sky-motif">
        {season === "winter" && <WinterSnowflakeSvg outlined />}
        {season === "summer" && (
          <svg viewBox="0 0 120 120" fill="none">
            <circle
              cx="60"
              cy="60"
              r="22"
              fill="currentColor"
              fillOpacity="0.28"
              stroke="currentColor"
              strokeWidth="2.5"
            />
            <path
              d="M60 10v14M60 96v14M10 60h14M96 60h14M24.6 24.6l9.9 9.9M85.5 85.5l9.9 9.9M95.4 24.6l-9.9 9.9M34.5 85.5l-9.9 9.9"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </svg>
        )}
        {season === "monsoon" && (
          <svg viewBox="0 0 120 120" fill="none">
            <path
              d="M32 68h52a16 16 0 0 0 2.4-31.8A22 22 0 0 0 43.2 31 18 18 0 0 0 32 68Z"
              fill="currentColor"
              fillOpacity="0.18"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M40 80l-5 15M60 80l-5 15M80 80l-5 15"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>

      {season === "winter" && (
        <div className="seasonal-layer">
          {SNOWFLAKES.map((flake, i) => (
            <span
              key={i}
              className="season-flake"
              style={
                {
                  left: `${flake.x}%`,
                  width: `${flake.size}px`,
                  height: `${flake.size}px`,
                  animationDuration: `${flake.dur}s`,
                  animationDelay: `${flake.delay}s`,
                  "--drift": `${flake.drift}px`,
                } as CSSProperties
              }
            />
          ))}
        </div>
      )}

      {season === "monsoon" && (
        <div className="seasonal-layer">
          {RAINDROPS.map((drop, i) => (
            <span
              key={i}
              className="season-raindrop"
              style={{
                left: `${drop.x}%`,
                height: `${drop.len}px`,
                animationDuration: `${drop.dur}s`,
                animationDelay: `${drop.delay}s`,
              }}
            />
          ))}
        </div>
      )}

      {season === "summer" && (
        <div className="seasonal-layer">
          {SUN_MOTES.map((mote, i) => (
            <span
              key={i}
              className="season-mote"
              style={{
                left: `${mote.x}%`,
                top: `${mote.y}%`,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                animationDuration: `${mote.dur}s`,
                animationDelay: `${mote.delay}s`,
              }}
            />
          ))}
        </div>
      )}

      {burst && (
        <div
          key={burst.id}
          className={`seasonal-burst seasonal-burst--${burst.season}`}
        >
          <div className="burst-wash" />

          {burst.season === "winter" &&
            BURST_CRYSTALS.map((c, i) => (
              <div
                key={i}
                className="burst-snow-crystal"
                style={
                  {
                    left: `${c.x}%`,
                    top: `${c.y}%`,
                    width: `${c.size}px`,
                    height: `${c.size}px`,
                    animationDuration: `${c.dur}s`,
                    animationDelay: `${c.delay}s`,
                    "--dx": `${c.dx}px`,
                    "--dy": `${c.dy}px`,
                    "--rot": `${c.rot}deg`,
                  } as CSSProperties
                }
              >
                <WinterSnowflakeSvg outlined={false} />
              </div>
            ))}

          {burst.season === "summer" && (
            <>
              <div className="burst-sun-anchor">
                <div className="burst-sunburst" />
                <div className="burst-sun-core" />
              </div>
              {BURST_SPARKLES.map((s, i) => (
                <svg
                  key={i}
                  className="burst-sun-sparkle"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{
                    left: `${s.x}%`,
                    top: `${s.y}%`,
                    width: `${s.size}px`,
                    height: `${s.size}px`,
                    animationDelay: `${s.delay}s`,
                  }}
                >
                  <path d="M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1L12 2Z" />
                </svg>
              ))}
            </>
          )}

          {burst.season === "monsoon" && (
            <>
              {BURST_RAIN_STREAKS.map((r, i) => (
                <span
                  key={`r-${i}`}
                  className="burst-rain-streak"
                  style={{
                    left: `${r.x}%`,
                    height: `${r.len}px`,
                    animationDelay: `${r.delay}s`,
                  }}
                />
              ))}
              {BURST_RIPPLES.map((rp, i) => (
                <span
                  key={`rp-${i}`}
                  className="burst-ripple"
                  style={{
                    left: `${rp.x}%`,
                    top: `${rp.y}%`,
                    width: `${rp.size}px`,
                    height: `${rp.size}px`,
                    animationDelay: `${rp.delay}s`,
                  }}
                />
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}
