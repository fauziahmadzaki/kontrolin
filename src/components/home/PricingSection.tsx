import { ArrowUpRight, Check, Minus } from 'lucide-react'
import { useDemo } from '#/components/site/DemoDialog'
import { buttonClass } from '#/components/ui/styles'
import {
  CUSTOM_PLAN,
  PLANS,
  PLAN_FEATURE_GROUPS,
  formatCustomerLimit,
  formatRupiah,
  type FeatureValue,
  type Plan,
} from '#/content/plans'
import { cn } from '#/lib/cn'

const revealClass = 'transition-[opacity,transform] duration-700 ease-out'

function PlanCard({
  plan,
  onSelect,
  delay,
}: {
  plan: Plan
  onSelect: () => void
  delay: number
}) {
  const featured = Boolean(plan.featured)

  return (
    <article
      className={cn(
        revealClass,
        'relative flex flex-col overflow-hidden rounded-lg border p-5 sm:p-6 xl:p-7',
        featured
          ? 'on-dark border-white/10 bg-ink text-on-dark shadow-[0_32px_70px_-32px_rgba(11,12,14,0.55)]'
          : 'border-line bg-surface text-ink',
      )}
      data-reveal
      data-reveal-delay={delay}
    >
      {featured ? (
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(75%_55%_at_88%_106%,rgba(46,99,246,0.42),transparent_72%)]"
          aria-hidden="true"
        />
      ) : null}

      <div className="relative flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-3">
          <span
            className={cn(
              'font-mono text-[11px] font-medium tracking-[0.08em]',
              featured ? 'text-sky' : 'text-mute-2',
            )}
          >
            /{plan.index}
          </span>
          {featured ? (
            <span className="inline-flex h-7 shrink-0 items-center gap-2 rounded-full bg-white px-3 font-mono text-[9.5px] font-medium tracking-[0.08em] text-ink uppercase">
              <span
                className="size-1.5 rounded-full bg-signal"
                aria-hidden="true"
              />
              Paling populer
            </span>
          ) : null}
        </div>

        <h3 className="mt-6 text-[1.75rem] leading-none font-medium tracking-[-0.035em]">
          {plan.name}
        </h3>
        <p
          className={cn(
            'mt-2.5 text-[13px] leading-[1.55]',
            featured ? 'text-on-dark-mute' : 'text-mute',
          )}
        >
          {plan.audience}
        </p>

        <div
          className={cn(
            'mt-7 border-b pb-6',
            featured ? 'border-white/10' : 'border-line',
          )}
        >
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-[clamp(2rem,2.7vw,2.5rem)] leading-none font-medium tracking-[-0.05em] whitespace-nowrap tabular-nums">
              {formatRupiah(plan.priceMonthly)}
            </span>
            <span
              className={cn(
                'text-[13px] font-medium',
                featured ? 'text-white/70' : 'text-mute',
              )}
            >
              /bulan
            </span>
          </p>
          <p
            className={cn(
              'mt-3.5 flex items-center gap-2 text-[13px] leading-[1.5] font-medium',
              featured ? 'text-sky' : 'text-signal-deep',
            )}
          >
            <span
              className={cn(
                'size-1.5 flex-none rounded-full',
                featured ? 'bg-sky' : 'bg-signal',
              )}
              aria-hidden="true"
            />
            {plan.customerLabel}
          </p>
        </div>

        <p
          className={cn(
            'mt-6 text-sm leading-[1.65]',
            featured ? 'text-on-dark-mute' : 'text-mute',
          )}
        >
          {plan.summary}
        </p>

        <div className="mt-7">
          <p
            className={cn(
              'font-mono text-[10px] font-medium tracking-[0.09em] uppercase',
              featured ? 'text-white/60' : 'text-mute-2',
            )}
          >
            {plan.highlightPrefix ?? 'Termasuk'}
          </p>
          <ul className="mt-4 space-y-3">
            {plan.highlights.map((highlight) => (
              <li
                key={highlight}
                className={cn(
                  'flex items-start gap-2.5 text-[13.5px] leading-[1.55]',
                  featured ? 'text-on-dark/90' : 'text-ink/90',
                )}
              >
                <span
                  className={cn(
                    'mt-0.5 grid size-[18px] flex-none place-items-center rounded-full',
                    featured
                      ? 'bg-signal/30 text-sky'
                      : 'bg-signal-soft text-signal-deep',
                  )}
                  aria-hidden="true"
                >
                  <Check size={11} strokeWidth={2.2} />
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto pt-8">
          <button
            type="button"
            onClick={onSelect}
            className={buttonClass({
              variant: featured ? 'paper' : 'ink',
              className: 'w-full',
            })}
          >
            {plan.ctaLabel}
            <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <p
            className={cn(
              'mt-3 text-center font-mono text-[9.5px] tracking-[0.05em] uppercase',
              featured ? 'text-white/60' : 'text-mute-2',
            )}
          >
            Demo gratis 7 hari · tanpa komitmen
          </p>
        </div>
      </div>
    </article>
  )
}

function FeatureCell({
  value,
  featured,
}: {
  value: FeatureValue
  featured: boolean
}) {
  const cellClass = cn(
    'px-3 py-3.5 align-top text-[13px] leading-[1.5] sm:px-4 lg:px-5',
    featured && 'bg-signal-soft/45',
  )

  if (value === true) {
    return (
      <td className={cellClass}>
        <span className="inline-flex items-center">
          <span
            className={cn(
              'grid size-[18px] place-items-center rounded-full',
              featured
                ? 'bg-signal text-white'
                : 'bg-signal-soft text-signal-deep',
            )}
            aria-hidden="true"
          >
            <Check size={11} strokeWidth={2.2} />
          </span>
          <span className="sr-only">Termasuk</span>
        </span>
      </td>
    )
  }

  if (value === false) {
    return (
      <td className={cellClass}>
        <span className="inline-flex items-center text-mute-2">
          <Minus size={14} strokeWidth={1.8} aria-hidden="true" />
          <span className="sr-only">Tidak termasuk</span>
        </span>
      </td>
    )
  }

  return <td className={cn(cellClass, 'text-mute')}>{value}</td>
}

export function PricingSection() {
  const { openDemoForPlan } = useDemo()

  return (
    <section id="paket" className="border-t border-line bg-paper text-ink">
      <div className="shell">
        <div className="section-y">
          <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12 lg:items-end">
            <div className={cn(revealClass, 'lg:col-span-7')} data-reveal>
              <p className="eyebrow text-mute">Paket</p>
              <h2 className="type-section mt-5 text-balance">
                Pilih tingkat kendali sesuai skala jaringan.
              </h2>
            </div>

            <div
              className={cn(revealClass, 'lg:col-span-5')}
              data-reveal
              data-reveal-delay="90"
            >
              <p className="max-w-[44ch] text-[15px] leading-[1.75] text-mute">
                Mulai dari operasional inti hingga otomasi penuh. Setiap paket
                sudah mencakup billing, ticketing, work order, dan pembayaran
                digital — pilih yang sesuai jumlah pelanggan aktif Anda.
              </p>
            </div>
          </div>

          {/* Plan cards */}
          <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3 xl:gap-6">
            {PLANS.map((plan, index) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                delay={index * 80}
                onSelect={() => openDemoForPlan(plan.name)}
              />
            ))}
          </div>

          {/* Feature comparison */}
          <div
            id="bandingkan"
            className={cn(revealClass, 'mt-16 lg:mt-20')}
            data-reveal
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-mute">Bandingkan paket</p>
                <h3 className="type-h3 mt-3">
                  Detail fitur di setiap paket.
                </h3>
              </div>
              <p className="max-w-[38ch] text-sm leading-[1.7] text-mute">
                Geser tabel ke samping di layar kecil. Centang berarti fitur
                tersedia di paket tersebut.
              </p>
            </div>

            <div className="mt-6 rounded-lg border border-line bg-surface">
              <div
                role="region"
                aria-label="Tabel perbandingan fitur paket Kontrolin"
                tabIndex={0}
                className="no-scrollbar overflow-x-auto rounded-lg [contain:paint]"
              >
                <table className="w-full min-w-[660px] border-collapse text-left lg:min-w-[840px]">
                  <caption className="sr-only">
                    Perbandingan fitur paket Rintis, Tumbuh, dan Kendali
                  </caption>
                  <thead>
                    <tr className="border-b border-line">
                      <th
                        scope="col"
                        className="sticky left-0 z-20 w-[144px] border-r border-line bg-surface px-3 py-4 text-left align-bottom sm:w-[200px] sm:px-4 lg:w-[30%] lg:px-5"
                      >
                        <span className="eyebrow text-mute">Fitur</span>
                      </th>
                      {PLANS.map((plan) => (
                        <th
                          key={plan.id}
                          scope="col"
                          className={cn(
                            'px-3 py-4 align-bottom sm:px-4 lg:px-5',
                            plan.featured && 'bg-signal-soft/70',
                          )}
                        >
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="text-[15px] leading-none font-medium tracking-[-0.02em] text-ink">
                              {plan.name}
                            </span>
                            {plan.featured ? (
                              <span className="rounded-full bg-ink px-2 py-1 font-mono text-[8.5px] leading-none font-medium tracking-[0.06em] text-white uppercase">
                                Populer
                              </span>
                            ) : null}
                          </span>
                          <span className="mt-2 block font-mono text-[9.5px] leading-[1.5] tracking-[0.03em] text-mute">
                            {formatRupiah(plan.priceMonthly)}/bln ·{' '}
                            {formatCustomerLimit(plan.customerLimit)}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>

                  {PLAN_FEATURE_GROUPS.map((group) => (
                    <tbody key={group.title}>
                      <tr className="border-y border-line bg-paper">
                        <th
                          colSpan={4}
                          scope="colgroup"
                          className="px-3 py-2.5 text-left font-mono text-[10px] font-medium tracking-[0.09em] text-mute uppercase sm:px-4 lg:px-5"
                        >
                          {group.title}
                        </th>
                      </tr>
                      {group.rows.map((row) => (
                        <tr
                          key={row.label}
                          className="border-b border-[#e8e8e4]"
                        >
                          <th
                            scope="row"
                            className="sticky left-0 z-10 border-r border-line bg-surface px-3 py-3.5 text-left text-[13px] leading-[1.5] font-medium tracking-[-0.01em] text-ink sm:px-4 lg:px-5"
                          >
                            {row.label}
                          </th>
                          {PLANS.map((plan) => (
                            <FeatureCell
                              key={plan.id}
                              value={row.values[plan.id]}
                              featured={Boolean(plan.featured)}
                            />
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  ))}
                </table>
              </div>
            </div>
          </div>

          {/* Custom scale */}
          <div
            className={cn(
              revealClass,
              'mt-6 flex flex-col gap-5 rounded-lg border border-line bg-surface p-6 sm:p-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10',
            )}
            data-reveal
          >
            <div>
              <p className="eyebrow text-mute">Skala khusus</p>
              <h3 className="mt-3 text-[1.375rem] leading-[1.2] font-medium tracking-[-0.03em] text-balance text-ink">
                Lebih dari 5.000 pelanggan atau butuh integrasi khusus?
              </h3>
              <p className="mt-2 max-w-[60ch] text-sm leading-[1.7] text-mute">
                Kami siapkan paket dan pendampingan yang mengikuti jumlah
                pelanggan, jumlah POP, serta kebutuhan integrasi tim Anda.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openDemoForPlan(CUSTOM_PLAN.name)}
              className={buttonClass({
                variant: 'ghostLight',
                className: 'shrink-0 self-start lg:self-auto',
              })}
            >
              Diskusikan paket khusus
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          <p className="mt-4 font-mono text-[10px] leading-relaxed tracking-[0.06em] text-mute-2 uppercase">
            Harga per bulan, belum termasuk PPN. Batas pelanggan dihitung dari
            pelanggan aktif.
          </p>
        </div>
      </div>
    </section>
  )
}
