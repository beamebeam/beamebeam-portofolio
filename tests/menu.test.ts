// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import { setupMenu } from "../src/scripts/menu";

describe("setupMenu", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <button data-menu-toggle aria-expanded="false" aria-label="Buka menu">☰</button>
      <nav data-menu><a href="/">Portofolio</a></nav>`;
    setupMenu(document);
  });

  const toggle = () => document.querySelector<HTMLButtonElement>("[data-menu-toggle]")!;
  const menu = () => document.querySelector<HTMLElement>("[data-menu]")!;

  it("awalnya tertutup", () => {
    expect(toggle().getAttribute("aria-expanded")).toBe("false");
    expect(menu().hidden).toBe(true);
  });

  it("klik membuka lalu menutup", () => {
    toggle().click();
    expect(toggle().getAttribute("aria-expanded")).toBe("true");
    expect(menu().hidden).toBe(false);
    toggle().click();
    expect(toggle().getAttribute("aria-expanded")).toBe("false");
    expect(menu().hidden).toBe(true);
  });

  it("Escape menutup menu yang terbuka", () => {
    toggle().click();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(menu().hidden).toBe(true);
    expect(toggle().getAttribute("aria-expanded")).toBe("false");
  });
});
