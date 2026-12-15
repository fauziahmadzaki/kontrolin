import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { useDemo } from '#/components/site/DemoDialog'
import { buttonClass } from '#/components/ui/styles'

const STARS = [
  { left: '8%', top: '22%', opacity: 0.4 },
  { left: '17%', top: '58%', opacity: 0.28 },
  { left: '28%', top: '14%', opacity: 0.32 },
  { left: '72%', top: '16%', opacity: 0.34 },
  { left: '83%', top: '48%', opacity: 0.28 },
  { left: '92%', top: '24%', opacity: 0.42 },
]

export function FinalCta() {
  const { openDemo } = useDemo()

  return (
    <section
      id="kontak"
      className="on-dark relative isolate overflow-hidden bg-ink text-on-dark"
    >
      <div className="hero-horizon" aria-hidden="true">
        <div className="horizon-floor" />
      </div>

      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        {STARS.map((star) => (
          <span
            key={`${star.left}-${star.top}`}
            className="absolute size-1.5 rounded-full bg-white"
            style={{ left: star.left, top: star.top, opacity: star.opacity }}
          />
        ))}
      </div>

      <div className="shell relative z-10 flex flex-col items-center py-[clamp(5.5rem,11vw,9rem)] text-center">
        <p className="eyebrow animate-hero-in text-sky">Langkah berikutnya</p>

        <h2 className="mt-6 max-w-[15ch] animate-hero-in text-[clamp(2.4rem,5.4vw,4.75rem)] leading-[1.02] font-medium tracking-[-0.045em] text-balance text-white [animation-delay:80ms]">
          Siap mengendalikan ISP Anda?
        </h2>

        <p className="mt-6 max-w-[560px] animate-hero-in text-[15px] leading-[1.7] text-pretty text-white/75 [animation-delay:150ms] sm:text-base">
          Mulai dari satu modul, atau satukan semuanya sekaligus. Tim kami siap
          menunjukkan bagaimana Kontrolin bekerja dengan alur operasional ISP
          Anda.
        </p>

        <div className="mt-9 flex animate-hero-in flex-col items-center gap-3 [animation-delay:220ms] sm:flex-row">
          <button
            type="button"
            onClick={openDemo}
            className="group/btn inline-flex h-12 items-center justify-center gap-4 rounded-sm border border-white/20 bg-white/8 pr-1.5 pl-5 text-sm font-medium text-white backdrop-blur-md transition-[background-color,border-color] duration-200 ease-out hover:border-white/40 hover:bg-white/15"
          >
            Jadwalkan demo
            <span className="grid size-8 place-items-center rounded-xs bg-white text-ink transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
              <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </span>
          </button>

          <Link
            to="/masuk"
            className={buttonClass({
              variant: 'ghostDarkStrong',
              className: 'h-12 justify-center px-5',
            })}
          >
            Masuk ke dasbor
          </Link>
        </div>

        <p className="mt-8 animate-hero-in font-mono text-[9.5px] tracking-[0.1em] text-white/85 uppercase [animation-delay:300ms] [text-shadow:0_1px_10px_rgba(2,16,62,0.45)]">
          Demo 30 menit · Tanpa komitmen · Didampingi tim produk
        </p>
      </div>
    </section>
  )
}
