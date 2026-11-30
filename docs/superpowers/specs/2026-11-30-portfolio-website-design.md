# Desain website portofolio personal (UI/UX dan graphic designer)

Tanggal: 2026-11-30
Status: menunggu persetujuan

## Maksud dan alasan

Pemilik adalah desainer UI/UX dan graphic. Website ini punya dua fungsi:

1. Tempat menyimpan portofolio di satu tempat.
2. Alat untuk menunjukkan portofolio ke recruiter dan client, termasuk mengirim link satu project langsung ke mereka.

Website ini juga portofolio itu sendiri: tampilannya harus terlihat dirancang dengan baik, tetapi antarmuka harus tenang supaya karya yang jadi bintangnya.

## Tujuan

- Galeri project yang rapi dan ringan walau project-nya banyak.
- Setiap project punya halaman dan URL sendiri yang bisa dibagikan.
- Setiap project bisa punya banyak link ke tempat project itu dipublikasikan (jumlah tidak dibatasi).
- Ada CV singkat di website, dengan tombol ke CV lengkap (PDF) dan LinkedIn.
- Nyaman dipakai di HP.
- Menambah project baru mudah dan terstruktur.

## Bukan tujuan

- Tidak ada halaman admin atau CMS. Bisa ditambahkan nanti tanpa mengubah tampilan.
- Tidak ada blog.
- Tidak ada tombol ganti ke mode terang. Hanya dark mode.
- Tidak ada form kontak yang membutuhkan server. Halaman Contact berisi email dan link sosial.
- Tidak ada multi-bahasa.

## Anti-tujuan (gagal walau secara teknis jalan)

- Antarmuka yang bersaing dengan karya (terlalu ramai, terlalu banyak animasi).
- Halaman yang lambat karena gambar besar.
- Tampilan di HP yang hanya "muat" tapi tidak nyaman.
- Proses tambah project yang berantakan sehingga data tiap project tidak seragam.

## Keputusan pemilik (diputuskan dalam percakapan)

- Bidang: UI/UX dan graphic. Kategori awal: UI/UX dan Graphic (bisa ditambah).
- Satu project memuat maksimal 3 gambar. Link sumber tidak dibatasi.
- Layout desktop: sidebar kiri tetap berisi foto, nama, perkenalan singkat, dan tombol: Portofolio, About, Contact, Download CV, LinkedIn. Konten kanan berisi tombol kategori dan grid portofolio.
- Klik project membuka halaman tersendiri yang berisi: gambar, deskripsi, keterangan project, dan tombol ke tempat project dipublikasikan.
- CV di website singkat. Tombol untuk CV lengkap (unduh PDF) dan LinkedIn.
- Gaya visual mengikuti referensi yang dikirim pemilik (situs bergaya gelap-teknis): latar dominan hitam, garis tipis pembagi (hairline), latar titik-titik (dot grid), label kecil huruf kapital monospace. Aksen warna: hijau dan biru.
- Dark mode saja.
- Responsif HP: sidebar berubah. Profil (foto, nama, perkenalan singkat) dan tombol CV tetap di bagian atas halaman. Menu navigasi masuk ke tombol burger.
- Soal cara menambah project, pemilik menyerahkan pilihan ke kami dengan syarat hasilnya rapi.

## Pendekatan yang dipertimbangkan

1. **Satu folder per project, website statis (dipilih).** Tiap project punya folder berisi gambar dan satu file data. Tambah project = salin folder contoh, isi, unggah. Gratis, cepat, tidak bergantung layanan luar, gambar bisa dioptimasi otomatis.
2. **Halaman admin dengan form.** Paling nyaman untuk mengisi, tetapi setup lebih rumit dan ada lebih banyak bagian yang bisa bermasalah. Tidak dipilih sekarang. Bisa ditambahkan belakangan.
3. **Notion atau Google Sheets sebagai sumber data.** Mudah diisi, tetapi bergantung layanan luar, lebih lambat, dan galeri gambar lebih sulit dirapikan. Tidak dipilih.

Pilihan 1 dipilih karena pemilik minta hasil yang rapi dan menyerahkan cara teknisnya kepada kami.

## Keputusan kami (bukan keputusan pemilik, bisa diubah)

- Dibangun sebagai website statis dengan Astro (content collections untuk data project, optimasi gambar bawaan).
- Hosting di layanan statis gratis (misalnya GitHub Pages, Netlify, atau Cloudflare Pages). Domain sendiri opsional.
- Data satu project berupa file markdown dengan frontmatter dalam folder project. Kolom: judul, kategori, tahun, peran, tools, deskripsi (isi markdown), daftar link (label dan url), urutan tampil, dan 1 sampai 3 gambar dengan teks alt masing-masing. Slug (URL) diambil dari nama folder, tidak ada kolom slug terpisah.
- "Keterangan project" di halaman project adalah kolom peran, tahun, tools, dan kategori, ditampilkan di samping deskripsi.
- Jumlah gambar per project 1 sampai 3, bukan harus 3. Layout menyesuaikan: gambar pertama besar, gambar kedua dan ketiga di bawahnya dalam dua kolom (atau satu kolom penuh bila hanya dua gambar), tersusun ke bawah, tanpa carousel. Rasio gambar tidak dipaksa; gambar ditampilkan utuh tanpa dipotong di halaman project, dan thumbnail di grid boleh dipotong rapi.
- Gambar pertama dipakai sebagai thumbnail di grid dan sebagai gambar pratinjau saat link dibagikan (Open Graph).
- Halaman: Portofolio (beranda, dengan filter kategori), halaman project (`/projects/<slug>`), About (CV singkat: ringkasan, pengalaman, skill, pendidikan, plus tombol unduh PDF dan LinkedIn), Contact (email dan link sosial). Isi CV singkat disimpan dalam satu file data terstruktur, bukan ditulis langsung di halaman, supaya mudah diperbarui.
- Sidebar (desktop) dan bagian atas (HP) adalah layout bersama yang muncul di semua halaman, termasuk halaman project, About, dan Contact. "Portofolio" di sidebar adalah tombol ke beranda.
- Filter kategori berjalan di sisi browser tanpa memuat ulang halaman, dan bisa dibagikan lewat link (misalnya `/?kategori=graphic`). Tanpa JavaScript, semua project tetap tampil.
- Perkiraan jumlah project 10 sampai 30. Cukup dengan lazy loading, tanpa pagination. Ditinjau ulang bila melebihi sekitar 50.
- Situs berada di root domain (tanpa base path). Alamat situs akhir dibuat sebagai pengaturan tunggal supaya link Open Graph benar.
- Warna: hijau untuk tombol utama dan penanda aktif, biru untuk link dan informasi.
- Konten awal memakai placeholder yang jelas (foto, bio, project contoh, CV) sampai pemilik menyerahkan isi aslinya.
- Halaman Contact berupa halaman terpisah, bukan form.

## Kebutuhan non-fungsional

- Gambar: ukuran responsif, lazy loading, dimensi eksplisit agar layout tidak melompat, format modern bila didukung.
- Kontras teks dan aksen terhadap latar gelap memenuhi pedoman keterbacaan. Seluruh gambar punya teks alt. Navigasi bisa dengan keyboard, tombol burger punya label.
- Kerangka halaman tidak bergantung pada banyak JavaScript. Interaksi hanya untuk filter kategori dan menu burger.

## Diserahkan ke pembangun

- Nilai pasti warna hijau dan biru, pilihan font (sans untuk teks, monospace untuk label), jarak, dan ukuran.
- Detail grid (jumlah kolom per lebar layar, rasio gambar).
- Animasi atau transisi halus, selama tetap tenang.
- Struktur kode dan nama folder.

## Yang masih dibutuhkan dari pemilik (tidak menghambat pembangunan)

- Nama, foto, perkenalan singkat, isi CV, file CV PDF, URL LinkedIn, email.
- Isi project: gambar, deskripsi, keterangan, dan link.
- Domain, jika ingin memakai domain sendiri.
