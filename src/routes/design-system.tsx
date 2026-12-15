import type { ReactNode } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowUpRight,
  ChevronDown,
  ClipboardList,
  LifeBuoy,
  Map,
  Wallet,
} from 'lucide-react'
import { SiteFooter } from '#/components/site/SiteFooter'
import { SiteHeader } from '#/components/site/SiteHeader'
import {
  badgeClass,
  buttonClass,
  fieldInput,
  fieldLabel,
  fieldSelect,
} from '#/components/ui/styles'
import { MODULES, type ModuleId } from '#/content/modules'

export const Route = createFileRoute('/design-system')({
  head: () => ({
    meta: [
      { title: 'Design System — Kontrolin' },
      {
        name: 'description',
        content:
          'Design system Kontrolin: prinsip, warna, tipografi, komponen, dan implementasi Tailwind CSS v4 untuk platform ISP terpadu.',
      },
    ],
  }),
  component: DesignSystemPage,
})

const PRINCIPLES = [
  {
    index: '01',
    title: 'Tenang di tengah kompleksitas.',
    body: 'Permukaan lapang dan hierarki yang jelas. Detail teknis muncul saat dibutuhkan, bukan sebaliknya.',
  },
  {
    index: '02',
    title: 'Kontras, bukan dekorasi.',
    body: 'Hitam, kertas, dan satu biru sinyal. Warna dipakai untuk status dan aksi, bukan sekadar hiasan.',
  },
  {
    index: '03',
    title: 'Editorial dan terukur.',
    body: 'Grid 12 kolom, garis rambut 1px, label mono kecil, dan judul grotesk yang percaya diri.',
  },
  {
    index: '04',
    title: 'Selalu ada langkah berikutnya.',
    body: 'Setiap layar menunjukkan status saat ini dan satu aksi utama yang jelas untuk dilanjutkan.',
  },
]

type Swatch = {
  name: string
  hex: string
  use: string
  className: string
}

const CORE_SWATCHES: Swatch[] = [
  {
    name: 'ink',
    hex: '#0B0C0E',
    use: 'Hero, section gelap, teks utama',
    className: 'bg-ink text-white',
  },
  {
    name: 'ink-3',
    hex: '#1B1E25',
    use: 'Hover & lapisan gelap',
    className: 'bg-ink-3 text-white',
  },
  {
    name: 'paper',
    hex: '#F1F1EF',
    use: 'Latar konten utama',
    className: 'bg-paper text-ink',
  },
  {
    name: 'surface',
    hex: '#FBFBFA',
    use: 'Kartu, input, panel console',
    className: 'bg-surface text-ink',
  },
  {
    name: 'line',
    hex: '#D9D9D4',
    use: 'Garis rambut & batas',
    className: 'bg-line text-ink',
  },
  {
    name: 'mute',
    hex: '#55585F',
    use: 'Teks sekunder di terang',
    className: 'bg-mute text-white',
  },
  {
    name: 'mute-2',
    hex: '#6B6E75',
    use: 'Metadata & placeholder',
    className: 'bg-mute-2 text-white',
  },
  {
    name: 'on-dark-mute',
    hex: '#A0A4AD',
    use: 'Teks sekunder di gelap',
    className: 'bg-on-dark-mute text-ink',
  },
]

const SIGNAL_SWATCHES: Swatch[] = [
  {
    name: 'signal',
    hex: '#2E63F6',
    use: 'Aksi utama, tab aktif, data',
    className: 'bg-signal text-white',
  },
  {
    name: 'signal-deep',
    hex: '#1943C4',
    use: 'Hover & teks di signal-soft',
    className: 'bg-signal-deep text-white',
  },
  {
    name: 'signal-soft',
    hex: '#E8EEFF',
    use: 'Latar status informasi',
    className: 'bg-signal-soft text-signal-deep',
  },
  {
    name: 'sky',
    hex: '#A3C7FF',
    use: 'Aksen & label di latar gelap',
    className: 'bg-sky text-ink',
  },
  {
    name: 'success',
    hex: '#157A4A',
    use: 'Lunas, aktif, tercapai',
    className: 'bg-success text-white',
  },
  {
    name: 'warning',
    hex: '#9A5B08',
    use: 'Jatuh tempo, perlu perhatian',
    className: 'bg-warning text-white',
  },
  {
    name: 'danger',
    hex: '#B42318',
    use: 'Gagal, prioritas tinggi',
    className: 'bg-danger text-white',
  },
  {
    name: 'success-bg',
    hex: '#E7F3EC',
    use: 'Latar badge sukses',
    className: 'bg-success-bg text-success',
  },
]

const MODULE_ICONS: Record<ModuleId, typeof Wallet> = {
  billing: Wallet,
  'work-order': ClipboardList,
  homepass: Map,
  support: LifeBuoy,
}

const IMPLEMENTATION = [
  {
    label: 'Token',
    path: 'src/styles.css',
    body: 'Palet, font, radius, easing, dan keyframes didefinisikan di @theme Tailwind CSS v4.',
  },
  {
    label: 'Komponen',
    path: 'src/components/ui/styles.ts',
    body: 'Kelas Tailwind untuk tombol, badge, field, dialog, dan navigasi — tanpa framework UI tambahan.',
  },
  {
    label: 'Halaman',
    path: 'src/routes',
    body: 'File-based routing TanStack Start: /, /masuk, dan /design-system yang sedang Anda buka.',
  },
]

function SwatchCard({ swatch }: { swatch: Swatch }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface">
      <div
        className={`flex h-20 items-end justify-end p-3 ${swatch.className}`}
      >
        <span className="font-mono text-[10px] tracking-[0.04em]">
          {swatch.hex}
        </span>
      </div>
      <div className="p-3.5">
        <p className="font-mono text-[10.5px] font-medium tracking-[0.04em] text-ink">
          --color-{swatch.name}
        </p>
        <p className="mt-1.5 text-[13px] leading-[1.5] text-mute">
          {swatch.use}
        </p>
      </div>
    </div>
  )
}

function SpecimenRow({
  token,
  meta,
  children,
}: {
  token: string
  meta: string
  children: ReactNode
}) {
  return (
    <div className="grid gap-3 border-t border-line py-7 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-3">
        <p className="font-mono text-[10.5px] font-medium tracking-[0.06em] text-ink uppercase">
          {token}
        </p>
        <p className="mt-1.5 font-mono text-[10px] leading-[1.6] tracking-[0.03em] text-mute uppercase">
          {meta}
        </p>
      </div>
      <div className="min-w-0 lg:col-span-9">{children}</div>
    </div>
  )
}

function DesignSystemPage() {
  return (
    <div className="min-h-svh bg-paper text-ink">
      <SiteHeader mode="page" />

      <main id="main-content" className="pt-[var(--header-h)]">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-line bg-paper">
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(11,12,14,0.045)_1px,transparent_1px)] bg-[size:25%_100%]"
            aria-hidden="true"
          />
          <div className="shell relative grid gap-x-10 gap-y-12 py-[clamp(4rem,7vw,6.5rem)] lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-mute">
                Kontrolin Design System · v1.0
              </p>
              <h1 className="type-display mt-6 text-ink">
                Tenang, presisi,{' '}
                <br className="hidden sm:block" />
                terkendali.
              </h1>
              <p className="mt-6 max-w-[540px] text-[15px] leading-[1.75] text-pretty text-mute sm:text-base">
                Fondasi visual Kontrolin: kontras tegas antara gelap dan
                terang, grid editorial, tipografi grotesk yang tenang, dan satu
                aksen biru listrik yang menandai tindakan serta data penting.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-6 lg:col-span-5 lg:justify-self-end">
              {[
                ['Versi', '1.0 · Desember 2026'],
                ['Tipografi', 'Geist Variable + Geist Mono'],
                ['Styling', 'Tailwind CSS v4 · @theme'],
                ['Framework', 'TanStack Start + React 19'],
              ].map(([label, value]) => (
                <div key={label} className="border-t border-line pt-3.5">
                  <p className="eyebrow text-mute">{label}</p>
                  <p className="mt-1.5 text-[13px] leading-[1.5] font-medium text-ink">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 01 — Principles */}
        <section className="border-b border-line bg-paper">
          <div className="shell section-y">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-mute">01 — Prinsip</p>
                <h2 className="type-section mt-4 max-w-[15ch] text-balance">
                  Empat aturan yang menjaga arah.
                </h2>
              </div>
              <p className="max-w-[34ch] text-sm leading-[1.7] text-mute">
                Prinsip ini menjadi pertimbangan pertama setiap kali menambah
                komponen, halaman, atau modul baru.
              </p>
            </div>

            <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {PRINCIPLES.map((principle) => (
                <div key={principle.index} className="border-t border-line pt-5">
                  <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-signal">
                    /{principle.index}
                  </span>
                  <h3 className="mt-5 text-[1.25rem] leading-[1.2] font-medium tracking-[-0.025em] text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-mute">
                    {principle.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02 — Color */}
        <section className="border-b border-line bg-paper">
          <div className="shell section-y">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-mute">02 — Warna</p>
                <h2 className="type-section mt-4 text-balance">
                  Palet yang disiplin.
                </h2>
              </div>
              <p className="max-w-[36ch] text-sm leading-[1.7] text-mute">
                Rasio penggunaan: 70% netral, 20% kontras gelap–terang, 10%
                biru sinyal. Warna semantik hanya untuk status.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {CORE_SWATCHES.map((swatch) => (
                <SwatchCard key={swatch.name} swatch={swatch} />
              ))}
            </div>

            <p className="eyebrow mt-10 text-mute">
              Sinyal &amp; semantik
            </p>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {SIGNAL_SWATCHES.map((swatch) => (
                <SwatchCard key={swatch.name} swatch={swatch} />
              ))}
            </div>

            <div className="on-dark mt-6 overflow-hidden rounded-lg border border-ink bg-ink text-on-dark">
              <div className="flex flex-col gap-3 px-5 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="eyebrow text-sky">Horizon gradient</p>
                <p className="font-mono text-[10px] tracking-[0.04em] text-white/65">
                  hero · cta penutup · panel masuk
                </p>
              </div>
              <div className="mt-4 h-28 bg-[linear-gradient(180deg,#0b0c0e_0%,#0e1b47_30%,#1136a8_48%,#1c50df_64%,#2e6cf3_79%,#5897ff_91%,#bddbff_100%)] sm:h-36" />
              <div className="flex flex-wrap gap-x-5 gap-y-1 px-5 py-4 font-mono text-[9.5px] tracking-[0.05em] text-white/60 uppercase">
                <span>#0B0C0E</span>
                <span>#1136A8</span>
                <span>#1C50DF</span>
                <span>#2E6CF3</span>
                <span>#5897FF</span>
                <span>#BDDBFF</span>
              </div>
            </div>
          </div>
        </section>

        {/* 03 — Typography */}
        <section className="border-b border-line bg-paper">
          <div className="shell section-y">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-mute">03 — Tipografi</p>
                <h2 className="type-section mt-4 text-balance">
                  Satu keluarga, dua suara.
                </h2>
              </div>
              <p className="max-w-[38ch] text-sm leading-[1.7] text-mute">
                Geist untuk judul dan isi. Geist Mono untuk label, metadata,
                nominal, dan kode — selalu uppercase untuk label mikro.
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              <div className="flex items-end justify-between gap-4 rounded-lg border border-line bg-surface p-6">
                <div>
                  <p className="eyebrow text-mute">Sans · UI & editorial</p>
                  <p className="mt-2 text-[1.25rem] font-medium tracking-[-0.025em] text-ink">
                    Geist Variable
                  </p>
                </div>
                <span className="text-[4.5rem] leading-[0.8] font-medium tracking-[-0.05em] text-ink">
                  Aa
                </span>
              </div>
              <div className="flex items-end justify-between gap-4 rounded-lg border border-line bg-surface p-6">
                <div>
                  <p className="eyebrow text-mute">Mono · label & data</p>
                  <p className="mt-2 font-mono text-[1.125rem] font-medium tracking-[-0.02em] text-ink">
                    Geist Mono Variable
                  </p>
                </div>
                <span className="font-mono text-[4.5rem] leading-[0.8] font-medium tracking-[-0.05em] text-ink">
                  Aa
                </span>
              </div>
            </div>

            <div className="mt-10">
              <SpecimenRow
                token="type-display"
                meta="clamp(2.35rem–5rem) · 500 · 1.02 · −4.5%"
              >
                <p className="text-[clamp(2rem,4vw,3.35rem)] leading-[1.03] font-medium tracking-[-0.045em] text-balance text-ink">
                  Kendalikan seluruh bisnis ISP Anda.
                </p>
              </SpecimenRow>

              <SpecimenRow
                token="type-section"
                meta="clamp(2rem–3rem) · 500 · 1.05 · −4%"
              >
                <p className="type-section text-ink">
                  Fokus pada hasil, bukan kerumitan.
                </p>
              </SpecimenRow>

              <SpecimenRow
                token="type-h3"
                meta="clamp(1.5rem–2rem) · 500 · 1.12 · −3%"
              >
                <p className="type-h3 text-ink">Billing Terpusat</p>
              </SpecimenRow>

              <SpecimenRow
                token="body"
                meta="15–16px · 400 · 1.65–1.75"
              >
                <p className="max-w-[58ch] text-[15px] leading-[1.75] text-mute">
                  Kami mengubah operasional ISP yang tersebar menjadi satu alur
                  kerja yang jernih. Tanpa spreadsheet berantakan, tanpa data
                  yang saling bertentangan.
                </p>
              </SpecimenRow>

              <SpecimenRow
                token="eyebrow"
                meta="10–11px mono · 500 · tracking 8–10% · uppercase"
              >
                <p className="eyebrow text-mute">
                  Yang membedakan kami — modul 01 dari 04
                </p>
              </SpecimenRow>

              <SpecimenRow
                token="data"
                meta="9.5–13px mono · tabular-nums"
              >
                <p className="font-mono text-[13px] tracking-[0.01em] text-ink tabular-nums">
                  Rp 1,84 M · 98,6% · WO-2491 · ODP-KLT-02
                </p>
              </SpecimenRow>
            </div>
          </div>
        </section>

        {/* 04 — Components */}
        <section className="border-b border-line bg-paper">
          <div className="shell section-y">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-mute">04 — Komponen</p>
                <h2 className="type-section mt-4 text-balance">
                  Tenang, tetapi selalu jelas.
                </h2>
              </div>
              <p className="max-w-[38ch] text-sm leading-[1.7] text-mute">
                Sudut 4–6px untuk kontrol, 10–20px untuk panel. Tombol memakai
                satu aksi utama; badge memakai warna semantik dengan latar
                lembut.
              </p>
            </div>

            <div className="mt-12 grid gap-4 lg:grid-cols-2">
              {/* Light surface */}
              <div className="rounded-lg border border-line bg-surface p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="eyebrow text-mute">Permukaan terang</p>
                  <span className="font-mono text-[9.5px] tracking-[0.06em] text-mute-2 uppercase">
                    paper / surface
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span className={buttonClass()}>
                    Mulai sekarang
                    <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className={buttonClass({ variant: 'ghostLight' })}>
                    Jadwalkan demo
                  </span>
                  <span className={buttonClass({ variant: 'signal' })}>
                    Simpan perubahan
                  </span>
                  <span
                    className={buttonClass({
                      className: 'pointer-events-none opacity-45',
                    })}
                  >
                    Nonaktif
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-5">
                  <span className={badgeClass('success')}>Lunas</span>
                  <span className={badgeClass('warning')}>Jatuh tempo</span>
                  <span className={badgeClass('danger')}>Prioritas tinggi</span>
                  <span className={badgeClass('signal')}>Dalam proses</span>
                  <span className={badgeClass('neutral')}>Baru</span>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] tracking-[0.06em] text-mute uppercase">
                  <span>Radius kontrol 6px</span>
                  <span>·</span>
                  <span>Tinggi tombol 38 / 46 / 52px</span>
                  <span>·</span>
                  <span>Focus ring 3px</span>
                </div>
              </div>

              {/* Dark surface */}
              <div className="on-dark relative overflow-hidden rounded-lg bg-ink p-5 text-on-dark sm:p-6">
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_85%_100%,rgba(46,99,246,0.4),transparent_70%)]"
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="flex items-center justify-between gap-3">
                    <p className="eyebrow text-sky">Permukaan gelap</p>
                    <span className="font-mono text-[9.5px] tracking-[0.06em] text-white/60 uppercase">
                      ink / on-dark
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <span
                      className={buttonClass({
                        variant: 'paperPill',
                        size: 'sm',
                        className: 'px-4',
                      })}
                    >
                      Coba gratis
                      <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span
                      className={buttonClass({
                        variant: 'ghostDarkStrong',
                        size: 'sm',
                      })}
                    >
                      Jadwalkan demo
                    </span>
                    <span
                      className={buttonClass({
                        variant: 'paper',
                        size: 'md',
                      })}
                    >
                      Mulai sekarang
                    </span>
                    <span
                      className={buttonClass({
                        variant: 'ghostDark',
                        size: 'sm',
                        className: 'pointer-events-none opacity-45',
                      })}
                    >
                      Nonaktif
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-mono text-[9.5px] font-medium tracking-[0.06em] text-ink uppercase">
                      <span
                        className="size-1.5 rounded-full bg-signal"
                        aria-hidden="true"
                      />
                      Versi 2.0
                    </span>
                    <span className={badgeClass('success')}>Aktif</span>
                    <span className={badgeClass('warning')}>Menunggu</span>
                    <span className={badgeClass('danger')}>Gagal</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[9.5px] text-white/70">
                      <span
                        className="size-1.5 animate-pulse-dot rounded-full bg-[#64d69a]"
                        aria-hidden="true"
                      />
                      Data demo
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] tracking-[0.06em] text-white/60 uppercase">
                    <span>Garis 1px putih 15%</span>
                    <span>·</span>
                    <span>Glass blur 8–18px</span>
                    <span>·</span>
                    <span>Aksen biru langit</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Form fields */}
            <div className="mt-4 rounded-lg border border-line bg-surface p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="eyebrow text-mute">Field &amp; formulir</p>
                <span className="font-mono text-[9.5px] tracking-[0.06em] text-mute-2 uppercase">
                  label mono · input 46px · focus biru
                </span>
              </div>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                <div>
                  <label className={fieldLabel} htmlFor="ds-email">
                    Email bisnis
                  </label>
                  <input
                    id="ds-email"
                    className={fieldInput}
                    placeholder="nama@isp.co.id"
                    type="email"
                  />
                  <p className="mt-2 text-[12px] leading-relaxed text-mute">
                    Placeholder memakai --color-mute-2.
                  </p>
                </div>
                <div>
                  <label className={fieldLabel} htmlFor="ds-select">
                    Jumlah pelanggan
                  </label>
                  <div className="relative">
                    <select
                      id="ds-select"
                      className={fieldSelect}
                      defaultValue="1.000 – 10.000 pelanggan"
                    >
                      <option>Di bawah 1.000 pelanggan</option>
                      <option>1.000 – 10.000 pelanggan</option>
                      <option>10.000 – 50.000 pelanggan</option>
                    </select>
                    <ChevronDown
                      size={15}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-mute"
                    />
                  </div>
                  <p className="mt-2 text-[12px] leading-relaxed text-mute">
                    Select memakai chevron kustom dari ikon Lucide.
                  </p>
                </div>
                <div>
                  <label className={fieldLabel} htmlFor="ds-error">
                    Email bisnis (galat)
                  </label>
                  <input
                    id="ds-error"
                    className={fieldInput}
                    defaultValue="bukan-email"
                    aria-invalid="true"
                    aria-describedby="ds-error-note"
                  />
                  <p
                    id="ds-error-note"
                    className="mt-2 text-[12px] leading-relaxed text-danger"
                  >
                    Masukkan alamat email yang valid.
                  </p>
                </div>
              </div>
            </div>

            {/* Module cards */}
            <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-mute">Kartu modul</p>
                <h3 className="type-h3 mt-3">Empat pilar, satu bahasa visual.</h3>
              </div>
              <p className="max-w-[34ch] text-sm leading-[1.7] text-mute">
                Ikon garis 1.5–1.8px di dalam kotak biru lembut; nomor modul
                selalu hadir sebagai penanda editorial.
              </p>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {MODULES.map((module) => {
                const Icon = MODULE_ICONS[module.id]
                return (
                  <div
                    key={module.id}
                    className="rounded-lg border border-line bg-surface p-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid size-10 place-items-center rounded-md bg-signal-soft text-signal-deep">
                        <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-mute-2">
                        /{module.index}
                      </span>
                    </div>
                    <h3 className="mt-6 text-[1.0625rem] leading-[1.25] font-medium tracking-[-0.02em] text-ink">
                      {module.name}
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.6] text-mute">
                      {module.result}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* 05 — Implementation */}
        <section className="bg-paper">
          <div className="shell section-y">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-mute">05 — Implementasi</p>
                <h2 className="type-section mt-4 text-balance">
                  Satu sumber token, banyak halaman.
                </h2>
              </div>
              <p className="max-w-[38ch] text-sm leading-[1.7] text-mute">
                Dokumentasi lengkap ada di <code className="font-mono text-[13px] text-ink">DESIGN.md</code>.
                Halaman ini adalah wujud hidup dari token yang sama.
              </p>
            </div>

            <div className="mt-12 grid gap-px border-t border-line bg-line md:grid-cols-3">
              {IMPLEMENTATION.map((item) => (
                <div key={item.label} className="bg-paper p-6 md:p-7">
                  <p className="eyebrow text-signal">{item.label}</p>
                  <p className="mt-4 inline-flex rounded-sm border border-line bg-surface px-2.5 py-1.5 font-mono text-[11px] text-ink">
                    {item.path}
                  </p>
                  <p className="mt-4 text-sm leading-[1.7] text-mute">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
