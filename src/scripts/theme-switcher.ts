import {
  THEME_STORAGE_KEY,
  getThemeMode,
  isValidTheme,
  type ThemeSlug,
} from "../themes.ts";

function getSystemTheme(): ThemeSlug {
  if (
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }
  return "default";
}

function readStoredTheme(): ThemeSlug | null {
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isValidTheme(raw) ? raw : null;
  } catch {
    return null;
  }
}

function saveTheme(slug: ThemeSlug): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, slug);
  } catch {
    // Armazenamento pode estar indisponível em navegação privada restrita.
  }
}

function applyTheme(slug: ThemeSlug): void {
  const root = document.documentElement;
  if (root.dataset.theme !== slug) {
    root.dataset.theme = slug;
  }
  const mode = getThemeMode(slug);
  if (root.dataset.themeMode !== mode) {
    root.dataset.themeMode = mode;
  }

  const popover = document.querySelector<HTMLElement>("[data-theme-popover]");
  const activeWord = popover?.dataset.activeWord ?? "Ativa";

  const options = document.querySelectorAll<HTMLButtonElement>(
    "[data-theme-option]",
  );
  for (const option of options) {
    const optionSlug = option.dataset.themeOption ?? "";
    const isActive = optionSlug === slug;
    const nextPressed = isActive ? "true" : "false";
    if (option.getAttribute("aria-pressed") !== nextPressed) {
      option.setAttribute("aria-pressed", nextPressed);
    }
    if (isActive) {
      if (option.getAttribute("aria-current") !== "true") {
        option.setAttribute("aria-current", "true");
      }
    } else if (option.hasAttribute("aria-current")) {
      option.removeAttribute("aria-current");
    }
    const note = option.querySelector<HTMLElement>("[data-theme-active-note]");
    if (note) {
      const nextNote = isActive ? ` (${activeWord})` : "";
      if (note.textContent !== nextNote) {
        note.textContent = nextNote;
      }
    }
  }
}

export function initThemeSwitcher(): void {
  const initialSlug =
    readStoredTheme() ??
    (isValidTheme(document.documentElement.dataset.theme ?? null)
      ? (document.documentElement.dataset.theme as ThemeSlug)
      : getSystemTheme());

  applyTheme(initialSlug);

  const trigger = document.querySelector<HTMLButtonElement>(
    "[data-theme-trigger]",
  );
  const popover = document.querySelector<HTMLElement>("[data-theme-popover]");
  const picker = document.querySelector<HTMLElement>("[data-theme-picker]");

  const getPopoverOptions = (): HTMLButtonElement[] => {
    if (!popover) return [];
    return Array.from(
      popover.querySelectorAll<HTMLButtonElement>("[data-theme-option]"),
    );
  };

  const setOpen = (open: boolean, returnFocus = false): void => {
    if (!trigger || !popover) return;
    trigger.setAttribute("aria-expanded", open ? "true" : "false");
    popover.hidden = !open;
    if (!open && returnFocus) {
      trigger.focus();
    }
  };

  if (trigger && popover && picker) {
    trigger.addEventListener("click", () => {
      const isOpen = trigger.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
      if (!isOpen) {
        const activeBtn =
          popover.querySelector<HTMLButtonElement>(
            '[data-theme-option][aria-pressed="true"]',
          ) ?? getPopoverOptions()[0];
        activeBtn?.focus();
      }
    });

    popover.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false, true);
        return;
      }

      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        const items = getPopoverOptions();
        if (items.length === 0) return;
        event.preventDefault();
        const currentIndex = items.indexOf(
          document.activeElement as HTMLButtonElement,
        );
        const delta = event.key === "ArrowDown" ? 1 : -1;
        const nextIndex =
          currentIndex === -1
            ? 0
            : (currentIndex + delta + items.length) % items.length;
        items[nextIndex]?.focus();
      }
    });

    document.addEventListener("click", (event) => {
      const target = event.target;
      if (
        !popover.hidden &&
        target instanceof Node &&
        !picker.contains(target)
      ) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !popover.hidden) {
        setOpen(false, true);
      }
    });
  }

  let themeTransitionTimer: number | undefined;

  const pulseThemeTransition = (): void => {
    const root = document.documentElement;
    root.classList.add("pt-theme-transitioning");
    if (themeTransitionTimer !== undefined) {
      window.clearTimeout(themeTransitionTimer);
    }
    themeTransitionTimer = window.setTimeout(() => {
      root.classList.remove("pt-theme-transitioning");
    }, 320);

    const swatch = document.querySelector<HTMLElement>("[data-theme-swatch]");
    if (swatch) {
      swatch.classList.remove("is-pulsing");
      void swatch.offsetWidth;
      swatch.classList.add("is-pulsing");
    }
  };

  const allOptions = document.querySelectorAll<HTMLButtonElement>(
    "[data-theme-option]",
  );
  for (const option of allOptions) {
    option.addEventListener("click", () => {
      const nextSlug = option.dataset.themeOption ?? null;
      if (!isValidTheme(nextSlug)) return;
      saveTheme(nextSlug);
      pulseThemeTransition();
      applyTheme(nextSlug);
      if (popover && !popover.hidden && popover.contains(option)) {
        setOpen(false, true);
      }
    });
  }

  if (window.matchMedia) {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", () => {
      if (!readStoredTheme()) {
        applyTheme(getSystemTheme());
      }
    });
  }
}
