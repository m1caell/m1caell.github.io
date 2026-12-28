import { initArticleFeatures } from "./scripts/article.ts";
import { initLangPreference } from "./scripts/lang-preference.ts";
import { initMobileMenu } from "./scripts/mobile-menu.ts";
import { initMotion } from "./scripts/motion.ts";
import { initNotFoundPage } from "./scripts/not-found.ts";
import { initThemeSwitcher } from "./scripts/theme-switcher.ts";

function bootstrap(): void {
  initThemeSwitcher();
  initMobileMenu();
  initLangPreference();
  initArticleFeatures();
  initNotFoundPage();
  initMotion();
  void import("./scripts/firebase.ts")
    .then(({ initFirebase }) => initFirebase())
    .catch(() => {});
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap);
} else {
  bootstrap();
}
