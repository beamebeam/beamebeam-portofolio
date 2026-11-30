# Website portofolio (UI/UX dan graphic designer)

Website portofolio personal bergaya gelap: sidebar berisi profil dan menu, galeri project dengan filter kategori, halaman tersendiri untuk tiap project, halaman About (CV singkat), dan Contact. Dibangun dengan [Astro](https://astro.build) sebagai website statis (cepat, gratis di-hosting, tanpa server).

Dokumen desain dan rencana pembangunan ada di `docs/superpowers/`.

> **Status:** kode ditulis tanpa bisa dijalankan di lingkungan penulisnya (tidak ada akses `npm install`). Build pertama di Cloudflare Pages atau Netlify, atau `npm run build` di komputermu, adalah uji pertamanya. Kalau ada galat, kirim pesan galatnya untuk diperbaiki.

## 1. Mengisi data pribadi

| Yang diganti | Di mana |
| --- | --- |
| Nama, perkenalan singkat, email, link LinkedIn, link sosial | `src/site.config.ts` |
| Foto profil | ganti file `public/foto.png` (persegi, minimal 400x400) |
| CV lengkap (PDF) | ganti file `public/cv.pdf` |
| Ringkasan, pengalaman, skill, pendidikan (halaman About) | `content/about.json` |

Semua teks dan gambar bertanda "CONTOH" hanyalah placeholder.

## 2. Menambah project baru

Setiap project adalah **satu folder** di `content/projects/`. Nama folder menjadi alamat halamannya (`/projects/nama-folder`), jadi pakai huruf kecil dan tanda hubung, misalnya `redesain-aplikasi-kopi`.

1. Salin folder `content/projects/contoh-tiga-gambar` dan ganti namanya.
2. Ganti gambar di dalamnya (1 sampai 3 gambar, boleh format `png` atau `jpg`).
3. Buka `index.md` di folder itu dan ubah isinya:

```md
---
title: "Judul project"
category: "UI/UX"          # pilih: "UI/UX" atau "Graphic"
year: 2025
role: "UI/UX Designer"
tools: ["Figma", "Illustrator"]
order: 1                    # angka kecil tampil lebih dulu; sama = tahun terbaru dulu
links:                      # tidak dibatasi jumlahnya; hapus bagian ini bila tidak ada
  - label: "Behance"
    url: "https://www.behance.net/..."
  - label: "Website live"
    url: "https://..."
images:                     # 1 sampai 3 gambar, alt wajib diisi
  - src: "./1.png"
    alt: "Jelaskan isi gambar dalam satu kalimat"
  - src: "./2.png"
    alt: "..."
---

Deskripsi project di sini: masalahnya apa, apa yang kamu kerjakan, hasilnya seperti apa.
```

Gambar pertama dipakai sebagai gambar kecil di galeri dan sebagai pratinjau saat link project dibagikan (misalnya di WhatsApp atau LinkedIn). Gambar boleh besar, website mengecilkannya otomatis.

Bila ada isian yang salah (misalnya lebih dari 3 gambar, `alt` kosong, atau kategori salah ketik), proses build berhenti dengan pesan yang menjelaskan masalahnya.

Setelah project asli ditambahkan, hapus tiga folder `contoh-...`.

## 3. Publish ke internet (tanpa terminal)

Kamu butuh akun GitHub dan akun Cloudflare atau Netlify (keduanya gratis).

1. **Kode sudah ada di GitHub** (repositori ini). Untuk menambah project nanti: buka repositori di GitHub, masuk ke folder `content/projects`, klik **Add file → Upload files**, lalu seret folder project barumu dan klik **Commit changes**.
2. **Hubungkan ke hosting.** Pilih salah satu:
   - **Cloudflare Pages:** Workers & Pages → Create → Pages → Connect to Git → pilih repositori ini.
   - **Netlify:** Add new site → Import an existing project → GitHub → pilih repositori ini.
3. Isi pengaturan build:
   - Build command: `npm run build`
   - Output directory (publish directory): `dist`
   - Environment variable `SITE_URL` = alamat akhir websitemu, misalnya `https://namamu.pages.dev` (tanpa garis miring di akhir). Ini dibutuhkan agar pratinjau link benar. Isi ulang bila nanti kamu memakai domain sendiri.
   - Versi Node: file `.nvmrc` sudah menetapkan Node 22.
4. Klik **Deploy**. Beberapa menit kemudian websitemu tayang. Setiap kali kamu mengunggah perubahan ke GitHub, website diperbarui otomatis.

**Domain sendiri (opsional):** beli domain (sekitar Rp150-250 ribu per tahun), lalu tambahkan di pengaturan Custom domains pada Cloudflare Pages atau Netlify, dan ubah `SITE_URL` ke alamat barunya.

## 4. Menjalankan di komputer (opsional)

Butuh [Node.js](https://nodejs.org) versi 20 atau lebih baru.

```bash
npm install
npm run dev       # pratinjau di http://localhost:4321
npm test          # jalankan tes
npm run build     # hasil jadi ada di folder dist/
```

## Struktur folder

```
content/
  projects/<nama-project>/index.md + gambar   # satu folder per project
  about.json                                   # isi halaman About
public/                                        # foto.png, cv.pdf
src/
  site.config.ts                               # nama, bio, email, link
  pages/                                       # /, /about, /contact, /projects/<slug>
  components/ layouts/ styles/                 # tampilan
  lib/ scripts/                                # logika (diurutkan, filter, menu)
tests/                                         # tes otomatis
docs/superpowers/                              # dokumen desain dan rencana
```
