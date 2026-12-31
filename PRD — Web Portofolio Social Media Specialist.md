# PRD — Web Portofolio Social Media Specialist

Dzahwan · Draf konsep v0.1 · 31 Desember 2026

## 1. Ringkasan

Web portofolio satu halaman untuk personal branding sebagai Social Media Specialist / Multimedia. Pengunjung scroll ke bawah mengikuti alur perjalanan (journey): kenalan, pengalaman, karya, hasil, lalu kontak.

## 2. Tujuan dan ukuran keberhasilan

- Recruiter atau klien paham siapa saya dan apa keahlian saya dalam 10 detik pertama.
- Karya terdokumentasi rapi dan mudah ditambah.
- Pengunjung terdorong menghubungi atau mengunduh CV.

Yang diukur: klik tombol kontak, unduhan CV, dan jumlah pengunjung yang scroll sampai bagian karya.

## 3. Target pengunjung

| Pengunjung | Yang dicari |
| --- | --- |
| Recruiter / HR | Pengalaman, skill, tools, CV |
| Pemilik bisnis / UMKM | Contoh konten, hasil nyata, cara kerja sama |
| Agensi / kolaborator | Gaya visual dan kemampuan produksi |

## 4. Alur halaman dan isi konten

Teks dalam \[kurung siku\] diisi sendiri.

### 4.1 Hero (pembuka)

- Nama: Dzahwan
- Peran: Social Media Specialist & Multimedia
- Tagline: “Mengubah ide jadi konten yang dilihat, disimpan, dan dibagikan.”
- Tombol: **Lihat Karya** dan **Hubungi Saya**
- Visual: foto diri dengan elemen mengambang (ikon like, komentar, share)

### 4.2 Sekilas dalam angka

- [x] tahun pengalaman
- [x] akun atau brand dikelola
- [x] konten diproduksi
- [x] total views atau reach

### 4.3 Journey pengalaman

Timeline dari yang paling lama ke terbaru. Tiap titik berisi periode, posisi, tempat, 2–3 tanggung jawab, dan 1 pencapaian.

### 4.4 Keahlian dan tools

- Strategi: riset audiens, content pillar, content calendar
- Produksi: copywriting, desain grafis, foto, video pendek, editing
- Pengelolaan: penjadwalan, community management, analisis insight
- Tools: \[misal Canva, CapCut, Premiere Pro, Photoshop, Meta Business Suite\]

### 4.5 Showcase karya

Galeri dengan filter: **Feed & Carousel**, **Reels / TikTok**, **Desain Grafis**, **Foto & Video**. Klik karya membuka detail: brand, peran saya, tujuan, dan hasil.

### 4.6 Studi kasus (2–3 proyek terbaik)

1. Masalah: kondisi awal akun atau brand
2. Strategi: apa yang direncanakan dan alasannya
3. Eksekusi: contoh konten
4. Hasil: angka sebelum dan sesudah, misalnya followers, reach, engagement rate

### 4.7 Proses kerja

Riset → Strategi → Produksi → Publikasi → Evaluasi

### 4.8 Testimoni (opsional)

Kutipan singkat dari atasan atau klien, dengan nama dan jabatan. Disembunyikan jika belum ada.

### 4.9 Tentang saya dan kontak

- Cerita singkat 3–4 kalimat: latar belakang, minat, gaya kerja
- Nilai tambah: bisa juga fullstack developer dan administrasi, cukup disebut singkat agar fokus tetap di social media
- Kontak: WhatsApp, email, LinkedIn, Instagram, TikTok
- Tombol **Download CV**

## 5. Desain dan animasi

- Gaya: bersih, berani, terasa seperti dunia konten. Satu warna aksen cerah di atas dasar netral.
- Garis journey tergambar mengikuti scroll.
- Elemen muncul bertahap (fade dan slide), angka menghitung naik.
- Animasi ringan di HP dan dimatikan bila pengguna memilih mengurangi gerak.

## 6. Kebutuhan teknis

- ReactJS, dengan Framer Motion (Motion) untuk animasi scroll
- Mobile-first dan responsif
- Konten disimpan di file data (JSON atau TypeScript) agar mudah diperbarui
- Gambar dikompres, video di-lazy load
- SEO dasar dan pratinjau link (Open Graph)
- Hosting: Vercel atau Netlify

## 7. Cakupan versi

| Versi 1 | Nanti |
| --- | --- |
| Hero, angka, journey, keahlian, karya, kontak | Dashboard admin / CMS |
| 1–2 studi kasus | Blog atau tips konten |
| Download CV | Dua bahasa dan dark mode |

## 8. Yang perlu disiapkan

- [ ] Foto diri
- [ ] Daftar pengalaman beserta periode
- [ ] 9–12 karya terbaik
- [ ] Data insight atau screenshot hasil (pastikan ada izin brand)
- [ ] CV terbaru
- [ ] Link kontak dan media sosial
