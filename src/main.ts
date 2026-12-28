import { initLangPreference } from "./scripts/lang-preference.ts";
import { initMobileMenu } from "./scripts/mobile-menu.ts";
import { initMotion } from "./scripts/motion.ts";
import { initThemeSwitcher } from "./scripts/theme-switcher.ts";

type WindowWithIdle = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout: number },
  ) => number;
};

const FIREBASE_IDLE_DELAY_MS = 3500;
const INTERACTION_EVENTS = [
  "pointerdown",
  "keydown",
  "scroll",
  "touchstart",
] as const;

function scheduleFirebaseInit(): void {
  let started = false;
  let timerId: number | undefined;

  const cleanup = (): void => {
    if (timerId !== undefined) {
      window.clearTimeout(timerId);
      timerId = undefined;
    }
    for (const eventName of INTERACTION_EVENTS) {
      window.removeEventListener(eventName, loadFirebase);
    }
    window.removeEventListener("load", onWindowLoad);
  };

  const loadFirebase = (): void => {
    if (started) return;
    started = true;
    cleanup();
    void import("./scripts/firebase.ts")
      .then(({ initFirebase }) => initFirebase())
      .catch(() => {});
  };

  const onWindowLoad = (): void => {
    timerId = window.setTimeout(() => {
      const idleWin = window as WindowWithIdle;
      if (idleWin.requestIdleCallback) {
        idleWin.requestIdleCallback(loadFirebase, { timeout: 2000 });
      } else {
        loadFirebase();
      }
    }, FIREBASE_IDLE_DELAY_MS);
  };

  for (const eventName of INTERACTION_EVENTS) {
    window.addEventListener(eventName, loadFirebase, {
      once: true,
      passive: true,
    });
  }

  if (document.readyState === "complete") {
    onWindowLoad();
  } else {
    window.addEventListener("load", onWindowLoad, { once: true });
  }
}

function bootstrap(): void {
  initThemeSwitcher();
  initMobileMenu();
  initLangPreference();
  initMotion();

  const pageType = document.body.dataset.page;
  if (pageType === "article" || pageType === "blog") {
    void import("./scripts/article.ts").then(({ initArticleFeatures }) =>
      initArticleFeatures(),
    );
  }
  if (pageType === "404") {
    void import("./scripts/not-found.ts").then(({ initNotFoundPage }) =>
      initNotFoundPage(),
    );
  }

  scheduleFirebaseInit();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap);
} else {
  bootstrap();
}
