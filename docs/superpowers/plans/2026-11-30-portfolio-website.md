# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bangun website portofolio statis (dark mode, sidebar, galeri project, halaman project, About/CV singkat, Contact) untuk desainer UI/UX dan graphic.

**Architecture:** Astro 5 (static output). Satu folder per project di `content/projects/<slug>/` berisi `index.md` (frontmatter + deskripsi) dan 1-3 gambar; slug = nama folder. Logika murni (urut, filter, parse kategori) ada di `src/lib/` dan dites dengan Vitest. JavaScript di browser hanya untuk filter kategori dan menu burger.

**Tech Stack:** Astro 5, TypeScript, CSS biasa (tanpa framework CSS), Vitest + jsdom, `astro:assets` untuk optimasi gambar.

**Spec:** `docs/superpowers/specs/2026-11-30-portfolio-website-design.md`

> **Catatan lingkungan:** sesi ini tidak punya akses jaringan untuk `npm install`. Eksekusi harus berjalan di tempat `npm install` bisa jalan (komputer pemilik atau sesi dengan jaringan aktif).

## Global Constraints

- Dark mode saja, tanpa tombol ganti mode terang.
- Aksen warna hanya hijau (tombol utama, penanda aktif) dan biru (link, info). Latar dominan hitam.
- Gaya: garis tipis (hairline), latar titik-titik (dot grid), label kecil huruf kapital monospace.
- Kategori awal persis: `UI/UX` dan `Graphic`. Nilai di URL: `uiux` dan `graphic`.
- Gambar per project: minimal 1, maksimal 3. Setiap gambar wajib punya `alt`. Link per project: tidak dibatasi (boleh nol).
- Slug URL diambil dari nama folder project. Tidak ada kolom slug.
- Halaman: `/` (galeri), `/projects/<slug>`, `/about`, `/contact`.
- Sidebar (desktop) dan bagian atas (HP) muncul di semua halaman. Di HP: foto, nama, perkenalan singkat, dan tombol CV tetap di atas; navigasi masuk tombol burger.
- JavaScript klien hanya untuk filter kategori dan menu burger. Tanpa JS, semua project tetap tampil.
- Situs di root domain (tanpa base path). Alamat situs akhir dari satu pengaturan: env `SITE_URL`.
- Gambar: responsif, lazy loading, dimensi eksplisit. Teks, aksen, dan fokus keyboard memenuhi kontras yang terbaca di latar gelap.
- Konten awal memakai placeholder yang jelas bertanda contoh.

## Review Focus

1. `?kategori=` berisi nilai tak dikenal (misalnya `?kategori=xyz`): tampilkan semua project, jangan kosong atau error.
2. Project dengan 1 atau 2 gambar (bukan 3): layout tetap rapi, tanpa kotak kosong.
3. Project tanpa link: tidak ada judul "Lihat project ini di" yang menggantung.
4. Judul panjang dan 20 link di lebar 360px: teks membungkus, tidak ada scroll horizontal.
5. Kategori tanpa project, atau frontmatter tanpa `alt`/lebih dari 3 gambar: pesan kosong yang jelas di galeri, dan build gagal dengan pesan yang jelas untuk data salah.

---

### Task 1: Scaffold, skema konten, dan logika project

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `.gitignore` (isi: `node_modules`, `dist`, `.astro`, `.superpowers`)
- Create: `src/content.config.ts`, `src/lib/project-schema.ts` (berisi `projectSchema` dan `CATEGORY_VALUES`, murni agar bisa dites), `src/lib/projects.ts`, `src/site.config.ts`
- Create: `content/projects/contoh-tiga-gambar/index.md`, `content/projects/contoh-dua-gambar/index.md`, `content/projects/contoh-tanpa-link/index.md` (+ gambar placeholder `1.png`, `2.png`, `3.png` di folder masing-masing, jumlah sesuai namanya)
- Test: `tests/projects.test.ts`

**Interfaces:**
- Produces (`src/lib/projects.ts`):
  - `export type Category = "UI/UX" | "Graphic"`
  - `export const CATEGORIES: readonly Category[]`
  - `export function categoryToParam(c: Category): "uiux" | "graphic"`
  - `export function parseCategoryParam(raw: string | null): Category | "all"` (nilai tak dikenal atau null menghasilkan `"all"`)
  - `export function sortProjects<T extends { data: { order: number; year: number } }>(items: T[]): T[]` (order naik, lalu year turun; tidak mengubah array asal)
  - `export function filterByCategory<T extends { data: { category: Category } }>(items: T[], c: Category | "all"): T[]`
- Produces (`src/lib/project-schema.ts`, dipakai oleh `src/content.config.ts`): `export const projectSchema = ({ image }: { image: () => z.ZodTypeAny }) => z.object({...})` dan koleksi `projects` yang memuat `content/projects/*/index.md`; id entri = nama folder (`generateId: ({ entry }) => entry.split("/")[0]`).
- Produces (`src/site.config.ts`): `export const SITE: { name: string; bio: string; photo: string; email: string; linkedin: string; cvPath: string; socials: { label: string; url: string }[] }` dengan nilai placeholder; `siteUrl` dibaca dari `import.meta.env.SITE_URL`.

Skema frontmatter: `title: string`, `category: "UI/UX" | "Graphic"`, `year: number`, `role: string`, `tools: string[]`, `order: number` (default 0), `links: { label: string; url: string (valid URL) }[]` (default `[]`), `images: { src: image(); alt: string (tidak kosong) }[]` dengan `.min(1).max(3)`.

- [ ] **Step 1: `git init`, buat proyek Astro 5 minimal (output `static`), pasang `vitest` dan `jsdom`. Tambah script `test` dan `build` di `package.json`.**
- [ ] **Step 2: Tulis tes gagal di `tests/projects.test.ts`**
  - `parseCategoryParam("graphic")` = `"Graphic"`, `("uiux")` = `"UI/UX"`, `("xyz")` = `"all"`, `(null)` = `"all"`
  - `sortProjects` mengurutkan `order` naik lalu `year` turun, dan array asal tidak berubah
  - `filterByCategory(items, "all")` mengembalikan semua; `"Graphic"` hanya yang Graphic
  - `projectSchema({ image: () => z.any() })` menolak `images: []`, menolak 4 gambar, menolak `alt: ""`, menerima `links` kosong
- [ ] **Step 3: Jalankan `npx vitest run tests/projects.test.ts`. Harapan: GAGAL (modul belum ada).**
- [ ] **Step 4: Implementasikan `src/lib/projects.ts` dan `projectSchema` di `src/content.config.ts` sesuai Interfaces.**
- [ ] **Step 5: Buat tiga project contoh (3 gambar dan 3 link; 2 gambar dan 1 link; 1 gambar dan 0 link), kategori dicampur, gambar placeholder jelas berlabel "contoh". Isi `src/site.config.ts` dengan placeholder.**
- [ ] **Step 6: Jalankan `npx vitest run` dan `npx astro build`. Harapan: tes lulus, build selesai tanpa error skema.**
- [ ] **Step 7: Commit** `feat: scaffold, content schema, project helpers`

### Task 2: Gaya global, layout, sidebar, dan menu burger

**Files:**
- Create: `src/styles/global.css`, `src/layouts/Base.astro`, `src/components/Sidebar.astro`, `src/scripts/menu.ts`
- Test: `tests/menu.test.ts` (lingkungan jsdom)

**Interfaces:**
- Consumes: `SITE` dari `src/site.config.ts`.
- Produces: `Base.astro` dengan props `{ title: string; description?: string; ogImage?: string; current: "portofolio" | "about" | "contact" | "project" }` dan slot default untuk konten kanan. `Sidebar.astro` dengan prop `current` yang sama.
- Produces (`src/scripts/menu.ts`): `export function setupMenu(root: Document | HTMLElement): void`. Tombol `[data-menu-toggle]` men-toggle atribut `aria-expanded` dan `hidden` pada `[data-menu]`.

- [ ] **Step 1: Tulis tes jsdom `tests/menu.test.ts`:** setelah `setupMenu`, klik tombol mengubah `aria-expanded` dari `"false"` ke `"true"` dan menampilkan `[data-menu]`; klik kedua menutupnya; menekan `Escape` menutup menu terbuka.
- [ ] **Step 2: Jalankan tes. Harapan: GAGAL.**
- [ ] **Step 3: Implementasikan `setupMenu` di `src/scripts/menu.ts`.**
- [ ] **Step 4: Buat `global.css`:** variabel warna (latar hampir hitam, garis tipis, hijau, biru), latar dot grid, kelas label monospace huruf kapital kecil, fokus keyboard terlihat. Pilih font sans untuk teks dan monospace untuk label; nilai pasti warna dan ukuran ditentukan pembangun dengan kontras terbaca.
- [ ] **Step 5: Buat `Base.astro` (meta title, description, Open Graph memakai `ogImage` dan `SITE_URL`) dan `Sidebar.astro`.** Desktop: kolom kiri tetap berisi foto, nama, bio, lalu tombol Portofolio, About, Contact, Download CV (`SITE.cvPath`), LinkedIn (`SITE.linkedin`). Lebar HP: foto, nama, bio, dan tombol CV tetap di atas; Portofolio, About, Contact, LinkedIn masuk `[data-menu]` dengan tombol burger berlabel `aria-label`. Penanda aktif memakai hijau.
- [ ] **Step 6: Jalankan `npx vitest run` dan `npx astro build`. Harapan: lulus.**
- [ ] **Step 7: Commit** `feat: dark layout, sidebar, mobile menu`

### Task 3: Galeri dan filter kategori

**Files:**
- Create: `src/pages/index.astro`, `src/components/ProjectCard.astro`, `src/scripts/filter.ts`
- Test: `tests/filter.test.ts` (jsdom)

**Interfaces:**
- Consumes: `sortProjects`, `CATEGORIES`, `categoryToParam`, `parseCategoryParam`, `Category`; koleksi `projects`; `Base.astro`.
- Produces (`src/scripts/filter.ts`):
  - `export function applyFilter(root: ParentNode, c: Category | "all"): number` — memberi atribut `hidden` pada `[data-card]` yang `data-category`-nya tidak cocok, menandai tombol `[data-filter]` aktif dengan `aria-pressed="true"`, menampilkan `[data-empty]` bila hasil 0, mengembalikan jumlah kartu terlihat.
  - `export function initFilter(): void` — membaca `location.search` (`kategori`) saat load, memasang klik pada tombol, dan memperbarui URL lewat `history.replaceState` (`?kategori=graphic`; "Semua" menghapus parameter).
- `ProjectCard.astro` menerima `{ slug: string; title: string; category: Category; year: number; image: ImageMetadata; alt: string }`, tertaut ke `/projects/<slug>`, thumbnail dari gambar pertama dengan lebar dan tinggi eksplisit dan `loading="lazy"`.

- [ ] **Step 1: Tulis tes jsdom:** `applyFilter` pada DOM dengan 3 kartu (2 Graphic, 1 UI/UX): `"Graphic"` menyembunyikan 1 dan mengembalikan 2; `"all"` menampilkan semua dan mengembalikan 3; kategori tanpa kartu mengembalikan 0 dan membuat `[data-empty]` terlihat; tombol aktif memiliki `aria-pressed="true"`.
- [ ] **Step 2: Jalankan tes. Harapan: GAGAL.**
- [ ] **Step 3: Implementasikan `src/scripts/filter.ts`.**
- [ ] **Step 4: Buat `index.astro`:** tombol "Semua" dan satu tombol per `CATEGORIES`, grid kartu (terurut `sortProjects`), blok `[data-empty]` tersembunyi berisi pesan kosong, dan `<script>` yang memanggil `initFilter`. Tanpa JS semua kartu tetap tampil.
- [ ] **Step 5: Jalankan `npx vitest run` dan `npx astro build`. Harapan: lulus; `dist/index.html` memuat ketiga project contoh.**
- [ ] **Step 6: Commit** `feat: gallery with category filter`

### Task 4: Halaman project

**Files:**
- Create: `src/pages/projects/[slug].astro`, `src/components/ProjectImages.astro`
- Test: `tests/build.test.ts` (menjalankan `astro build` lalu membaca `dist/`)

**Interfaces:**
- Consumes: koleksi `projects` (`getStaticPaths` memakai `id` sebagai `slug`), `Base.astro` (`ogImage` diisi gambar pertama project, URL absolut dari `SITE_URL`).
- Produces: `ProjectImages.astro` dengan prop `{ images: { src: ImageMetadata; alt: string }[] }` (panjang 1-3).

Isi halaman: tautan "Kembali ke portofolio", judul, gambar, deskripsi (isi markdown), keterangan (peran, tahun, tools, kategori) di samping deskripsi, dan daftar tombol link. Susunan gambar: gambar pertama besar; gambar kedua dan ketiga dalam dua kolom di bawahnya; bila hanya dua gambar, gambar kedua satu kolom penuh; bila satu, hanya gambar besar. Gambar ditampilkan utuh (tidak dipotong), tersusun ke bawah, tanpa carousel. Bagian "Lihat project ini di" hanya dirender bila `links.length > 0`; tiap link dibuka di tab baru dengan `rel="noopener noreferrer"`.

- [ ] **Step 1: Tulis `tests/build.test.ts`:** jalankan `astro build` sekali, lalu periksa: `dist/projects/contoh-tiga-gambar/index.html` memuat 3 `<img>` project dan 3 tombol link; `contoh-dua-gambar` memuat 2 `<img>`; `contoh-tanpa-link` tidak memuat teks "Lihat project ini di"; ketiganya memuat `og:image` berawalan `SITE_URL` (set `SITE_URL=https://contoh.test` untuk tes).
- [ ] **Step 2: Jalankan tes. Harapan: GAGAL (halaman belum ada).**
- [ ] **Step 3: Implementasikan `ProjectImages.astro` dan `[slug].astro` sesuai di atas.**
- [ ] **Step 4: Jalankan `npx vitest run`. Harapan: lulus.**
- [ ] **Step 5: Commit** `feat: project detail page`

### Task 5: About (CV singkat) dan Contact

**Files:**
- Create: `content/about.json`, `src/lib/about.ts`, `src/pages/about.astro`, `src/pages/contact.astro`
- Test: `tests/about.test.ts`; tambah pemeriksaan di `tests/build.test.ts`

**Interfaces:**
- Produces (`src/lib/about.ts`):
  - `export type About = { summary: string; experience: { role: string; org: string; period: string; points: string[] }[]; skills: string[]; education: { school: string; degree: string; period: string }[] }`
  - `export function parseAbout(raw: unknown): About` — melempar galat bila bentuk salah (validasi zod).
  - `export const about: About` — hasil `parseAbout` atas isi `content/about.json`.
- Consumes: `SITE` (cvPath, linkedin, email, socials), `Base.astro`.

- [ ] **Step 1: Tulis `tests/about.test.ts`:** `parseAbout` menerima isi `content/about.json` placeholder; melempar galat bila `summary` hilang atau `experience` bukan array.
- [ ] **Step 2: Jalankan tes. Harapan: GAGAL.**
- [ ] **Step 3: Implementasikan `parseAbout` dan isi `content/about.json` dengan placeholder berlabel contoh.**
- [ ] **Step 4: Buat `about.astro`:** ringkasan, pengalaman, skill, pendidikan; tombol hijau "Download CV (PDF)" ke `SITE.cvPath` dan tombol biru "LinkedIn" ke `SITE.linkedin`. Buat `contact.astro`: email (`mailto:`) dan daftar `SITE.socials`, tanpa form.
- [ ] **Step 5: Tambah di `tests/build.test.ts`:** `dist/about/index.html` memuat tombol CV dan LinkedIn; `dist/contact/index.html` memuat `mailto:`.
- [ ] **Step 6: Jalankan `npx vitest run`. Harapan: lulus.**
- [ ] **Step 7: Commit** `feat: about and contact pages`

### Task 6: Pengerasan responsif dan aksesibilitas, panduan penggunaan

**Files:**
- Modify: `src/styles/global.css`, komponen yang perlu penyesuaian
- Create: `README.md`
- Test: `tests/build.test.ts` (tambahan)

- [ ] **Step 1: Tambah ke `tests/build.test.ts`:** semua `<img>` di `dist/` memiliki `alt` tidak kosong dan atribut `width` dan `height`; semua `<img>` setelah gambar pertama di halaman memakai `loading="lazy"`; tombol burger di `dist/index.html` memiliki `aria-label`.
- [ ] **Step 2: Jalankan tes. Harapan: GAGAL pada bagian yang belum terpenuhi; perbaiki komponen terkait sampai lulus.**
- [ ] **Step 3: Tambah project uji sementara dengan judul 120 karakter dan 20 link; periksa manual di lebar 360px bahwa tidak ada scroll horizontal dan teks membungkus (pakai alat responsif browser); hapus project uji.**
- [ ] **Step 4: Periksa manual di 360px, 768px, dan 1280px:** sidebar jadi bagian atas dengan burger di bawah 768px; grid 1 kolom di HP, 2-3 kolom di layar lebih lebar; fokus keyboard terlihat di semua tombol.
- [ ] **Step 5: Tulis `README.md`:** cara menambah project (salin folder `content/projects/contoh-tiga-gambar`, ubah nama folder menjadi slug yang diinginkan, isi frontmatter, ganti gambar), cara mengganti foto, bio, file CV (`public/`), dan `content/about.json`; cara build (`npm run build`, hasil di `dist/`); `SITE_URL` harus diisi alamat situs akhir sebelum deploy; panduan deploy ke hosting statis gratis (build command `npm run build`, output `dist`).
- [ ] **Step 6: Jalankan `npx vitest run` dan `npx astro build`. Harapan: lulus.**
- [ ] **Step 7: Commit** `feat: responsive and accessibility pass, README`
