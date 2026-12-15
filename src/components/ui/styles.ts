import { cn } from '#/lib/cn'

/* ------------------------------------------------------------------
   Tailwind CSS v4 class compositions for repeated UI primitives.
   Tokens come from @theme in src/styles.css.
   ------------------------------------------------------------------ */

export const buttonBase =
  'inline-flex items-center justify-center gap-2.5 border font-medium leading-none tracking-[-0.01em] whitespace-nowrap no-underline select-none transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out active:translate-y-px disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45'

export const buttonVariants = {
  ink: 'rounded-sm border-transparent bg-ink text-white hover:bg-ink-3 hover:shadow-[0_10px_24px_-12px_rgba(11,12,14,0.6)]',
  paper:
    'rounded-sm border-transparent bg-white text-ink hover:bg-[#e9eefb]',
  paperPill:
    'rounded-full border-transparent bg-white text-ink hover:bg-[#e9eefb]',
  ghostDark:
    'rounded-sm border-white/15 bg-white/5 text-white backdrop-blur-md hover:border-white/30 hover:bg-white/10',
  ghostDarkStrong:
    'rounded-sm border-white/20 bg-white/8 text-white backdrop-blur-md hover:border-white/40 hover:bg-white/15',
  ghostLight:
    'rounded-sm border-line-2 bg-transparent text-ink hover:border-ink hover:bg-surface',
  signal:
    'rounded-sm border-transparent bg-signal text-white hover:bg-signal-deep hover:shadow-[0_12px_28px_-12px_rgba(46,99,246,0.7)]',
} as const

export const buttonSizes = {
  sm: 'h-[38px] px-3.5 text-[13px]',
  md: 'h-[46px] px-[18px] text-sm',
  lg: 'h-[52px] px-[22px] text-[15px]',
} as const

export type ButtonVariant = keyof typeof buttonVariants
export type ButtonSize = keyof typeof buttonSizes

export function buttonClass(options?: {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}) {
  const { variant = 'ink', size = 'md', className } = options ?? {}
  return cn(buttonBase, buttonVariants[variant], buttonSizes[size], className)
}

export const iconButtonBase =
  'inline-grid size-[38px] flex-none place-items-center rounded-full border transition-colors duration-200 ease-out'

export function iconButtonClass(
  tone: 'light' | 'dark' = 'light',
  className?: string,
) {
  return cn(
    iconButtonBase,
    tone === 'light'
      ? 'border-line bg-transparent text-ink hover:border-ink hover:bg-ink/6'
      : 'border-white/15 bg-transparent text-on-dark hover:border-white/30 hover:bg-white/10',
    className,
  )
}

export const badgeBase =
  'inline-flex items-center gap-1 rounded-xs px-1.5 py-0.5 font-mono text-[9px] leading-[1.2] font-medium whitespace-nowrap'

export const badgeVariants = {
  success: 'bg-success-bg text-success',
  warning: 'bg-warning-bg text-warning',
  danger: 'bg-danger-bg text-danger',
  signal: 'bg-signal-soft text-signal-deep',
  neutral: 'bg-[#ecece8] text-mute',
} as const

export type BadgeVariant = keyof typeof badgeVariants

export function badgeClass(variant: BadgeVariant, className?: string) {
  return cn(badgeBase, badgeVariants[variant], className)
}

export const fieldLabel =
  'mb-2 block font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-mute'

export const fieldInput =
  'h-[46px] w-full rounded-sm border border-line bg-surface px-3.5 text-sm text-ink transition-[border-color,box-shadow,background-color] duration-200 ease-out placeholder:text-mute-2 hover:border-line-2 focus:border-ink focus:bg-white focus:shadow-[0_0_0_3px_rgba(46,99,246,0.16)] focus:outline-none aria-invalid:border-danger aria-invalid:shadow-[0_0_0_3px_rgba(180,35,24,0.12)]'

export const fieldSelect = cn(fieldInput, 'appearance-none pr-9')

export const fieldTextarea = cn(fieldInput, 'h-auto py-3')

export const dialogClass =
  'm-auto w-[min(92vw,600px)] max-h-[min(92svh,820px)] overflow-auto rounded-xl bg-surface p-0 text-ink shadow-[var(--shadow-dialog)] open:animate-dialog-in backdrop:bg-[#060709]/75 backdrop:backdrop-blur-md'

export const navLinkClass =
  'relative inline-flex h-8 items-center font-mono text-[10.5px] font-medium tracking-[0.09em] text-on-dark/65 uppercase transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100'
