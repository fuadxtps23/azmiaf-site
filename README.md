# Portofolio Azmi Fuad

Website portofolio statis untuk Azmi Althifa Fuadya ("Fuad") — pelajar SMK RPL/PPLG.
Astro + Tailwind CSS v4. Tanpa JavaScript runtime di browser.

## Menjalankan

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # hasil ke ./dist
npm run preview    # cek hasil build
```

## Struktur

```text
src/
├─ data/site.ts         # SEMUA konten: profil, teknologi, proyek, catatan, tautan sosial
├─ layouts/Layout.astro # meta, font, shell halaman
├─ pages/index.astro    # halaman tunggal, hanya merender data
└─ styles/global.css    # token warna/font (@theme) + fokus & reduced-motion
```

## Mengubah konten

Semua teks ada di `src/data/site.ts`:

- `profile` — `name` (nama lengkap), `displayName` (dipakai di hero), `headline`, `tagline`, `focus`.
- `about` — paragraf bagian Tentang.
- `stacks` — grup teknologi. Tiap item punya `level`: `used` (dipakai di proyek),
  `learning` (sedang dipelajari), `exploring` (eksplorasi). Label di UI mengikuti ini.
- `projects` — kartu proyek. `status`: `active` | `learning` | `personal` | `log`.
  Proyek kelistrikan tetap `log` sampai ada hasil yang benar-benar teruji.
- `notes` — catatan engineering.
- `socials` — tautan publik. URL harus persis seperti yang diberikan pemilik.
- `contact` — isi email publik di sini begitu tersedia.

## Aturan isi

- Jangan mengarang pengalaman kerja, sertifikasi, statistik, atau URL.
- Bedakan proyek aktif, lab pembelajaran, eksperimen pribadi, dan catatan analisis.
- Ganti placeholder (email, foto) begitu datanya ada.
