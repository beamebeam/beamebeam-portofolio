import { execSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";

const DIST = join(process.cwd(), "dist");
const read = (p: string) => readFileSync(join(DIST, p), "utf8");
const count = (html: string, needle: string) => html.split(needle).length - 1;

function htmlFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return htmlFiles(p);
    return p.endsWith(".html") ? [p] : [];
  });
}

beforeAll(() => {
  execSync("npx astro build", {
    cwd: process.cwd(),
    env: { ...process.env, SITE_URL: "https://contoh.test" },
    stdio: "pipe",
  });
});

describe("galeri", () => {
  it("memuat semua project contoh dengan tautan ke halamannya", () => {
    const html = read("index.html");
    for (const slug of ["contoh-tiga-gambar", "contoh-dua-gambar", "contoh-tanpa-link"]) {
      expect(html).toContain(`href="/projects/${slug}"`);
    }
    expect(html).toContain("data-empty");
  });
  it("thumbnail memakai lazy loading", () => {
    const imgs = read("index.html").match(/<img[^>]*data-thumb[^>]*>/g) ?? [];
    expect(imgs.length).toBe(3);
    for (const tag of imgs) expect(tag).toContain('loading="lazy"');
  });
});

describe("halaman project", () => {
  it("3 gambar dan 3 link", () => {
    const html = read("projects/contoh-tiga-gambar/index.html");
    expect(count(html, "data-project-img")).toBe(3);
    expect(count(html, "data-project-link")).toBe(3);
    expect(html).toContain("Lihat project ini di");
  });
  it("2 gambar", () => {
    expect(count(read("projects/contoh-dua-gambar/index.html"), "data-project-img")).toBe(2);
  });
  it("tanpa link: tidak ada judul bagian link", () => {
    const html = read("projects/contoh-tanpa-link/index.html");
    expect(html).not.toContain("Lihat project ini di");
    expect(count(html, "data-project-img")).toBe(1);
  });
  it("og:image absolut dari SITE_URL", () => {
    for (const slug of ["contoh-tiga-gambar", "contoh-dua-gambar", "contoh-tanpa-link"]) {
      expect(read(`projects/${slug}/index.html`)).toMatch(
        /<meta property="og:image" content="https:\/\/contoh\.test\//,
      );
    }
  });
  it("gambar setelah yang pertama memakai lazy loading", () => {
    const tags =
      read("projects/contoh-tiga-gambar/index.html").match(/<img[^>]*data-project-img[^>]*>/g) ?? [];
    for (const tag of tags.slice(1)) expect(tag).toContain('loading="lazy"');
  });
});

describe("about dan contact", () => {
  it("about memuat tombol CV dan LinkedIn", () => {
    const html = read("about/index.html");
    expect(html).toContain('href="/cv.pdf"');
    expect(html).toContain("linkedin.com");
  });
  it("contact memuat mailto", () => {
    expect(read("contact/index.html")).toContain("mailto:");
  });
});

describe("aksesibilitas dan gambar", () => {
  it("semua img punya alt tidak kosong, width, dan height", () => {
    for (const file of htmlFiles(DIST)) {
      const imgs = readFileSync(file, "utf8").match(/<img[^>]*>/g) ?? [];
      for (const tag of imgs) {
        expect(tag, file).toMatch(/alt="[^"]+"/);
        expect(tag, file).toMatch(/width="\d+"/);
        expect(tag, file).toMatch(/height="\d+"/);
      }
    }
  });
  it("tombol burger punya aria-label", () => {
    const tag = read("index.html").match(/<button[^>]*data-menu-toggle[^>]*>/)?.[0] ?? "";
    expect(tag).toContain("aria-label=");
  });
  it("file publik tersedia", () => {
    expect(existsSync(join(DIST, "cv.pdf"))).toBe(true);
    expect(existsSync(join(DIST, "foto.png"))).toBe(true);
  });
});
