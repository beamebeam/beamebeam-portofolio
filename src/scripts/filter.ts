import {
  categoryToParam,
  parseCategoryParam,
  type Category,
} from "../lib/projects";

// Menampilkan kartu yang cocok dengan kategori. Mengembalikan jumlah kartu terlihat.
export function applyFilter(root: ParentNode, c: Category | "all"): number {
  const key = c === "all" ? "all" : categoryToParam(c);
  let visible = 0;

  root.querySelectorAll<HTMLElement>("[data-card]").forEach((card) => {
    const show = key === "all" || card.dataset.category === key;
    card.hidden = !show;
    if (show) visible++;
  });

  root.querySelectorAll<HTMLElement>("[data-filter]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.filter === key));
  });

  const empty = root.querySelector<HTMLElement>("[data-empty]");
  if (empty) empty.hidden = visible > 0;

  return visible;
}

export function initFilter(): void {
  const initial = parseCategoryParam(
    new URLSearchParams(location.search).get("kategori"),
  );
  applyFilter(document, initial);

  document.querySelectorAll<HTMLElement>("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.dataset.filter ?? "all";
      const category = value === "all" ? "all" : parseCategoryParam(value);
      applyFilter(document, category);

      const url = new URL(location.href);
      if (category === "all") url.searchParams.delete("kategori");
      else url.searchParams.set("kategori", value);
      history.replaceState(null, "", url);
    });
  });
}
