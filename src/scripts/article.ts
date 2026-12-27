function initReadingProgress(): void {
  const bar = document.querySelector<HTMLElement>("[data-reading-progress]");
  const fill = document.querySelector<HTMLElement>(
    "[data-reading-progress-fill]",
  );
  if (!bar || !fill) return;

  let ticking = false;

  const update = (): void => {
    ticking = false;
    const article = document.querySelector<HTMLElement>("article.prose");
    if (!article) return;

    const rect = article.getBoundingClientRect();
    const total = Math.max(1, article.offsetHeight - window.innerHeight * 0.65);
    const scrolled = Math.min(total, Math.max(0, -rect.top));
    const ratio = Math.max(0, Math.min(1, scrolled / total));
    const percent = Math.round(ratio * 100);

    bar.setAttribute("aria-valuenow", String(percent));
    fill.style.transform = `scaleX(${ratio.toFixed(4)})`;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    },
    { passive: true },
  );

  update();
}

function initTocHighlight(): void {
  const tocLinks =
    document.querySelectorAll<HTMLAnchorElement>("[data-toc-link]");
  if (tocLinks.length === 0) return;

  const headingIds = Array.from(
    new Set(
      Array.from(tocLinks)
        .map((link) => link.getAttribute("href")?.replace(/^#/, "") ?? "")
        .filter(Boolean),
    ),
  );

  const headings = headingIds
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null);

  if (headings.length === 0 || !("IntersectionObserver" in window)) return;

  const setActive = (activeId: string): void => {
    for (const link of tocLinks) {
      const targetId = link.getAttribute("href")?.replace(/^#/, "");
      link.dataset.active = targetId === activeId ? "true" : "false";
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      }
    },
    { rootMargin: "-15% 0px -70% 0px", threshold: 0 },
  );

  for (const heading of headings) {
    observer.observe(heading);
  }
}

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Tenta fallback abaixo
  }

  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function initCopyLink(): void {
  const buttons =
    document.querySelectorAll<HTMLButtonElement>("[data-copy-link]");
  const statusEl = document.querySelector<HTMLElement>("[data-copy-status]");

  for (const btn of buttons) {
    let resetTimer: number | undefined;

    btn.addEventListener("click", async () => {
      const ok = await copyTextSafe(window.location.href);
      if (!ok) return;

      const defaultLabel = btn.dataset.labelDefault ?? "Copiar link";
      const copiedLabel = btn.dataset.labelCopied ?? "Link copiado!";
      btn.textContent = copiedLabel;
      btn.dataset.copied = "true";
      if (statusEl) {
        statusEl.textContent = copiedLabel;
      }

      if (resetTimer !== undefined) {
        window.clearTimeout(resetTimer);
      }
      resetTimer = window.setTimeout(() => {
        btn.textContent = defaultLabel;
        delete btn.dataset.copied;
        if (statusEl) statusEl.textContent = "";
      }, 2500);
    });
  }
}

function initBlogFilters(): void {
  const buttons =
    document.querySelectorAll<HTMLButtonElement>("[data-blog-filter]");
  const cards = document.querySelectorAll<HTMLElement>(
    "[data-blog-grid] > .pt-article-card",
  );
  if (buttons.length === 0 || cards.length === 0) return;

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const filter = button.dataset.blogFilter ?? "__all__";
      for (const b of buttons) {
        b.setAttribute("aria-pressed", b === button ? "true" : "false");
      }
      let visibleIndex = 0;
      for (const card of cards) {
        const category = card.dataset.category ?? "";
        const visible = filter === "__all__" || category === filter;
        card.hidden = !visible;
        if (visible) {
          card.dataset.revealed = "true";
          card.dataset.revealDone = "true";
          delete card.dataset.filterEnter;
          card.style.setProperty(
            "--filter-delay",
            `${Math.min(visibleIndex * 45, 270)}ms`,
          );
          void card.offsetWidth;
          card.dataset.filterEnter = "true";
          visibleIndex += 1;
        } else {
          delete card.dataset.filterEnter;
        }
      }
    });
  }
}

export function initArticleFeatures(): void {
  initReadingProgress();
  initTocHighlight();
  initCopyLink();
  initBlogFilters();
}
