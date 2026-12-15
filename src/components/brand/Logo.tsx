import { cn } from '#/lib/cn'

type MarkProps = {
  className?: string
}

/** Kontrolin monogram: a "K" whose three arms end in network nodes. */
export function LogoMark({ className }: MarkProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={cn('h-[22px] w-[22px]', className)}
    >
      <path
        d="M5.5 5v18M5.5 14l11-8M5.5 14l11 8"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="square"
      />
      <circle cx="20.8" cy="5.5" r="2.5" fill="currentColor" />
      <circle cx="20.8" cy="14" r="2.5" fill="var(--color-signal)" />
      <circle cx="20.8" cy="22.5" r="2.5" fill="currentColor" />
    </svg>
  )
}

type LogoProps = {
  className?: string
  markClassName?: string
  wordmarkClassName?: string
}

export function Logo({ className, markClassName, wordmarkClassName }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark className={markClassName} />
      <span
        className={cn(
          'inline-flex items-baseline text-[0.9375rem] leading-none font-semibold tracking-[0.11em] uppercase',
          wordmarkClassName,
        )}
      >
        Kontrolin
        <span className="ml-0.5 font-mono text-[0.5625rem] font-medium tracking-[0.03em] opacity-50">
          .id
        </span>
      </span>
    </span>
  )
}
