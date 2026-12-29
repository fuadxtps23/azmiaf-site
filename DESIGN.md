# DESIGN.md — Gaya "Sticker Comic" (terinspirasi furros.xyz)

Acuan desain untuk web portofolio. Agent wajib mengikuti dokumen ini. Kalau ada yang tidak
diatur di sini, pilih yang lebih tegas dan lebih "seperti stiker", bukan yang lebih halus.

**Yang ditiru hanya gaya visualnya.** Jangan pakai logo, maskot, artwork, slogan, atau nama FurrOS.

Warna diambil dari screenshot. Font, ukuran, dan gerak adalah perkiraan, bukan salinan CSS asli.

## 1. Karakter

Komik + stiker + jendela desktop. Latar gelap hangat, garis krem tebal, bayangan keras
berwarna, elemen sedikit miring dan saling menimpa. Berisik di hero, tenang di bagian bacaan.

## 2. Warna (dark only)

| Token | Hex | Dipakai untuk |
|---|---|---|
| `bg` | `#150B11` | latar halaman |
| `surface` | `#1E1218` | navbar, kartu |
| `window` | `#1A0F15` | badan jendela |
| `chip` | `#35282E` | tombol netral, tag |
| `cream` | `#FFECEC` | teks utama, semua border |
| `red` | `#E23A44` | warna merek, bayangan |
| `crimson` | `#9E2638` | blok latar diagonal |
| `crimson-dark` | `#812030` | garis stripe |
| `cyan` | `#7FF0F0` | HANYA aksi utama |
| `pink` | `#FF8CBE` | aksi kedua, bayangan variasi |
| `amber` | `#FFBE5A` | badge, bayangan variasi |
| `green` | `#78E6A0` | status, titik title bar |

Teks di atas cyan, pink, amber, dan green selalu `bg`, bukan putih.

## 3. Tipografi

| Peran | Font (Google Fonts) | Aturan |
|---|---|---|
| Judul | Unbounded 800–900 | rapat, `letter-spacing: -0.02em` |
| Body | Nunito 400–800 | 17–20px, `line-height: 1.65` |
| Teknis | JetBrains Mono 400–700 | badge, title bar, micro-line |

- H1: `clamp(3.5rem, 12vw, 11rem)`, satu kata atau nama pendek.
- H1 dua warna: bagian awal `cream` + bayangan `red`; bagian akhir `red` + bayangan `cream`.
  Bayangan: `text-shadow: 0.06em 0.05em 0 <warna>` (tanpa blur).
- H2: `clamp(2rem, 5vw, 3.5rem)` dengan pola dua warna yang sama.

## 4. Resep "stiker" (inti gaya ini)

```css
.sticker {
  border: 4px solid var(--cream);
  border-radius: 16px;
  box-shadow: 6px 6px 0 var(--shadow, var(--red));
}
a.sticker:hover  { translate: -2px -2px; box-shadow: 8px 8px 0 var(--shadow, var(--red)); }
a.sticker:active { translate: 4px 4px;  box-shadow: 2px 2px 0 var(--shadow, var(--red)); }
```

- Bayangan selalu solid, blur 0.
- Warna bayangan bergantian: red, cyan, pink, amber.
- Kemiringan `-4deg` sampai `4deg`, hanya untuk jendela, badge, dan balon teks.
  Paragraf dan tombol tetap lurus.

## 5. Latar hero

Tiga lapis, semua CSS:

1. Dasar `bg`.
2. Blok diagonal crimson di kanan, dengan garis pemisah `cream` 8px:
   `clip-path: polygon(63% 0, 100% 0, 100% 100%, 52% 100%)`.
   Stripe: `repeating-linear-gradient(45deg, #9E2638 0 16px, #812030 16px 32px)`.
3. Sunburst: `repeating-conic-gradient(from 0deg at 62% 45%, rgb(255 236 236 / .08) 0 4deg, transparent 4deg 12deg)`,
   dipudarkan dengan `mask-image: radial-gradient(...)`.

Tambahan: pola titik halus di pojok kiri bawah.

## 6. Komponen

- **Navbar**: kotak melayang `.sticker` (bukan full width), logo kiri, menu tengah
  (maks. 5), tombol utama cyan di kanan.
- **Tombol utama**: `.sticker` cyan, ikon + teks, Nunito 800.
- **Tombol kedua**: `.sticker` pink.
- **Ikon sosial**: kotak 56px, border 3px, semua dalam satu baris.
- **Badge**: amber, mono, miring `-3deg`, contoh isi: status kerja atau versi.
- **Jendela**: `.sticker` + title bar berisi 3 titik (red, amber, green) dan judul mono,
  dipisah garis cream 3px. Dipakai untuk screenshot proyek.
- **Balon teks**: latar `#FFF8F5`, teks gelap, Unbounded, miring `-8deg`. Satu saja per halaman.

## 7. Susunan halaman

1. Navbar melayang
2. Hero dua kolom: kiri badge, nama raksasa, 2–3 kalimat, tombol; kanan 2–3 jendela
   proyek bertumpuk dan miring
3. Proyek: kartu berbentuk jendela, grid 2 kolom
4. Tentang: satu jendela lebar bergaya terminal
5. Skill: deretan chip stiker
6. Kontak + footer

Lebar konten `max-width: 1540px`, gutter `clamp(20px, 5vw, 64px)`, jarak section `96–128px`.

## 8. Gerak

- Jendela hero mengambang pelan (6–8s, 8px).
- Hover dan active tombol seperti di bagian 4, transisi 150ms.
- Semua mati saat `prefers-reduced-motion: reduce`.

## 9. Responsif

- Di bawah 1024px: hero jadi satu kolom, blok diagonal jadi pita di belakang jendela.
- Di bawah 640px: maksimal 1 jendela di hero, kemiringan `2deg`, border 3px,
  bayangan 4px, menu navbar jadi tombol.
- Tidak boleh ada scroll horizontal.

## 10. Larangan (anti AI slop)

- Border 1px abu-abu, shadow lembut, glassmorphism.
- Gradient ungu-biru atau teks gradient.
- Grid bento seragam dan kartu "ikon + judul + satu kalimat".
- Font Inter atau system font untuk judul.
- Emoji sebagai ikon.
- Statistik, testimoni, atau screenshot karangan.
- Jendela atau dekorasi yang menutupi isi penting.

## 11. Aset

- Screenshot proyek asli. Kalau belum ada, tulis "belum ada screenshot" di dalam jendela.
- Satu ilustrasi atau maskot milik sendiri (buatan sendiri, komisi, atau berlisensi).
  Ini pembeda terbesar; tanpa itu hasilnya terasa lebih generik.
