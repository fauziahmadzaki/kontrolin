# Kontrolin — kontrolin.id

Design system dan situs peluncuran untuk **Kontrolin**, platform ISP management
terpadu yang menyatukan:

- **Billing Terpusat** — siklus tagihan, rekonsiliasi pembayaran, arus kas.
- **Work Order Manager** — antrean tiket, penugasan teknisi, SLA.
- **Homepass Manager** — peta sebaran rumah terlewati, kapasitas ODP, prospek.
- **ISP Support System** — inbox tiket omnichannel, profil pelanggan, tools operasional.

Dokumen desain lengkap ada di [`DESIGN.md`](./DESIGN.md). Wujud hidupnya bisa
dilihat di route `/design-system`.

## Stack

| Bagian | Teknologi |
| --- | --- |
| Framework | [TanStack Start](https://tanstack.com/start) 1.170 + TanStack Router 1.171 |
| UI | React 19, TypeScript 6 |
| Styling | Tailwind CSS v4.3 (`@tailwindcss/vite`, token `@theme`, utility `@utility`) |
| Font | Geist Variable + Geist Mono Variable (self-hosted via `@fontsource-variable`) |
| Ikon | `lucide-react` |
| Build | Vite 8 |
| Deploy | Vercel + Nitro (`nitro/vite`, `vercel.json`) |

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi (client + SSR)
npm run preview  # pratinjau hasil build
npm run typecheck
```

## Route

| Route | Isi |
| --- | --- |
| `/` | Landing page: hero horizon, keunggulan, metrik, modul interaktif dengan empat console preview, alur kerja, integrasi, paket harga, CTA, footer |
| `/design-system` | Living style guide: prinsip, palet, tipografi, komponen, implementasi |
| `/masuk` | Halaman masuk (pratinjau, belum terhubung autentikasi) |

## Struktur

```text
src/
├─ routes/
│  ├─ __root.tsx           # shell HTML, meta, DemoProvider
│  ├─ index.tsx            # landing page
│  ├─ design-system.tsx    # living style guide
│  └─ masuk.tsx            # halaman masuk
├─ components/
│  ├─ brand/Logo.tsx       # monogram K + wordmark
│  ├─ ui/styles.ts         # komposisi kelas Tailwind (tombol, badge, field, dialog)
│  ├─ site/                # SiteHeader, SiteFooter, DemoDialog (form demo)
│  ├─ home/                # Hero, DifferenceSection, PartnerSection, ModulesSection, WorkflowSection, PricingSection, FinalCta
│  └─ console/             # ConsoleShell + preview Billing, Work Order, Homepass, Support
├─ content/modules.ts      # konten empat modul (dipakai di banyak section)
├─ content/plans.ts        # paket harga, batas pelanggan, dan matriks fitur
├─ hooks/useReveal.ts      # scroll reveal progresif (menghormati reduced motion)
└─ styles.css              # @theme, @layer base, @utility, artwork horizon
```

## Catatan Tailwind CSS v4

- Token warna, font, radius, easing, dan animasi didefinisikan di blok `@theme`
  pada `src/styles.css`. Contoh pemakaian: `bg-ink`, `text-on-dark-mute`,
  `border-line`, `rounded-sm`, `ease-out`, `animate-console-in`.
- Utility kustom (`shell`, `section-y`, `eyebrow`, `type-display`,
  `type-section`, `type-h3`, `no-scrollbar`) dibuat dengan `@utility`, sehingga
  tetap bisa dikombinasikan dengan varian (`sm:`, `hover:`, `aria-*`, dll).
- Styling komponen ditulis sebagai utility Tailwind di TSX. Kelas yang dipakai
  berulang kali (tombol, badge, field, dialog, nav link) dirangkai di
  `src/components/ui/styles.ts` dan `src/components/console/consoleClasses.ts`.
- CSS tulis-tangan hanya tersisa untuk ilustrasi dekoratif horizon
  (`.hero-horizon`, `.horizon-floor`, `.horizon-arc`) di `src/styles.css`.

## Perilaku interaktif

- Header transparan di atas hero, berubah menjadi kaca gelap saat scroll; menu
  seluler layar penuh dengan overlay.
- Tab modul (`Billing`, `Work Order`, `Homepass`, `Support`) mendukung klik dan
  navigasi keyboard (panah kiri/kanan, Home, End); konten console ikut berganti.
- Baris di section "Yang membedakan kami" dan tautan modul di footer memilih tab
  modul yang sesuai lalu menggulir ke `#modul`.
- Tombol CTA paket (`Rintis`, `Tumbuh`, `Kendali`, atau `Skala khusus`) membuka
  dialog demo (`<dialog>` native) sambil membawa konteks paket yang dipilih;
  dialog mendukung focus trap, Escape, klik backdrop, validasi field, dan state
  sukses.
- Tabel perbandingan paket di `#bandingkan` dapat digulir horizontal dengan
  kolom fitur yang tetap terlihat (sticky) di layar kecil.
- Scroll reveal dan animasi dinonaktifkan secara otomatis saat
  `prefers-reduced-motion: reduce`.

## Batasan prototipe

- Formulir demo dan halaman masuk **belum terhubung ke backend**; keduanya
  menampilkan state sukses/notifikasi di sisi klien dan memberi keterangan
  pratinjau.
- Seluruh angka, nama pelanggan, logo ISP, dan tampilan console adalah **data
  ilustratif** (ditandai "Data demo" pada chrome console dan catatan kaki pada
  strip metrik).
- Penyebutan integrasi (MikroTik, FreeRADIUS, QRIS, dsb.) adalah rencana
  konektor, bukan integrasi yang sudah aktif.
- Harga, batas pelanggan, dan pembagian fitur di `src/content/plans.ts` adalah
  draf komersial yang mudah diubah; harga ditampilkan per bulan dan belum
  termasuk PPN. Pastikan setiap fitur yang dijanjikan sudah tersedia sebelum
  dipublikasikan.
- Email `halo@kontrolin.id` dan domain digunakan sebagai placeholder merek.

## Deploy ke Vercel

Project memakai Nitro Vite plugin (`nitro/vite`) dan `vercel.json` dengan
framework `tanstack-start`, mengikuti dokumentasi TanStack Start on Vercel.
Import repository ke Vercel, biarkan build command `npm run build`, lalu deploy.
Tidak ada environment variable yang dibutuhkan untuk versi statis ini.
