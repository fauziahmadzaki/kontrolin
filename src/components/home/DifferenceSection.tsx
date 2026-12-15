import { ArrowUpRight } from 'lucide-react'
import { MODULES, type ModuleId } from '#/content/modules'

type DifferenceSectionProps = {
  onSelectModule: (id: ModuleId) => void
}

export function DifferenceSection({ onSelectModule }: DifferenceSectionProps) {
  return (
    <section id="keunggulan" className="bg-paper text-ink">
      <div className="shell">
        <div className="section-y grid gap-x-10 gap-y-14 border-b border-line lg:grid-cols-12">
          <div
            className="transition-[opacity,transform] duration-700 ease-out lg:col-span-5 lg:pr-10"
            data-reveal
          >
            <h2 className="type-section text-balance">
              Fokus pada hasil,{' '}
              <br className="hidden lg:block" />
              bukan kerumitan.
            </h2>
            <p className="mt-6 max-w-[350px] text-[15px] leading-[1.7] text-mute">
              Kami mengubah operasional ISP yang tersebar menjadi satu alur
              kerja yang jernih. Tanpa spreadsheet berantakan, tanpa data yang
              saling bertentangan.
            </p>
          </div>

          <div
            className="transition-[opacity,transform] duration-700 ease-out lg:col-span-7"
            data-reveal
            data-reveal-delay="90"
          >
            <p className="eyebrow text-mute">Yang membedakan kami</p>

            <ul className="mt-5 border-t border-line">
              {MODULES.map((module) => (
                <li key={module.id} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => onSelectModule(module.id)}
                    className="group grid w-full grid-cols-[2rem_1fr_auto] items-baseline gap-2 py-5 text-left sm:grid-cols-[2.5rem_1fr_auto] sm:gap-3"
                  >
                    <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-mute-2 transition-colors duration-200 group-hover:text-signal">
                      /{module.index}
                    </span>
                    <span className="text-[15px] leading-[1.55] text-ink sm:text-[17px]">
                      <span className="font-medium tracking-[-0.025em]">
                        {module.name}
                      </span>
                      <span className="mx-1.5 text-mute-2 sm:mx-2">—</span>
                      <span className="font-mono text-[10.5px] font-semibold tracking-[0.035em] text-ink uppercase sm:text-[11px]">
                        {module.result}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="translate-y-0.5 text-mute-2 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal group-hover:opacity-100"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
