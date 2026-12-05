"use client";

import { useEffect, useRef, useState } from "react";
import {
  applyMode,
  applySeason,
  readMode,
  readSeason,
  SEASON_META,
  SEASONS,
  type ColorMode,
  type Season,
} from "@/lib/theme";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#products", label: "Products" },
  { href: "#work", label: "Projects" },
  { href: "#stack", label: "Stack" },
];

function SeasonIcon({ season, size = 14 }: { season: Season; size?: number }) {
  if (season === "winter") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2v20M4.93 6.5l14.14 11M19.07 6.5 4.93 17.5M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5M4.5 10l2.5.75L6.25 13M19.5 10 17 10.75 17.75 13"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (season === "summer") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.5 15.5h10.25a3.75 3.75 0 0 0 .5-7.46 5.25 5.25 0 0 0-10.17-1.1A3.75 3.75 0 0 0 6.5 15.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 18.5 7.5 21M12.5 18.5l-1 2.5M16.5 18.5l-1 2.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ModeIcon({ mode, size = 16 }: { mode: ColorMode; size?: number }) {
  if (mode === "light") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M12 3v1.5M12 19.5V21M4.93 4.93l1.06 1.06M18.01 18.01l1.06 1.06M3 12h1.5M19.5 12H21M4.93 19.07l1.06-1.06M18.01 5.99l1.06-1.06"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ThemeToggle() {
  const [mode, setMode] = useState<ColorMode>("light");
  const [season, setSeason] = useState<Season>("winter");
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sync = () => {
      setMode(readMode());
      setSeason(readSeason());
    };
    sync();
    setReady(true);
    window.addEventListener("themechange", sync);
    return () => {
      window.removeEventListener("themechange", sync);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      document.documentElement.toggleAttribute("data-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onPointerDown = (e: PointerEvent) => {
      if (
        mobileWrapRef.current &&
        !mobileWrapRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    const onResize = () => {
      if (window.innerWidth >= 640) setMenuOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const nextMode: ColorMode = mode === "dark" ? "light" : "dark";

  return (
    <>
      <div className="theme-controls theme-controls--desktop">
        <div className="season-switch" role="group" aria-label="Seasonal theme">
          {SEASONS.map((s) => {
            const active = ready && season === s;
            const meta = SEASON_META[s];
            return (
              <button
                key={s}
                type="button"
                className="season-btn"
                aria-pressed={active}
                aria-label={`${meta.label} theme (${meta.description})`}
                title={`${meta.label} · ${meta.description}`}
                onClick={() => applySeason(s)}
              >
                <SeasonIcon season={s} />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="theme-toggle"
          aria-label={ready ? `Switch to ${nextMode} mode` : "Toggle light or dark mode"}
          title={ready ? `Switch to ${nextMode} mode` : "Toggle light or dark mode"}
          onClick={() => applyMode(nextMode)}
        >
          <ModeIcon mode={mode === "dark" ? "light" : "dark"} />
        </button>
      </div>

      <div className="theme-mobile-wrap" ref={mobileWrapRef}>
        <button
          type="button"
          className="theme-menu-trigger"
          aria-expanded={menuOpen}
          aria-haspopup="true"
          aria-label="Open theme and navigation menu"
          title="Themes & sections"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <SeasonIcon season={season} size={15} />
          <span className="theme-menu-sep" aria-hidden="true" />
          <ModeIcon mode={mode} size={14} />
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            className={menuOpen ? "chevron chevron--open" : "chevron"}
            aria-hidden="true"
          >
            <path
              d="m6 9 6 6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {menuOpen && (
          <div className="theme-popover" role="dialog" aria-label="Theme and navigation">
            <div className="theme-popover-group">
              <p className="theme-popover-label">Season</p>
              <div className="theme-popover-grid theme-popover-grid--3">
                {SEASONS.map((s) => {
                  const active = ready && season === s;
                  const meta = SEASON_META[s];
                  return (
                    <button
                      key={s}
                      type="button"
                      className="popover-option"
                      aria-pressed={active}
                      onClick={() => applySeason(s)}
                    >
                      <SeasonIcon season={s} size={15} />
                      <span>{meta.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="theme-popover-group">
              <p className="theme-popover-label">Appearance</p>
              <div className="theme-popover-grid theme-popover-grid--2">
                {(["light", "dark"] as const).map((m) => {
                  const active = ready && mode === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      className="popover-option"
                      aria-pressed={active}
                      onClick={() => applyMode(m)}
                    >
                      <ModeIcon mode={m} size={15} />
                      <span>{m === "light" ? "Light" : "Dark"}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="theme-popover-group theme-popover-nav">
              <p className="theme-popover-label">Sections</p>
              <div className="theme-popover-links">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
