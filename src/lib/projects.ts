import { CATEGORY_VALUES } from "./project-schema";

export type Category = (typeof CATEGORY_VALUES)[number];

export const CATEGORIES: readonly Category[] = CATEGORY_VALUES;

export function categoryToParam(c: Category): "uiux" | "graphic" {
  return c === "UI/UX" ? "uiux" : "graphic";
}

// Nilai tak dikenal atau kosong -> "all" (tampilkan semua).
export function parseCategoryParam(raw: string | null): Category | "all" {
  if (raw === "uiux") return "UI/UX";
  if (raw === "graphic") return "Graphic";
  return "all";
}

// order naik, lalu year turun. Tidak mengubah array asal.
export function sortProjects<T extends { data: { order: number; year: number } }>(
  items: T[],
): T[] {
  return [...items].sort(
    (a, b) => a.data.order - b.data.order || b.data.year - a.data.year,
  );
}

export function filterByCategory<T extends { data: { category: Category } }>(
  items: T[],
  c: Category | "all",
): T[] {
  return c === "all" ? [...items] : items.filter((i) => i.data.category === c);
}
