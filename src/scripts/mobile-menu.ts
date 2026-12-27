export function initMobileMenu(): void {
  const button = document.querySelector<HTMLButtonElement>(
    "[data-mobile-menu-btn]",
  );
  const drawer = document.querySelector<HTMLElement>("[data-mobile-drawer]");
  if (!button || !drawer) return;

  const setOpen = (open: boolean, returnFocus = false): void => {
    button.setAttribute("aria-expanded", open ? "true" : "false");
    const openLabel = button.dataset.labelOpen ?? "Abrir menu";
    const closeLabel = button.dataset.labelClose ?? "Fechar menu";
    button.setAttribute("aria-label", open ? closeLabel : openLabel);
    drawer.hidden = !open;
    if (!open && returnFocus) {
      button.focus();
    }
  };

  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.hidden) {
      setOpen(false, true);
    }
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (
      !drawer.hidden &&
      target instanceof Node &&
      !drawer.contains(target) &&
      !button.contains(target)
    ) {
      setOpen(false);
    }
  });

  const links = drawer.querySelectorAll<HTMLAnchorElement>("a[href]");
  for (const link of links) {
    link.addEventListener("click", () => {
      setOpen(false);
    });
  }
}
