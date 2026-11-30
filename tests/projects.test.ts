import { describe, expect, it } from "vitest";
import { z } from "zod";
import {
  filterByCategory,
  parseCategoryParam,
  sortProjects,
  categoryToParam,
} from "../src/lib/projects";
import { projectSchema } from "../src/lib/project-schema";

describe("parseCategoryParam", () => {
  it("memetakan nilai URL ke kategori", () => {
    expect(parseCategoryParam("graphic")).toBe("Graphic");
    expect(parseCategoryParam("uiux")).toBe("UI/UX");
  });
  it("nilai tak dikenal atau kosong menjadi all", () => {
    expect(parseCategoryParam("xyz")).toBe("all");
    expect(parseCategoryParam(null)).toBe("all");
    expect(parseCategoryParam("")).toBe("all");
  });
  it("categoryToParam kebalikan dari parse", () => {
    expect(categoryToParam("UI/UX")).toBe("uiux");
    expect(categoryToParam("Graphic")).toBe("graphic");
  });
});

describe("sortProjects", () => {
  const items = [
    { id: "a", data: { order: 2, year: 2020 } },
    { id: "b", data: { order: 1, year: 2021 } },
    { id: "c", data: { order: 1, year: 2024 } },
  ];
  it("order naik, lalu year turun", () => {
    expect(sortProjects(items).map((i) => i.id)).toEqual(["c", "b", "a"]);
  });
  it("tidak mengubah array asal", () => {
    sortProjects(items);
    expect(items.map((i) => i.id)).toEqual(["a", "b", "c"]);
  });
});

describe("filterByCategory", () => {
  const items = [
    { id: "1", data: { category: "Graphic" as const } },
    { id: "2", data: { category: "UI/UX" as const } },
    { id: "3", data: { category: "Graphic" as const } },
  ];
  it("all mengembalikan semua", () => {
    expect(filterByCategory(items, "all")).toHaveLength(3);
  });
  it("memfilter per kategori", () => {
    expect(filterByCategory(items, "Graphic").map((i) => i.id)).toEqual(["1", "3"]);
    expect(filterByCategory(items, "UI/UX")).toHaveLength(1);
  });
});

describe("projectSchema", () => {
  const schema = projectSchema({ image: () => z.any() });
  const base = {
    title: "T",
    category: "UI/UX",
    year: 2025,
    role: "Designer",
    images: [{ src: "a.png", alt: "alt" }],
  };

  it("menerima 1 gambar dan link kosong", () => {
    const r = schema.parse(base);
    expect(r.links).toEqual([]);
    expect(r.tools).toEqual([]);
    expect(r.order).toBe(0);
  });
  it("menolak 0 gambar", () => {
    expect(schema.safeParse({ ...base, images: [] }).success).toBe(false);
  });
  it("menolak 4 gambar", () => {
    const four = Array.from({ length: 4 }, () => ({ src: "a.png", alt: "alt" }));
    expect(schema.safeParse({ ...base, images: four }).success).toBe(false);
  });
  it("menolak alt kosong", () => {
    expect(
      schema.safeParse({ ...base, images: [{ src: "a.png", alt: "" }] }).success,
    ).toBe(false);
  });
  it("menolak kategori di luar daftar", () => {
    expect(schema.safeParse({ ...base, category: "Lain" }).success).toBe(false);
  });
  it("menerima banyak link, menolak url tidak valid", () => {
    const many = Array.from({ length: 20 }, (_, i) => ({
      label: `L${i}`,
      url: `https://example.com/${i}`,
    }));
    expect(schema.safeParse({ ...base, links: many }).success).toBe(true);
    expect(
      schema.safeParse({ ...base, links: [{ label: "x", url: "bukan-url" }] }).success,
    ).toBe(false);
  });
});
