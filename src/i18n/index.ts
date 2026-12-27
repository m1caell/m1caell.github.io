import { en } from "./en.ts";
import { pt } from "./pt.ts";
import type { Locale, UiDictionary } from "./types.ts";

export type { Locale, UiDictionary };

const DICTIONARIES: Readonly<Record<Locale, UiDictionary>> = {
  pt,
  en,
};

export function getDictionary(locale: Locale): UiDictionary {
  return DICTIONARIES[locale];
}

const MONTHS_PT = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
] as const;

const MONTHS_EN = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

function parseIsoDate(isoDate: string): {
  year: string;
  monthIndex: number;
  day: string;
} | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoDate.trim());
  if (!match) return null;
  const monthIndex = Number(match[2]) - 1;
  if (monthIndex < 0 || monthIndex > 11) return null;
  return { year: match[1], monthIndex, day: match[3] };
}

export function formatShortDate(isoDate: string, locale: Locale): string {
  const parsed = parseIsoDate(isoDate);
  if (!parsed) return isoDate;
  const months = locale === "pt" ? MONTHS_PT : MONTHS_EN;
  const dayNum = String(Number(parsed.day));
  if (locale === "pt") {
    return `${dayNum} ${months[parsed.monthIndex]} ${parsed.year}`;
  }
  return `${months[parsed.monthIndex]} ${dayNum}, ${parsed.year}`;
}

export function formatMonthYear(isoDate: string, locale: Locale): string {
  const parsed = parseIsoDate(isoDate);
  if (!parsed) return isoDate;
  const months = locale === "pt" ? MONTHS_PT : MONTHS_EN;
  return `${months[parsed.monthIndex]} ${parsed.year}`;
}
