// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import { applyFilter } from "../src/scripts/filter";

describe("applyFilter", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <button data-filter="all" aria-pressed="true">Semua</button>
      <button data-filter="uiux" aria-pressed="false">UI/UX</button>
      <button data-filter="graphic" aria-pressed="false">Graphic</button>
      <ul>
        <li data-card data-category="graphic">a</li>
        <li data-card data-category="uiux">b</li>
        <li data-card data-category="graphic">c</li>
      </ul>
      <p data-empty hidden>Kosong</p>`;
  });

  const cards = () => [...document.querySelectorAll<HTMLElement>("[data-card]")];
  const pressed = (v: string) =>
    document.querySelector(`[data-filter="${v}"]`)!.getAttribute("aria-pressed");

  it("Graphic menyembunyikan UI/UX dan mengembalikan 2", () => {
    expect(applyFilter(document, "Graphic")).toBe(2);
    expect(cards().map((c) => c.hidden)).toEqual([false, true, false]);
    expect(pressed("graphic")).toBe("true");
    expect(pressed("all")).toBe("false");
  });

  it("all menampilkan semua", () => {
    applyFilter(document, "Graphic");
    expect(applyFilter(document, "all")).toBe(3);
    expect(cards().every((c) => !c.hidden)).toBe(true);
    expect(pressed("all")).toBe("true");
  });

  it("kategori tanpa kartu menampilkan pesan kosong", () => {
    document.querySelectorAll("[data-category='uiux']").forEach((e) => e.remove());
    expect(applyFilter(document, "UI/UX")).toBe(0);
    expect(document.querySelector<HTMLElement>("[data-empty]")!.hidden).toBe(false);
  });

  it("pesan kosong tersembunyi saat ada hasil", () => {
    applyFilter(document, "Graphic");
    expect(document.querySelector<HTMLElement>("[data-empty]")!.hidden).toBe(true);
  });
});
