export type Season = "winter" | "summer" | "monsoon";
export type ColorMode = "light" | "dark";

export const SEASONS: readonly Season[] = ["winter", "summer", "monsoon"] as const;

export const SEASON_META: Record<
  Season,
  { label: string; shortLabel: string; description: string }
> = {
  winter: {
    label: "Winter",
    shortLabel: "Winter",
    description: "Crisp frost & cool slate palette",
  },
  summer: {
    label: "Summer",
    shortLabel: "Summer",
    description: "Warm sunlit ivory & amber palette",
  },
  monsoon: {
    label: "Monsoon",
    shortLabel: "Monsoon",
    description: "Misty sage & rain-washed teal palette",
  },
};

export const THEME_COLORS: Record<Season, Record<ColorMode, string>> = {
  winter: { light: "#e3f0fb", dark: "#0b192c" },
  summer: { light: "#fef0d3", dark: "#24140b" },
  monsoon: { light: "#d7efe8", dark: "#071e1e" },
};

const SOUTHERN_PREFIXES = [
  "Australia/",
  "Antarctica/",
  "America/Argentina/",
];

const SOUTHERN_ZONES = new Set([
  "Pacific/Auckland",
  "Pacific/Fiji",
  "Pacific/Tongatapu",
  "Africa/Johannesburg",
  "Africa/Harare",
  "Africa/Maputo",
  "Africa/Windhoek",
  "Africa/Lusaka",
  "Africa/Gaborone",
  "America/Sao_Paulo",
  "America/Buenos_Aires",
  "America/Santiago",
  "America/Montevideo",
  "America/Asuncion",
  "America/La_Paz",
  "America/Lima",
]);

const MONSOON_ASIA_ZONES = new Set([
  "Asia/Kolkata",
  "Asia/Calcutta",
  "Asia/Colombo",
  "Asia/Dhaka",
  "Asia/Kathmandu",
  "Asia/Karachi",
  "Asia/Thimphu",
  "Asia/Yangon",
  "Asia/Bangkok",
  "Asia/Ho_Chi_Minh",
  "Asia/Phnom_Penh",
  "Asia/Vientiane",
  "Asia/Jakarta",
  "Asia/Makassar",
  "Asia/Jayapura",
  "Asia/Manila",
  "Asia/Singapore",
  "Asia/Kuala_Lumpur",
]);

export function isValidSeason(value: unknown): value is Season {
  return value === "winter" || value === "summer" || value === "monsoon";
}

export function isValidMode(value: unknown): value is ColorMode {
  return value === "light" || value === "dark";
}

export function detectAutoSeason(
  date: Date = new Date(),
  timeZone?: string,
): Season {
  const tz =
    timeZone ??
    (() => {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      } catch {
        return "";
      }
    })();

  const month = date.getMonth();

  if (
    SOUTHERN_ZONES.has(tz) ||
    SOUTHERN_PREFIXES.some((prefix) => tz.startsWith(prefix))
  ) {
    if (month === 11 || month <= 2) return "summer";
    if (month >= 5 && month <= 8) return "winter";
    return "monsoon";
  }

  if (MONSOON_ASIA_ZONES.has(tz)) {
    if (month >= 2 && month <= 4) return "summer";
    if (month >= 5 && month <= 8) return "monsoon";
    return "winter";
  }

  if (month >= 5 && month <= 8) return "summer";
  if ((month >= 2 && month <= 4) || month === 9) return "monsoon";
  return "winter";
}

export function detectAutoMode(date: Date = new Date()): ColorMode {
  const hour = date.getHours();
  return hour >= 6 && hour < 19 ? "light" : "dark";
}

export function readSeason(): Season {
  const attr = document.documentElement.getAttribute("data-season");
  return isValidSeason(attr) ? attr : detectAutoSeason();
}

export function readMode(): ColorMode {
  const attr = document.documentElement.getAttribute("data-theme");
  return isValidMode(attr) ? attr : detectAutoMode();
}

export function syncThemeMeta(season: Season, mode: ColorMode) {
  const color = THEME_COLORS[season][mode];
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", color);
  }
}

export function applySeason(season: Season) {
  const mode = readMode();
  document.documentElement.setAttribute("data-season", season);
  document.documentElement.style.colorScheme = mode;
  syncThemeMeta(season, mode);
  window.dispatchEvent(new Event("themechange"));
}

export function applyMode(mode: ColorMode) {
  const season = readSeason();
  document.documentElement.setAttribute("data-theme", mode);
  document.documentElement.style.colorScheme = mode;
  syncThemeMeta(season, mode);
  window.dispatchEvent(new Event("themechange"));
}

export function resetToAutoTheme() {
  const season = detectAutoSeason();
  const mode = detectAutoMode();
  document.documentElement.setAttribute("data-season", season);
  document.documentElement.setAttribute("data-theme", mode);
  document.documentElement.style.colorScheme = mode;
  syncThemeMeta(season, mode);
  window.dispatchEvent(new Event("themechange"));
}
