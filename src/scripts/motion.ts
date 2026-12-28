const BACK_TO_TOP_RADIUS = 20;
const BACK_TO_TOP_CIRCUMFERENCE = 2 * Math.PI * BACK_TO_TOP_RADIUS;
const SCROLL_PROGRESS_THRESHOLD = 24;
const BACK_TO_TOP_THRESHOLD = 480;
const MAX_STAGGER_DELAY_MS = 320;
const REVEAL_CLEANUP_BUFFER_MS = 780;

function getReducedMotionQuery(): MediaQueryList | null {
  if (typeof window === "undefined" || !window.matchMedia) return null;
  return window.matchMedia("(prefers-reduced-motion: reduce)");
}

function prefersReducedMotion(): boolean {
  return getReducedMotionQuery()?.matches ?? false;
}

function supportsFinePointer(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function revealImmediately(elements: Iterable<HTMLElement>): void {
  for (const el of elements) {
    el.dataset.revealed = "true";
    el.dataset.revealDone = "true";
  }
}

function scheduleRevealDone(el: HTMLElement, delayMs: number): void {
  if (el.dataset.revealDone === "true") return;

  let finished = false;
  const finish = (): void => {
    if (finished) return;
    finished = true;
    el.dataset.revealDone = "true";
  };

  if (el.dataset.reveal !== "line") {
    const onTransitionEnd = (event: TransitionEvent): void => {
      if (event.target === el && event.propertyName === "opacity") {
        el.removeEventListener("transitionend", onTransitionEnd);
        finish();
      }
    };
    el.addEventListener("transitionend", onTransitionEnd);
  }

  window.setTimeout(finish, delayMs + REVEAL_CLEANUP_BUFFER_MS);
}

function triggerReveal(el: HTMLElement, delayMs: number): void {
  if (el.dataset.revealed === "true") return;
  if (delayMs > 0) {
    el.style.setProperty("--reveal-delay", `${Math.round(delayMs)}ms`);
  }
  el.dataset.revealed = "true";
  scheduleRevealDone(el, delayMs);
}

function getStaggerStep(el: HTMLElement): {
  container: HTMLElement | null;
  step: number;
} {
  const container = el.closest<HTMLElement>("[data-reveal-stagger]");
  if (!container) return { container: null, step: 0 };
  const parsed = Number.parseInt(container.dataset.revealStagger ?? "70", 10);
  const step = Number.isFinite(parsed) && parsed > 0 ? parsed : 70;
  return { container, step };
}

function tagEditorialElements(): void {
  const article = document.querySelector<HTMLElement>("article.prose");
  if (!article) return;

  const editorialTargets = article.querySelectorAll<HTMLElement>(
    "h2, blockquote.pt-blockquote, .pt-callout, .pt-codeblock",
  );
  for (const el of editorialTargets) {
    if (!el.hasAttribute("data-reveal")) {
      el.dataset.reveal = "up";
    }
  }
}

function initScrollReveal(): {
  disconnect: () => void;
  elements: HTMLElement[];
} {
  tagEditorialElements();

  const elements = Array.from(
    document.querySelectorAll<HTMLElement>("[data-reveal]"),
  );
  if (elements.length === 0) {
    return { disconnect: () => {}, elements };
  }

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    revealImmediately(elements);
    return { disconnect: () => {}, elements };
  }

  const root = document.documentElement;
  if (root.dataset.motion !== "ready") {
    root.dataset.motion = "ready";
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const batchCounts = new Map<HTMLElement, number>();

      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        observer.unobserve(el);

        const explicitDelayRaw = el.dataset.revealDelay;
        if (explicitDelayRaw !== undefined) {
          const explicitDelay = Number.parseInt(explicitDelayRaw, 10);
          triggerReveal(
            el,
            Number.isFinite(explicitDelay) && explicitDelay > 0
              ? explicitDelay
              : 0,
          );
          continue;
        }

        const { container, step } = getStaggerStep(el);
        if (container) {
          const idx = batchCounts.get(container) ?? 0;
          batchCounts.set(container, idx + 1);
          triggerReveal(el, Math.min(idx * step, MAX_STAGGER_DELAY_MS));
        } else {
          triggerReveal(el, 0);
        }
      }
    },
    { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
  );

  let cancelled = false;
  let rafId: number | null = window.requestAnimationFrame(() => {
    rafId = null;
    if (cancelled) return;

    const viewportCutoff = window.innerHeight * 0.96;
    const rects = elements.map((el) => el.getBoundingClientRect());
    const initialBatchCounts = new Map<HTMLElement, number>();

    for (let i = 0; i < elements.length; i += 1) {
      const el = elements[i];
      const rect = rects[i];
      if (!el || !rect) continue;

      if (rect.top < viewportCutoff && rect.bottom > 0) {
        const explicitDelayRaw = el.dataset.revealDelay;
        if (explicitDelayRaw !== undefined) {
          const explicitDelay = Number.parseInt(explicitDelayRaw, 10);
          const delay =
            Number.isFinite(explicitDelay) && explicitDelay > 0
              ? explicitDelay
              : 0;
          triggerReveal(el, delay);
        } else {
          const { container, step } = getStaggerStep(el);
          if (container) {
            const idx = initialBatchCounts.get(container) ?? 0;
            initialBatchCounts.set(container, idx + 1);
            const delay = Math.min(idx * step, MAX_STAGGER_DELAY_MS);
            triggerReveal(el, delay);
          } else {
            triggerReveal(el, 0);
          }
        }
        continue;
      }

      if (rect.bottom <= 0) {
        el.dataset.revealed = "true";
        el.dataset.revealDone = "true";
        continue;
      }

      observer.observe(el);
    }
  });

  return {
    disconnect: () => {
      cancelled = true;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      observer.disconnect();
    },
    elements,
  };
}

function initScrollEffects(): {
  parallaxElements: HTMLElement[];
} {
  const progressWrapper = document.querySelector<HTMLElement>(
    "[data-scroll-progress]",
  );
  const progressBar = document.querySelector<HTMLElement>(
    "[data-scroll-progress-bar]",
  );
  const backToTopBtn =
    document.querySelector<HTMLButtonElement>("[data-back-to-top]");
  const backToTopRing = document.querySelector<SVGCircleElement>(
    "[data-back-to-top-progress]",
  );
  const parallaxElements = Array.from(
    document.querySelectorAll<HTMLElement>("[data-scroll-parallax]"),
  );

  if (backToTopRing) {
    backToTopRing.style.strokeDasharray = `${BACK_TO_TOP_CIRCUMFERENCE.toFixed(2)}`;
    backToTopRing.style.strokeDashoffset = `${BACK_TO_TOP_CIRCUMFERENCE.toFixed(2)}`;
  }

  if (backToTopBtn) {
    backToTopBtn.hidden = false;
    backToTopBtn.dataset.visible = "false";
    backToTopBtn.setAttribute("aria-hidden", "true");
    backToTopBtn.tabIndex = -1;

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    });
  }

  if (!progressWrapper && !backToTopBtn && parallaxElements.length === 0) {
    return { parallaxElements };
  }

  let ticking = false;

  const update = (): void => {
    ticking = false;
    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const ratio = Math.max(0, Math.min(1, scrollY / maxScroll));
    const shouldUpdateParallax =
      parallaxElements.length > 0 && !prefersReducedMotion();
    const parallaxRects = shouldUpdateParallax
      ? parallaxElements.map((el) => el.getBoundingClientRect())
      : null;

    if (progressWrapper && progressBar) {
      progressWrapper.dataset.visible =
        scrollY > SCROLL_PROGRESS_THRESHOLD ? "true" : "false";
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (backToTopBtn) {
      const visible = scrollY > BACK_TO_TOP_THRESHOLD;
      if (backToTopBtn.dataset.visible !== String(visible)) {
        backToTopBtn.dataset.visible = visible ? "true" : "false";
        backToTopBtn.setAttribute("aria-hidden", visible ? "false" : "true");
        backToTopBtn.tabIndex = visible ? 0 : -1;
      }
      if (backToTopRing) {
        const offset = BACK_TO_TOP_CIRCUMFERENCE * (1 - ratio);
        backToTopRing.style.strokeDashoffset = `${offset.toFixed(2)}`;
      }
    }

    if (parallaxRects) {
      for (let i = 0; i < parallaxElements.length; i += 1) {
        const el = parallaxElements[i];
        const rect = parallaxRects[i];
        if (!el || !rect || rect.bottom <= 0 || rect.top >= vh) continue;

        const amplitudeRaw = Number.parseFloat(
          el.dataset.scrollParallax ?? "14",
        );
        const amplitude = Number.isFinite(amplitudeRaw) ? amplitudeRaw : 14;
        const centerOffset = (rect.top + rect.height / 2 - vh / 2) / (vh / 2);
        const clamped = Math.max(-1, Math.min(1, centerOffset));
        el.style.setProperty(
          "--parallax-y",
          `${(clamped * amplitude).toFixed(2)}px`,
        );
      }
    }
  };

  const requestTick = (): void => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };

  window.addEventListener("scroll", requestTick, { passive: true });
  window.addEventListener("resize", requestTick, { passive: true });

  requestTick();

  return { parallaxElements };
}

function initPointerSpotlight(): void {
  if (!supportsFinePointer() || prefersReducedMotion()) return;

  const targets = document.querySelectorAll<HTMLElement>("[data-spotlight]");
  for (const el of targets) {
    let rafId = 0;
    let lastX = 0;
    let lastY = 0;

    el.addEventListener(
      "pointermove",
      (event) => {
        if (prefersReducedMotion()) return;
        const rect = el.getBoundingClientRect();
        lastX = event.clientX - rect.left;
        lastY = event.clientY - rect.top;

        if (rafId !== 0) return;
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          el.style.setProperty("--spot-x", `${lastX.toFixed(1)}px`);
          el.style.setProperty("--spot-y", `${lastY.toFixed(1)}px`);
        });
      },
      { passive: true },
    );
  }
}

function initMagneticButtons(): HTMLElement[] {
  const buttons = Array.from(document.querySelectorAll<HTMLElement>(".pt-btn"));
  if (
    !supportsFinePointer() ||
    prefersReducedMotion() ||
    buttons.length === 0
  ) {
    return buttons;
  }

  for (const btn of buttons) {
    const reset = (): void => {
      btn.style.setProperty("--mag-x", "0px");
      btn.style.setProperty("--mag-y", "0px");
    };

    btn.addEventListener(
      "pointermove",
      (event) => {
        if (prefersReducedMotion()) return;
        const rect = btn.getBoundingClientRect();
        const relX = (event.clientX - rect.left) / rect.width - 0.5;
        const relY = (event.clientY - rect.top) / rect.height - 0.5;
        const magX = Math.max(-3.5, Math.min(3.5, relX * 7));
        const magY = Math.max(-2, Math.min(2, relY * 4));
        btn.style.setProperty("--mag-x", `${magX.toFixed(2)}px`);
        btn.style.setProperty("--mag-y", `${magY.toFixed(2)}px`);
      },
      { passive: true },
    );

    btn.addEventListener("pointerleave", reset, { passive: true });
    btn.addEventListener("blur", reset, { passive: true });
  }

  return buttons;
}

export function initMotion(): void {
  const root = document.documentElement;
  root.dataset.motionHydrated = "true";

  const { disconnect, elements: revealElements } = initScrollReveal();
  const { parallaxElements } = initScrollEffects();
  initPointerSpotlight();
  const magneticButtons = initMagneticButtons();

  const media = getReducedMotionQuery();
  if (media) {
    media.addEventListener("change", (event) => {
      if (!event.matches) return;
      delete root.dataset.motion;
      disconnect();
      revealImmediately(revealElements);
      for (const el of parallaxElements) {
        el.style.removeProperty("--parallax-y");
      }
      for (const btn of magneticButtons) {
        btn.style.removeProperty("--mag-x");
        btn.style.removeProperty("--mag-y");
      }
    });
  }
}
