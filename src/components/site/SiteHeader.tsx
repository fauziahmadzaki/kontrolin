import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Logo } from '#/components/brand/Logo'
import { useDemo } from '#/components/site/DemoDialog'
import {
  buttonClass,
  iconButtonClass,
  navLinkClass,
} from '#/components/ui/styles'
import { cn } from '#/lib/cn'

const NAV_ITEMS = [
  { label: 'Modul', hash: 'modul' },
  { label: 'Keunggulan', hash: 'keunggulan' },
  { label: 'Alur Kerja', hash: 'alur-kerja' },
  { label: 'Integrasi', hash: 'integrasi' },
  { label: 'Kontak', hash: 'kontak' },
] as const

type SiteHeaderProps = {
  mode?: 'home' | 'page'
}

export function SiteHeader({ mode = 'home' }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { openDemo } = useDemo()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const solid = mode === 'page' || scrolled || menuOpen
  const homeHash = (hash: string) => (mode === 'home' ? `#${hash}` : `/#${hash}`)

  return (
    <>
      <header
        className={cn(
          'on-dark fixed inset-x-0 top-0 z-50 h-[var(--header-h)] border-b text-on-dark transition-[background-color,border-color,backdrop-filter] duration-300 ease-out',
          solid
            ? menuOpen
              ? 'border-white/10 bg-ink backdrop-blur-xl'
              : 'border-white/10 bg-ink/95 backdrop-blur-xl'
            : 'border-transparent bg-transparent',
        )}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-[var(--gutter)] focus:z-[70] focus:rounded-sm focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-ink focus:shadow-lg"
        >
          Lewati ke konten
        </a>
        <div className="shell flex h-full items-center justify-between gap-6">
          <a
            href={homeHash('beranda')}
            aria-label="Kontrolin — beranda"
            className="inline-flex items-center rounded-sm"
            onClick={() => setMenuOpen(false)}
          >
            <Logo />
          </a>

          <nav
            className="hidden items-center gap-7 lg:flex xl:gap-9"
            aria-label="Navigasi utama"
          >
            {NAV_ITEMS.map((item) =>
              mode === 'home' ? (
                <a key={item.hash} href={`#${item.hash}`} className={navLinkClass}>
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.hash}
                  to="/"
                  hash={item.hash}
                  className={navLinkClass}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-6 lg:flex">
            <Link to="/masuk" className={navLinkClass}>
              Masuk
            </Link>
            <button
              type="button"
              className={buttonClass({
                variant: 'paperPill',
                size: 'sm',
                className: 'px-4',
              })}
              onClick={openDemo}
            >
              Coba gratis
              <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            className={iconButtonClass('dark', 'lg:hidden')}
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? (
              <X size={18} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Menu size={18} strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {menuOpen ? (
        <div
          id="mobile-menu"
          className="on-dark fixed inset-0 z-40 flex animate-menu-in flex-col overflow-y-auto bg-ink bg-[radial-gradient(80%_50%_at_50%_108%,rgba(46,99,246,0.55),rgba(19,42,120,0.35)_38%,transparent_72%)] pt-[calc(var(--header-h)+1.5rem)] text-on-dark lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
        >
          <nav
            className="shell flex flex-1 flex-col"
            aria-label="Navigasi seluler"
          >
            <div className="flex flex-col border-t border-white/10">
              {NAV_ITEMS.map((item, index) => (
                <a
                  key={item.hash}
                  href={`/#${item.hash}`}
                  className="flex items-baseline justify-between border-b border-white/10 py-5 text-[1.75rem] leading-none font-medium tracking-[-0.035em] text-on-dark"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                  <span className="font-mono text-[10px] tracking-[0.08em] text-white/55">
                    /0{index + 1}
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-auto flex flex-col gap-3 pt-10 pb-8">
              <button
                type="button"
                className={buttonClass({
                  variant: 'paper',
                  className: 'h-12 w-full',
                })}
                onClick={() => {
                  setMenuOpen(false)
                  openDemo()
                }}
              >
                Coba gratis
                <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </button>
              <Link
                to="/masuk"
                className={buttonClass({
                  variant: 'ghostDark',
                  className: 'h-12 w-full justify-center',
                })}
                onClick={() => setMenuOpen(false)}
              >
                Masuk ke dasbor
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </>
  )
}
