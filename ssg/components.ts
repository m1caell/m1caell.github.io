import {
  formatShortDate,
  getDictionary,
  type Locale,
} from "../src/i18n/index.ts";
import {
  DARK_THEMES,
  LIGHT_THEMES,
  THEME_STORAGE_KEY,
  type ThemeDefinition,
} from "../src/themes.ts";
import { escapeHtml } from "./markdown.ts";
import type { BlogEntry, ProjectEntry, SiteContent } from "./types.ts";

export const SITE_ORIGIN = "https://pablotrindade.dev";

const ARROW_RIGHT_SVG = `<svg class="pt-btn-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>`;

const ARROW_UP_RIGHT_SVG = `<svg class="pt-project-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11L11 5M6 5h5v5" /></svg>`;

const CHECK_SVG = `<svg class="pt-theme-check" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5" /></svg>`;

const SUN_SVG = `<svg class="pt-theme-icon pt-theme-icon-light" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="3" /><path d="M8 1.75v1.5M8 12.75v1.5M3.58 3.58l1.06 1.06M11.36 11.36l1.06 1.06M1.75 8h1.5M12.75 8h1.5M3.58 12.42l1.06-1.06M11.36 4.64l1.06-1.06" /></svg>`;

const MOON_SVG = `<svg class="pt-theme-icon pt-theme-icon-dark" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.2 9.8A5.5 5.5 0 0 1 6.2 2.8a5.5 5.5 0 1 0 7 7Z" /></svg>`;

const CHEVRON_SVG = `<svg class="pt-theme-chevron" width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 6.5L8 10l3.5-3.5" /></svg>`;

const MENU_OPEN_SVG = `<svg class="pt-menu-icon-open" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M3 6.5h12M3 11.5h12" /></svg>`;

const MENU_CLOSE_SVG = `<svg class="pt-menu-icon-close" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M4.5 4.5l9 9M13.5 4.5l-9 9" /></svg>`;

export interface HeadOptions {
  readonly locale: Locale;
  readonly title: string;
  readonly description: string;
  readonly canonicalPath: string;
  readonly ptPath: string;
  readonly enPath: string;
  readonly ogType?: "website" | "article";
  readonly noindex?: boolean;
  readonly publishedTime?: string;
  readonly preloadImage?: {
    readonly href: string;
    readonly type?: string;
  };
}

const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400..700;1,400..600&family=Source+Serif+4:ital,opsz,wght@0,8..60,400..600;1,8..60,400..600&family=IBM+Plex+Mono:wght@400;500;600&display=swap";

const ANTI_FOUC_SCRIPT = `(function(){var d=["dark","calcite-dark","inked-dark","urban-nocturne"];var v=["default","ink-wash","yacht-club","arctic-reflection","wraith"].concat(d);var t=null;try{t=localStorage.getItem("${THEME_STORAGE_KEY}");}catch(e){}if(!t||v.indexOf(t)===-1){t=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"default";}var r=document.documentElement;r.dataset.theme=t;r.dataset.themeMode=d.indexOf(t)!==-1?"dark":"light";if(!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)&&"IntersectionObserver" in window){r.dataset.motion="ready";window.setTimeout(function(){if(!r.dataset.motionHydrated)delete r.dataset.motion;},2500);}})();`;

export function renderDocumentHead(options: HeadOptions): string {
  const dict = getDictionary(options.locale);
  const canonicalUrl = `${SITE_ORIGIN}${options.canonicalPath}`;
  const ptUrl = `${SITE_ORIGIN}${options.ptPath}`;
  const enUrl = `${SITE_ORIGIN}${options.enPath}`;
  const ogType = options.ogType ?? "website";
  const robotsTag = options.noindex
    ? `<meta name="robots" content="noindex" />`
    : "";
  const articleTimeTag = options.publishedTime
    ? `<meta property="article:published_time" content="${escapeHtml(options.publishedTime)}" />`
    : "";
  const preloadImageTag = options.preloadImage
    ? `<link rel="preload" as="image" href="${escapeHtml(options.preloadImage.href)}"${options.preloadImage.type ? ` type="${escapeHtml(options.preloadImage.type)}"` : ""} fetchpriority="high" />`
    : "";

  return [
    `<head>`,
    `<meta charset="UTF-8" />`,
    `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`,
    `<meta name="description" content="${escapeHtml(options.description)}" />`,
    robotsTag,
    `<title>${escapeHtml(options.title)}</title>`,
    `<link rel="icon" href="/favicon.ico" sizes="32x32" />`,
    `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`,
    `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />`,
    `<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />`,
    `<link rel="manifest" href="/site.webmanifest" />`,
    `<meta name="theme-color" content="#F4F4F0" media="(prefers-color-scheme: light)" />`,
    `<meta name="theme-color" content="#111210" media="(prefers-color-scheme: dark)" />`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<link rel="alternate" hreflang="pt-BR" href="${escapeHtml(ptUrl)}" />`,
    `<link rel="alternate" hreflang="en" href="${escapeHtml(enUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(ptUrl)}" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:title" content="${escapeHtml(options.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(options.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:locale" content="${dict.ogLocale}" />`,
    `<meta property="og:locale:alternate" content="${dict.ogLocaleAlternate}" />`,
    articleTimeTag,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(options.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(options.description)}" />`,
    preloadImageTag,
    `<script>${ANTI_FOUC_SCRIPT}</script>`,
    `<link rel="preconnect" href="https://fonts.googleapis.com" />`,
    `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />`,
    `<link rel="preload" as="style" href="${GOOGLE_FONTS_URL}" />`,
    `<link rel="stylesheet" href="${GOOGLE_FONTS_URL}" media="print" onload="this.media='all'" />`,
    `<noscript><link rel="stylesheet" href="${GOOGLE_FONTS_URL}" /></noscript>`,
    `<link href="/src/style.css" rel="stylesheet" />`,
    `</head>`,
  ]
    .filter(Boolean)
    .join("\n");
}

function renderThemeOption(
  theme: ThemeDefinition,
  activeLabel: string,
): string {
  const isDefault = theme.slug === "default";
  return [
    `<li>`,
    `<button type="button" class="pt-theme-option" data-theme-option="${theme.slug}" aria-pressed="${isDefault ? "true" : "false"}"${isDefault ? ' aria-current="true"' : ""}>`,
    `<span class="pt-theme-option-left">`,
    `<span class="pt-theme-swatches" aria-hidden="true">`,
    `<span class="pt-theme-swatch" style="background:${theme.swatches.bg}"></span>`,
    `<span class="pt-theme-swatch" style="background:${theme.swatches.ink}"></span>`,
    `<span class="pt-theme-swatch" style="background:${theme.swatches.accent}"></span>`,
    `</span>`,
    `<span class="pt-theme-option-name">${escapeHtml(theme.name)}</span>`,
    `</span>`,
    `<span class="sr-only" data-theme-active-note>${isDefault ? ` (${escapeHtml(activeLabel)})` : ""}</span>`,
    CHECK_SVG,
    `</button>`,
    `</li>`,
  ].join("");
}

function renderThemeGroups(locale: Locale): string {
  const dict = getDictionary(locale);
  const lightOptions = LIGHT_THEMES.map((t) =>
    renderThemeOption(t, dict.themePicker.activeLabel),
  ).join("");
  const darkOptions = DARK_THEMES.map((t) =>
    renderThemeOption(t, dict.themePicker.activeLabel),
  ).join("");

  return [
    `<div class="pt-theme-group" role="group" aria-labelledby="theme-group-light">`,
    `<span id="theme-group-light" class="pt-theme-group-title">${escapeHtml(dict.themePicker.lightGroup)}</span>`,
    `<ul class="pt-theme-list">${lightOptions}</ul>`,
    `</div>`,
    `<div class="pt-theme-group" role="group" aria-labelledby="theme-group-dark">`,
    `<span id="theme-group-dark" class="pt-theme-group-title">${escapeHtml(dict.themePicker.darkGroup)}</span>`,
    `<ul class="pt-theme-list">${darkOptions}</ul>`,
    `</div>`,
  ].join("");
}

function renderMobileThemeGroups(locale: Locale): string {
  const dict = getDictionary(locale);
  const lightOptions = LIGHT_THEMES.map((t) =>
    renderThemeOption(t, dict.themePicker.activeLabel),
  ).join("");
  const darkOptions = DARK_THEMES.map((t) =>
    renderThemeOption(t, dict.themePicker.activeLabel),
  ).join("");

  return [
    `<div class="pt-theme-group" role="group" aria-labelledby="mobile-theme-group-light">`,
    `<span id="mobile-theme-group-light" class="pt-theme-group-title">${escapeHtml(dict.themePicker.lightGroup)}</span>`,
    `<ul class="pt-theme-list">${lightOptions}</ul>`,
    `</div>`,
    `<div class="pt-theme-group" role="group" aria-labelledby="mobile-theme-group-dark">`,
    `<span id="mobile-theme-group-dark" class="pt-theme-group-title">${escapeHtml(dict.themePicker.darkGroup)}</span>`,
    `<ul class="pt-theme-list">${darkOptions}</ul>`,
    `</div>`,
  ].join("");
}

export interface HeaderOptions {
  readonly locale: Locale;
  readonly site: SiteContent;
  readonly currentSection: "home" | "projects" | "blog" | "404";
  readonly ptHref: string;
  readonly enHref: string;
  readonly isNotFound?: boolean;
}

export function renderSiteHeader(options: HeaderOptions): string {
  const { locale, site, currentSection, ptHref, enHref, isNotFound } = options;
  const dict = getDictionary(locale);
  const homeHref = locale === "pt" ? "/" : "/en/";
  const projectsHref = locale === "pt" ? "/projetos.html" : "/en/projects.html";
  const blogHref = locale === "pt" ? "/blog.html" : "/en/blog.html";
  const aboutHref = `${homeHref}#sobre`;

  const ptCurrent = locale === "pt" ? ' aria-current="page"' : "";
  const enCurrent = locale === "en" ? ' aria-current="page"' : "";
  const projCurrent =
    currentSection === "projects" ? ' aria-current="page"' : "";
  const blogCurrent = currentSection === "blog" ? ' aria-current="page"' : "";

  const i18nAttr = (key: string) =>
    isNotFound ? ` data-i18n-404="${key}"` : "";

  return [
    `<header class="pt-header">`,
    `<a class="pt-brand" href="${homeHref}" data-nav-home>`,
    `<span>${escapeHtml(site.name)}</span>`,
    `<span class="pt-brand-handle">${escapeHtml(site.handle)}</span>`,
    `</a>`,
    `<nav class="pt-nav" aria-label="${escapeHtml(dict.nav.ariaLabel)}"${i18nAttr("navAria")}>`,
    `<a class="pt-nav-link pt-nav-item" href="${projectsHref}" data-nav-projects${projCurrent}${i18nAttr("navProjects")}>${escapeHtml(dict.nav.projects)}</a>`,
    `<a class="pt-nav-link pt-nav-item" href="${blogHref}" data-nav-blog${blogCurrent}${i18nAttr("navBlog")}>${escapeHtml(dict.nav.blog)}</a>`,
    `<a class="pt-nav-link pt-nav-item" href="${aboutHref}" data-nav-about${i18nAttr("navAbout")}>${escapeHtml(dict.nav.about)}</a>`,
    `<a class="pt-nav-link pt-nav-item pt-nav-ext" href="${escapeHtml(site.social.github)}" target="_blank" rel="noopener noreferrer">`,
    `<span>${escapeHtml(dict.nav.github)}</span>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11L11 5M6 5h5v5" /></svg>`,
    `</a>`,
    `<div class="pt-controls">`,
    `<div class="pt-lang-switch" role="group" aria-label="${escapeHtml(dict.langSwitch.groupLabel)}"${i18nAttr("langGroup")}>`,
    `<a class="pt-lang-btn" href="${escapeHtml(ptHref)}" hreflang="pt-BR" lang="pt-BR" aria-label="${escapeHtml(dict.langSwitch.ptLabel)}" data-lang-link="pt"${ptCurrent}>PT</a>`,
    `<a class="pt-lang-btn" href="${escapeHtml(enHref)}" hreflang="en" lang="en" aria-label="${escapeHtml(dict.langSwitch.enLabel)}" data-lang-link="en"${enCurrent}>EN</a>`,
    `</div>`,
    `<div class="pt-theme-picker" data-theme-picker>`,
    `<button class="pt-theme-btn" type="button" data-theme-trigger aria-haspopup="true" aria-expanded="false" aria-controls="theme-popover" aria-label="${escapeHtml(dict.themePicker.buttonAria)}"${i18nAttr("themeBtnAria")}>`,
    SUN_SVG,
    MOON_SVG,
    `<span class="pt-theme-active-swatch" data-theme-swatch aria-hidden="true"></span>`,
    `<span class="pt-theme-label"${i18nAttr("themeBtnLabel")}>${escapeHtml(dict.themePicker.buttonLabel)}</span>`,
    CHEVRON_SVG,
    `</button>`,
    `<div id="theme-popover" class="pt-theme-popover" data-theme-popover role="dialog" aria-label="${escapeHtml(dict.themePicker.dialogLabel)}" data-active-word="${escapeHtml(dict.themePicker.activeLabel)}" hidden>`,
    renderThemeGroups(locale),
    `</div>`,
    `</div>`,
    `<button class="pt-menu-btn" type="button" data-mobile-menu-btn aria-expanded="false" aria-controls="mobile-drawer" aria-label="${escapeHtml(dict.nav.openMenu)}" data-label-open="${escapeHtml(dict.nav.openMenu)}" data-label-close="${escapeHtml(dict.nav.closeMenu)}">`,
    MENU_OPEN_SVG,
    MENU_CLOSE_SVG,
    `</button>`,
    `</div>`,
    `</nav>`,
    `</header>`,
    `<div id="mobile-drawer" class="pt-mobile-drawer" data-mobile-drawer hidden>`,
    `<nav aria-label="${escapeHtml(dict.nav.mobileMenuLabel)}">`,
    `<ul class="pt-mobile-nav-list">`,
    `<li><a class="pt-mobile-nav-link" href="${projectsHref}" data-nav-projects${projCurrent}${i18nAttr("navProjects")}>${escapeHtml(dict.nav.projects)}</a></li>`,
    `<li><a class="pt-mobile-nav-link" href="${blogHref}" data-nav-blog${blogCurrent}${i18nAttr("navBlog")}>${escapeHtml(dict.nav.blog)}</a></li>`,
    `<li><a class="pt-mobile-nav-link" href="${aboutHref}" data-nav-about${i18nAttr("navAbout")}>${escapeHtml(dict.nav.about)}</a></li>`,
    `<li><a class="pt-mobile-nav-link" href="${escapeHtml(site.social.github)}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.nav.github)} ↗</a></li>`,
    `</ul>`,
    `</nav>`,
    `<div class="pt-mobile-section" data-mobile-themes>`,
    renderMobileThemeGroups(locale),
    `</div>`,
    `</div>`,
  ].join("");
}

export function renderSiteFooter(
  locale: Locale,
  site: SiteContent,
  isNotFound = false,
): string {
  const dict = getDictionary(locale);
  const blogHref = locale === "pt" ? "/blog.html" : "/en/blog.html";
  const i18nAttr = (key: string) =>
    isNotFound ? ` data-i18n-404="${key}"` : "";

  return [
    `<footer class="pt-footer" data-reveal="line">`,
    `<div class="pt-footer-copy">`,
    `<p class="pt-footer-note"${i18nAttr("footerNote")}>${escapeHtml(dict.footer.note)}</p>`,
    `<p class="pt-footer-legal">${escapeHtml(dict.footer.legal)}</p>`,
    `</div>`,
    `<nav class="pt-footer-links" aria-label="${escapeHtml(dict.footer.navAria)}">`,
    `<a class="pt-footer-link" href="mailto:${escapeHtml(site.social.email)}"${i18nAttr("footerEmail")}>${escapeHtml(dict.footer.email)}</a>`,
    `<a class="pt-footer-link" href="${escapeHtml(site.social.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>`,
    `<a class="pt-footer-link" href="${escapeHtml(site.social.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`,
    `<a class="pt-footer-link" href="${escapeHtml(site.social.codepen)}" target="_blank" rel="noopener noreferrer">CodePen</a>`,
    `<a class="pt-footer-link" href="${blogHref}" data-nav-blog>${escapeHtml(dict.footer.blog)}</a>`,
    `</nav>`,
    `</footer>`,
  ].join("");
}

export function renderButton(
  href: string,
  label: string,
  variant: "primary" | "secondary" | "ghost" = "primary",
  extraAttrs = "",
): string {
  const attrStr = extraAttrs ? ` ${extraAttrs}` : "";
  return `<a class="pt-btn" data-variant="${variant}" href="${escapeHtml(href)}"${attrStr}><span>${escapeHtml(label)}</span>${ARROW_RIGHT_SVG}</a>`;
}

export function renderTag(
  label: string,
  tone: "neutral" | "accent" = "neutral",
  extraAttrs = "",
): string {
  const attrStr = extraAttrs ? ` ${extraAttrs}` : "";
  return `<span class="pt-tag" data-tone="${tone}"${attrStr}>${escapeHtml(label)}</span>`;
}

export function renderSectionHeader(
  index: string,
  title: string,
  actionHref: string,
  actionLabel: string,
  extra?: {
    readonly indexAttr?: string;
    readonly titleAttr?: string;
    readonly actionAttr?: string;
    readonly actionHrefAttr?: string;
  },
): string {
  const indexAttr = extra?.indexAttr ? ` ${extra.indexAttr}` : "";
  const titleAttr = extra?.titleAttr ? ` ${extra.titleAttr}` : "";
  const actionAttr = extra?.actionAttr ? ` ${extra.actionAttr}` : "";
  const actionHrefAttr = extra?.actionHrefAttr
    ? ` ${extra.actionHrefAttr}`
    : "";

  return [
    `<header class="pt-sec-head" data-reveal="line">`,
    `<div class="pt-sec-meta">`,
    `<span class="pt-sec-index"${indexAttr}>${escapeHtml(index)}</span>`,
    `<h2 class="pt-sec-title"${titleAttr}>${escapeHtml(title)}</h2>`,
    `</div>`,
    `<a class="pt-sec-action" href="${escapeHtml(actionHref)}"${actionHrefAttr}>`,
    `<span${actionAttr}>${escapeHtml(actionLabel)}</span>`,
    `<svg class="pt-sec-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>`,
    `</a>`,
    `</header>`,
  ].join("");
}

export function renderProjectCard(
  project: ProjectEntry,
  locale: Locale,
): string {
  const baseHref = locale === "pt" ? "/projetos.html" : "/en/projects.html";
  const href = `${baseHref}#${project.slug}`;
  const tagsHtml = project.tags
    .map((tag) => renderTag(tag, "neutral"))
    .join("");

  return [
    `<a class="pt-project-card" href="${escapeHtml(href)}" data-reveal="up" data-spotlight>`,
    `<div class="pt-project-head">`,
    `<div class="pt-project-origin">`,
    `<span class="pt-project-client">${escapeHtml(project.client)}</span>`,
    `<span class="pt-project-dot" aria-hidden="true">·</span>`,
    `<span class="pt-project-period">${escapeHtml(project.period)}</span>`,
    `</div>`,
    `<div class="pt-project-head-right">`,
    `<span class="pt-project-role">${escapeHtml(project.role)}</span>`,
    ARROW_UP_RIGHT_SVG,
    `</div>`,
    `</div>`,
    `<div class="pt-project-body">`,
    `<h3 class="pt-project-title">${escapeHtml(project.title)}</h3>`,
    `<p class="pt-project-summary">${escapeHtml(project.summary)}</p>`,
    `<p class="pt-project-highlight">${escapeHtml(project.highlight)}</p>`,
    `<div class="pt-project-tags">${tagsHtml}</div>`,
    `</div>`,
    `</a>`,
  ].join("");
}

export function renderArticleCard(
  post: BlogEntry,
  locale: Locale,
  featuredOverride?: boolean,
): string {
  const dict = getDictionary(locale);
  const href =
    locale === "pt" ? `/blog/${post.slug}/` : `/en/blog/${post.slug}/`;
  const isFeatured = featuredOverride ?? post.featured;
  const formattedDate = formatShortDate(post.date, locale);

  return [
    `<a class="pt-article-card" data-featured="${isFeatured ? "true" : "false"}" data-category="${escapeHtml(post.category)}" href="${escapeHtml(href)}" data-reveal="up" data-spotlight>`,
    `<div class="pt-article-top">`,
    `<div class="pt-article-meta">`,
    `<span class="pt-article-cat">${escapeHtml(post.category)}</span>`,
    `<span class="pt-article-date">${escapeHtml(formattedDate)} · ${post.readTime} min</span>`,
    `</div>`,
    `<h3 class="pt-article-title">${escapeHtml(post.title)}</h3>`,
    `<p class="pt-article-excerpt">${escapeHtml(post.excerpt)}</p>`,
    `</div>`,
    `<div class="pt-article-foot">`,
    `<span>${escapeHtml(dict.blogPage.readArticle)}</span>`,
    `<svg class="pt-article-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>`,
    `</div>`,
    `</a>`,
  ].join("");
}

export function renderRouteCard(
  href: string,
  pathLabel: string,
  title: string,
  description: string,
  key?: string,
): string {
  const keyAttr = (suffix: string) =>
    key ? ` data-i18n-404="route-${key}-${suffix}"` : "";
  const linkAttr = key ? ` data-route-card="${key}"` : "";

  return [
    `<a class="pt-route-card" href="${escapeHtml(href)}"${linkAttr} data-reveal="up" data-spotlight>`,
    `<div class="pt-route-top">`,
    `<span class="pt-route-path"${keyAttr("path")}>${escapeHtml(pathLabel)}</span>`,
    `<svg class="pt-route-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11L11 5M6 5h5v5" /></svg>`,
    `</div>`,
    `<h3 class="pt-route-title"${keyAttr("title")}>${escapeHtml(title)}</h3>`,
    `<p class="pt-route-desc"${keyAttr("desc")}>${escapeHtml(description)}</p>`,
    `</a>`,
  ].join("");
}
