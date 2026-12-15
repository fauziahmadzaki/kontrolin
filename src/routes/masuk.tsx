import { useState, type FormEvent } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleAlert,
  Eye,
  EyeOff,
} from 'lucide-react'
import { Logo } from '#/components/brand/Logo'
import { useDemo } from '#/components/site/DemoDialog'
import {
  buttonClass,
  fieldInput,
  fieldLabel,
  iconButtonClass,
} from '#/components/ui/styles'

export const Route = createFileRoute('/masuk')({
  head: () => ({
    meta: [
      { title: 'Masuk — Kontrolin' },
      {
        name: 'description',
        content:
          'Masuk ke dasbor Kontrolin untuk memantau billing, work order, homepass, dan dukungan pelanggan ISP Anda.',
      },
    ],
  }),
  component: LoginPage,
})

function LoginPage() {
  const { openDemo } = useDemo()
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setNotice(
      'Mode pratinjau: autentikasi belum terhubung ke backend. Alur masuk akan aktif setelah API identitas ISP Anda dipasang.',
    )
  }

  return (
    <div className="min-h-svh bg-paper text-ink lg:grid lg:grid-cols-[1.02fr_1fr]">
      {/* Brand panel */}
      <aside className="on-dark relative isolate hidden min-h-svh flex-col justify-between overflow-hidden bg-ink px-12 py-10 text-on-dark lg:flex xl:px-16">
        <div className="hero-horizon" aria-hidden="true">
          <div className="horizon-floor" />
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[min(calc(100%_-_2*var(--gutter)),calc(var(--shell-max)_-_2*var(--gutter)))] -translate-x-1/2 xl:block"
          aria-hidden="true"
        >
          <span className="absolute inset-y-0 left-1/4 w-px bg-white/5" />
          <span className="absolute inset-y-0 left-1/2 w-px bg-white/5" />
          <span className="absolute inset-y-0 left-3/4 w-px bg-white/5" />
        </div>

        <Link
          to="/"
          aria-label="Kontrolin — beranda"
          className="relative z-10 inline-flex w-fit rounded-sm"
        >
          <Logo />
        </Link>

        <div className="relative z-10 max-w-[540px] py-10">
          <p className="eyebrow text-sky">Ruang kerja ISP</p>
          <p className="mt-5 text-[clamp(2.5rem,3.5vw,3.5rem)] leading-[1.04] font-medium tracking-[-0.04em] text-balance text-white">
            Semua operasional ISP Anda, dalam satu kendali.
          </p>
          <p className="mt-5 max-w-[42ch] text-[15px] leading-[1.7] text-white/70">
            Masuk untuk memantau tagihan, work order, homepass, dan tiket
            pelanggan dari satu dasbor yang sama.
          </p>

          <div className="mt-9 max-w-[420px] rounded-xl border border-white/15 bg-white/8 p-4 backdrop-blur-md">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[9.5px] tracking-[0.09em] text-white/60 uppercase">
                Billing · Juni 2026
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-1 font-mono text-[9px] font-medium text-white">
                <span
                  className="size-1.5 rounded-full bg-[#64d69a]"
                  aria-hidden="true"
                />
                92,4% terkumpul
              </span>
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-3">
              <p className="text-[26px] leading-none font-semibold tracking-[-0.035em] text-white tabular-nums">
                Rp 1,70 M
              </p>
              <span className="text-[11px] text-white/60">dari Rp 1,84 M</span>
            </div>
            <div className="mt-3.5 h-1.5 overflow-hidden rounded-full bg-white/15">
              <span className="block h-full w-[92.4%] rounded-full bg-sky" />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-[9.5px] text-white/75">
                <Check size={11} aria-hidden="true" />
                38 work order aktif
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-[9.5px] text-white/75">
                <Check size={11} aria-hidden="true" />
                12 tiket terbuka
              </span>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-4 font-mono text-[9.5px] tracking-[0.08em] text-white/90 uppercase [text-shadow:0_1px_10px_rgba(2,16,62,0.4)]">
          <span>© 2026 Kontrolin</span>
          <span>Data demo · Pratinjau produk</span>
        </div>
      </aside>

      {/* Form panel */}
      <main className="flex min-h-svh flex-col">
        <div className="flex items-center justify-between px-5 py-5 sm:px-10">
          <Link
            to="/"
            aria-label="Kontrolin — beranda"
            className="inline-flex rounded-sm lg:hidden"
          >
            <Logo />
          </Link>
          <Link
            to="/"
            className="ml-auto inline-flex shrink-0 items-center gap-2 font-mono text-[10px] font-medium tracking-[0.09em] whitespace-nowrap text-mute uppercase transition-colors duration-200 hover:text-ink"
          >
            <ArrowLeft size={13} strokeWidth={1.8} aria-hidden="true" />
            <span className="sm:hidden">Beranda</span>
            <span className="hidden sm:inline">Kembali ke beranda</span>
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-5 py-8 sm:px-10">
          <div className="w-full max-w-[400px]">
            <p className="eyebrow text-mute">Masuk ke dasbor</p>
            <h1 className="mt-4 text-[2rem] leading-[1.08] font-medium tracking-[-0.035em] text-balance sm:text-[2.25rem]">
              Selamat datang kembali.
            </h1>
            <p className="mt-3 text-sm leading-[1.65] text-mute">
              Gunakan akun yang diberikan admin ISP Anda untuk melanjutkan.
            </p>

            {notice ? (
              <div
                role="status"
                className="mt-6 flex items-start gap-2.5 rounded-md border border-signal/20 bg-signal-soft px-3.5 py-3 text-[13px] leading-[1.6] text-signal-deep"
              >
                <CircleAlert
                  size={15}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0"
                />
                <span>{notice}</span>
              </div>
            ) : null}

            <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className={fieldLabel} htmlFor="login-email">
                  Email bisnis
                </label>
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  className={fieldInput}
                  placeholder="nama@isp.co.id"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    className="mb-0 block font-mono text-[10.5px] font-medium tracking-[0.08em] text-mute uppercase"
                    htmlFor="login-password"
                  >
                    Kata sandi
                  </label>
                  <button
                    type="button"
                    className="text-[12px] font-medium text-mute underline decoration-line-2 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                    onClick={() =>
                      setNotice(
                        'Pada implementasi produksi, tautan reset kata sandi akan dikirim ke email bisnis Anda.',
                      )
                    }
                  >
                    Lupa kata sandi?
                  </button>
                </div>
                <div className="relative mt-2">
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    className={`${fieldInput} pr-12`}
                    placeholder="Masukkan kata sandi"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                  <button
                    type="button"
                    className={iconButtonClass(
                      'light',
                      'absolute top-1/2 right-1 size-9 -translate-y-1/2 border-transparent',
                    )}
                    aria-label={
                      showPassword
                        ? 'Sembunyikan kata sandi'
                        : 'Tampilkan kata sandi'
                    }
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((value) => !value)}
                  >
                    {showPassword ? (
                      <EyeOff size={16} strokeWidth={1.7} aria-hidden="true" />
                    ) : (
                      <Eye size={16} strokeWidth={1.7} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <label className="flex w-fit cursor-pointer items-center gap-2.5 text-[13px] text-mute select-none">
                <input
                  type="checkbox"
                  name="remember"
                  className="size-4 rounded-xs border-line accent-signal"
                />
                Ingat perangkat ini
              </label>

              <button
                type="submit"
                className={buttonClass({ className: 'h-12 w-full' })}
              >
                Masuk ke dasbor
                <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
              <span className="font-mono text-[9.5px] tracking-[0.08em] text-mute-2 uppercase">
                atau
              </span>
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
            </div>

            <button
              type="button"
              className={buttonClass({
                variant: 'ghostLight',
                className: 'h-12 w-full',
              })}
              onClick={openDemo}
            >
              Jadwalkan demo produk
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </button>

            <p className="mt-8 text-center text-[13px] leading-relaxed text-mute">
              Belum punya akun?{' '}
              <button
                type="button"
                className="font-medium text-ink underline decoration-line-2 underline-offset-4 transition-colors hover:decoration-ink"
                onClick={openDemo}
              >
                Coba gratis
              </button>
            </p>
          </div>
        </div>

        <p className="px-5 pb-6 text-center font-mono text-[9.5px] leading-relaxed tracking-[0.07em] text-mute-2 uppercase">
          Pratinjau prototipe · autentikasi belum terhubung
        </p>
      </main>
    </div>
  )
}
