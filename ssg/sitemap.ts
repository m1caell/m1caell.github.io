import { SITE_ORIGIN } from "./components.ts";
import { escapeHtml } from "./markdown.ts";
import type { GeneratedPage } from "./types.ts";

export function buildSitemapXml(pages: readonly GeneratedPage[]): string {
  const urls: string[] = [];

  for (const page of pages) {
    if (!page.sitemap) continue;
    const { ptPath, enPath, lastmod } = page.sitemap;
    const ptUrl = `${SITE_ORIGIN}${ptPath}`;
    const enUrl = `${SITE_ORIGIN}${enPath}`;
    const lastmodTag = lastmod
      ? `\n    <lastmod>${escapeHtml(lastmod)}</lastmod>`
      : "";

    urls.push(
      [
        `  <url>`,
        `    <loc>${escapeHtml(ptUrl)}</loc>${lastmodTag}`,
        `    <xhtml:link rel="alternate" hreflang="pt-BR" href="${escapeHtml(ptUrl)}" />`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${escapeHtml(enUrl)}" />`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(ptUrl)}" />`,
        `  </url>`,
      ].join("\n"),
    );

    if (enPath !== ptPath) {
      urls.push(
        [
          `  <url>`,
          `    <loc>${escapeHtml(enUrl)}</loc>${lastmodTag}`,
          `    <xhtml:link rel="alternate" hreflang="pt-BR" href="${escapeHtml(ptUrl)}" />`,
          `    <xhtml:link rel="alternate" hreflang="en" href="${escapeHtml(enUrl)}" />`,
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(ptUrl)}" />`,
          `  </url>`,
        ].join("\n"),
      );
    }
  }

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
    ...urls,
    `</urlset>`,
    ``,
  ].join("\n");
}

export function buildRobotsTxt(): string {
  return [
    `User-agent: *`,
    `Allow: /`,
    `Disallow: /admin/`,
    ``,
    `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
    ``,
  ].join("\n");
}
