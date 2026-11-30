import { describe, expect, it } from "vitest";
import raw from "../content/about.json";
import { parseAbout } from "../src/lib/about";

describe("parseAbout", () => {
  it("menerima isi content/about.json", () => {
    const a = parseAbout(raw);
    expect(a.summary.length).toBeGreaterThan(0);
    expect(Array.isArray(a.experience)).toBe(true);
  });
  it("melempar galat bila summary hilang", () => {
    const { summary, ...rest } = raw as Record<string, unknown>;
    expect(() => parseAbout(rest)).toThrow();
  });
  it("melempar galat bila experience bukan array", () => {
    expect(() => parseAbout({ ...raw, experience: "salah" })).toThrow();
  });
});
