import { getDictionary, type Locale } from "../i18n/index.ts";
import { LANG_STORAGE_KEY } from "../themes.ts";

function setText(selector: string, value: string): void {
  const elements = document.querySelectorAll<HTMLElement>(selector);
  for (const el of elements) {
    el.textContent = value;
  }
}

function setHref(selector: string, href: string): void {
  const elements = document.querySelectorAll<HTMLAnchorElement>(selector);
  for (const el of elements) {
    el.setAttribute("href", href);
  }
}

function applyNotFoundLocale(locale: Locale): void {
  const dict = getDictionary(locale);
  const root = document.documentElement;
  root.lang = dict.htmlLang;
  document.title = dict.notFound.title;

  const homeHref = locale === "en" ? "/en/" : "/";
  const projectsHref = locale === "en" ? "/en/projects.html" : "/projetos.html";
  const blogHref = locale === "en" ? "/en/blog.html" : "/blog.html";

  setText('[data-i18n-404="skipLink"]', dict.skipLink);
  setText('[data-i18n-404="navProjects"]', dict.nav.projects);
  setText('[data-i18n-404="navBlog"]', dict.nav.blog);
  setText('[data-i18n-404="navAbout"]', dict.nav.about);
  setText('[data-i18n-404="themeBtnLabel"]', dict.themePicker.buttonLabel);

  const navEl = document.querySelector<HTMLElement>(
    '[data-i18n-404="navAria"]',
  );
  navEl?.setAttribute("aria-label", dict.nav.ariaLabel);

  const langGroup = document.querySelector<HTMLElement>(
    '[data-i18n-404="langGroup"]',
  );
  langGroup?.setAttribute("aria-label", dict.langSwitch.groupLabel);

  const themeBtn = document.querySelector<HTMLButtonElement>(
    '[data-i18n-404="themeBtnAria"]',
  );
  themeBtn?.setAttribute("aria-label", dict.themePicker.buttonAria);

  const popover = document.querySelector<HTMLElement>("[data-theme-popover]");
  if (popover) {
    popover.setAttribute("aria-label", dict.themePicker.dialogLabel);
    popover.dataset.activeWord = dict.themePicker.activeLabel;
  }

  const lightTitles = document.querySelectorAll<HTMLElement>(
    "#theme-group-light, #mobile-theme-group-light",
  );
  for (const el of lightTitles) el.textContent = dict.themePicker.lightGroup;

  const darkTitles = document.querySelectorAll<HTMLElement>(
    "#theme-group-dark, #mobile-theme-group-dark",
  );
  for (const el of darkTitles) el.textContent = dict.themePicker.darkGroup;

  setText('[data-i18n-404="eyebrow"]', dict.notFound.eyebrow);
  setText('[data-i18n-404="pill"]', dict.notFound.pill);
  setText('[data-i18n-404="heading"]', dict.notFound.heading);
  setText('[data-i18n-404="body"]', dict.notFound.body);
  setText('[data-i18n-404="ctaHome"] > span', dict.notFound.ctaHome);
  setText('[data-i18n-404="ctaBlog"] > span', dict.notFound.ctaBlog);

  setText('[data-i18n-404="diagTitle"]', dict.notFound.diagTitle);
  setText('[data-i18n-404="diagTag"]', dict.notFound.diagTag);
  setText('[data-i18n-404="diagPath"]', dict.notFound.diagPath);
  setText('[data-i18n-404="diagStatusLabel"]', dict.notFound.diagStatusLabel);
  setText('[data-i18n-404="diagStatusValue"]', dict.notFound.diagStatusValue);
  setText('[data-i18n-404="diagOriginLabel"]', dict.notFound.diagOriginLabel);
  setText('[data-i18n-404="diagOriginValue"]', dict.notFound.diagOriginValue);
  setText('[data-i18n-404="diagActionsLabel"]', dict.notFound.diagActionsLabel);
  setText('[data-i18n-404="diagActionsValue"]', dict.notFound.diagActionsValue);
  setText('[data-i18n-404="diagReportPrompt"]', dict.notFound.diagReportPrompt);
  setText('[data-i18n-404="diagReportCta"]', dict.notFound.diagReportCta);

  setText('[data-i18n-404="routesIndex"]', dict.notFound.routesIndex);
  setText('[data-i18n-404="routesTitle"]', dict.notFound.routesTitle);
  setText('[data-i18n-404="routesAction"]', dict.notFound.routesAction);

  setText('[data-i18n-404="route-home-path"]', dict.notFound.routes.home.path);
  setText(
    '[data-i18n-404="route-home-title"]',
    dict.notFound.routes.home.title,
  );
  setText(
    '[data-i18n-404="route-home-desc"]',
    dict.notFound.routes.home.description,
  );
  setText(
    '[data-i18n-404="route-projects-path"]',
    dict.notFound.routes.projects.path,
  );
  setText(
    '[data-i18n-404="route-projects-title"]',
    dict.notFound.routes.projects.title,
  );
  setText(
    '[data-i18n-404="route-projects-desc"]',
    dict.notFound.routes.projects.description,
  );
  setText('[data-i18n-404="route-blog-path"]', dict.notFound.routes.blog.path);
  setText(
    '[data-i18n-404="route-blog-title"]',
    dict.notFound.routes.blog.title,
  );
  setText(
    '[data-i18n-404="route-blog-desc"]',
    dict.notFound.routes.blog.description,
  );

  setText('[data-i18n-404="footerNote"]', dict.footer.note);
  setText('[data-i18n-404="footerEmail"]', dict.footer.email);

  const backToTopBtn =
    document.querySelector<HTMLButtonElement>("[data-back-to-top]");
  backToTopBtn?.setAttribute("aria-label", dict.footer.backToTop);

  setHref("[data-nav-home]", homeHref);
  setHref("[data-nav-projects]", projectsHref);
  setHref("[data-nav-blog]", blogHref);
  setHref("[data-nav-about]", `${homeHref}#sobre`);
  setHref('[data-route-card="home"]', homeHref);
  setHref('[data-route-card="projects"]', projectsHref);
  setHref('[data-route-card="blog"]', blogHref);

  const langLinks =
    document.querySelectorAll<HTMLAnchorElement>("[data-lang-link]");
  for (const link of langLinks) {
    const isCurrent = link.dataset.langLink === locale;
    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

export function initNotFoundPage(): void {
  if (document.body.dataset.page !== "404") return;

  const diagPath = document.querySelector<HTMLElement>("[data-diag-path]");
  if (diagPath) {
    diagPath.textContent = `${window.location.pathname}${window.location.search}`;
  }

  let storedLang: string | null = null;
  try {
    storedLang = window.localStorage.getItem(LANG_STORAGE_KEY);
  } catch {
    storedLang = null;
  }

  const shouldUseEnglish =
    window.location.pathname.startsWith("/en/") ||
    window.location.pathname === "/en" ||
    storedLang === "en";

  if (shouldUseEnglish) {
    applyNotFoundLocale("en");
  }

  const langLinks =
    document.querySelectorAll<HTMLAnchorElement>("[data-lang-link]");
  for (const link of langLinks) {
    link.addEventListener("click", (event) => {
      const targetLang = link.dataset.langLink;
      if (targetLang !== "pt" && targetLang !== "en") return;
      event.preventDefault();
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, targetLang);
      } catch {
        // Ignora erro caso armazenamento esteja bloqueado.
      }
      applyNotFoundLocale(targetLang);
    });
  }
}
