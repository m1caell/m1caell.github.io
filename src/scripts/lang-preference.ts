import { LANG_STORAGE_KEY } from "../themes.ts";

export function initLangPreference(): void {
  const links =
    document.querySelectorAll<HTMLAnchorElement>("[data-lang-link]");
  for (const link of links) {
    link.addEventListener("click", () => {
      const lang = link.dataset.langLink;
      if (lang !== "pt" && lang !== "en") return;
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, lang);
      } catch {
        // Ignora erro caso armazenamento esteja bloqueado.
      }
    });
  }
}
