"use client";

import { useEffect, useState } from "react";
import LocalTime from "@/components/LocalTime";
import {
  readMode,
  readSeason,
  SEASON_META,
  type ColorMode,
  type Season,
} from "@/lib/theme";

const W = 1440;
const H = 360;

/** Small seeded generator so the garden is identical on every render. */
function prng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Plants grow tall at the edges and stay low in the middle. */
const edge = (x: number) =>
  0.3 + 0.7 * Math.pow(Math.abs(x - W / 2) / (W / 2), 1.5);
const n = (v: number) => Math.round(v * 10) / 10;

function blades(
  seed: number,
  count: number,
  minH: number,
  maxH: number,
  width: number,
  fills: string[],
) {
  const r = prng(seed);
  return Array.from({ length: count }, () => {
    const x = r() * W;
    const h = (minH + r() * (maxH - minH)) * edge(x);
    const lean = (r() - 0.5) * h * 0.55;
    const w = width * (0.7 + r() * 0.6);
    return {
      fillIdx: Math.floor(r() * fills.length),
      d: `M${n(x - w)} ${H}Q${n(x - w + lean * 0.2)} ${n(H - h * 0.55)} ${n(x + lean)} ${n(H - h)}Q${n(x + w + lean * 0.45)} ${n(H - h * 0.5)} ${n(x + w)} ${H}Z`,
    };
  });
}

const backBlades = blades(7, 150, 110, 250, 9, ["0", "1", "2"]);
const midBlades = blades(21, 150, 70, 170, 8, ["0", "1", "2"]);
const frontBlades = blades(42, 190, 30, 80, 6, ["0", "1", "2"]);

const SEASON_PALETTES: Record<
  Season,
  {
    back: [string, string, string];
    mid: [string, string, string];
    front: [string, string, string];
    stemLeaf: string;
    stemFlower: string;
    leafGrad: [string, string];
    groundGrad: [string, string];
    stoneGrad: [string, string];
    centerGrad: [string, string];
    petals: Record<
      "white" | "yellow" | "coral" | "rose",
      [string, string]
    >;
  }
> = {
  winter: {
    back: ["#496b7c", "#54798b", "#3f5f6f"],
    mid: ["#62889b", "#6f97aa", "#567b8e"],
    front: ["#89adc0", "#9cc0d2", "#789eb1"],
    stemLeaf: "#4a7083",
    stemFlower: "#5b8397",
    leafGrad: ["#739bb0", "#466a7c"],
    groundGrad: ["#8fb3c6", "#587d91"],
    stoneGrad: ["#e4ebf0", "#97a6b2"],
    centerGrad: ["#ffe28a", "#e8a538"],
    petals: {
      white: ["#ffffff", "#dce9f5"],
      yellow: ["#e6f3ff", "#93c5fd"],
      coral: ["#f0f7ff", "#a5d8ff"],
      rose: ["#e8ecff", "#a5b4fc"],
    },
  },
  summer: {
    back: ["#557d26", "#638d2e", "#4a6f20"],
    mid: ["#78a334", "#86b33d", "#6c972d"],
    front: ["#9cc245", "#add252", "#8cb43c"],
    stemLeaf: "#5a8428",
    stemFlower: "#6c9932",
    leafGrad: ["#82ad38", "#4f7722"],
    groundGrad: ["#93bc42", "#5d8a28"],
    stoneGrad: ["#ead8b8", "#ae9168"],
    centerGrad: ["#ffd859", "#e67310"],
    petals: {
      white: ["#fffbeb", "#fde68a"],
      yellow: ["#ffe45e", "#f59e0b"],
      coral: ["#ffb088", "#ea580c"],
      rose: ["#ffd199", "#f97316"],
    },
  },
  monsoon: {
    back: ["#1c5e42", "#226c4c", "#175038"],
    mid: ["#2a825c", "#329168", "#237351"],
    front: ["#43ab7c", "#50ba8a", "#389c6f"],
    stemLeaf: "#1f6849",
    stemFlower: "#2a7d59",
    leafGrad: ["#379a6e", "#195a3e"],
    groundGrad: ["#3ea174", "#216e4b"],
    stoneGrad: ["#cbd9d4", "#6e857e"],
    centerGrad: ["#ffe073", "#e89218"],
    petals: {
      white: ["#f4fffb", "#b8e6d5"],
      yellow: ["#d8f8ee", "#5eead4"],
      coral: ["#fbcfe8", "#ec4899"],
      rose: ["#d9e8ff", "#60a5fa"],
    },
  },
};

const leafPlants = [
  { x: 25, h: 215 },
  { x: 215, h: 190 },
  { x: 480, h: 105 },
  { x: 630, h: 62 },
  { x: 935, h: 70 },
  { x: 1190, h: 200 },
  { x: 1320, h: 150 },
  { x: 1420, h: 235 },
];

const flowers: Array<{
  x: number;
  h: number;
  r: number;
  petal: "white" | "yellow" | "coral" | "rose";
}> = [
  { x: 150, h: 235, r: 30, petal: "white" },
  { x: 255, h: 118, r: 15, petal: "white" },
  { x: 395, h: 150, r: 32, petal: "yellow" },
  { x: 560, h: 72, r: 15, petal: "white" },
  { x: 705, h: 62, r: 17, petal: "white" },
  { x: 860, h: 58, r: 14, petal: "rose" },
  { x: 1012, h: 82, r: 16, petal: "white" },
  { x: 1132, h: 122, r: 15, petal: "yellow" },
  { x: 1255, h: 215, r: 34, petal: "white" },
  { x: 1378, h: 168, r: 32, petal: "coral" },
];

const stones = [
  { x: 178, rx: 62, ry: 42 },
  { x: 300, rx: 30, ry: 19 },
  { x: 822, rx: 36, ry: 22 },
  { x: 1238, rx: 58, ry: 40 },
];

export default function GardenFooter() {
  const [season, setSeason] = useState<Season>("winter");
  const [mode, setMode] = useState<ColorMode>("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => {
      setSeason(readSeason());
      setMode(readMode());
    };
    sync();
    setReady(true);
    window.addEventListener("themechange", sync);
    return () => {
      window.removeEventListener("themechange", sync);
    };
  }, []);

  const palette = SEASON_PALETTES[season];
  const themeTag = ready
    ? `${SEASON_META[season].label} · ${mode === "dark" ? "Dark" : "Light"}`
    : "";

  return (
    <footer className="footer">
      <p className="footer-note">© {new Date().getFullYear()} Harsh Chaklasiya</p>
      <p className="footer-meta">
        <LocalTime />
        {themeTag ? ` · ${themeTag}` : ""}
      </p>

      <svg
        className="garden"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="petal-white" cx="50%" cy="35%" r="75%">
            <stop offset="0" stopColor={palette.petals.white[0]} />
            <stop offset="1" stopColor={palette.petals.white[1]} />
          </radialGradient>
          <radialGradient id="petal-yellow" cx="50%" cy="35%" r="75%">
            <stop offset="0" stopColor={palette.petals.yellow[0]} />
            <stop offset="1" stopColor={palette.petals.yellow[1]} />
          </radialGradient>
          <radialGradient id="petal-coral" cx="50%" cy="35%" r="75%">
            <stop offset="0" stopColor={palette.petals.coral[0]} />
            <stop offset="1" stopColor={palette.petals.coral[1]} />
          </radialGradient>
          <radialGradient id="petal-rose" cx="50%" cy="35%" r="75%">
            <stop offset="0" stopColor={palette.petals.rose[0]} />
            <stop offset="1" stopColor={palette.petals.rose[1]} />
          </radialGradient>
          <radialGradient id="flower-center" cx="40%" cy="35%" r="70%">
            <stop offset="0" stopColor={palette.centerGrad[0]} />
            <stop offset="1" stopColor={palette.centerGrad[1]} />
          </radialGradient>
          <radialGradient id="stone" cx="38%" cy="28%" r="80%">
            <stop offset="0" stopColor={palette.stoneGrad[0]} />
            <stop offset="1" stopColor={palette.stoneGrad[1]} />
          </radialGradient>
          <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={palette.leafGrad[0]} />
            <stop offset="1" stopColor={palette.leafGrad[1]} />
          </linearGradient>
          <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={palette.groundGrad[0]} />
            <stop offset="1" stopColor={palette.groundGrad[1]} />
          </linearGradient>
        </defs>

        {backBlades.map((b, i) => (
          <path key={`b${i}`} d={b.d} fill={palette.back[b.fillIdx]} />
        ))}

        {leafPlants.map((p, i) => {
          const lean = (i % 2 ? 1 : -1) * p.h * 0.08;
          const pairs = Math.max(3, Math.round(p.h / 45));
          return (
            <g
              key={`l${i}`}
              className="sway"
              style={{
                transformOrigin: `${p.x}px ${H}px`,
                animationDelay: `${-i * 0.9}s`,
              }}
            >
              <path
                d={`M${p.x} ${H}Q${p.x} ${n(H - p.h * 0.5)} ${n(p.x + lean)} ${n(H - p.h)}`}
                stroke={palette.stemLeaf}
                strokeWidth={n(Math.max(3, p.h * 0.03))}
                strokeLinecap="round"
                fill="none"
              />
              {Array.from({ length: pairs }, (_, k) => {
                const t = (k + 1) / (pairs + 0.4);
                const cx = p.x + lean * t * t;
                const cy = H - p.h * t;
                const len = p.h * 0.16 * (1.15 - t * 0.5);
                return [-1, 1].map((side) => (
                  <ellipse
                    key={`${k}${side}`}
                    cx={n(cx + side * len * 0.8)}
                    cy={n(cy - len * 0.45)}
                    rx={n(len)}
                    ry={n(len * 0.4)}
                    fill="url(#leaf)"
                    transform={`rotate(${side * -32} ${n(cx)} ${n(cy)})`}
                  />
                ));
              })}
            </g>
          );
        })}

        {midBlades.map((b, i) => (
          <path key={`m${i}`} d={b.d} fill={palette.mid[b.fillIdx]} />
        ))}

        {stones.map((s, i) => (
          <ellipse
            key={`s${i}`}
            cx={s.x}
            cy={H - s.ry * 0.45}
            rx={s.rx}
            ry={s.ry}
            fill="url(#stone)"
          />
        ))}

        {flowers.map((f, i) => {
          const lean = (i % 2 ? -1 : 1) * f.h * 0.07;
          const tx = n(f.x + lean);
          const ty = n(H - f.h);
          return (
            <g
              key={`f${i}`}
              className="sway"
              style={{
                transformOrigin: `${f.x}px ${H}px`,
                animationDelay: `${-i * 0.7}s`,
              }}
            >
              <path
                d={`M${f.x} ${H}Q${f.x} ${n(H - f.h * 0.5)} ${tx} ${ty}`}
                stroke={palette.stemFlower}
                strokeWidth={n(Math.max(2.5, f.r * 0.16))}
                strokeLinecap="round"
                fill="none"
              />
              <g transform={`translate(${tx} ${ty})`}>
                {[0, 72, 144, 216, 288].map((a) => (
                  <ellipse
                    key={a}
                    cx="0"
                    cy={n(-f.r * 0.62)}
                    rx={n(f.r * 0.47)}
                    ry={n(f.r * 0.62)}
                    fill={`url(#petal-${f.petal})`}
                    transform={`rotate(${a + i * 11})`}
                  />
                ))}
                <circle r={n(f.r * 0.34)} fill="url(#flower-center)" />
              </g>
            </g>
          );
        })}

        {frontBlades.map((b, i) => (
          <path key={`fr${i}`} d={b.d} fill={palette.front[b.fillIdx]} />
        ))}

        <path
          d={`M0 ${H}V${H - 22}Q360 ${H - 44} 720 ${H - 26}T${W} ${H - 22}V${H}Z`}
          fill="url(#ground)"
        />
      </svg>
    </footer>
  );
}
