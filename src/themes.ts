export const THEME_STORAGE_KEY = "pt-theme";
export const LANG_STORAGE_KEY = "pt-lang";

export type ThemeMode = "light" | "dark";

export type ThemeSlug =
  | "default"
  | "ink-wash"
  | "yacht-club"
  | "arctic-reflection"
  | "wraith"
  | "dark"
  | "calcite-dark"
  | "inked-dark"
  | "urban-nocturne";

export interface ThemeDefinition {
  readonly slug: ThemeSlug;
  readonly name: string;
  readonly mode: ThemeMode;
  readonly swatches: {
    readonly bg: string;
    readonly ink: string;
    readonly accent: string;
  };
}

export const THEMES: readonly ThemeDefinition[] = [
  {
    slug: "default",
    name: "Mineral Architectural",
    mode: "light",
    swatches: { bg: "#F4F4F0", ink: "#161715", accent: "#1D4E49" },
  },
  {
    slug: "ink-wash",
    name: "Ink Wash",
    mode: "light",
    swatches: { bg: "#F4F4F4", ink: "#252525", accent: "#252525" },
  },
  {
    slug: "yacht-club",
    name: "Yacht Club",
    mode: "light",
    swatches: { bg: "#F2F0EF", ink: "#1D2427", accent: "#245F73" },
  },
  {
    slug: "arctic-reflection",
    name: "Arctic Reflection",
    mode: "light",
    swatches: { bg: "#F4FCFB", ink: "#243C4C", accent: "#2E6488" },
  },
  {
    slug: "wraith",
    name: "Wraith",
    mode: "light",
    swatches: { bg: "#ECEAEB", ink: "#1E1702", accent: "#047C58" },
  },
  {
    slug: "dark",
    name: "Mineral Dark",
    mode: "dark",
    swatches: { bg: "#111210", ink: "#F1F1EC", accent: "#7EB8AF" },
  },
  {
    slug: "calcite-dark",
    name: "Calcite",
    mode: "dark",
    swatches: { bg: "#1A1D20", ink: "#EDEDEC", accent: "#FD7B41" },
  },
  {
    slug: "inked-dark",
    name: "Inked",
    mode: "dark",
    swatches: { bg: "#0C0D0D", ink: "#F0EFED", accent: "#00ACAC" },
  },
  {
    slug: "urban-nocturne",
    name: "Urban Nocturne",
    mode: "dark",
    swatches: { bg: "#141414", ink: "#EAEAEA", accent: "#E2E800" },
  },
] as const;

export const LIGHT_THEMES: readonly ThemeDefinition[] = THEMES.filter(
  (t) => t.mode === "light",
);

export const DARK_THEMES: readonly ThemeDefinition[] = THEMES.filter(
  (t) => t.mode === "dark",
);

export const THEME_MAP: Readonly<Record<ThemeSlug, ThemeDefinition>> =
  Object.fromEntries(THEMES.map((t) => [t.slug, t])) as Record<
    ThemeSlug,
    ThemeDefinition
  >;

export function isValidTheme(value: string | null): value is ThemeSlug {
  if (!value) return false;
  return value in THEME_MAP;
}

export function getThemeMode(slug: ThemeSlug): ThemeMode {
  return THEME_MAP[slug].mode;
}
