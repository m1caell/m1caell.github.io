export type Locale = "pt" | "en";

export interface RouteSummaryItem {
  readonly path: string;
  readonly title: string;
  readonly description: string;
}

export interface EducationItem {
  readonly period: string;
  readonly institution: string;
  readonly title: string;
}

export interface UiDictionary {
  readonly htmlLang: string;
  readonly ogLocale: string;
  readonly ogLocaleAlternate: string;
  readonly skipLink: string;
  readonly nav: {
    readonly ariaLabel: string;
    readonly projects: string;
    readonly blog: string;
    readonly about: string;
    readonly github: string;
    readonly openMenu: string;
    readonly closeMenu: string;
    readonly mobileMenuLabel: string;
  };
  readonly langSwitch: {
    readonly groupLabel: string;
    readonly ptLabel: string;
    readonly enLabel: string;
  };
  readonly themePicker: {
    readonly buttonLabel: string;
    readonly buttonAria: string;
    readonly dialogLabel: string;
    readonly lightGroup: string;
    readonly darkGroup: string;
    readonly activeLabel: string;
  };
  readonly home: {
    readonly heroEyebrow: string;
    readonly ctaProjects: string;
    readonly ctaArticles: string;
    readonly socialAria: string;
    readonly projectsIndex: string;
    readonly projectsTitle: string;
    readonly projectsAction: string;
    readonly blogIndex: string;
    readonly blogTitle: string;
    readonly blogAction: string;
    readonly blogIntro: string;
    readonly corporateClientsLabel: string;
    readonly emailLabel: string;
    readonly portraitAlt: string;
    readonly portraitCaptionName: string;
    readonly portraitCaptionLocation: string;
  };
  readonly projectsPage: {
    readonly title: string;
    readonly description: string;
    readonly eyebrow: string;
    readonly heading: string;
    readonly lead: string;
    readonly backHome: string;
    readonly featuredBadge: string;
    readonly caseDetailsLabel: string;
    readonly educationIndex: string;
    readonly educationTitle: string;
    readonly educationItems: readonly EducationItem[];
    readonly clientsHeading: string;
  };
  readonly blogPage: {
    readonly title: string;
    readonly description: string;
    readonly eyebrow: string;
    readonly heading: string;
    readonly lead: string;
    readonly allCategories: string;
    readonly articleCountSingular: string;
    readonly articleCountPlural: string;
    readonly readArticle: string;
    readonly filterAria: string;
  };
  readonly article: {
    readonly backToBlog: string;
    readonly eyebrow: string;
    readonly readingProgressLabel: string;
    readonly readTimeSuffix: string;
    readonly readTimeMinutes: string;
    readonly updatedPrefix: string;
    readonly authorLabel: string;
    readonly contextLabel: string;
    readonly stackLabel: string;
    readonly tocTitle: string;
    readonly tocAria: string;
    readonly detailsTitle: string;
    readonly publishedLabel: string;
    readonly readingLabel: string;
    readonly categoryLabel: string;
    readonly seriesLabel: string;
    readonly contactPrompt: string;
    readonly contactCta: string;
    readonly copyLink: string;
    readonly linkCopied: string;
    readonly aboutAuthor: string;
    readonly prevArticle: string;
    readonly nextArticle: string;
    readonly relatedIndex: string;
    readonly relatedTitle: string;
    readonly relatedAction: string;
    readonly navArticlesAria: string;
  };
  readonly notFound: {
    readonly title: string;
    readonly description: string;
    readonly eyebrow: string;
    readonly pill: string;
    readonly heading: string;
    readonly body: string;
    readonly ctaHome: string;
    readonly ctaBlog: string;
    readonly diagTitle: string;
    readonly diagTag: string;
    readonly diagPath: string;
    readonly diagStatusLabel: string;
    readonly diagStatusValue: string;
    readonly diagOriginLabel: string;
    readonly diagOriginValue: string;
    readonly diagActionsLabel: string;
    readonly diagActionsValue: string;
    readonly diagReportPrompt: string;
    readonly diagReportCta: string;
    readonly routesIndex: string;
    readonly routesTitle: string;
    readonly routesAction: string;
    readonly routes: {
      readonly home: RouteSummaryItem;
      readonly projects: RouteSummaryItem;
      readonly blog: RouteSummaryItem;
    };
  };
  readonly footer: {
    readonly note: string;
    readonly legal: string;
    readonly navAria: string;
    readonly email: string;
    readonly blog: string;
    readonly backToTop: string;
  };
}
