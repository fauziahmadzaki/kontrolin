import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { Logo } from '#/components/brand/Logo'
import { useDemo } from '#/components/site/DemoDialog'
import { MODULES, type ModuleId } from '#/content/modules'

type SiteFooterProps = {
  /** Provided on the home page so module links select the matching tab. */
  onSelectModule?: (id: ModuleId) => void
}

export function SiteFooter({ onSelectModule }: SiteFooterProps) {
  const { openDemo } = useDemo()
  const isHome = Boolean(onSelectModule)
  const sectionHref = (hash: string) => (isHome ? `#${hash}` : `/#${hash}`)

  return (
    <footer className="relative overflow-hidden bg-ink text-on-dark">
      <div className="shell">
        <div className="grid gap-12 border-t border-white/10 py-14 lg:grid-cols-12 lg:gap-10 lg:py-16">
          <div className="lg:col-span-5">
            <a
              href={isHome ? '#beranda' : '/'}
              aria-label="Kontrolin — beranda"
              className="inline-flex rounded-sm"
            >
              <Logo />
            </a>
            <p className="mt-5 max-w-[34ch] text-[0.9375rem] leading-relaxed text-on-dark-mute">
              Platform ISP terpadu untuk billing, work order, homepass, dan
              dukungan pelanggan — dalam satu kendali.
            </p>
            <a
              href="mailto:halo@kontrolin.id"
              className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-white underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-white"
            >
              halo@kontrolin.id
              <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="eyebrow text-white/55">Modul</p>
              <ul className="mt-5 space-y-3">
                {MODULES.map((module) =>
                  onSelectModule ? (
                    <li key={module.id}>
                      <button
                        type="button"
                        className="text-left text-sm text-white/70 transition-colors hover:text-white"
                        onClick={() => onSelectModule(module.id)}
                      >
                        {module.name}
                      </button>
                    </li>
                  ) : (
                    <li key={module.id}>
                      <Link
                        to="/"
                        hash="modul"
                        className="text-sm text-white/70 transition-colors hover:text-white"
                      >
                        {module.name}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div>
              <p className="eyebrow text-white/55">Jelajahi</p>
              <ul className="mt-5 space-y-3 text-sm text-white/70">
                <li>
                  <a
                    href={sectionHref('keunggulan')}
                    className="transition-colors hover:text-white"
                  >
                    Keunggulan
                  </a>
                </li>
                <li>
                  <a
                    href={sectionHref('alur-kerja')}
                    className="transition-colors hover:text-white"
                  >
                    Alur kerja
                  </a>
                </li>
                <li>
                  <a
                    href={sectionHref('integrasi')}
                    className="transition-colors hover:text-white"
                  >
                    Integrasi
                  </a>
                </li>
                <li>
                  <a
                    href={sectionHref('paket')}
                    className="transition-colors hover:text-white"
                  >
                    Paket
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    className="text-left transition-colors hover:text-white"
                    onClick={openDemo}
                  >
                    Jadwalkan demo
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="eyebrow text-white/55">Sumber daya</p>
              <ul className="mt-5 space-y-3 text-sm text-white/70">
                <li>
                  <Link
                    to="/design-system"
                    className="transition-colors hover:text-white"
                  >
                    Design system
                  </Link>
                </li>
                <li>
                  <Link
                    to="/masuk"
                    className="transition-colors hover:text-white"
                  >
                    Masuk
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:halo@kontrolin.id"
                    className="transition-colors hover:text-white"
                  >
                    Kontak tim
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 font-mono text-[0.625rem] tracking-[0.08em] text-white/55 uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Kontrolin · kontrolin.id</p>
          <p className="flex items-center gap-2">
            <span
              className="h-1.5 w-1.5 rounded-full bg-signal"
              aria-hidden="true"
            />
            Dibuat untuk ISP Indonesia
          </p>
          <a
            href={isHome ? '#beranda' : '/'}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            Kembali ke atas
            <ArrowUpRight size={12} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
