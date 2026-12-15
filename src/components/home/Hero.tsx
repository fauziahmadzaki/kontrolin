import type { CSSProperties, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useDemo } from '#/components/site/DemoDialog'
import { cn } from '#/lib/cn'

type Star = {
  x: number
  y: number
  size: number
  opacity: number
  duration: number
  delay: number
  blue?: boolean
}

const STARS: Star[] = [
  { x: 4, y: 15, size: 1.5, opacity: 0.5, duration: 5.4, delay: 0.2 },
  { x: 9, y: 33, size: 2, opacity: 0.32, duration: 6.2, delay: 1.1 },
  { x: 14, y: 52, size: 1.5, opacity: 0.45, duration: 4.8, delay: 0.6, blue: true },
  { x: 6, y: 65, size: 2, opacity: 0.28, duration: 5.8, delay: 1.6 },
  { x: 19, y: 23, size: 1.5, opacity: 0.42, duration: 6.6, delay: 0.9 },
  { x: 22, y: 43, size: 1.5, opacity: 0.24, duration: 5.1, delay: 2.1 },
  { x: 2.5, y: 45, size: 1.5, opacity: 0.35, duration: 6.4, delay: 0.4 },
  { x: 12, y: 9, size: 2, opacity: 0.42, duration: 5.6, delay: 1.4, blue: true },
  { x: 96, y: 13, size: 1.5, opacity: 0.48, duration: 5.2, delay: 0.8 },
  { x: 90, y: 31, size: 2, opacity: 0.34, duration: 6.1, delay: 1.9 },
  { x: 85, y: 50, size: 1.5, opacity: 0.46, duration: 4.9, delay: 0.3, blue: true },
  { x: 94, y: 63, size: 2, opacity: 0.32, duration: 5.9, delay: 1.3 },
  { x: 80, y: 20, size: 1.5, opacity: 0.34, duration: 6.5, delay: 2.2 },
  { x: 77, y: 38, size: 1.5, opacity: 0.24, duration: 5.3, delay: 0.7 },
  { x: 98, y: 42, size: 1.5, opacity: 0.32, duration: 6.3, delay: 1.7 },
  { x: 88, y: 8, size: 2, opacity: 0.42, duration: 5.7, delay: 0.5, blue: true },
  { x: 32, y: 10, size: 1.5, opacity: 0.34, duration: 5.5, delay: 1.2 },
  { x: 68, y: 9, size: 1.5, opacity: 0.38, duration: 6.7, delay: 0.1, blue: true },
  { x: 42, y: 24, size: 1.5, opacity: 0.22, duration: 5.9, delay: 1.8 },
  { x: 58, y: 26, size: 1.5, opacity: 0.22, duration: 6.8, delay: 0.5 },
  { x: 35, y: 68, size: 1.5, opacity: 0.3, duration: 5.1, delay: 1.5 },
  { x: 65, y: 70, size: 1.5, opacity: 0.3, duration: 6.2, delay: 0.9, blue: true },
  { x: 48, y: 6, size: 1.5, opacity: 0.3, duration: 5.4, delay: 2.4 },
  { x: 52, y: 18, size: 1.5, opacity: 0.2, duration: 6.6, delay: 1.0 },
]

const brandIconClass = 'size-[17px] shrink-0'

const BRANDS: Array<{
  name: string
  wordmarkClass: string
  icon: ReactNode
}> = [
  {
    name: 'NUSANET',
    wordmarkClass: 'text-[14px] font-semibold tracking-[0.14em]',
    icon: (
      <svg
        viewBox="0 0 20 20"
        className={brandIconClass}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <path d="M10 2.5 16.5 6.3v7.4L10 17.5 3.5 13.7V6.3L10 2.5Z" />
        <circle cx="10" cy="10" r="2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'LintasFiber',
    wordmarkClass: 'text-[16px] font-medium tracking-[-0.035em]',
    icon: (
      <svg
        viewBox="0 0 20 20"
        className={brandIconClass}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M4 15 9 5M9 15l5-10M14.5 15l2-4" />
      </svg>
    ),
  },
  {
    name: 'PRIMANET',
    wordmarkClass: 'text-[13.5px] font-semibold tracking-[0.1em]',
    icon: (
      <svg
        viewBox="0 0 20 20"
        className={brandIconClass}
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M10 3 18 16H2L10 3Zm0 4.4L6.3 13h7.4L10 7.4Z" />
      </svg>
    ),
  },
  {
    name: 'MegaWAN',
    wordmarkClass: 'text-[16px] font-semibold tracking-[-0.035em]',
    icon: (
      <svg
        viewBox="0 0 20 20"
        className={brandIconClass}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M3 12.5a10 10 0 0 1 14 0M5.8 15a6 6 0 0 1 8.4 0" />
        <circle cx="10" cy="17" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'kabeldesa',
    wordmarkClass: 'text-[16px] font-medium tracking-[-0.04em] lowercase',
    icon: (
      <svg
        viewBox="0 0 20 20"
        className={brandIconClass}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden="true"
      >
        <rect x="3.5" y="3.5" width="13" height="13" rx="3.5" />
        <path d="M7 13 13 7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Skyline',
    wordmarkClass: 'font-serif text-[17px] font-medium tracking-[-0.01em] italic',
    icon: (
      <svg
        viewBox="0 0 20 20"
        className={brandIconClass}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 16 10 4l7 12M6.5 11.5h7" />
      </svg>
    ),
  },
]

function LogoGroup() {
  return (
    <div className="flex flex-none items-center gap-10 pr-5 lg:flex-1 lg:justify-between lg:gap-3 lg:pr-0">
      {BRANDS.map((brand) => (
        <span
          key={brand.name}
          className={cn(
            'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-white',
            brand.wordmarkClass,
          )}
        >
          {brand.icon}
          {brand.name}
        </span>
      ))}
    </div>
  )
}

export function Hero() {
  const { openDemo } = useDemo()

  return (
    <section
      id="beranda"
      className="on-dark relative isolate min-h-svh overflow-hidden bg-ink text-on-dark"
    >
      {/* Signature artwork: black field dissolving into an electric-blue horizon */}
      <div className="hero-horizon" aria-hidden="true">
        <div className="horizon-floor" />
        <div className="horizon-arc" />
      </div>

      {/* Editorial guide lines */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute inset-y-0 left-1/2 w-[min(calc(100%_-_2*var(--gutter)),calc(var(--shell-max)_-_2*var(--gutter)))] -translate-x-1/2 [mask-image:linear-gradient(to_bottom,transparent,#000_9%,#000_86%,transparent)]">
          <span className="absolute inset-y-0 left-0 w-px bg-white/6" />
          <span className="absolute inset-y-0 left-1/4 w-px bg-white/6" />
          <span className="absolute inset-y-0 left-1/2 w-px bg-white/6" />
          <span className="absolute inset-y-0 left-3/4 w-px bg-white/6" />
          <span className="absolute inset-y-0 right-0 w-px bg-white/6" />
          <span className="absolute inset-x-0 top-[var(--header-h)] h-px bg-white/6" />
        </div>
      </div>

      {/* Star field */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        {STARS.map((star, index) => (
          <span
            key={index}
            className={cn(
              'absolute animate-twinkle rounded-full',
              star.blue ? 'bg-sky' : 'bg-white',
            )}
            style={
              {
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                '--star-o': star.opacity,
                animationDuration: `${star.duration}s`,
                animationDelay: `${star.delay}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="shell relative z-10 flex min-h-svh flex-col">
        <div className="flex flex-1 flex-col items-center justify-center px-1 pt-[calc(var(--header-h)+2.5rem)] pb-14 text-center lg:pb-20">
          <div className="animate-hero-in">
            <span className="inline-flex h-7 items-center gap-2 rounded-full bg-white px-3 font-mono text-[10px] font-medium tracking-[0.08em] text-ink uppercase shadow-[0_1px_0_rgba(255,255,255,0.4)]">
              <span className="relative flex size-1.5" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-signal" />
              </span>
              Versi 2.0 — Platform ISP terpadu
            </span>
          </div>

          <h1 className="type-display mt-7 max-w-[1120px] animate-hero-in text-balance text-white [animation-delay:90ms] sm:mt-8">
            Satu sistem untuk kendalikan{' '}
            <br className="hidden md:block" />
            seluruh bisnis ISP Anda.
          </h1>

          <p className="mt-6 max-w-[600px] animate-hero-in text-[15px] leading-[1.65] text-pretty text-on-dark-mute [animation-delay:170ms] sm:text-base">
            Billing terpusat, work order, homepass, dan dukungan ISP — semuanya
            terhubung dalam satu ruang kerja yang tenang dan terkendali.
          </p>

          <div className="mt-8 flex animate-hero-in flex-col items-center gap-4 [animation-delay:250ms]">
            <button
              type="button"
              onClick={openDemo}
              className="group/btn inline-flex h-12 items-center justify-center gap-4 rounded-sm border border-white/15 bg-white/5 pr-1.5 pl-5 text-sm font-medium text-white backdrop-blur-md transition-[background-color,border-color] duration-200 ease-out hover:border-white/30 hover:bg-white/10"
            >
              Mulai sekarang
              <span className="grid size-8 place-items-center rounded-xs bg-white text-ink transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
                <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </span>
            </button>
            <p className="font-mono text-[9.5px] tracking-[0.1em] text-white/70 uppercase [text-shadow:0_1px_10px_rgba(2,16,62,0.45)]">
              Demo 30 menit · tanpa komitmen
            </p>
          </div>
        </div>

        {/* Trust strip */}
        <div className="relative z-10 animate-hero-in [animation-delay:360ms]">
          <div className="flex flex-col gap-5 border-t border-white/20 py-6 [text-shadow:0_1px_12px_rgba(2,16,62,0.4)] lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:py-7">
            <p className="shrink-0 text-[12.5px] leading-[1.5] text-white/90">
              <span className="block font-medium text-white">
                Dipercaya 120+ ISP
              </span>
              <span className="block">di seluruh Indonesia</span>
            </p>

            <div
              role="region"
              aria-label="ISP yang mempercayai Kontrolin (ilustrasi)"
              tabIndex={0}
              className="no-scrollbar -mx-1 min-w-0 flex-1 overflow-x-auto rounded-sm px-1 lg:mx-0 lg:overflow-visible lg:px-0"
            >
              <div className="flex w-max items-center lg:w-full">
                <LogoGroup />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
