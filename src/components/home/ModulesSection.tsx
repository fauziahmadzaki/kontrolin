import { useRef, type KeyboardEvent } from 'react'
import {
  ArrowUpRight,
  Check,
  ClipboardList,
  LifeBuoy,
  Map,
  Wallet,
} from 'lucide-react'
import { ModuleConsole } from '#/components/console/ModuleConsole'
import { useDemo } from '#/components/site/DemoDialog'
import { MODULES, type ModuleId } from '#/content/modules'
import { cn } from '#/lib/cn'

const TAB_ICONS: Record<ModuleId, typeof Wallet> = {
  billing: Wallet,
  'work-order': ClipboardList,
  homepass: Map,
  support: LifeBuoy,
}

type ModulesSectionProps = {
  activeId: ModuleId
  onChange: (id: ModuleId) => void
}

export function ModulesSection({ activeId, onChange }: ModulesSectionProps) {
  const { openDemo } = useDemo()
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const activeModule = MODULES.find((module) => module.id === activeId) ?? MODULES[0]

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null

    if (event.key === 'ArrowRight') nextIndex = (index + 1) % MODULES.length
    else if (event.key === 'ArrowLeft')
      nextIndex = (index - 1 + MODULES.length) % MODULES.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = MODULES.length - 1

    if (nextIndex === null) return
    event.preventDefault()
    onChange(MODULES[nextIndex].id)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <section
      id="modul"
      className="on-dark relative isolate overflow-hidden bg-ink text-on-dark"
    >
      {/* Atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(48%_42%_at_78%_34%,rgba(46,99,246,0.24),transparent_72%),radial-gradient(36%_30%_at_8%_100%,rgba(46,99,246,0.1),transparent_74%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 hidden w-[min(calc(100%_-_2*var(--gutter)),calc(var(--shell-max)_-_2*var(--gutter)))] -translate-x-1/2 [mask-image:linear-gradient(to_bottom,transparent,#000_12%,#000_88%,transparent)] lg:block"
        aria-hidden="true"
      >
        <span className="absolute inset-y-0 left-1/4 w-px bg-white/[0.035]" />
        <span className="absolute inset-y-0 left-1/2 w-px bg-white/[0.035]" />
        <span className="absolute inset-y-0 left-3/4 w-px bg-white/[0.035]" />
      </div>

      <div className="shell section-y">
        <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12 lg:items-end">
          <div
            className="transition-[opacity,transform] duration-700 ease-out lg:col-span-7"
            data-reveal
          >
            <p className="eyebrow text-sky">Modul</p>
            <h2 className="type-section mt-5 text-white">
              Satu platform.{' '}
              <br className="hidden sm:block" />
              Empat modul.{' '}
              <br className="hidden sm:block" />
              Tanpa celah.
            </h2>
          </div>

          <div
            className="transition-[opacity,transform] duration-700 ease-out lg:col-span-5 lg:pb-1"
            data-reveal
            data-reveal-delay="90"
          >
            <p className="max-w-[44ch] text-[15px] leading-[1.75] text-on-dark-mute">
              Setiap modul bekerja di atas satu sumber data. Pilih modul untuk
              melihat bagaimana tim Anda akan bekerja setiap hari.
            </p>
          </div>
        </div>

        {/* Module tabs */}
        <div
          role="tablist"
          aria-label="Modul Kontrolin"
          className="mt-12 grid grid-cols-2 gap-x-4 sm:gap-x-6 lg:mt-16 lg:grid-cols-4 lg:gap-x-8"
        >
          {MODULES.map((module, index) => {
            const Icon = TAB_ICONS[module.id]
            const active = module.id === activeId

            return (
              <button
                key={module.id}
                ref={(node) => {
                  tabRefs.current[index] = node
                }}
                type="button"
                role="tab"
                id={`tab-${module.id}`}
                aria-selected={active}
                aria-controls={`panel-${module.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => onChange(module.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={cn(
                  'group relative flex w-full flex-col items-start gap-1.5 border-t px-0.5 pt-4 pb-5 text-left transition-colors duration-200 after:absolute after:-top-px after:inset-x-0 after:h-0.5 after:origin-left after:bg-signal after:transition-transform after:duration-300',
                  active
                    ? 'text-white after:scale-x-100'
                    : 'text-on-dark/60 after:scale-x-0 hover:text-on-dark/95',
                )}
              >
                <span
                  className={cn(
                    'font-mono text-[10px] font-medium tracking-[0.08em] transition-colors duration-200',
                    active ? 'text-sky' : 'text-on-dark/55',
                  )}
                >
                  /{module.index}
                </span>
                <span className="flex items-center gap-2 text-[0.9375rem] leading-[1.25] font-medium tracking-[-0.02em] sm:text-base">
                  <Icon
                    size={15}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className={cn(
                      'transition-colors duration-200',
                      active ? 'text-sky' : 'text-on-dark/55',
                    )}
                  />
                  {module.tab}
                </span>
              </button>
            )
          })}
        </div>

        {/* Active module */}
        <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-x-10">
          <div
            key={activeModule.id}
            className="flex animate-console-in flex-col items-start lg:col-span-5 xl:col-span-4"
          >
            <p className="flex items-baseline gap-3 font-mono text-[10px] tracking-[0.09em] text-sky uppercase">
              /{activeModule.index}
              <span className="text-on-dark-mute/85">
                Modul {activeModule.index} dari 04
              </span>
            </p>

            <h3 className="type-h3 mt-5 text-balance text-white">
              {activeModule.name}
            </h3>

            <p className="mt-5 max-w-[44ch] text-[15px] leading-[1.75] text-on-dark-mute">
              {activeModule.description}
            </p>

            <ul className="mt-7 space-y-3.5">
              {activeModule.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-[13.5px] leading-[1.6] text-on-dark/88"
                >
                  <span className="mt-0.5 grid size-[18px] flex-none place-items-center rounded-full bg-signal/20 text-sky">
                    <Check size={11} strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={openDemo}
              className="group mt-8 inline-flex items-center gap-2.5 text-sm font-medium text-white"
            >
              Jelajahi modul ini dengan demo
              <span className="grid size-7 place-items-center rounded-full border border-white/15 transition-colors duration-200 group-hover:border-white/40 group-hover:bg-white/10">
                <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
              </span>
            </button>
          </div>

          <div className="min-w-0 lg:col-span-7 xl:col-span-8">
            <ModuleConsole activeId={activeId} />
          </div>
        </div>
      </div>
    </section>
  )
}
