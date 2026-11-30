// Menu burger (HP). Di desktop menu selalu tampil lewat CSS.
export function setupMenu(root: Document | HTMLElement = document): void {
  const toggle = root.querySelector<HTMLButtonElement>("[data-menu-toggle]");
  const menu = root.querySelector<HTMLElement>("[data-menu]");
  if (!toggle || !menu) return;

  const set = (open: boolean) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
  };

  set(false);
  toggle.addEventListener("click", () =>
    set(toggle.getAttribute("aria-expanded") !== "true"),
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") set(false);
  });
}
