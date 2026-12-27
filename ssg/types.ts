import type { Locale } from "../src/i18n/types.ts";

export interface SiteSpecItem {
  readonly label: string;
  readonly value: string;
}

export interface SiteSocialLinks {
  readonly github: string;
  readonly linkedin: string;
  readonly codepen: string;
  readonly email: string;
}

export interface SiteContent {
  readonly title: string;
  readonly description: string;
  readonly name: string;
  readonly handle: string;
  readonly locationBadge: string;
  readonly heroLeadPrefix: string;
  readonly heroLeadEmphasis: string;
  readonly heroLeadSuffix: string;
  readonly heroBio: string;
  readonly authorBio: string;
  readonly portrait: string;
  readonly specs: readonly SiteSpecItem[];
  readonly corporateClients: string;
  readonly social: SiteSocialLinks;
}

export interface ProjectEntry {
  readonly slug: string;
  readonly title: string;
  readonly client: string;
  readonly period: string;
  readonly role: string;
  readonly order: number;
  readonly featured: boolean;
  readonly summary: string;
  readonly highlight: string;
  readonly tags: readonly string[];
  readonly bodyMarkdown: string;
  readonly bodyHtml: string;
}

export interface TocHeading {
  readonly id: string;
  readonly index: string;
  readonly text: string;
}

export interface BlogEntry {
  readonly slug: string;
  readonly title: string;
  readonly excerpt: string;
  readonly category: string;
  readonly series: string;
  readonly date: string;
  readonly updatedAt: string;
  readonly readTime: number;
  readonly featured: boolean;
  readonly authorRole: string;
  readonly context: string;
  readonly stackSummary: string;
  readonly tags: readonly string[];
  readonly draft: boolean;
  readonly bodyMarkdown: string;
  readonly bodyHtml: string;
  readonly headings: readonly TocHeading[];
}

export interface PortfolioLocaleData {
  readonly locale: Locale;
  readonly site: SiteContent;
  readonly projects: readonly ProjectEntry[];
  readonly posts: readonly BlogEntry[];
}

export interface PortfolioData {
  readonly pt: PortfolioLocaleData;
  readonly en: PortfolioLocaleData;
}

export interface GeneratedPage {
  readonly outputPath: string;
  readonly urlPath: string;
  readonly html: string;
  readonly sitemap?: {
    readonly loc: string;
    readonly ptPath: string;
    readonly enPath: string;
    readonly lastmod?: string;
  };
}
