import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, parse } from "node:path";
import type { Locale } from "../src/i18n/types.ts";
import { parseFrontmatter, renderMarkdown } from "./markdown.ts";
import type {
  BlogEntry,
  PortfolioData,
  PortfolioLocaleData,
  ProjectEntry,
  SiteContent,
} from "./types.ts";

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asNumber(value: unknown, fallback = 0): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const num = Number(value);
    if (Number.isFinite(num)) return num;
  }
  return fallback;
}

function asBoolean(value: unknown, fallback = false): boolean {
  if (typeof value === "boolean") return value;
  if (value === "true") return true;
  if (value === "false") return false;
  return fallback;
}

function asStringArray(value: unknown): readonly string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

function asDateString(value: unknown, fallback = ""): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  return asString(value, fallback);
}

function loadSiteContent(rootDir: string, locale: Locale): SiteContent {
  const filePath = join(rootDir, "content", "site", `${locale}.json`);
  const raw = readFileSync(filePath, "utf8");
  return JSON.parse(raw) as SiteContent;
}

function loadProjects(
  rootDir: string,
  locale: Locale,
): readonly ProjectEntry[] {
  const dir = join(rootDir, "content", "projects", locale);
  if (!existsSync(dir)) return [];

  const entries: ProjectEntry[] = [];
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".md")) continue;
    const raw = readFileSync(join(dir, file), "utf8");
    const { data, body } = parseFrontmatter(raw);
    const rendered = renderMarkdown(body);
    const fallbackSlug = parse(file).name;

    entries.push({
      slug: asString(data.slug, fallbackSlug),
      title: asString(data.title, fallbackSlug),
      client: asString(data.client),
      period: asString(data.period),
      role: asString(data.role),
      order: asNumber(data.order, 99),
      featured: asBoolean(data.featured, false),
      summary: asString(data.summary),
      highlight: asString(data.highlight),
      tags: asStringArray(data.tags),
      bodyMarkdown: body,
      bodyHtml: rendered.html,
    });
  }

  return entries.sort((a, b) => a.order - b.order);
}

function loadPosts(rootDir: string, locale: Locale): readonly BlogEntry[] {
  const dir = join(rootDir, "content", "blog", locale);
  if (!existsSync(dir)) return [];

  const entries: BlogEntry[] = [];
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".md")) continue;
    const raw = readFileSync(join(dir, file), "utf8");
    const { data, body } = parseFrontmatter(raw);
    const draft = asBoolean(data.draft, false);
    if (draft) continue;

    const rendered = renderMarkdown(body);
    const fallbackSlug = parse(file).name;
    const date = asDateString(data.date);
    const updatedAt = asDateString(data.updatedAt, date);

    entries.push({
      slug: asString(data.slug, fallbackSlug),
      title: asString(data.title, fallbackSlug),
      excerpt: asString(data.excerpt),
      category: asString(data.category),
      series: asString(data.series),
      date,
      updatedAt,
      readTime: Math.max(1, asNumber(data.readTime, 5)),
      featured: asBoolean(data.featured, false),
      authorRole: asString(data.authorRole),
      context: asString(data.context),
      stackSummary: asString(data.stackSummary),
      tags: asStringArray(data.tags),
      draft,
      bodyMarkdown: body,
      bodyHtml: rendered.html,
      headings: rendered.headings,
    });
  }

  return entries.sort((a, b) => b.date.localeCompare(a.date));
}

function loadLocaleData(rootDir: string, locale: Locale): PortfolioLocaleData {
  return {
    locale,
    site: loadSiteContent(rootDir, locale),
    projects: loadProjects(rootDir, locale),
    posts: loadPosts(rootDir, locale),
  };
}

export function loadPortfolioData(rootDir: string): PortfolioData {
  return {
    pt: loadLocaleData(rootDir, "pt"),
    en: loadLocaleData(rootDir, "en"),
  };
}
