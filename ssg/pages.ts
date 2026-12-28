import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  formatMonthYear,
  formatShortDate,
  getDictionary,
  type Locale,
} from "../src/i18n/index.ts";
import {
  renderArticleCard,
  renderButton,
  renderDocumentHead,
  renderProjectCard,
  renderRouteCard,
  renderSectionHeader,
  renderSiteFooter,
  renderSiteHeader,
  renderTag,
} from "./components.ts";
import { escapeHtml } from "./markdown.ts";
import type {
  BlogEntry,
  GeneratedPage,
  PortfolioData,
  PortfolioLocaleData,
} from "./types.ts";

function resolvePortraitSources(portraitPath: string): {
  readonly avif: string | null;
  readonly webp: string | null;
  readonly fallback: string;
} {
  if (!portraitPath.startsWith("/") || !/\.(jpe?g|png)$/i.test(portraitPath)) {
    return { avif: null, webp: null, fallback: portraitPath };
  }

  const basePath = portraitPath.replace(/\.(jpe?g|png)$/i, "");
  const publicDir = join(process.cwd(), "public");
  const avifPath = `${basePath}.avif`;
  const webpPath = `${basePath}.webp`;

  return {
    avif: existsSync(join(publicDir, avifPath.slice(1))) ? avifPath : null,
    webp: existsSync(join(publicDir, webpPath.slice(1))) ? webpPath : null,
    fallback: portraitPath,
  };
}

function renderSkipLink(locale: Locale, isNotFound = false): string {
  const dict = getDictionary(locale);
  const attr = isNotFound ? ` data-i18n-404="skipLink"` : "";
  return `<a href="#conteudo-principal" class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[var(--color-ink)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--color-surface)] focus:shadow-lg"${attr}>${escapeHtml(dict.skipLink)}</a>`;
}

function renderShellPage(params: {
  readonly locale: Locale;
  readonly head: string;
  readonly header: string;
  readonly main: string;
  readonly footer: string;
  readonly pageType?: string;
  readonly progressBar?: string;
  readonly isNotFound?: boolean;
}): string {
  const dict = getDictionary(params.locale);
  const dataPage = params.pageType ? ` data-page="${params.pageType}"` : "";
  const globalScrollProgress =
    params.pageType !== "article"
      ? `<div aria-hidden="true" class="pt-scroll-progress" data-scroll-progress><span class="pt-scroll-progress-bar" data-scroll-progress-bar></span></div>`
      : "";
  const backToTopButton = `<button type="button" class="pt-back-to-top" data-back-to-top aria-label="${escapeHtml(dict.footer.backToTop)}" hidden><svg class="pt-back-to-top-ring" viewBox="0 0 44 44" aria-hidden="true"><circle class="pt-back-to-top-track" cx="22" cy="22" r="20" /><circle class="pt-back-to-top-progress" data-back-to-top-progress cx="22" cy="22" r="20" /></svg><svg class="pt-back-to-top-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" /></svg></button>`;

  return [
    `<!doctype html>`,
    `<html lang="${dict.htmlLang}">`,
    params.head,
    `<body class="min-h-screen antialiased"${dataPage}>`,
    globalScrollProgress,
    renderSkipLink(params.locale, params.isNotFound),
    `<div class="page-shell">`,
    params.header,
    params.progressBar ?? "",
    `<main id="conteudo-principal" tabindex="-1">`,
    params.main,
    `</main>`,
    params.footer,
    `</div>`,
    backToTopButton,
    `<script type="module" src="/src/main.ts"></script>`,
    `</body>`,
    `</html>`,
  ]
    .filter(Boolean)
    .join("\n");
}

function buildHomePage(data: PortfolioLocaleData): GeneratedPage {
  const { locale, site, projects, posts } = data;
  const dict = getDictionary(locale);
  const ptPath = "/";
  const enPath = "/en/";
  const canonicalPath = locale === "pt" ? ptPath : enPath;
  const outputPath = locale === "pt" ? "index.html" : "en/index.html";
  const projectsHref = locale === "pt" ? "/projetos.html" : "/en/projects.html";
  const blogHref = locale === "pt" ? "/blog.html" : "/en/blog.html";

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
  const featuredPosts = posts.slice(0, 3);
  const portraitSources = resolvePortraitSources(site.portrait);
  const preloadImage = portraitSources.avif
    ? { href: portraitSources.avif, type: "image/avif" }
    : portraitSources.webp
      ? { href: portraitSources.webp, type: "image/webp" }
      : { href: portraitSources.fallback };

  const specsHtml = site.specs
    .map((spec) =>
      [
        `<div class="spec-item" data-reveal="up">`,
        `<span class="block font-mono text-xs tracking-[0.08em] text-[var(--color-ink-muted)] uppercase">${escapeHtml(spec.label)}</span>`,
        `<span class="mt-1.5 block text-sm font-medium text-[var(--color-ink)]">${escapeHtml(spec.value)}</span>`,
        `</div>`,
      ].join(""),
    )
    .join("");

  const projectsHtml = featuredProjects
    .map((project) => renderProjectCard(project, locale))
    .join("");

  const postsHtml = featuredPosts
    .map((post, idx) =>
      renderArticleCard(post, locale, post.featured || idx === 0),
    )
    .join("");

  const main = [
    `<section id="sobre" aria-labelledby="hero-title" class="pt-12 pb-10 md:pt-20 md:pb-16">`,
    `<div class="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center md:mb-9">`,
    `<span class="font-mono text-xs tracking-[0.08em] text-[var(--color-accent)] uppercase">${escapeHtml(dict.home.heroEyebrow)}</span>`,
    `<span class="inline-flex items-center gap-2 rounded-[var(--radius-full)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 font-mono text-xs text-[var(--color-ink-muted)] md:px-3.5">`,
    `<span aria-hidden="true" class="pt-status-dot inline-block h-[7px] w-[7px] rounded-[var(--radius-full)] bg-[var(--color-accent)]"></span>`,
    escapeHtml(site.locationBadge),
    `</span>`,
    `</div>`,
    `<div class="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_320px] md:gap-14">`,
    `<div>`,
    `<h1 id="hero-title" class="font-sans text-[36px] leading-[1.15] font-semibold tracking-[-0.025em] text-[var(--color-ink)] md:text-[52px] md:leading-[1.12] md:tracking-[-0.03em]">${escapeHtml(site.name)}</h1>`,
    `<p class="mt-3.5 text-balance font-sans text-[22px] leading-[1.32] font-medium tracking-[-0.015em] text-[var(--color-ink)] md:text-[28px] md:leading-[1.3] md:tracking-[-0.02em]">`,
    escapeHtml(site.heroLeadPrefix),
    `<em class="font-display font-normal italic text-[var(--color-accent)]">${escapeHtml(site.heroLeadEmphasis)}</em>`,
    escapeHtml(site.heroLeadSuffix),
    `</p>`,
    `<p class="mt-4.5 text-sm leading-[1.6] text-[var(--color-ink-muted)] md:mt-5 md:text-base">${escapeHtml(site.heroBio)}</p>`,
    `<div class="mt-7 flex flex-wrap items-center gap-3 md:mt-8">`,
    renderButton("#projetos", dict.home.ctaProjects, "primary"),
    renderButton("#blog", dict.home.ctaArticles, "secondary"),
    `<nav aria-label="${escapeHtml(dict.home.socialAria)}" class="flex w-full flex-wrap items-center gap-4 pt-1 md:ml-2 md:w-auto md:gap-3 md:border-l md:border-[var(--color-border)] md:pt-0 md:pl-4">`,
    `<a class="social-link" href="${escapeHtml(site.social.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>`,
    `<a class="social-link" href="${escapeHtml(site.social.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`,
    `<a class="social-link" href="${escapeHtml(site.social.codepen)}" target="_blank" rel="noopener noreferrer">CodePen</a>`,
    `<a class="social-link" href="mailto:${escapeHtml(site.social.email)}">${escapeHtml(dict.home.emailLabel)}</a>`,
    `</nav>`,
    `</div>`,
    `</div>`,
    `<figure class="pt-portrait-frame rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-3" data-spotlight>`,
    `<div class="aspect-square w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-muted)]">`,
    [
      `<picture>`,
      portraitSources.avif
        ? `<source srcset="${escapeHtml(portraitSources.avif)}" type="image/avif" />`
        : "",
      portraitSources.webp
        ? `<source srcset="${escapeHtml(portraitSources.webp)}" type="image/webp" />`
        : "",
      `<img src="${escapeHtml(portraitSources.fallback)}" alt="${escapeHtml(dict.home.portraitAlt)}" width="533" height="800" fetchpriority="high" class="pt-portrait-img block h-full w-full origin-[50%_24%] object-cover object-[50%_14%]" data-scroll-parallax="14" />`,
      `</picture>`,
    ]
      .filter(Boolean)
      .join(""),
    `</div>`,
    `<figcaption class="flex items-center justify-between gap-2 px-0.5 pt-2.5 font-mono text-xs tracking-[0.04em] text-[var(--color-ink-muted)]">`,
    `<span>${escapeHtml(dict.home.portraitCaptionName)}</span>`,
    `<span class="text-[var(--color-accent)]">${escapeHtml(dict.home.portraitCaptionLocation)}</span>`,
    `</figcaption>`,
    `</figure>`,
    `</div>`,
    `<div class="mt-8 grid grid-cols-1 border-y border-[var(--color-border)] md:mt-16 md:grid-cols-3 md:py-6" data-reveal-stagger="70">${specsHtml}</div>`,
    `<p class="mt-4 font-mono text-xs leading-[1.6] text-[var(--color-ink-muted)]" data-reveal="fade">${escapeHtml(dict.home.corporateClientsLabel)}: ${escapeHtml(site.corporateClients)}</p>`,
    `</section>`,
    `<section id="projetos" aria-label="${escapeHtml(dict.home.projectsTitle)}" class="py-6 pb-14 md:py-10 md:pb-20">`,
    renderSectionHeader(
      dict.home.projectsIndex,
      dict.home.projectsTitle,
      projectsHref,
      dict.home.projectsAction,
    ),
    `<div class="mt-6 grid grid-cols-1 gap-5 md:mt-8 md:grid-cols-2 md:gap-7" data-reveal-stagger="80">${projectsHtml}</div>`,
    `</section>`,
    `<section id="blog" aria-label="${escapeHtml(dict.home.blogTitle)}" class="pt-2 pb-14 md:pt-4 md:pb-[88px]">`,
    renderSectionHeader(
      dict.home.blogIndex,
      dict.home.blogTitle,
      blogHref,
      dict.home.blogAction,
    ),
    `<p class="mt-3 max-w-[680px] text-sm leading-[1.6] text-[var(--color-ink-muted)] md:text-base" data-reveal="up">${escapeHtml(dict.home.blogIntro)}</p>`,
    `<div class="mt-6 grid grid-cols-1 gap-4 md:mt-8 md:grid-cols-3 md:gap-6" data-reveal-stagger="80">${postsHtml}</div>`,
    `</section>`,
  ].join("\n");

  const html = renderShellPage({
    locale,
    head: renderDocumentHead({
      locale,
      title: site.title,
      description: site.description,
      canonicalPath,
      ptPath,
      enPath,
      preloadImage,
    }),
    header: renderSiteHeader({
      locale,
      site,
      currentSection: "home",
      ptHref: ptPath,
      enHref: enPath,
    }),
    main,
    footer: renderSiteFooter(locale, site),
    pageType: "home",
  });

  return {
    outputPath,
    urlPath: canonicalPath,
    html,
    sitemap:
      locale === "pt"
        ? {
            loc: canonicalPath,
            ptPath,
            enPath,
          }
        : undefined,
  };
}

function buildProjectsPage(data: PortfolioLocaleData): GeneratedPage {
  const { locale, site, projects } = data;
  const dict = getDictionary(locale);
  const ptPath = "/projetos.html";
  const enPath = "/en/projects.html";
  const canonicalPath = locale === "pt" ? ptPath : enPath;
  const outputPath = locale === "pt" ? "projetos.html" : "en/projects.html";
  const homeHref = locale === "pt" ? "/" : "/en/";

  const casesHtml = projects
    .map((project) => {
      const tagsHtml = project.tags
        .map((tag) => renderTag(tag, "neutral"))
        .join("");

      return [
        `<article id="${escapeHtml(project.slug)}" class="pt-case-card scroll-mt-6 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]" data-reveal="up" data-spotlight>`,
        `<div class="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] bg-[var(--color-surface-muted)] px-5 py-3.5 md:px-7">`,
        `<div class="flex flex-wrap items-center gap-2 font-mono text-xs">`,
        `<span class="font-medium tracking-[0.04em] text-[var(--color-ink)] uppercase">${escapeHtml(project.client)}</span>`,
        `<span aria-hidden="true" class="text-[var(--color-ink-muted)] opacity-60">·</span>`,
        `<span class="text-[var(--color-ink-muted)]">${escapeHtml(project.period)}</span>`,
        `</div>`,
        `<div class="flex items-center gap-2">`,
        project.featured
          ? renderTag(dict.projectsPage.featuredBadge, "accent")
          : "",
        `<span class="pt-project-role">${escapeHtml(project.role)}</span>`,
        `</div>`,
        `</div>`,
        `<div class="p-6 md:p-8">`,
        `<h2 class="font-sans text-[22px] leading-[1.3] font-semibold tracking-[-0.02em] text-[var(--color-ink)] md:text-[26px]">${escapeHtml(project.title)}</h2>`,
        `<p class="mt-3 max-w-[760px] text-base leading-[1.6] text-[var(--color-ink-muted)]">${escapeHtml(project.summary)}</p>`,
        `<p class="mt-4 border-l-2 border-[var(--color-accent)] py-0.5 pl-3.5 text-sm leading-[1.55] text-[var(--color-ink)]">${escapeHtml(project.highlight)}</p>`,
        `<div class="prose mt-6 max-w-[760px]" aria-label="${escapeHtml(dict.projectsPage.caseDetailsLabel)}">${project.bodyHtml}</div>`,
        `<div class="mt-6 flex flex-wrap gap-2 border-t border-[var(--color-border)] pt-5">${tagsHtml}</div>`,
        `</div>`,
        `</article>`,
      ]
        .filter(Boolean)
        .join("");
    })
    .join("\n");

  const educationHtml = dict.projectsPage.educationItems
    .map((item) =>
      [
        `<div class="pt-edu-card rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6" data-reveal="up" data-spotlight>`,
        `<span class="font-mono text-xs tracking-[0.06em] text-[var(--color-accent)] uppercase">${escapeHtml(item.period)} · ${escapeHtml(item.institution)}</span>`,
        `<h3 class="mt-2 font-sans text-lg font-semibold tracking-[-0.015em] text-[var(--color-ink)]">${escapeHtml(item.title)}</h3>`,
        `</div>`,
      ].join(""),
    )
    .join("");

  const main = [
    `<header class="border-b border-[var(--color-border)] pt-10 pb-10 md:pt-14 md:pb-12">`,
    `<div class="mb-6 flex items-center justify-between gap-4">`,
    `<a class="back-link" href="${homeHref}">`,
    `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4" /></svg>`,
    `<span>${escapeHtml(dict.projectsPage.backHome)}</span>`,
    `</a>`,
    `<span class="font-mono text-xs tracking-[0.08em] text-[var(--color-accent)] uppercase">${escapeHtml(dict.projectsPage.eyebrow)}</span>`,
    `</div>`,
    `<h1 class="max-w-[780px] font-sans text-[32px] leading-[1.15] font-semibold tracking-[-0.03em] text-[var(--color-ink)] md:text-[44px]">${escapeHtml(dict.projectsPage.heading)}</h1>`,
    `<p class="mt-4 max-w-[680px] text-base leading-[1.6] text-[var(--color-ink-muted)] md:text-lg">${escapeHtml(dict.projectsPage.lead)}</p>`,
    `</header>`,
    `<section class="flex flex-col gap-6 py-10 md:gap-8 md:py-14" aria-label="${escapeHtml(dict.projectsPage.heading)}">${casesHtml}</section>`,
    `<section class="pt-4 pb-16 md:pb-20" aria-label="${escapeHtml(dict.projectsPage.educationTitle)}">`,
    renderSectionHeader(
      dict.projectsPage.educationIndex,
      dict.projectsPage.educationTitle,
      homeHref,
      dict.projectsPage.backHome,
    ),
    `<div class="mt-6 grid grid-cols-1 gap-5 md:mt-8 md:grid-cols-2 lg:grid-cols-3" data-reveal-stagger="80">${educationHtml}</div>`,
    `<p class="mt-8 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-5 py-4 font-mono text-xs leading-[1.6] text-[var(--color-ink-muted)]" data-reveal="fade">`,
    `${escapeHtml(dict.projectsPage.clientsHeading)}: <span class="text-[var(--color-ink)]">${escapeHtml(site.corporateClients)}</span>`,
    `</p>`,
    `</section>`,
  ].join("\n");

  const html = renderShellPage({
    locale,
    head: renderDocumentHead({
      locale,
      title: dict.projectsPage.title,
      description: dict.projectsPage.description,
      canonicalPath,
      ptPath,
      enPath,
    }),
    header: renderSiteHeader({
      locale,
      site,
      currentSection: "projects",
      ptHref: ptPath,
      enHref: enPath,
    }),
    main,
    footer: renderSiteFooter(locale, site),
    pageType: "projects",
  });

  return {
    outputPath,
    urlPath: canonicalPath,
    html,
    sitemap:
      locale === "pt"
        ? {
            loc: canonicalPath,
            ptPath,
            enPath,
          }
        : undefined,
  };
}

function buildBlogIndexPage(data: PortfolioLocaleData): GeneratedPage {
  const { locale, site, posts } = data;
  const dict = getDictionary(locale);
  const ptPath = "/blog.html";
  const enPath = "/en/blog.html";
  const canonicalPath = locale === "pt" ? ptPath : enPath;
  const outputPath = locale === "pt" ? "blog.html" : "en/blog.html";

  const categories = Array.from(new Set(posts.map((p) => p.category)));
  const countLabel =
    posts.length === 1
      ? dict.blogPage.articleCountSingular
      : dict.blogPage.articleCountPlural;

  const filtersHtml =
    categories.length > 1
      ? [
          `<div class="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="${escapeHtml(dict.blogPage.filterAria)}">`,
          `<button type="button" class="pt-filter-btn" data-blog-filter="__all__" aria-pressed="true">${escapeHtml(dict.blogPage.allCategories)}</button>`,
          ...categories.map(
            (cat) =>
              `<button type="button" class="pt-filter-btn" data-blog-filter="${escapeHtml(cat)}" aria-pressed="false">${escapeHtml(cat)}</button>`,
          ),
          `</div>`,
        ].join("")
      : "";

  const postsHtml = posts
    .map((post) => renderArticleCard(post, locale))
    .join("");

  const main = [
    `<header class="border-b border-[var(--color-border)] pt-10 pb-10 md:pt-14 md:pb-12">`,
    `<div class="mb-5 flex flex-wrap items-center justify-between gap-3">`,
    `<span class="font-mono text-xs tracking-[0.08em] text-[var(--color-accent)] uppercase">${escapeHtml(dict.blogPage.eyebrow)}</span>`,
    `<span class="font-mono text-xs text-[var(--color-ink-muted)]">${posts.length} ${escapeHtml(countLabel)}</span>`,
    `</div>`,
    `<h1 class="font-display text-[36px] leading-[1.14] font-medium tracking-[-0.02em] text-[var(--color-ink)] md:text-[50px]">${escapeHtml(dict.blogPage.heading)}</h1>`,
    `<p class="mt-4 max-w-[680px] text-base leading-[1.6] text-[var(--color-ink-muted)] md:text-lg">${escapeHtml(dict.blogPage.lead)}</p>`,
    filtersHtml,
    `</header>`,
    `<section class="py-10 pb-16 md:py-14 md:pb-24" aria-label="${escapeHtml(dict.blogPage.heading)}">`,
    `<div class="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3" data-blog-grid data-reveal-stagger="75">${postsHtml}</div>`,
    `</section>`,
  ].join("\n");

  const html = renderShellPage({
    locale,
    head: renderDocumentHead({
      locale,
      title: dict.blogPage.title,
      description: dict.blogPage.description,
      canonicalPath,
      ptPath,
      enPath,
    }),
    header: renderSiteHeader({
      locale,
      site,
      currentSection: "blog",
      ptHref: ptPath,
      enHref: enPath,
    }),
    main,
    footer: renderSiteFooter(locale, site),
    pageType: "blog",
  });

  return {
    outputPath,
    urlPath: canonicalPath,
    html,
    sitemap:
      locale === "pt"
        ? {
            loc: canonicalPath,
            ptPath,
            enPath,
          }
        : undefined,
  };
}

function buildBlogArticlePage(
  data: PortfolioLocaleData,
  post: BlogEntry,
  index: number,
  allData: PortfolioData,
): GeneratedPage {
  const { locale, site, posts } = data;
  const dict = getDictionary(locale);
  const blogHref = locale === "pt" ? "/blog.html" : "/en/blog.html";
  const outputPath =
    locale === "pt"
      ? `blog/${post.slug}/index.html`
      : `en/blog/${post.slug}/index.html`;
  const canonicalPath =
    locale === "pt" ? `/blog/${post.slug}/` : `/en/blog/${post.slug}/`;

  const hasPt = allData.pt.posts.some((p) => p.slug === post.slug);
  const hasEn = allData.en.posts.some((p) => p.slug === post.slug);
  const ptHref = hasPt ? `/blog/${post.slug}/` : "/";
  const enHref = hasEn ? `/en/blog/${post.slug}/` : "/en/";

  const formattedDate = formatShortDate(post.date, locale);
  const updatedMonthYear = formatMonthYear(post.updatedAt, locale);

  const prevPost = posts[(index + 1) % posts.length];
  const nextPost = posts[(index - 1 + posts.length) % posts.length];
  const relatedPosts = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const tocHtml = post.headings
    .map(
      (h, idx) =>
        `<a class="toc-link" href="#${escapeHtml(h.id)}" data-toc-link data-active="${idx === 0 ? "true" : "false"}">${escapeHtml(h.index)} ${escapeHtml(h.text)}</a>`,
    )
    .join("");

  const tagsHtml = post.tags.map((tag) => renderTag(tag, "neutral")).join("");

  const relatedHtml = relatedPosts
    .map((rel) => renderArticleCard(rel, locale, false))
    .join("");

  const progressBar = `<div role="progressbar" data-reading-progress aria-label="${escapeHtml(dict.article.readingProgressLabel)}" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" class="sticky top-0 z-30 h-[2px] w-full bg-[var(--color-border)]"><div data-reading-progress-fill class="h-full w-full origin-left scale-x-0 bg-[var(--color-accent)] will-change-transform"></div></div>`;

  const metaLine = `${formattedDate} · ${post.readTime} min ${dict.article.readTimeSuffix} · ${dict.article.updatedPrefix} ${updatedMonthYear}`;

  const main = [
    `<header class="border-b border-[var(--color-border)] pt-7 pb-8 md:pt-10 md:pb-12">`,
    `<div class="mb-5 flex items-center justify-between gap-3 md:mb-7">`,
    `<a class="back-link" href="${blogHref}">`,
    `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4" /></svg>`,
    `<span>${escapeHtml(dict.article.backToBlog)}</span>`,
    `</a>`,
    `<span class="font-mono text-xs tracking-[0.06em] whitespace-nowrap text-[var(--color-accent)] uppercase md:tracking-[0.08em]">${escapeHtml(dict.article.eyebrow)}</span>`,
    `</div>`,
    `<div class="mb-4 flex flex-wrap items-center gap-2.5 md:mb-5 md:gap-3.5">`,
    renderTag(post.category, "accent"),
    `<span class="font-mono text-xs text-[var(--color-ink-muted)]">${escapeHtml(metaLine)}</span>`,
    `</div>`,
    `<h1 class="max-w-[880px] text-balance font-display text-[36px] leading-[1.18] font-medium tracking-[-0.02em] text-[var(--color-ink)] md:text-[52px] md:leading-[1.12]">${escapeHtml(post.title)}</h1>`,
    `<p class="mt-4 max-w-[720px] text-pretty text-base leading-[1.6] text-[var(--color-ink-muted)] md:mt-5 md:text-lg">${escapeHtml(post.excerpt)}</p>`,
    `<div class="mt-7 grid grid-cols-1 border-t border-[var(--color-border)] md:mt-10 md:grid-cols-3 md:pt-6" data-reveal-stagger="70">`,
    `<div class="spec-item" data-reveal="up">`,
    `<span class="block font-mono text-xs tracking-[0.08em] text-[var(--color-ink-muted)] uppercase">${escapeHtml(dict.article.authorLabel)}</span>`,
    `<span class="mt-1.5 block text-sm font-medium text-[var(--color-ink)]">${escapeHtml(site.name)} · ${escapeHtml(post.authorRole)}</span>`,
    `</div>`,
    `<div class="spec-item" data-reveal="up">`,
    `<span class="block font-mono text-xs tracking-[0.08em] text-[var(--color-ink-muted)] uppercase">${escapeHtml(dict.article.contextLabel)}</span>`,
    `<span class="mt-1.5 block text-sm font-medium text-[var(--color-ink)]">${escapeHtml(post.context)}</span>`,
    `</div>`,
    `<div class="spec-item" data-reveal="up">`,
    `<span class="block font-mono text-xs tracking-[0.08em] text-[var(--color-ink-muted)] uppercase">${escapeHtml(dict.article.stackLabel)}</span>`,
    `<span class="mt-1.5 block text-sm font-medium text-[var(--color-ink)]">${escapeHtml(post.stackSummary)}</span>`,
    `</div>`,
    `</div>`,
    `</header>`,
    `<div class="grid grid-cols-1 items-start gap-8 py-8 pb-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16 lg:py-14 lg:pb-[72px]">`,
    `<aside aria-label="${escapeHtml(dict.article.tocAria)}" class="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 lg:hidden">`,
    `<span class="mb-1.5 block font-mono text-xs tracking-[0.08em] text-[var(--color-ink-muted)] uppercase">${escapeHtml(dict.article.tocTitle)}</span>`,
    `<nav aria-label="${escapeHtml(dict.article.tocAria)}" class="flex flex-col">${tocHtml}</nav>`,
    `</aside>`,
    `<article class="prose min-w-0" aria-label="${escapeHtml(post.title)}">`,
    post.bodyHtml,
    `<div class="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-6">`,
    `<div class="flex flex-wrap gap-2">${tagsHtml}</div>`,
    `<div class="flex items-center gap-4">`,
    `<button type="button" class="action-link" data-copy-link data-label-default="${escapeHtml(dict.article.copyLink)}" data-label-copied="${escapeHtml(dict.article.linkCopied)}">${escapeHtml(dict.article.copyLink)}</button>`,
    `<span class="sr-only" role="status" aria-live="polite" data-copy-status></span>`,
    `<a class="action-link" href="${escapeHtml(site.social.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`,
    `</div>`,
    `</div>`,
    `<section aria-label="${escapeHtml(dict.article.aboutAuthor)}" class="relative mt-9 flex flex-col gap-2.5 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-7" data-reveal="up" data-spotlight>`,
    `<span class="font-mono text-xs tracking-[0.08em] text-[var(--color-accent)] uppercase">${escapeHtml(dict.article.aboutAuthor)}</span>`,
    `<h3 class="m-0 font-sans text-xl font-semibold tracking-[-0.02em] text-[var(--color-ink)]">${escapeHtml(site.name)}</h3>`,
    `<p class="m-0 text-sm leading-[1.6] text-[var(--color-ink-muted)]">${escapeHtml(site.authorBio)}</p>`,
    `<div class="mt-1 flex flex-wrap items-center gap-4">`,
    `<a class="action-link" href="${escapeHtml(site.social.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>`,
    `<a class="action-link" href="${escapeHtml(site.social.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`,
    `<a class="action-link" href="mailto:${escapeHtml(site.social.email)}">${escapeHtml(dict.home.emailLabel)}</a>`,
    `</div>`,
    `</section>`,
    posts.length > 1
      ? [
          `<nav aria-label="${escapeHtml(dict.article.navArticlesAria)}" class="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">`,
          `<a class="nav-post" href="${locale === "pt" ? `/blog/${prevPost.slug}/` : `/en/blog/${prevPost.slug}/`}" data-reveal="up" data-spotlight>`,
          `<span class="font-mono text-xs text-[var(--color-ink-muted)]">${escapeHtml(dict.article.prevArticle)}</span>`,
          `<span class="font-display text-base leading-[1.35] font-medium text-[var(--color-ink)]">${escapeHtml(prevPost.title)}</span>`,
          `</a>`,
          `<a class="nav-post md:items-end md:text-right" href="${locale === "pt" ? `/blog/${nextPost.slug}/` : `/en/blog/${nextPost.slug}/`}" data-reveal="up" data-spotlight>`,
          `<span class="font-mono text-xs text-[var(--color-ink-muted)]">${escapeHtml(dict.article.nextArticle)}</span>`,
          `<span class="font-display text-base leading-[1.35] font-medium text-[var(--color-ink)]">${escapeHtml(nextPost.title)}</span>`,
          `</a>`,
          `</nav>`,
        ].join("")
      : "",
    `</article>`,
    `<aside aria-label="${escapeHtml(dict.article.tocAria)}" class="hidden flex-col gap-6 lg:sticky lg:top-8 lg:flex">`,
    `<div>`,
    `<span class="mb-3 block font-mono text-xs tracking-[0.08em] text-[var(--color-ink-muted)] uppercase">${escapeHtml(dict.article.tocTitle)}</span>`,
    `<nav aria-label="${escapeHtml(dict.article.tocAria)}" class="flex flex-col border-l border-[var(--color-border)]">${tocHtml}</nav>`,
    `</div>`,
    `<div class="flex flex-col gap-3.5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5" data-reveal="up">`,
    `<span class="font-mono text-xs tracking-[0.08em] text-[var(--color-ink-muted)] uppercase">${escapeHtml(dict.article.detailsTitle)}</span>`,
    `<dl class="flex flex-col gap-3 font-mono text-xs">`,
    `<div class="flex justify-between gap-3 border-t border-[var(--color-border)] pt-2.5"><dt class="text-[var(--color-ink-muted)]">${escapeHtml(dict.article.publishedLabel)}</dt><dd class="text-right text-[var(--color-ink)]">${escapeHtml(formattedDate)}</dd></div>`,
    `<div class="flex justify-between gap-3 border-t border-[var(--color-border)] pt-2.5"><dt class="text-[var(--color-ink-muted)]">${escapeHtml(dict.article.readingLabel)}</dt><dd class="text-right text-[var(--color-ink)]">${post.readTime} ${escapeHtml(dict.article.readTimeMinutes)}</dd></div>`,
    `<div class="flex justify-between gap-3 border-t border-[var(--color-border)] pt-2.5"><dt class="text-[var(--color-ink-muted)]">${escapeHtml(dict.article.categoryLabel)}</dt><dd class="text-right text-[var(--color-accent)]">${escapeHtml(post.category)}</dd></div>`,
    `<div class="flex justify-between gap-3 border-t border-[var(--color-border)] pt-2.5"><dt class="text-[var(--color-ink-muted)]">${escapeHtml(dict.article.seriesLabel)}</dt><dd class="text-right text-[var(--color-ink)]">${escapeHtml(post.series)}</dd></div>`,
    `</dl>`,
    `</div>`,
    `<div class="flex flex-col gap-2 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-5" data-reveal="up">`,
    `<p class="text-sm leading-[1.5] text-[var(--color-ink-muted)]">${escapeHtml(dict.article.contactPrompt)}</p>`,
    `<a class="action-link self-start pl-0 text-[var(--color-accent)]" href="mailto:${escapeHtml(site.social.email)}">${escapeHtml(dict.article.contactCta)}</a>`,
    `</div>`,
    `</aside>`,
    `</div>`,
    relatedPosts.length > 0
      ? [
          `<section aria-label="${escapeHtml(dict.article.relatedTitle)}" class="pt-2 pb-12 md:pt-4 md:pb-[88px]">`,
          renderSectionHeader(
            dict.article.relatedIndex,
            dict.article.relatedTitle,
            blogHref,
            dict.article.relatedAction,
          ),
          `<div class="mt-6 grid grid-cols-1 gap-4 md:mt-8 md:grid-cols-2 md:gap-6" data-reveal-stagger="80">${relatedHtml}</div>`,
          `</section>`,
        ].join("")
      : "",
  ]
    .filter(Boolean)
    .join("\n");

  const html = renderShellPage({
    locale,
    head: renderDocumentHead({
      locale,
      title: `${post.title} — ${site.name}`,
      description: post.excerpt,
      canonicalPath,
      ptPath: ptHref,
      enPath: enHref,
      ogType: "article",
      publishedTime: post.date,
    }),
    header: renderSiteHeader({
      locale,
      site,
      currentSection: "blog",
      ptHref,
      enHref,
    }),
    progressBar,
    main,
    footer: renderSiteFooter(locale, site),
    pageType: "article",
  });

  return {
    outputPath,
    urlPath: canonicalPath,
    html,
    sitemap:
      locale === "pt" && hasEn
        ? {
            loc: canonicalPath,
            ptPath: canonicalPath,
            enPath: enHref,
            lastmod: post.updatedAt || post.date,
          }
        : locale === "pt"
          ? {
              loc: canonicalPath,
              ptPath: canonicalPath,
              enPath: "/en/",
              lastmod: post.updatedAt || post.date,
            }
          : undefined,
  };
}

function buildNotFoundPage(allData: PortfolioData): GeneratedPage {
  const locale: Locale = "pt";
  const site = allData.pt.site;
  const dict = getDictionary(locale);

  const main = [
    `<section aria-labelledby="erro-404-title" class="pt-10 pb-9 md:pt-[72px] md:pb-16">`,
    `<div class="mb-6 flex flex-col items-start justify-between gap-2.5 sm:flex-row sm:items-center md:mb-10">`,
    `<span class="font-mono text-xs tracking-[0.08em] text-[var(--color-accent)] uppercase" data-i18n-404="eyebrow">${escapeHtml(dict.notFound.eyebrow)}</span>`,
    `<span class="inline-flex items-center gap-2 rounded-[var(--radius-full)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 font-mono text-xs text-[var(--color-ink-muted)] md:px-3.5">`,
    `<span aria-hidden="true" class="pt-status-dot inline-block h-[7px] w-[7px] rounded-[var(--radius-full)] bg-[var(--color-accent)]"></span>`,
    `<span data-i18n-404="pill">${escapeHtml(dict.notFound.pill)}</span>`,
    `</span>`,
    `</div>`,
    `<div class="grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:gap-14">`,
    `<div>`,
    `<p aria-hidden="true" class="font-display text-[76px] leading-[0.96] font-normal tracking-[-0.04em] text-[var(--color-ink)] md:text-[112px] md:leading-[0.92]" data-scroll-parallax="16">4<span class="italic text-[var(--color-accent)]">0</span>4</p>`,
    `<h1 id="erro-404-title" class="mt-4 text-balance font-sans text-[22px] leading-[1.3] font-semibold tracking-[-0.02em] text-[var(--color-ink)] md:mt-6 md:text-[28px] md:tracking-[-0.025em]" data-i18n-404="heading">${escapeHtml(dict.notFound.heading)}</h1>`,
    `<p class="mt-3 max-w-[540px] text-sm leading-[1.6] text-[var(--color-ink-muted)] md:mt-3.5 md:text-base" data-i18n-404="body">${escapeHtml(dict.notFound.body)}</p>`,
    `<div class="mt-6 flex flex-wrap items-center gap-3 md:mt-8 md:gap-3.5">`,
    renderButton(
      "/",
      dict.notFound.ctaHome,
      "primary",
      'data-i18n-404="ctaHome" data-nav-home',
    ),
    renderButton(
      "/blog.html",
      dict.notFound.ctaBlog,
      "secondary",
      'data-i18n-404="ctaBlog" data-nav-blog',
    ),
    `</div>`,
    `</div>`,
    `<aside aria-label="${escapeHtml(dict.notFound.diagTitle)}" class="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]" data-spotlight>`,
    `<div class="flex items-center justify-between gap-2.5 border-b border-[var(--color-border)] bg-[var(--color-surface-muted)] px-4 py-3 md:px-5">`,
    `<span class="font-mono text-xs tracking-[0.06em] text-[var(--color-ink-muted)] uppercase md:tracking-[0.08em]" data-i18n-404="diagTitle">${escapeHtml(dict.notFound.diagTitle)}</span>`,
    renderTag(dict.notFound.diagTag, "accent", 'data-i18n-404="diagTag"'),
    `</div>`,
    `<dl class="px-4 py-1 md:px-5 md:py-2">`,
    `<div class="diag-row"><dt class="tracking-[0.06em] text-[var(--color-ink-muted)] uppercase" data-i18n-404="diagPath">${escapeHtml(dict.notFound.diagPath)}</dt><dd class="break-words text-[var(--color-ink)]" data-diag-path>/404.html</dd></div>`,
    `<div class="diag-row"><dt class="tracking-[0.06em] text-[var(--color-ink-muted)] uppercase" data-i18n-404="diagStatusLabel">${escapeHtml(dict.notFound.diagStatusLabel)}</dt><dd class="text-[var(--color-ink)]" data-i18n-404="diagStatusValue">${escapeHtml(dict.notFound.diagStatusValue)}</dd></div>`,
    `<div class="diag-row"><dt class="tracking-[0.06em] text-[var(--color-ink-muted)] uppercase" data-i18n-404="diagOriginLabel">${escapeHtml(dict.notFound.diagOriginLabel)}</dt><dd class="text-[var(--color-ink)]" data-i18n-404="diagOriginValue">${escapeHtml(dict.notFound.diagOriginValue)}</dd></div>`,
    `<div class="diag-row"><dt class="tracking-[0.06em] text-[var(--color-ink-muted)] uppercase" data-i18n-404="diagActionsLabel">${escapeHtml(dict.notFound.diagActionsLabel)}</dt><dd class="text-[var(--color-ink)]" data-i18n-404="diagActionsValue">${escapeHtml(dict.notFound.diagActionsValue)}</dd></div>`,
    `</dl>`,
    `<div class="flex flex-col items-start justify-between gap-0.5 border-t border-[var(--color-border)] px-4 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 md:px-5 md:py-2.5">`,
    `<span class="text-sm text-[var(--color-ink-muted)]" data-i18n-404="diagReportPrompt">${escapeHtml(dict.notFound.diagReportPrompt)}</span>`,
    `<a class="diag-link" href="https://github.com/m1caell/m1caell.github.io/issues" target="_blank" rel="noopener noreferrer">`,
    `<span data-i18n-404="diagReportCta">${escapeHtml(dict.notFound.diagReportCta)}</span>`,
    `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11L11 5M6 5h5v5" /></svg>`,
    `</a>`,
    `</div>`,
    `</aside>`,
    `</div>`,
    `</section>`,
    `<section aria-label="${escapeHtml(dict.notFound.routesTitle)}" class="pt-2 pb-12 md:pt-4 md:pb-20">`,
    renderSectionHeader(
      dict.notFound.routesIndex,
      dict.notFound.routesTitle,
      "/",
      dict.notFound.routesAction,
      {
        indexAttr: 'data-i18n-404="routesIndex"',
        titleAttr: 'data-i18n-404="routesTitle"',
        actionAttr: 'data-i18n-404="routesAction"',
        actionHrefAttr: "data-nav-home",
      },
    ),
    `<div class="mt-5 grid grid-cols-1 gap-3.5 md:mt-7 md:grid-cols-3 md:gap-6" data-reveal-stagger="80">`,
    renderRouteCard(
      "/",
      dict.notFound.routes.home.path,
      dict.notFound.routes.home.title,
      dict.notFound.routes.home.description,
      "home",
    ),
    renderRouteCard(
      "/projetos.html",
      dict.notFound.routes.projects.path,
      dict.notFound.routes.projects.title,
      dict.notFound.routes.projects.description,
      "projects",
    ),
    renderRouteCard(
      "/blog.html",
      dict.notFound.routes.blog.path,
      dict.notFound.routes.blog.title,
      dict.notFound.routes.blog.description,
      "blog",
    ),
    `</div>`,
    `</section>`,
  ].join("\n");

  const html = renderShellPage({
    locale,
    head: renderDocumentHead({
      locale,
      title: dict.notFound.title,
      description: dict.notFound.description,
      canonicalPath: "/404.html",
      ptPath: "/404.html",
      enPath: "/404.html",
      noindex: true,
    }),
    header: renderSiteHeader({
      locale,
      site,
      currentSection: "404",
      ptHref: "/",
      enHref: "/en/",
      isNotFound: true,
    }),
    main,
    footer: renderSiteFooter(locale, site, true),
    pageType: "404",
    isNotFound: true,
  });

  return {
    outputPath: "404.html",
    urlPath: "/404.html",
    html,
  };
}

export function buildAllPages(data: PortfolioData): readonly GeneratedPage[] {
  const pages: GeneratedPage[] = [
    buildHomePage(data.pt),
    buildHomePage(data.en),
    buildProjectsPage(data.pt),
    buildProjectsPage(data.en),
    buildBlogIndexPage(data.pt),
    buildBlogIndexPage(data.en),
    ...data.pt.posts.map((post, i) =>
      buildBlogArticlePage(data.pt, post, i, data),
    ),
    ...data.en.posts.map((post, i) =>
      buildBlogArticlePage(data.en, post, i, data),
    ),
    buildNotFoundPage(data),
  ];

  return pages;
}
