# Kontrolin Design System

**kontrolin.id — Platform ISP Terpadu**  
Versi 1.0 · Desember 2026 · Tagline internal: *Tenang, presisi, terkendali.*

Dokumen ini adalah sumber kebenaran untuk identitas visual, token, komponen,
gerak, bahasa, dan implementasi antarmuka Kontrolin. Implementasi kode yang
selaras dengannya ada di `src/styles.css` (token Tailwind CSS v4),
`src/components/ui/styles.ts` (komposisi kelas), dan halaman living style guide
`/design-system`.

---

## Daftar isi

1. [Merek & prinsip](#1-merek--prinsip)
2. [Arah visual dari referensi](#2-arah-visual-dari-referensi)
3. [Logo & identitas](#3-logo--identitas)
4. [Warna](#4-warna)
5. [Tipografi](#5-tipografi)
6. [Layout, spasi, bentuk, elevasi](#6-layout-spasi-bentuk-elevasi)
7. [Motion](#7-motion)
8. [Ikonografi](#8-ikonografi)
9. [Komponen](#9-komponen)
10. [Pola modul produk](#10-pola-modul-produk)
11. [Bahasa & konten](#11-bahasa--konten)
12. [Aksesibilitas](#12-aksesibilitas)
13. [Responsif](#13-responsif)
14. [Implementasi Tailwind CSS v4 & TanStack Start](#14-implementasi-tailwind-css-v4--tanstack-start)
15. [Do & Don't](#15-do--dont)
16. [Versi & changelog](#16-versi--changelog)

---

## 1. Merek & prinsip

### 1.1 Siapa Kontrolin

Kontrolin adalah platform **ISP management** untuk penyedia layanan internet di
Indonesia. Kontrolin menggabungkan empat pekerjaan yang biasanya tersebar di
banyak aplikasi, spreadsheet, dan grup chat:

| Pilar | Nama produk | Inti pekerjaan |
| --- | --- | --- |
| 01 | **Billing Terpusat** | Siklus tagihan, rekonsiliasi pembayaran, arus kas, piutang |
| 02 | **Work Order Manager** | Antrean tiket, penugasan teknisi, SLA, bukti kerja |
| 03 | **Homepass Manager** | Peta rumah terlewati, kapasitas ODP, peluang pemasangan |
| 04 | **ISP Support System** | Inbox tiket omnichannel, profil pelanggan, tools operasional lain |

**Janji merek:** satu sistem untuk mengendalikan seluruh bisnis ISP — agar
pemilik dan tim bisa fokus menumbuhkan layanan, bukan menambal sistem.

**Audiens:** pemilik/direktur ISP, manajer operasional, tim finance, teknisi
lapangan, dan customer service. Mereka praktis, sibuk, dan mengambil keputusan
berdasarkan angka.

### 1.2 Kepribadian

| Kami adalah | Kami bukan |
| --- | --- |
| Tenang dan terkendali | Ramai, penuh badge, atau "hype" |
| Presisi dan terukur | Futuristik berlebihan atau penuh efek AI |
| Percaya diri secara editorial | Korporat kaku atau generik |
| Manusiawi dan langsung | Bertele-tele, clickbait, atau memakai tanda seru |
| Terpercaya | Menjanjikan hasil tanpa bukti |

### 1.3 Prinsip desain

1. **Tenang di tengah kompleksitas.** Permukaan lapang, hierarki jelas, satu
   aksen warna. Detail teknis muncul saat dibutuhkan — bukan sebaliknya.
2. **Kontras, bukan dekorasi.** Hitam pekat dan kertas terang bergantian dengan
   sengaja. Warna hanya untuk aksi, status, dan data penting.
3. **Editorial dan terukur.** Grid 12 kolom, garis rambut 1px, label mono mikro,
   dan judul grotesk besar dengan tracking rapat.
4. **Selalu ada langkah berikutnya.** Setiap layar menunjukkan status saat ini
   dan satu aksi utama yang jelas. Tidak ada kontrol tanpa tujuan.

---

## 2. Arah visual dari referensi

### 2.1 Yang dibaca dari referensi

Referensi adalah tangkapan layar landing page **Cortex AI**: hero gelap yang
sinematik dengan headline tengah, tombol gelap dengan keycap panah putih, dan
cahaya horizon biru listrik yang menyatu ke strip logo kepercayaan; lalu section
terang berlatarbelakang kertas dengan judul besar, garis rambut, label mono
huruf kapital, baris fitur bernomor `/01`–`/04`, dan strip empat kolom di bagian
bawah.

### 2.2 Yang diadopsi

| Elemen referensi | Keputusan untuk Kontrolin |
| --- | --- |
| Hero gelap sinematik + horizon biru | Menjadi momen tanda tangan merek: `hero-horizon` di hero, CTA penutup, dan panel masuk. |
| Headline tengah + badge pill putih | Headline tengah `type-display` 80px (maks); pil putih dipertahankan untuk CTA hero "Demoin Sekarang" dan badge "Paling populer" di kartu paket. |
| Tombol gelap + kotak panah putih | CTA utama memakai tombol pil putih besar; ikon `ArrowUpRight` dipakai pada tombol paket, integrasi, dialog, dan tautan aksi. |
| Strip kepercayaan di atas horizon | "Dipercaya 120+ ISP di seluruh Indonesia" + enam wordmark ISP ilustratif. |
| Section terang ala majalah | Dua section pertama setelah hero: "Fokus pada hasil, bukan kerumitan." dan "Mengapa ISP terdepan memilih Kontrolin." |
| Baris fitur `/01` + judul + em dash + hasil kapital | Empat modul Kontrolin, dapat diklik untuk memilih tab modul lalu menggulir ke `#modul`. |
| Label mono mikro + judul grotesk | Geist Variable untuk judul/isi, Geist Mono untuk label, metadata, nominal, dan kode. |
| Strip empat kolom | Strip metrik dengan garis rambut: efisiensi tagihan, respons work order, akurasi homepass, kepuasan pelanggan. |

### 2.3 Yang diadaptasi atau tidak disalin

- **Tidak menyalin** nama, logo, copy, klaim, atau ikon AI milik Cortex. Seluruh
  teks dan identitas adalah milik Kontrolin.
- **Bahasa** adalah Bahasa Indonesia; istilah Inggris hanya untuk nama produk
  dan istilah teknis yang lazim (`work order`, `homepass`, `ODP`, `SLA`).
- **Bukti produk** ditambahkan dalam bahasa visual yang sama: section gelap
  "Modul" berisi tab interaktif dan console preview untuk empat modul. Ini
  memperluas referensi, bukan menyalinnya.
- **Warna** digeser ke biru sinyal `#2E63F6` dengan aksen langit `#A3C7FF`;
  tidak ada ungu, pink, atau pelangi gradien.
- **Bentuk** lebih terkendali: pil hanya untuk badge, CTA header, dan tombol
  ikon; tombol utama memakai radius 6px. Kartu dan console memakai garis rambut,
  bukan bayangan tebal.
- **Kejujuran data:** angka metrik diberi catatan "*Angka ilustratif", console
  diberi penanda "Data demo", dan wordmark pelanggan adalah fiksi ilustratif.

**Kata kunci mood:** editorial, monokrom, biru listrik, tenang, presisi, lapang,
kontras, terstruktur, percaya diri.

---

## 3. Logo & identitas

### 3.1 Monogram

Logo Kontrolin adalah monogram **K** yang dibentuk dari tiga goresan dan tiga
simpul jaringan di ujung kanannya:

- Batang vertikal + dua lengan diagonal membentuk huruf K.
- Tiga titik (node) di kanan: atas dan bawah mengikuti `currentColor`, tengah
  selalu **Signal Blue** `#2E63F6`.
- Makna: kendali (`K`) yang terhubung ke jaringan (node).

Implementasi: `LogoMark` di `src/components/brand/Logo.tsx`, `viewBox="0 0 28 28"`.

### 3.2 Lockup wordmark

- Mark 22×22px + jarak 10px + wordmark `KONTROLIN` (Geist, 600, 15px, uppercase,
  tracking +0.11em) + `.id` (Geist Mono, 9px, opacity 50%).
- Di permukaan terang memakai `currentColor` ink; di permukaan gelap memakai
  `on-dark`. Titik tengah tidak pernah berubah warna.
- Favicon: `public/favicon.svg` — kotak gelap radius 7px, K putih, tiga node
  (putih–biru–putih).

### 3.3 Aturan penggunaan

| Aturan | Nilai |
| --- | --- |
| Ruang kosong minimal | 8px di sekeliling lockup (tinggi huruf K) |
| Ukuran minimum lockup | lebar 110px (mark 16px) |
| Ukuran mark mandiri | 16px (rail/console), 22px (header), 24px+ (hero merek) |
| Latar yang diizinkan | `ink`, `paper`, `surface`; di atas horizon hanya dengan kontras cukup |

**Jangan:** meregangkan/memutar logo, mengganti font wordmark, memberi gradien
atau bayangan pada logo, menghilangkan titik biru, menulis "Kontrolin.ID" atau
"Kontrolin.id" dengan huruf kapital semua, atau menaruh logo di atas area paling
terang dari horizon tanpa pengaman kontras.

---

## 4. Warna

Rasio penggunaan: **70% netral** (ink/paper/surface), **20% kontras gelap–terang**,
**10% biru sinyal**. Warna semantik hanya untuk status.

Token didefinisikan di `@theme` pada `src/styles.css` sehingga otomatis menjadi
utility Tailwind (`bg-ink`, `text-on-dark-mute`, `border-line`, dst.).

### 4.1 Netral inti

| Token | Hex | Penggunaan | Kontras terukur |
| --- | --- | --- | --- |
| `--color-ink` | `#0B0C0E` | Hero, section gelap, teks utama, tombol ink | 17,30:1 vs paper |
| `--color-ink-2` | `#121419` | Permukaan gelap naik (langka) | — |
| `--color-ink-3` | `#1B1E25` | Hover tombol ink, lapisan gelap | — |
| `--color-paper` | `#F1F1EF` | Latar konten utama | 17,30:1 vs ink |
| `--color-paper-2` | `#E9E9E5` | Latar sekunder terang (cadangan) | — |
| `--color-surface` | `#FBFBFA` | Kartu, input, panel console | — |
| `--color-line` | `#D9D9D4` | Garis rambut, border default | dekoratif |
| `--color-line-2` | `#C4C5BF` | Border hover / sekunder | dekoratif |
| `--color-mute` | `#55585F` | Teks sekunder di latar terang | 6,30:1 di paper · 6,88:1 di surface |
| `--color-mute-2` | `#6B6E75` | Metadata, placeholder, catatan kecil | 4,52:1 di paper · 4,93:1 di surface |
| `--color-on-dark` | `#F5F5F3` | Teks utama di latar gelap | 17,93:1 di ink |
| `--color-on-dark-mute` | `#A0A4AD` | Teks sekunder di latar gelap | 7,84:1 di ink |

### 4.2 Sinyal & semantik

| Token | Hex | Latar pasangan | Penggunaan | Kontras |
| --- | --- | --- | --- | --- |
| `--color-signal` | `#2E63F6` | teks putih | Aksi utama, tab aktif, bar data, fokus | 4,96:1 |
| `--color-signal-deep` | `#1943C4` | `signal-soft` | Hover aksi, teks di atas `signal-soft` | 6,85:1 |
| `--color-signal-soft` | `#E8EEFF` | teks `signal-deep` | Latar informasi, bubble agen, item terpilih | 6,85:1 |
| `--color-sky` | `#A3C7FF` | di atas `ink` | Label/aksen di latar gelap | 11,34:1 |
| `--color-success` | `#157A4A` | `success-bg` | Lunas, selesai, aktif, delta positif | 4,71:1 |
| `--color-success-bg` | `#E7F3EC` | `success` | Latar badge sukses | — |
| `--color-warning` | `#9A5B08` | `warning-bg` | Jatuh tempo, menunggu, perlu perhatian | 4,80:1 |
| `--color-warning-bg` | `#FBF0DC` | `warning` | Latar badge peringatan | — |
| `--color-danger` | `#B42318` | `danger-bg` / `paper` | Gagal, prioritas tinggi, error | 5,57:1 / 5,81:1 |
| `--color-danger-bg` | `#FBE8E6` | `danger` | Latar badge bahaya | — |

Badge netral memakai latar `#ECECE8` dengan teks `--color-mute` (6,88:1).

### 4.3 Pemetaan status

| Status produk | Varian badge | Contoh |
| --- | --- | --- |
| Sukses / selesai / lunas / aktif | `success` | Lunas, Selesai, Aktif, SLA tercapai |
| Perhatian / menunggu / sedang | `warning` | Jatuh tempo, Menunggu, Sedang, ODP hampir penuh |
| Gagal / kritis / prioritas tinggi | `danger` | Gagal, Terputus, Tinggi, Error validasi |
| Dalam proses / informasi / terpilih | `signal` / `signal-soft` | Dalam proses, Perjalanan, Dikerjakan, item terpilih |
| Baru / netral / nonaktif | `neutral` | Baru, Normal, arsip |

Warna tidak pernah menjadi satu-satunya pembawa makna: selalu pasangkan dengan
label teks (dan ikon/tanda bila perlu).

### 4.4 Horizon gradient (dekoratif)

Satu-satunya gradien merek. Digunakan di hero, CTA penutup, dan panel merek
halaman masuk. **Bukan** untuk teks, tombol, atau kartu kecil.

```css
/* Lapisan utama .hero-horizon (tinggi 52%, min 340px) */
radial-gradient(95% 74% at 50% 108%,
  rgba(218,237,255,.98) 0%, rgba(126,181,255,.78) 17%,
  rgba(46,99,246,.50) 38%, rgba(17,37,104,0) 66%),
linear-gradient(180deg,
  rgba(11,12,14,0) 0%, rgba(12,16,29,.60) 13%, rgba(14,27,71,.93) 30%,
  #1136A8 48%, #1C50DF 64%, #2E6CF3 82%, #4A8BFC 93%, #A9CEFF 100%);
```

Lapisan pendukung: `.horizon-floor` (grid perspektif `rotateX(64deg)`, 68×34px,
mask memudar ke atas) dan `.horizon-arc` (busur cahaya tipis; hanya di hero).
Teks pendukung di atas area biru memakai putih 70–90% dengan `text-shadow` biru
gelap tipis; wordmark putih dianggap logo (dikecualikan dari syarat kontras teks).

### 4.5 Aturan warna

- **Lakukan:** gunakan `ink` untuk section gelap penuh; `paper` untuk section
  editorial; `surface` untuk kartu di atas `paper`; `signal` untuk aksi/tab/data
  utama.
- **Hindari:** menambah warna aksen baru, gradien pada teks, bayangan berwarna
  pada tombol netral, dan memakai warna status sebagai dekorasi.
- **Mode gelap** adalah mode permukaan (section), bukan inversi otomatis dari
  seluruh halaman. Jangan menaruh section gelap berturut-turut tanpa jeda terang
  (pengecualian: CTA penutup langsung diikuti footer gelap, dipisahkan garis).
- **Data viz:** seri utama `signal`, pembanding `#D9D9D4`/`#BFC1BB`, peringatan
  `warning`; ketebalan bar 6–8px, ujung membulat; angka selalu `tabular-nums`.

---

## 5. Tipografi

Dua keluarga, di-host sendiri lewat `@fontsource-variable`:

- **Geist Variable** (`--font-sans`) — judul, paragraf, tombol, UI.
- **Geist Mono Variable** (`--font-mono`) — eyebrow, label, metadata, nominal,
  kode, ID tiket, koordinat ODP, dan microcopy teknis.

Fallback: `ui-sans-serif, system-ui, "Segoe UI", sans-serif` dan
`ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace`.

### 5.1 Skala tipe

| Token | Ukuran CSS | Berat | Line-height | Tracking | Penggunaan |
| --- | --- | --- | --- | --- | --- |
| `type-display` | `clamp(2.35rem, 5.6vw, 5rem)` → 37,6–80px | 500 | 1.02 | −0.045em | Headline hero, judul hero design system |
| `type-section` | `clamp(2rem, 3.4vw, 3rem)` → 32–48px | 500 | 1.05 | −0.04em | Judul section |
| `type-h3` | `clamp(1.5rem, 2.2vw, 2rem)` → 24–32px | 500 | 1.12 | −0.03em | Judul modul / panel |
| `eyebrow` | 11px mono | 500 | 1.25 | +0.10em | Label uppercase, mis. "YANG MEMBEDAKAN KAMI" |
| Body besar | 16px | 400 | 1.65–1.75 | 0 | Paragraf hero (≥640px), pengantar |
| Body | 15px | 400 | 1.7–1.75 | 0 | Paragraf section, deskripsi modul |
| Body kecil | 13–14px | 400–500 | 1.55–1.7 | 0 | Catatan, daftar fitur, footer |
| Caption | 11–12px | 400 | 1.5 | 0 | Keterangan field, catatan bantuan |
| Micro mono | 9,5–10,5px mono | 500 | 1.2–1.4 | +0.06–0.10em | Eyebrow kecil, penanda, catatan hukum, chrome console |
| Data | 11–18px mono | 500 | 1.1–1.4 | +0.01–0.04em | Nominal, persentase, ID, kode ODP; `tabular-nums` |
| Display metrik | `clamp(2.35rem, 3.4vw, 3rem)` | 500 | 1.0 | −0.05em | Angka besar di strip metrik |

> Di dalam console preview (ilustrasi UI yang diperkecil) ukuran turun hingga
> 8,5–11px agar proporsional. Untuk aplikasi produksi, data penting tidak boleh
> lebih kecil dari 12px; batas bawah 11px hanya untuk label pendek.

### 5.2 Aturan

- Heading memakai berat **500**, bukan 700–900. Kedalaman dibangun lewat ukuran,
  kontras, dan ruang, bukan ketebalan.
- Judul dan tombol memakai **sentence case** ("Mulai sekarang", "Fokus pada
  hasil, bukan kerumitan."). Huruf kapital hanya untuk label mono mikro.
- Maksimal dua baris untuk headline hero di desktop; paragraf hero maksimal
  sekitar 600px (~2 baris) dan tidak lebih dari 3 baris di mobile.
- Paragraf tidak rata tengah kecuali di hero dan CTA penutup.
- `text-wrap: balance` untuk judul, `text-pretty` untuk paragraf singkat.
- Format angka: `Rp 1,84 M`, `Rp 385.000`, `92,4%`, `3×`, `24/7`, `WO-2491`,
  `ODP-KLT-02`, `20:14`, `Juni 2026`, rentang `1.000 – 10.000`.
- Em dash (`—`) memisahkan nama modul dan hasil di baris keunggulan; jangan
  memakai tanda hubung biasa.

---

## 6. Layout, spasi, bentuk, elevasi

### 6.1 Breakpoint (default Tailwind)

| Nama | Lebar | Perilaku utama |
| --- | --- | --- |
| Mobile | < 640px | Satu kolom, menu overlay, tab 2×2, rail console disembunyikan |
| `sm` | ≥ 640px | Field dialog 2 kolom, chart console 2 kolom, logo trust strip mulai rapat |
| `md` | ≥ 768px | Headline hero pindah baris tetap, workflow 3 kolom, antrean tiket support muncul |
| `lg` | ≥ 1024px | Navigasi desktop, split 12 kolom, tab 4 kolom, trust strip statis, rail console tampil |
| `xl` | ≥ 1280px | Gap lebih lapang; container mencapai lebar maksimum |

### 6.2 Container & ritme section

| Variabel | Nilai | Catatan |
| --- | --- | --- |
| `--shell-max` | 1360px | Termasuk gutter; konten efektif maksimum 1264px |
| `--gutter` | `clamp(1.25rem, 4.2vw, 3rem)` → 20–48px | Utility `.shell` |
| `--section-y` | `clamp(4rem, 6.5vw, 6rem)` → 64–96px | Utility `.section-y` |
| `--header-h` | 72px | Header tetap; anchor memakai `scroll-margin-top: 80px` |
| Ritme spesial | `clamp(5.5rem, 11vw, 9rem)` | Padding vertikal CTA penutup |
| Hero | `min-height: 100svh` | Konten hero memenuhi layar pertama |

### 6.3 Grid

- 12 kolom di `lg`, gap horizontal 24–40px (`gap-x-6` s.d. `gap-x-10`).
- **Section editorial:** kiri 5 kolom (judul + paragraf), kanan 7 kolom (baris
  fitur); atau kiri 6–7 kolom, kanan 5 kolom sejajar bawah.
- **Section modul:** header 7/5 sejajar bawah; panel 5/7 atau 4/8 (copy vs
  console); tab 4 kolom.
- **Workflow:** 3 kolom sama lebar dengan garis pemisah 1px.
- **Integrasi:** 5 kolom teks + 7 kolom grid 2×2 grup chip.
- **Footer:** 5 kolom merek + 7 kolom tiga daftar tautan.
- **Halaman masuk:** dua panel `1.02fr / 1fr` di `lg`.

### 6.4 Skala spasi

Basis 4px (skala Tailwind): 1=4, 2=8, 3=12, 4=16, 5=20, 6=24, 8=32, 10=40, 12=48,
16=64. Pedoman: 8–16px di dalam kontrol, 16–24px antar elemen dalam kartu,
24–40px antar blok, 64–96px antar section.

### 6.5 Radius

| Token | Nilai | Penggunaan |
| --- | --- | --- |
| `--radius-xs` | 4px | Badge, chip kecil, ikon di dalam tombol |
| `--radius-sm` | 6px | Tombol, input, select, chip integrasi, label peta |
| `--radius-md` | 10px | Panel kecil, bubble chat, callout batas galat |
| `--radius-lg` | 14px | Console, kartu besar, panel showcase |
| `--radius-xl` | 20px | Dialog demo, kartu masuk |
| `--radius-pill` | 999px | Badge hero, CTA header, tombol ikon, avatar, chip |

Aturan: kontrol 6px, panel 14px, dialog 20px; pil hanya untuk elemen kecil
berbentuk kapsul.

### 6.6 Garis & elevasi

- Struktur dibangun dengan **garis rambut 1px**: `--color-line` di terang,
  `rgba(255,255,255,.10–.15)` di gelap. Grid statistik memakai trik `gap-px`
  di atas latar `--color-line`.
- Bayangan hanya untuk elemen mengambang:
  - Console: `0 50px 100px -30px rgba(0,0,0,.7), 0 0 100px -30px rgba(46,99,246,.4)`
  - Dialog: `0 32px 80px -20px rgba(4,6,10,.55), 0 2px 8px rgba(4,6,10,.18)`
- Kartu di permukaan terang tidak memakai bayangan, hanya border 1px.
- Kedalaman tambahan berasal dari lapisan permukaan (`ink` → `paper` →
  `surface`) dan kontras tipografi.

### 6.7 Irama permukaan landing page

```text
Hero (ink + horizon)
  → Keunggulan (paper)
  → Mengapa Kontrolin + metrik (paper)
  → Modul + console (ink + glow biru)
  → Alur kerja + integrasi (paper)
  → CTA penutup (ink + horizon)
  → Footer (ink)
```

Jangan menempatkan dua section terang besar tanpa garis pemisah atau jeda
section; setiap section terang utama dipisahkan `border-b border-line`.

---

## 7. Motion

**Prinsip:** gerak menjelaskan perubahan state, tidak menunda membaca. Hanya
`transform` dan `opacity` yang dianimasikan. Tidak ada tab atau carousel yang
bergerak otomatis.

| Token / pola | Nilai | Penggunaan |
| --- | --- | --- |
| `--ease-out` | `cubic-bezier(.22,1,.36,1)` | Hampir semua transisi masuk dan hover |
| `--ease-in-out` | `cubic-bezier(.65,0,.35,1)` | Denyut/loop |
| `animate-hero-in` | 850ms, `translateY(18px)` → 0 + opacity | Elemen hero & CTA; stagger 0/80–90/150–170/220–250/300–360ms |
| Scroll reveal | 700ms, `translateY(18px)` → 0, delay maks 90ms | `data-reveal` + `useReveal` (IntersectionObserver) |
| `animate-console-in` | 380ms, `translateY(8px)` + opacity | Pergantian tab modul (copy + console di-`key`) |
| `animate-dialog-in` | 320ms, `scale(.975)` + `translateY(14px)` | `<dialog>` saat `[open]` |
| `animate-menu-in` | 320ms, `translateY(-10px)` + opacity | Menu seluler |
| `animate-twinkle` | 5s (durasi per bintang 4,8–6,8s) | Bintang hero |
| `animate-pulse-dot` | 2,4s | Indikator "Data demo" di console |
| Mikro-interaksi | 150–250ms | Hover tombol, garis bawah nav, panah baris, transisi tab |

**Reduced motion:** `@media (prefers-reduced-motion: reduce)` memangkas semua
durasi animasi/transisi menjadi 0,01ms; `useReveal` tidak menyembunyikan elemen;
`scrollIntoView` memakai `behavior: 'auto'`. Tidak ada konten yang hilang bila
animasi dimatikan atau JavaScript tidak berjalan.

---

## 8. Ikonografi

- Pustaka: **Lucide React** (`lucide-react`), gaya garis, `strokeWidth` 1,6–1,8.
- Ukuran: 11–13px di dalam badge/chip; 14–16px di tombol dan baris; 18px di kartu
  modul; 22px di state sukses.
- Warna mengikuti `currentColor`; aksen biru hanya lewat latar lembut
  (`bg-signal-soft text-signal-deep`) atau ikon aktif.
- Ikon dekoratif selalu `aria-hidden="true"`; tombol ikon wajib punya
  `aria-label`.
- Tidak memakai emoji sebagai ikon, ikon multiwarna, atau mencampur set ikon.

| Konsep | Ikon Lucide |
| --- | --- |
| Billing Terpusat | `Wallet` |
| Work Order Manager | `ClipboardList` |
| Homepass Manager | `Map` |
| ISP Support System | `LifeBuoy` |
| Aksi keluar / tautan | `ArrowUpRight` |
| Navigasi / kembali / lanjut | `ArrowLeft`, `ArrowRight` |
| Status | `Check`, `X`, `CircleAlert` |
| Utilitas | `ChevronDown`, `CalendarDays`, `Send`, `Plus`, `MessageCircle`, `Eye`, `EyeOff`, `Settings`, `Menu` |

---

## 9. Komponen

Semua komponen hidup di `src/components/`. Gaya ditulis sebagai utility Tailwind
v4; kelas yang dipakai berulang dirangkai di `src/components/ui/styles.ts`.

### 9.1 SiteHeader

- **Anatomi:** logo (kiri) · 5 tautan nav mono uppercase (tengah: Modul,
  Keunggulan, Alur Kerja, Integrasi, Paket) · `Masuk` + tombol pil putih
  `Coba gratis` (kanan) · tombol ikon menu (mobile).
- **Permukaan:** transparan di atas hero; setelah scroll > 12px menjadi
  `bg-ink/95 backdrop-blur-xl border-white/10`. Di halaman non-home selalu solid.
- **Tinggi:** 72px; nav 10,5px mono, tracking 0.09em, warna `on-dark/65`,
  hover putih + garis bawah yang tumbuh dari kiri.
- **Mobile (<1024px):** menu layar penuh `role="dialog" aria-modal="true"`,
  daftar tautan 28px dengan nomor `/01`–`/05`, CTA di bawah; mengunci scroll,
  menutup dengan Escape/klik tautan.
- **Aksesibilitas:** `aria-expanded`, `aria-controls`, tautan lewati ke konten
  (`#main-content`).
- **File:** `src/components/site/SiteHeader.tsx`.

### 9.2 Tombol

Dibuat dengan `buttonClass({ variant, size, className })`; jangan menulis ulang
kelas tombol di halaman.

| Varian | Latar & teks | Penggunaan |
| --- | --- | --- |
| `ink` (default) | `bg-ink text-white`, hover `bg-ink-3` | Aksi utama di latar terang |
| `paper` | putih + teks ink | Aksi utama di latar gelap |
| `paperPill` | putih + pil penuh | CTA header "Coba gratis" dan CTA hero "Demoin Sekarang" |
| `ghostDark` | `bg-white/5`, border putih 15%, blur | Aksi sekunder di gelap |
| `ghostDarkStrong` | `bg-white/8`, border putih 20%, blur | Aksi sekunder di atas horizon/CTA |
| `ghostLight` | transparan + border `line-2` | Aksi sekunder di terang |
| `signal` | `bg-signal text-white` | Aksi data/penyimpanan yang ditonjolkan |

| Ukuran | Tinggi | Padding | Teks |
| --- | --- | --- | --- |
| `sm` | 38px | 14px | 13px |
| `md` | 46px | 18px | 14px |
| `lg` | 52px | 22px | 15px |

- **State:** hover mengubah latar/border/bayangan; aktif `translateY(1px)`;
  fokus ring 2px `signal` offset 3px (di gelap: `#C6DCFF`); disabled opacity 45%
  dan `pointer-events-none`.
- **Hero CTA:** `paperPill` tinggi 48px, teks 18px bold, padding horizontal 28px,
  membuka dialog demo. Di bawahnya catatan mono "Demo gratis 7 hari · tanpa komitmen".
- **Tombol ikon:** `iconButtonClass(tone)` — lingkaran 38px, border 1px; tone
  `light` untuk terang, `dark` untuk gelap. Wajib `aria-label`.
- **File:** `src/components/ui/styles.ts`.

### 9.3 Badge, pil, dan label hasil

- **Badge:** `badgeClass(variant)` — mono 9px, radius 4px, padding 2×6px, lima
  varian semantik (`success`, `warning`, `danger`, `signal`, `neutral`).
- **Pil putih:** tinggi 28px, radius penuh, mono 9,5–10px uppercase tracking
  0.08em, dengan titik biru solid — dipakai untuk "Paling populer" di kartu
  paket, badge versi di `/design-system`, dan CTA pil putih di hero/header.
- **Label hasil modul:** mono 10,5–11px, semibold, uppercase, tracking 0.035em,
  dipisahkan em dash dari nama modul.
- **File:** `src/components/ui/styles.ts`, `src/components/home/DifferenceSection.tsx`.

### 9.4 Section header

Pola berulang: `eyebrow` (mono, `text-mute` atau `text-sky` di gelap) → jarak
16–20px → `type-section` → paragraf pendukung di kanan (maks 34–44ch, sejajar
bawah di desktop). Di mobile, paragraf turun ke bawah judul dengan jarak 24–32px.

### 9.5 Hero

- **Susunan:** display headline (maks 1120px, `text-balance`) → paragraf
  (maks 600px) → CTA pil putih "Demoin Sekarang" + catatan mono "Demo gratis
  7 hari · tanpa komitmen" → strip kepercayaan di dasar. Tidak memakai badge di
  atas headline agar fokus langsung ke janji utama.
- **Latar:** `bg-ink` + `.hero-horizon` (52% tinggi) + garis panduan vertikal
  25/50/75% dalam rail `min(100% − 2×gutter, shell-max − 2×gutter)` + 24 bintang
  kecil (sebagian `sky`).
- **Strip kepercayaan:** border atas putih 20%, teks "Dipercaya 120+ ISP / di
  seluruh Indonesia", enam wordmark ISP ilustratif (NUSANET, LintasFiber,
  PRIMANET, MegaWAN, kabeldesa, Skyline). Desktop ≥1024px: satu baris
  `justify-between` statis. Di bawah 1024px: dapat digeser horizontal
  (`overflow-x-auto`, scrollbar disembunyikan) dan dapat difokuskan dengan
  `role="region"` + label.
- **File:** `src/components/home/Hero.tsx`.

### 9.6 Baris keunggulan (Difference rows)

- Grid `[2rem_1fr_auto]` (sm: `[2.5rem_1fr_auto]`), padding vertikal 20px,
  border bawah `line`.
- Isi: `/01` (mono 11px `mute-2`, hover `signal`) · nama modul (15→17px medium)
  · `—` · hasil uppercase mono · `ArrowUpRight` yang muncul saat hover.
- Seluruh baris adalah `<button>` yang memanggil `onSelectModule(id)`: memilih
  tab di section Modul lalu menggulir halus ke `#modul`.
- **File:** `src/components/home/DifferenceSection.tsx`.

### 9.7 Strip metrik

- Grid 1 kolom (mobile), 2×2 (`sm`), 4 kolom (`lg`), celah 1px di atas latar
  `line`, border atas `line`.
- Sel: eyebrow → nilai `clamp(2.35rem,3.4vw,3rem)` tabular → satuan 13px →
  catatan 13px `mute` maks 27ch. Latar sel `paper`.
- Catatan kaki kanan bawah: "*Angka ilustratif untuk menggambarkan manfaat
  platform" (mono 9,5px uppercase `mute-2`).
- **File:** `src/components/home/PartnerSection.tsx`.

### 9.8 Tab modul & console preview

- **Tab:** grid 2 kolom (mobile) / 4 kolom (`lg`), gap 16–32px. Setiap tab:
  garis atas putih 15% + garis aktif biru 2px yang tumbuh dari kiri; nomor
  `/01` mono; ikon 15px + label pendek (Billing, Work Order, Homepass, Support).
  Aktif: putih + `sky`; tidak aktif: `on-dark/60`, hover `on-dark/95`.
  `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, roving
  `tabIndex`; panah kiri/kanan, Home, End memindahkan fokus dan pilihan.
- **Panel:** grid 5/7 (`lg`, `xl` 4/8): kiri = nomor modul, `type-h3`, deskripsi
  (15px/1.75), tiga fitur dengan centang bulat biru, tautan "Jelajahi modul ini
  dengan demo" (membuka dialog); kanan = console.
- **Console shell:** bingkai gelap radius 14px, chrome 38px (logo mini, breadcrumb
  modul, indikator hijau "Data demo", avatar "OP"), rail gelap 48px berisi empat
  ikon modul + settings (disembunyikan <640px), kanvas terang `#F3F3F0`.
  Tinggi minimum 516px di desktop.
- **Empat preview:**
  - **Billing:** 3 kartu KPI, grafik batang arus kas 7 hari, rincian metode
    pembayaran, tabel 3 tagihan terbaru.
  - **Work Order:** 3 KPI, papan kanban 3 kolom (Baru / Dikerjakan / Selesai)
    dengan kartu prioritas, teknisi, dan status; dapat digeser horizontal di
    mobile.
  - **Homepass:** peta SVG ilustratif Klaten (jalan, blok, taman, titik
    terhubung biru, titik terlewati berlubang, 4 node ODP berlabel, tautan
    putus-putus), legenda, callout ODP terpilih, 2 KPI, daftar kapasitas ODP.
    Peta punya `role="img"` + `aria-label` deskriptif.
  - **Support:** antrean 4 tiket (disembunyikan <768px) + percakapan pelanggan
    dengan bubble pelanggan (surface) dan agen (`signal-soft`), catatan sistem
    mono, quick reply, dan bilah balasan.
- **Data:** semua angka/nama adalah fiktif dan ditandai "Data demo".
- **File:** `src/components/home/ModulesSection.tsx`,
  `src/components/console/*`, `src/components/console/consoleClasses.ts`.

### 9.9 Kartu modul

Kotak `surface` radius 14px border `line`; ikon 18px di kotak 40px
`signal-soft`/`signal-deep`; nomor `/0x` di kanan; judul 17px medium; deskripsi
hasil 13px `mute`. Digunakan di `/design-system`; dapat dipakai ulang untuk hub
modul.

### 9.10 Langkah alur kerja

Grid 3 kolom dengan pemisah 1px; sel `paper` padding 24–32px; nomor `/01` mono
`signal`; judul 22px medium tracking −0.03em; isi 14px/1.7 `mute` maks 36ch.
Mobile: satu kolom bergaris.

### 9.11 Chip integrasi

Pil tinggi 32px, radius penuh, border `line`, latar `surface`, teks 13px medium,
hover border `ink`. Dikelompokkan per kategori (Jaringan, Pembayaran,
Komunikasi, Peta & data) dengan eyebrow di atas garis rambut. Catatan kaki
menegaskan konektor mengikuti kesiapan integrasi.

### 9.12 Field & formulir

- **Label:** `fieldLabel` — mono 10,5px, uppercase, tracking 0.08em, `mute`,
  margin bawah 8px.
- **Input/select/textarea:** `fieldInput` / `fieldSelect` / `fieldTextarea` —
  tinggi 46px, radius 6px, border `line`, latar `surface`, teks 14px, padding
  horizontal 14px. Select memakai `appearance-none` + ikon `ChevronDown` di kanan.
- **State:** hover border `line-2`; fokus border `ink`, latar putih, ring biru
  3px (`rgba(46,99,246,.16)`); galat `aria-invalid="true"` → border `danger` +
  ring merah lembut, pesan galat 12px `danger` terhubung via `aria-describedby`.
- **Contoh:** dialog demo (2 kolom → 1 kolom di mobile), halaman masuk (email,
  kata sandi dengan tombol tampilkan/sembunyikan, checkbox `accent-signal`).
- **File:** `src/components/ui/styles.ts`, `src/components/site/DemoDialog.tsx`,
  `src/routes/masuk.tsx`.

### 9.13 Dialog demo

- `<dialog>` native, lebar `min(92vw, 600px)`, tinggi maks `min(92svh, 820px)`,
  radius 20px, latar `surface`, aksen gradien 4px di tepi atas.
- Backdrop `rgba(6,7,9,.74)` + blur 8px. Animasi `dialog-in`.
- Header: eyebrow "Jadwalkan demo", judul 2 baris, tombol tutup ikon 38px.
- Field: Nama lengkap, Nama ISP, Email bisnis, Nomor WhatsApp, Jumlah pelanggan
  (select: di bawah 250 / 250–1.000 / 1.000–5.000 / di atas 5.000 pelanggan;
  rentang awal mengikuti paket yang dipilih). Semua wajib; `autoComplete` dan
  `inputMode` sesuai.
- State sukses: bulat centang `signal-soft`, sapan nama depan, ringkasan ISP,
  kotak catatan "Pratinjau prototipe · tidak ada data yang dikirim ke server",
  tombol "Selesai".
- Konteks paket: `useDemo()` menyediakan `openDemo()` dan
  `openDemoForPlan(planName)`. Saat dibuka dari kartu paket, dialog menampilkan
  pil `signal-soft` "Paket yang diminati: {nama}" dan menyebut paket tersebut
  di pesan sukses; `openDemo()` biasa selalu mereset konteks paket.
- Perilaku: fokus awal ke field pertama, fokus sukses ke tombol "Selesai",
  Escape & klik backdrop menutup, scroll body terkunci dan dipulihkan, form
  direset saat dibuka kembali.
- **File:** `src/components/site/DemoDialog.tsx` (`DemoProvider`, `useDemo`).

### 9.14 Footer

- Latar `ink`, border atas putih 10%; grid 5/7: logo, deskripsi 34ch, email
  `halo@kontrolin.id`; tiga kolom tautan (Modul, Jelajahi, Sumber daya) dengan
  eyebrow putih 55%.
- Bar bawah mono 10px uppercase: hak cipta, "Dibuat untuk ISP Indonesia" dengan
  titik biru, tautan "Kembali ke atas".
- Di beranda, tautan modul memanggil `onSelectModule`; di halaman lain menjadi
  `Link` ke `/#modul`.
- **File:** `src/components/site/SiteFooter.tsx`.

### 9.15 Halaman masuk (`/masuk`)

- Split `1.02fr / 1fr` di `lg`. Panel kiri `ink` dengan logo, eyebrow "RUANG
  KERJA ISP", headline 3 baris, kartu kaca ringkasan billing demo, horizon di
  bawah, catatan hak cipta + "Data demo · Pratinjau produk".
- Panel kanan `paper`: tautan kembali, eyebrow, judul, form (email, kata sandi,
  ingat perangkat, tombol ink "Masuk ke dasbor"), pemisah "atau", tombol ghost
  "Jadwalkan demo produk", tautan "Coba gratis", catatan pratinjau di bawah.
- Notifikasi memakai alert `signal-soft` dengan `role="status"`.
- Mobile: panel kiri disembunyikan; logo tampil di atas form.
- **File:** `src/routes/masuk.tsx`.

### 9.16 Halaman 404

Latar `paper`, logo di tengah, eyebrow "404 — Halaman tidak ditemukan", judul
type-section, satu paragraf, tombol ink kembali ke beranda. Dikonfigurasi sebagai
`notFoundComponent` di `src/routes/__root.tsx`.

### 9.17 Section paket (`#paket`)

Section harga ditempatkan setelah Alur Kerja + Integrasi dan sebelum CTA
penutup; tautan nav `Paket` menggantikan `Kontak` agar navigasi tetap lima item.
Seluruh konten berasal dari `src/content/plans.ts`.

**Struktur**
1. Header editorial: eyebrow "Paket" + `type-section` "Pilih tingkat kendali
   sesuai skala jaringan." (kiri, 7 kolom) dan paragraf pengantar maks 44ch
   (kanan, 5 kolom, sejajar bawah).
2. Tiga kartu paket (`article`) dalam grid 3 kolom mulai `lg`, stack di bawahnya:
   - **Rintis** — `/01`, Rp 150.000/bulan, hingga 250 pelanggan aktif, target
     RT/RW Net & ISP pemula. Kartu `surface` + border `line`.
   - **Tumbuh** — `/02`, Rp 500.000/bulan, hingga 1.000 pelanggan aktif, target
     ISP berkembang. **Kartu gelap** `ink` + glow radial biru di kanan bawah,
     pil putih "Paling populer" dengan titik `signal`, bayangan
     `0 32px 70px -32px rgba(11,12,14,.55)`. Ditandai `featured: true`.
   - **Kendali** — `/03`, Rp 1.500.000/bulan, hingga 5.000 pelanggan aktif,
     target ISP multi-area. Kartu `surface` + border `line`.
3. Anatomi kartu: nomor mono → nama paket 28px medium tracking −0.035em →
   audiens 13px → harga `clamp(2rem, 2.7vw, 2.5rem)` tabular + `/bulan` →
   baris batas pelanggan berwarna `signal-deep`/`sky` dengan titik penanda →
   garis rambut → ringkasan → label mono "Termasuk" / "Semua fitur X, ditambah:"
   → daftar fitur dengan centang bulat 18px → CTA lebar penuh (Rintis/Kendali
   `ink`; Tumbuh `paper` di kartu gelap) → catatan mono "Demo gratis 7 hari ·
   tanpa komitmen". Tombol didorong ke dasar kartu dengan `mt-auto` agar ketiga
   CTA sejajar.
4. **Matriks perbandingan** (`#bandingkan`): tabel semantik 4 kolom (Fitur +
   tiga paket), header paket memuat harga ringkas dan batas pelanggan; kolom
   Tumbuh diberi latar `signal-soft` 45–70% dan label "Populer".
   - 4 grup: Operasional inti, Pembayaran & komunikasi, Jaringan & lapangan,
     Skala & dukungan; total 19 baris.
   - Nilai sel: `true` → centang bulat 18px + teks `sr-only` "Termasuk";
     `false` → ikon minus + teks `sr-only` "Tidak termasuk"; string → teks
     singkat (mis. "Hingga 5 router", "Dunning + otomasi penuh").
   - Kolom fitur `sticky left-0` dengan latar `surface` dan border kanan;
     lebar 144px (mobile) → 200px (`sm`) → 30% (`lg`); tabel `min-w-[660px]`
     (`lg`: 840px). Pembungkus gulir memakai `overflow-x-auto`,
     `[contain:paint]` (mencegah tabel melebarkan scrollWidth halaman), dan
     `role="region"` + `aria-label` + `tabIndex=0`.
   - Di mobile, pengguna melihat kolom fitur + satu kolom paket dan dapat
     menggeser horizontal; keterangan di atas tabel menjelaskan hal ini.
5. **Callout skala khusus:** kartu `surface` bergaris dengan eyebrow "Skala
   khusus", judul "Lebih dari 5.000 pelanggan atau butuh integrasi khusus?",
   dan tombol `ghostLight` "Diskusikan paket khusus" (dialog membawa konteks
   "Skala khusus"). Bukan kartu paket keempat.
6. **Catatan kaki:** mono 10px uppercase `mute-2`: "Harga per bulan, belum
   termasuk PPN. Batas pelanggan dihitung dari pelanggan aktif."

**Aturan konten paket**
- Tiga paket utama: Rintis, Tumbuh, Kendali; harga efektif per pelanggan turun
  Rp 600 → Rp 500 → Rp 300 per bulan.
- Fitur inti (manajemen pelanggan, automated billing, ticketing, work order,
  payment gateway, WhatsApp gateway) tersedia di semua paket dengan kedalaman
  berbeda; WebGIS Homepass, integrasi OLT, dan monitoring jaringan baru muncul
  di Tumbuh; otomasi penuh, API/webhook, NOC, audit log, dan portal branding
  sendiri ada di Kendali.
- Format harga selalu `Rp 150.000` (tanpa spasi ribuan lain) diikuti `/bulan`;
  batas pelanggan memakai pemisah titik (`1.000`, `5.000`).
- Semua CTA paket membuka `DemoDialog` dengan konteks paket; tidak ada checkout
  atau pembayaran langsung di prototipe ini.

**Aksesibilitas**
- Tabel memakai `<caption class="sr-only">`, `scope="col"`, `scope="row"`,
  `scope="colgroup"`, dan teks tersembunyi untuk sel ikon.
- Pembungkus tabel dapat difokuskan dan diberi label; fokus ring mengikuti
  aturan global.
- Kartu memakai heading `h3`; tombol memuat nama paket sehingga jelas saat
  dibacakan pembaca layar.
- `data-reveal` + `useReveal` memberi stagger 0/80/160ms pada kartu.

**File:** `src/content/plans.ts`, `src/components/home/PricingSection.tsx`
(dipasang di `src/routes/index.tsx`).

---

## 10. Pola modul produk

Bagian ini menerjemahkan bahasa visual ke aplikasi nyata (dasbor dan modul).
Console di landing page adalah ilustrasi pola-pola berikut.

### 10.1 App shell

- Rail gelap 48–64px berisi ikon modul aktif (latar `signal`, radius 7px) dan
  pengaturan di bawah.
- Kanvas terang `#F3F3F0`/`paper`, topbar dengan breadcrumb "Kontrolin / Nama
  Modul", pemilih cabang/area, indikator sinkronisasi atau "Data demo", avatar
  pengguna.
- Judul halaman 24–32px medium tracking rapat; aksi utama di kanan; filter di
  baris terpisah dengan field 36–40px.

### 10.2 Kartu KPI

Label mono 9,5–10,5px uppercase `mute` → nilai 24–32px semibold tabular →
catatan/delta 11–12px (`success` untuk positif, `warning` untuk risiko) →
opsional progress bar 4–6px atau grafik mini. Tiga–empat kartu per baris;
mobile: 3 kolom ringkas atau 1 kolom untuk angka panjang.

### 10.3 Tabel & daftar

Baris 40–48px dengan garis rambut `#E8E8E4`; avatar inisial 26–30px; nama
12–13px medium; metadata 10–11px `mute`; nominal mono tabular rata kanan; badge
status di ujung kanan. Di mobile, kolom sekunder disembunyikan atau dibungkus.

### 10.4 Billing Terpusat

- KPI: Total Tagihan, Terkumpul (dengan kolektibilitas), Piutang (jumlah invoice
  terbuka).
- Grafik arus kas: batang tagihan (abu) vs masuk (biru), label hari mono.
- Metode pembayaran: bar horizontal; QRIS sebagai seri utama biru, lainnya abu.
- Tabel tagihan: Lunas = `success`, Jatuh tempo = `warning`, Tertunda = `signal`,
  Gagal = `danger`.

### 10.5 Work Order Manager

- Kanban 3 kolom (Baru, Dikerjakan, Selesai) dengan header mono + penghitung pil.
- Kartu: ID mono, badge prioritas (`Tinggi` danger, `Normal` netral), judul
  pekerjaan 11,5–13px semibold, pelanggan/lokasi, footer waktu + teknisi, badge
  status (`Perjalanan`, `Dikerjakan` signal).
- Kolom "Selesai" memakai teks + centang hijau, bukan badge penuh.
- Mobile: papan dapat digeser horizontal dengan kolom 156px agar kartu tetap
  terbaca.

### 10.6 Homepass Manager

- Peta: latar `#E8E9E3`, blok `#DFE0D9`, taman `#D3DFCD`, jalan `#FBFBF8`
  bergaris tepi `#D2D3CC`; titik terhubung `signal` solid r≈2,3px; titik
  terlewati putih dengan garis `#8F96A3`; node ODP lingkaran putih/ biru dengan
  label gelap mono 6,8px; node terpilih memakai cincin + label biru.
- Overlay: legenda kiri atas, callout ODP terpilih kiri bawah (≥640px).
- Panel kanan: KPI Rumah terlewati & Terhubung (dengan progress), daftar
  kapasitas ODP dengan bar (biru; `warning` bila ≥90%).
- Di aplikasi nyata: peta wajib punya alternatif tabel/daftar dan teks alternatif
  untuk pembaca layar; jangan andalkan warna titik saja.

### 10.7 ISP Support System

- Antrean tiket: item aktif memakai garis kiri biru 2px + latar `paper`; baris
  ID + channel mono, judul 11–13px medium, pelanggan · paket, badge status.
- Percakapan: latar `#F1F1EE`; bubble pelanggan `surface` dengan border; bubble
  agen `signal-soft` dengan teks `#1C327D`; pemisah waktu/eskalasi mono di
  tengah. Quick reply berbentuk pil kecil; bilah balasan putih dengan tombol
  kirim gelap.
- Mobile: antrean disembunyikan; header percakapan memuat nama, paket, dan status.

### 10.8 Empty, loading, error (panduan untuk aplikasi)

- **Empty:** eyebrow → judul singkat → satu kalimat penjelasan → satu aksi utama.
  Tidak memakai ilustrasi ramai.
- **Loading:** skeleton berbentuk blok/baris dengan latar `paper-2`, tanpa
  shimmer terang; spinner hanya untuk aksi < 2 detik.
- **Error:** `danger` + bahasa manusiawi + langkah pemulihan ("Coba lagi",
  "Periksa koneksi") + kode referensi mono kecil bila perlu.
- **Sukses:** badge/centang `success` + pesan singkat; tidak perlu modal untuk
  aksi yang sudah jelas.

---

## 11. Bahasa & konten

### 11.1 Suara

Tenang, langsung, manusiawi, kompeten — seperti kepala operasional berpengalaman,
bukan tim penjualan yang berlebihan. Sapa pembaca dengan **Anda**; bicarakan
"ISP Anda", "tim Anda", "pelanggan Anda".

### 11.2 Kaidah penulisan

- Bahasa Indonesia utama. Istilah Inggris hanya untuk nama produk dan istilah
  teknis yang lazim di industri.
- Sentence case untuk judul, subjudul, tombol, dan label UI. Uppercase hanya
  untuk eyebrow/micro-label mono.
- Headline mengutamakan hasil atau ketenangan, 2–9 kata per baris, maksimal dua
  baris di desktop: "Satu sistem untuk kendalikan seluruh bisnis ISP Anda."
- Subcopy 1–2 kalimat, maksimal sekitar 160 karakter di hero.
- Tombol = kata kerja + objek: "Mulai sekarang", "Jadwalkan demo", "Coba gratis",
  "Masuk ke dasbor", "Kirim permintaan demo".
- Baris keunggulan = `Nama Modul — hasil singkat uppercase`.
- Hindari: "solusi terbaik", "revolusioner", "AI-powered" tanpa penjelasan,
  "seamless" berlebihan, tanda seru, huruf kapital semua untuk kalimat panjang,
  dan klaim angka tanpa label ilustratif.

### 11.3 Klaim & kejujuran

- Angka manfaat di landing page adalah ilustrasi dan diberi catatan kaki.
- Console memakai chip "Data demo" dan data fiktif.
- Wordmark pelanggan adalah fiksi ilustratif; di produksi, tampilkan logo nyata
  hanya dengan izin.
- Formulir demo dan halaman masuk menyatakan bahwa itu pratinjau dan belum
  mengirim data ke server.
- Jangan menulis "gratis selamanya", "tanpa batas", atau jaminan hasil tanpa
  dasar komersial yang jelas.

### 11.4 Kosakata konsisten

| Gunakan | Hindari / catatan |
| --- | --- |
| Kontrolin | "Kontrolin.id" di tengah kalimat; `.id` hanya di wordmark/domain |
| Billing Terpusat | "Billing terpusat" sebagai nama produk; lowercase untuk konsep umum |
| Work Order Manager | `work order` lowercase untuk pekerjaan/tiket |
| Homepass Manager | `homepass` lowercase untuk konsep rumah terlewati |
| ISP Support System | "support system" lowercase untuk konsep umum |
| pelanggan | "customer" kecuali nama fitur/channel |
| tagihan, piutang, kas masuk | "invoice" boleh di ID dokumen/tabel |
| ODP, ONT, SLA, POP | boleh disingkat setelah konteks jelas |
| masuk | "login" untuk tombol; "log in" tidak perlu |

### 11.5 Contoh mikroCopy

- Galat email: "Masukkan alamat email yang valid."
- Catatan formulir: "Pratinjau prototipe · data tidak dikirim ke server."
- Notifikasi login: "Mode pratinjau: autentikasi belum terhubung ke backend."
- 404: "Tautan ini tidak ada di peta."
- Sukses demo: "Terima kasih, {nama}. Permintaan demo untuk {ISP} sudah tercatat
  di pratinjau ini."

---

## 12. Aksesibilitas

Target: **WCAG 2.2 AA**.

### 12.1 Kontras

| Pasangan | Rasio | Status |
| --- | --- | --- |
| Ink `#0B0C0E` di paper `#F1F1EF` | 17,30:1 | AAA |
| On-dark `#F5F5F3` di ink | 17,93:1 | AAA |
| On-dark-mute `#A0A4AD` di ink | 7,84:1 | AAA |
| Mute `#55585F` di paper / surface | 6,30 / 6,88:1 | AA+ |
| Mute-2 `#6B6E75` di paper / surface | 4,52 / 4,93:1 | AA |
| Putih di signal `#2E63F6` | 4,96:1 | AA |
| Signal-deep `#1943C4` di signal-soft | 6,85:1 | AA+ |
| Sky `#A3C7FF` di ink | 11,34:1 | AAA |
| Success di success-bg | 4,71:1 | AA |
| Warning di warning-bg | 4,80:1 | AA |
| Danger di danger-bg / paper | 5,57 / 5,81:1 | AA |

Catatan horizon: wordmark putih di atas area biru adalah logo (dikecualikan
dari syarat kontras teks). Teks pendukung di horizon memakai putih 70–90% dengan
`text-shadow` biru gelap dan tidak diletakkan di bagian paling terang. Jangan
menaruh paragraf panjang di atas horizon.

### 12.2 Fokus & keyboard

- Semua elemen interaktif memiliki `:focus-visible` outline 2px `signal` offset
  3px; di permukaan gelap (`on-dark`) memakai `#C6DCFF`.
- Tautan "Lewati ke konten" tersedia sebagai elemen fokus pertama di header
  (`.sr-only` → terlihat saat fokus) menuju `#main-content`.
- Tab modul: roving `tabIndex`, `ArrowLeft/ArrowRight`, `Home`, `End`; fokus
  mengikuti pilihan.
- Dialog demo: `<dialog>` native (focus trap, Escape), klik backdrop, fokus awal
  ke field pertama, fokus sukses dipindahkan ke tombol "Selesai"; body scroll
  dikunci dan dipulihkan.
- Menu seluler: `aria-expanded`, `aria-controls`, `role="dialog"`,
  `aria-modal="true"`, menutup dengan Escape.
- Target sentuh: tombol utama 38–52px; tombol ikon 38px (di atas minimum 24px
  WCAG 2.2 AA; 44px disarankan untuk kontrol baru di mobile).

### 12.3 Semantik & ARIA

- Satu `<h1>` per halaman; heading berurutan (`h2` per section, `h3` per modul).
- Landmark: `<header>`, `<nav aria-label>`, `<main id="main-content">`,
  `<footer>`.
- Aksi memakai `<button type="button">`; navigasi memakai `<a>`/`Link`.
- Tab: `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`,
  `roving tabindex`, panel `role="tabpanel"` + `aria-labelledby`.
- Peta homepass: `role="img"` + `aria-label` yang merangkum angka dan empat ODP.
- Dekorasi (horizon, bintang, garis panduan, ikon) memakai `aria-hidden="true"`.
- Form: label eksplisit (`htmlFor`), `required`, `autoComplete`, `inputMode`,
  `aria-invalid`, `aria-describedby`, `role="status"` untuk notifikasi.

### 12.4 Gerak & media

- `prefers-reduced-motion: reduce` mematikan animasi/transisi dan melewati
  penyembunyian elemen reveal.
- Tidak ada konten berkedip cepat atau autoplay tab/carousel. Bintang berkedip
  pelan (4,8–6,8 detik) dan murni dekoratif.
- Halaman tidak memiliki horizontal overflow pada 1440px, 390px, dan 320px
  (konten console yang lebar menggulir di dalam kartunya sendiri).

### 12.5 Bahasa & zoom

- `<html lang="id">`; istilah Inggris dipertahankan hanya bila lazim.
- Layout berbasis grid/flex dan `clamp()`; tetap dapat di-refleksikan pada zoom
  200% tanpa kehilangan konten atau aksi (kecuali pemadatan console ilustratif
  yang tetap dapat digulir horizontal di mobile).

---

## 13. Responsif

| Area | < 640px | 640–1023px | ≥ 1024px |
| --- | --- | --- | --- |
| Header | Logo + tombol menu; overlay layar penuh | Sama | Logo, 5 nav, Masuk, CTA pil |
| Hero headline | 37,6px, wrap alami (3 baris) | 43–57px, 2 baris | 57–80px, 2 baris |
| Trust strip | Gulir horizontal (swipe), tanpa scrollbar | Sama | 6 wordmark sejajar |
| Baris keunggulan | Index 32px, teks wrap | Sama | Index 40px, satu baris |
| Metrik | 1 kolom | 2×2 | 4 kolom |
| Tab modul | 2×2 | 2×2 | 4 kolom |
| Panel modul | Copy lalu console | Copy lalu console | 5/7 (xl 4/8) |
| Console | Rail disembunyikan; KPI 3 kolom ringkas; kanban swipe; support hanya percakapan; peta 240px | Rail 48px; chart 2 kolom; antrean support tampil (≥768px) | Penuh |
| Workflow | 1 kolom | 3 kolom | 3 kolom |
| Integrasi | 1 kolom | 2 kolom | Teks 5 + grid 7 |
| Dialog | 92vw, field 1 kolom, dapat digulir | Field 2 kolom | Field 2 kolom |
| Halaman masuk | Panel merek disembunyikan | Sama | Split 2 panel |
| Footer | 1 kolom merek + 2 kolom tautan | 5/7 | 5/7 |

Aturan: gunakan `min-h` (bukan `h`) untuk wadah teks; jangan menyembunyikan
informasi penting di mobile (yang disembunyikan hanya duplikat visual seperti
rail console atau antrean tiket yang detail aktifnya tetap tampil di percakapan).

---

## 14. Implementasi Tailwind CSS v4 & TanStack Start

### 14.1 Stack

| Paket | Versi | Peran |
| --- | --- | --- |
| `@tanstack/react-start` | 1.170.1 | Framework full-stack (SSR + client) |
| `@tanstack/react-router` | 1.171.0 | File-based routing |
| `react` / `react-dom` | 19.2 | UI |
| `tailwindcss` + `@tailwindcss/vite` | 4.3.5 | Styling utility-first |
| `@fontsource-variable/geist`, `geist-mono` | 5.3.1 | Font self-hosted |
| `lucide-react` | 1.92.0 | Ikon |
| `clsx` | 2.1.1 | Penggabung kelas kondisional |
| `vite` | 8.x | Build tool |
| `typescript` | 6.0 | Type checking |

### 14.2 Token di `@theme`

```css
/* src/styles.css */
@import "@fontsource-variable/geist";
@import "@fontsource-variable/geist-mono";
@import "tailwindcss";

@theme {
  --font-sans: "Geist Variable", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono Variable", ui-monospace, monospace;

  --color-ink: #0b0c0e;
  --color-ink-2: #121419;
  --color-ink-3: #1b1e25;
  --color-paper: #f1f1ef;
  --color-paper-2: #e9e9e5;
  --color-surface: #fbfbfa;
  --color-line: #d9d9d4;
  --color-line-2: #c4c5bf;
  --color-mute: #55585f;
  --color-mute-2: #6b6e75;
  --color-on-dark: #f5f5f3;
  --color-on-dark-mute: #a0a4ad;
  --color-signal: #2e63f6;
  --color-signal-deep: #1943c4;
  --color-signal-soft: #e8eeff;
  --color-sky: #a3c7ff;
  --color-success: #157a4a;
  --color-success-bg: #e7f3ec;
  --color-warning: #9a5b08;
  --color-warning-bg: #fbf0dc;
  --color-danger: #b42318;
  --color-danger-bg: #fbe8e6;

  --radius-xs: 4px;
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-xl: 20px;
  --radius-pill: 999px;

  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);

  --animate-hero-in: hero-in 0.85s var(--ease-out) both;
  --animate-menu-in: menu-in 0.32s var(--ease-out) both;
  --animate-dialog-in: dialog-in 0.32s var(--ease-out) both;
  --animate-console-in: console-in 0.38s var(--ease-out) both;
  --animate-twinkle: twinkle 5s ease-in-out infinite;
  --animate-pulse-dot: pulse-dot 2.4s ease-in-out infinite;
  /* @keyframes berada di dalam blok @theme */
}
```

Token otomatis menghasilkan utility seperti `bg-ink`, `text-on-dark-mute`,
`border-line-2`, `rounded-lg`, `ease-out`, `animate-hero-in`.

### 14.3 Utility kustom & kelas komposisi

Utility kustom dibuat dengan `@utility` agar kompatibel dengan varian Tailwind:
`shell`, `section-y`, `eyebrow`, `type-display`, `type-section`, `type-h3`,
`no-scrollbar`.

Kelas yang dipakai berulang kali dirangkai dalam fungsi TypeScript, bukan
ditulis ulang di setiap halaman:

```tsx
import { buttonClass, badgeClass, fieldInput, fieldLabel } from '#/components/ui/styles'

<button className={buttonClass({ variant: 'paperPill', size: 'sm' })}>
  Coba gratis
</button>

<span className={badgeClass('warning')}>Jatuh tempo</span>
```

| Fungsi / konstanta | Isi |
| --- | --- |
| `buttonClass({ variant, size, className })` | 7 varian × 3 ukuran |
| `iconButtonClass(tone)` | Tombol ikon bulat 38px (light/dark) |
| `badgeClass(variant)` | 5 varian badge semantik |
| `fieldLabel`, `fieldInput`, `fieldSelect`, `fieldTextarea` | Gaya field |
| `dialogClass` | Gaya `<dialog>` + `::backdrop` + animasi buka |
| `navLinkClass` | Tautan navigasi mono dengan garis bawah animasi |
| `consoleStyles` | Kelas untuk chrome, rail, kartu, kanban, bubble, baris |

CSS tulis-tangan hanya tersisa untuk ilustrasi horizon (`.hero-horizon`,
`.horizon-floor`, `.horizon-arc`) di `src/styles.css`, karena terdiri dari
beberapa lapisan gradien, topeng, dan transformasi perspektif.

### 14.4 Peta file

| File | Tanggung jawab |
| --- | --- |
| `src/styles.css` | `@theme`, `@layer base`, `@utility`, artwork horizon, keyframes di `@theme` |
| `src/components/ui/styles.ts` | Komposisi kelas Tailwind untuk primitif UI |
| `src/components/brand/Logo.tsx` | `LogoMark`, `Logo` |
| `src/components/site/SiteHeader.tsx` | Header tetap, nav, menu seluler |
| `src/components/site/SiteFooter.tsx` | Footer |
| `src/components/site/DemoDialog.tsx` | `DemoProvider`, `useDemo`, dialog demo |
| `src/components/home/Hero.tsx` | Hero, bintang, garis panduan, trust strip |
| `src/components/home/DifferenceSection.tsx` | Baris keunggulan |
| `src/components/home/PartnerSection.tsx` | Mengapa Kontrolin + metrik |
| `src/components/home/ModulesSection.tsx` | Tab modul, copy aktif, console |
| `src/components/home/WorkflowSection.tsx` | Alur kerja + integrasi |
| `src/components/home/PricingSection.tsx` | Kartu paket, matriks fitur, callout skala khusus |
| `src/components/home/FinalCta.tsx` | CTA penutup + horizon |
| `src/components/console/*` | `ConsoleShell`, `ModuleConsole`, empat preview, `consoleClasses.ts` |
| `src/content/modules.ts` | Data empat modul (nama, hasil, deskripsi, fitur) |
| `src/content/plans.ts` | Paket, harga, batas pelanggan, dan matriks fitur |
| `vite.config.ts`, `vercel.json` | Konfigurasi build Nitro + preset framework Vercel |
| `src/hooks/useReveal.ts` | Scroll reveal progresif |
| `src/routes/__root.tsx` | Dokumen HTML, meta, `DemoProvider`, 404 |
| `src/routes/index.tsx` | Landing page + state modul aktif |
| `src/routes/design-system.tsx` | Living style guide |
| `src/routes/masuk.tsx` | Halaman masuk |
| `public/favicon.svg`, `public/robots.txt` | Aset publik |

### 14.5 Menambah atau mengubah

1. Ubah token di `@theme` (`src/styles.css`) dan tabel di dokumen ini.
2. Perbarui specimen di `/design-system` bila warna/tipe/komponen berubah.
3. Untuk varian komponen baru, tambahkan di `src/components/ui/styles.ts` —
   jangan menulis string kelas panjang berulang di halaman.
4. Konten modul diubah di `src/content/modules.ts`; tab, baris keunggulan,
   footer, dan kartu design system akan mengikuti.
5. Paket, harga, batas pelanggan, dan matriks fitur diubah di
   `src/content/plans.ts`; kartu paket, tabel perbandingan, dan dialog demo
   mengikuti secara otomatis.
6. Hindari hex arbitrer di TSX halaman; bila terpaksa (mis. warna peta
   ilustratif), catat di komponen console dan pertimbangkan menjadi token.
7. Jangan mengedit `src/routeTree.gen.ts`; file dibuat oleh plugin TanStack
   Router saat dev/build.

### 14.6 Perintah

```bash
npm install
npm run dev         # http://localhost:3000
npm run build       # build client + SSR + output Nitro (.output/)
npm run preview     # pratinjau build produksi
npm run typecheck   # tsc --noEmit
```

Deploy Vercel: `vite.config.ts` memakai `@tanstack/react-start/plugin/vite`,
`nitro()` dari `nitro/vite`, dan `@vitejs/plugin-react`; `vercel.json` menetapkan
`framework: "tanstack-start"`. Import repo di Vercel, biarkan `npm run build`,
lalu deploy — Nitro menangani preset Vercel Functions secara otomatis.

### 14.7 Checklist sebelum produksi

- [ ] Hubungkan dialog demo ke API/CRM/email dan hapus teks "pratinjau".
- [ ] Hubungkan `/masuk` ke penyedia identitas ISP; aktifkan reset kata sandi.
- [ ] Ganti angka ilustratif & wordmark fiktif dengan data serta logo berizin.
- [ ] Aktifkan konektor nyata (MikroTik, FreeRADIUS, QRIS, WhatsApp, dll.) atau
      sesuaikan daftar integrasi dengan yang benar-benar tersedia.
- [ ] Konfirmasi harga, batas pelanggan, PPN, dan ketersediaan fitur di
      `src/content/plans.ts`; samakan istilah "Demo gratis 7 hari" dan "sesi
      30 menit" di seluruh copy sebelum publikasi.
- [ ] Verifikasi deploy Vercel (preview + production) dan tambahkan domain
      `kontrolin.id`.
- [ ] Tambahkan halaman legal (kebijakan privasi, syarat layanan), OG image, dan
      sitemap.
- [ ] Uji dengan pembaca layar (NVDA/VoiceOver) dan keyboard-only.
- [ ] Audit Lighthouse (aksesibilitas, performa, SEO) pada build produksi.
- [ ] Pastikan header/CSP, rate limiting form, dan validasi server-side.

---

## 15. Do & Don't

| Lakukan | Hindari |
| --- | --- |
| Satu aksi utama biru/ink per layar | Beberapa tombol biru bersaing |
| Gunakan `ink` dan `paper` sebagai blok besar bergantian | Section gelap berturut-turut tanpa alasan |
| Judul berat 500, tracking rapat, sentence case | Judul 700–900, huruf kapital semua, font dekoratif |
| Garis rambut 1px untuk struktur | Bayangan tebal dan kartu bertumpuk |
| Label mono uppercase hanya untuk metadata pendek | Paragraf panjang dalam mono uppercase |
| Tandai data ilustratif dengan "Data demo"/catatan kaki | Menampilkan angka palsu seolah hasil nyata |
| Pasangkan warna status dengan label/ikon | Mengandalkan warna saja |
| Uji 390px, 1440px, dan 320px; hormati reduced motion | Animasi otomatis tanpa kontrol; overflow horizontal |
| Teks tautan deskriptif ("Jadwalkan demo") | "Klik di sini", "Selengkapnya" tanpa konteks |
| Perbarui `DESIGN.md` dan `/design-system` bersamaan | Mengubah token hanya di satu tempat |

---

## 16. Versi & changelog

| Versi | Tanggal | Perubahan |
| --- | --- | --- |
| 1.0 | 15 Desember 2026 | Rilis awal design system: token Tailwind CSS v4, logo, palet, tipografi, komponen, pola console empat modul, halaman `/`, `/design-system`, `/masuk`, dan dokumentasi ini. Arah visual diadaptasi dari referensi landing page gelap–terang bergaya editorial dengan horizon biru listrik. |
| 1.1 | 15 Desember 2026 | Section paket `#paket`: Rintis (Rp 150.000), Tumbuh (Rp 500.000, unggulan), Kendali (Rp 1.500.000), matriks 19 fitur, callout skala khusus, konteks paket di dialog demo, nav `Paket`, serta konfigurasi build Nitro/Vercel (`vercel.json`). CTA hero disederhanakan menjadi tombol pil putih "Demoin Sekarang". |

**Sumber acuan kode:** `src/styles.css` · `src/components/ui/styles.ts` · `/design-system`.
Bila dokumen dan kode berbeda, perlakukan kode sebagai implementasi berjalan dan
segera samakan keduanya.
