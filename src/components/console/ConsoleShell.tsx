import type { ReactNode } from 'react'
import { ClipboardList, LifeBuoy, Map, Settings, Wallet } from 'lucide-react'
import { LogoMark } from '#/components/brand/Logo'
import type { ModuleId } from '#/content/modules'
import { cn } from '#/lib/cn'
import { consoleStyles as c } from './consoleClasses'

const RAIL: Array<{ id: ModuleId; icon: typeof Wallet }> = [
  { id: 'billing', icon: Wallet },
  { id: 'work-order', icon: ClipboardList },
  { id: 'homepass', icon: Map },
  { id: 'support', icon: LifeBuoy },
]

type ConsoleShellProps = {
  activeId: ModuleId
  title: string
  children: ReactNode
}

export function ConsoleShell({ activeId, title, children }: ConsoleShellProps) {
  return (
    <div className="on-dark" data-console="">
      <div className={c.shell}>
        <div className={c.chrome}>
          <div className="flex min-w-0 items-center gap-2">
            <LogoMark className="size-4 text-white" />
            <span className="font-sans text-[10px] font-semibold tracking-[0.06em] text-white/90 uppercase">
              Kontrolin
            </span>
            <span className="text-white/25" aria-hidden="true">
              /
            </span>
            <span className="truncate text-white/55">{title}</span>
          </div>
          <div className="flex flex-none items-center gap-2.5">
            <span className="hidden items-center gap-1.5 text-white/55 sm:inline-flex">
              <span
                className="size-1.5 animate-pulse-dot rounded-full bg-[#64d69a]"
                aria-hidden="true"
              />
              Data demo
            </span>
            <span className="grid size-[22px] place-items-center rounded-full bg-white/10 text-[8px] font-medium text-white/80">
              OP
            </span>
          </div>
        </div>

        <div className={c.body}>
          <div className={c.rail} aria-hidden="true">
            {RAIL.map((item) => {
              const Icon = item.icon
              return (
                <span
                  key={item.id}
                  className={cn(c.railBtn, activeId === item.id && c.railBtnActive)}
                >
                  <Icon size={15} strokeWidth={1.7} />
                </span>
              )
            })}
            <span className="mt-auto grid size-8 place-items-center text-white/25">
              <Settings size={15} strokeWidth={1.6} />
            </span>
          </div>

          <div className={c.main}>{children}</div>
        </div>
      </div>
    </div>
  )
}
