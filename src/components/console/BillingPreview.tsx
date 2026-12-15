import { CalendarDays } from 'lucide-react'
import { badgeClass } from '#/components/ui/styles'
import { consoleStyles as c } from './consoleClasses'

const CASH = [
  { day: 'Sen', billed: 82, paid: 66 },
  { day: 'Sel', billed: 70, paid: 58 },
  { day: 'Rab', billed: 90, paid: 78 },
  { day: 'Kam', billed: 64, paid: 50 },
  { day: 'Jum', billed: 78, paid: 64 },
  { day: 'Sab', billed: 100, paid: 86 },
  { day: 'Min', billed: 86, paid: 74 },
]

const METHODS = [
  { label: 'QRIS', value: 46 },
  { label: 'Virtual Account', value: 34 },
  { label: 'E-Wallet', value: 14 },
  { label: 'Lainnya', value: 6 },
]

const INVOICES = [
  {
    initials: 'SR',
    name: 'Siti Rahma',
    plan: 'Home 50 Mbps · Klaten',
    amount: 'Rp 385.000',
    status: 'Lunas',
    tone: 'success' as const,
  },
  {
    initials: 'BS',
    name: 'Budi Santoso',
    plan: 'Bisnis 100 Mbps · Solo',
    amount: 'Rp 1.250.000',
    status: 'Lunas',
    tone: 'success' as const,
  },
  {
    initials: 'RW',
    name: 'Rina Wulandari',
    plan: 'Home 30 Mbps · Klaten',
    amount: 'Rp 275.000',
    status: 'Jatuh tempo',
    tone: 'warning' as const,
  },
]

export function BillingPreview() {
  return (
    <div className="space-y-3">
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className={c.label}>Ringkasan · Juni 2026</p>
          <h3 className={`${c.heading} mt-1`}>Billing Terpusat</h3>
        </div>
        <span className={c.chip}>
          <CalendarDays size={11} strokeWidth={1.8} aria-hidden="true" />
          30 hari terakhir
        </span>
      </header>

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <div className={`${c.card} p-2.5 sm:p-3`}>
          <p className={c.label}>Total Tagihan</p>
          <p className="mt-2 text-[15px] leading-none font-semibold tracking-[-0.035em] whitespace-nowrap text-ink tabular-nums sm:text-[18px]">
            Rp 1,84 M
          </p>
          <p className="mt-2 text-[9.5px] leading-[1.35] text-[#63666d]">
            <span className="font-medium text-success">+8,2%</span> vs Mei
          </p>
        </div>

        <div className={`${c.card} p-2.5 sm:p-3`}>
          <p className={c.label}>Terkumpul</p>
          <p className="mt-2 text-[15px] leading-none font-semibold tracking-[-0.035em] whitespace-nowrap text-ink tabular-nums sm:text-[18px]">
            Rp 1,70 M
          </p>
          <div className={`${c.progress} mt-2.5`}>
            <span className={c.progressBar} style={{ width: '92.4%' }} />
          </div>
          <p className="mt-1.5 text-[9.5px] leading-[1.35] text-[#63666d]">
            92,4% kolektibilitas
          </p>
        </div>

        <div className={`${c.card} p-2.5 sm:p-3`}>
          <p className={c.label}>Piutang</p>
          <p className="mt-2 text-[15px] leading-none font-semibold tracking-[-0.035em] whitespace-nowrap text-ink tabular-nums sm:text-[18px]">
            Rp 140 Jt
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-[9.5px] leading-[1.35] text-[#63666d]">
            <span
              className="size-1.5 flex-none rounded-full bg-warning"
              aria-hidden="true"
            />
            312 invoice terbuka
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-[1.35fr_1fr]">
        <div className={`${c.card} p-3.5`}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className={c.label}>Arus kas 7 hari</p>
              <p className="mt-1.5 text-[15px] leading-none font-semibold tracking-[-0.03em] text-ink tabular-nums">
                Rp 412,6 Jt
              </p>
            </div>
            <div className="flex items-center gap-2.5 pt-0.5 font-mono text-[8.5px] text-[#5f6269]">
              <span className="inline-flex items-center gap-1">
                <span
                  className="size-1.5 rounded-[2px] bg-signal"
                  aria-hidden="true"
                />
                Masuk
              </span>
              <span className="inline-flex items-center gap-1">
                <span
                  className="size-1.5 rounded-[2px] bg-[#d9d9d4]"
                  aria-hidden="true"
                />
                Tagihan
              </span>
            </div>
          </div>

          <div className="mt-3 flex h-[92px] items-stretch gap-1.5 sm:gap-2.5">
            {CASH.map((item) => (
              <div
                key={item.day}
                className="flex min-w-0 flex-1 flex-col items-center gap-1.5"
              >
                <div className="flex h-full w-full items-end justify-center gap-[3px]">
                  <span
                    className="w-[24%] max-w-[7px] rounded-t-[2px] bg-[#e1e1dc]"
                    style={{ height: `${item.billed}%` }}
                  />
                  <span
                    className="w-[24%] max-w-[7px] rounded-t-[2px] bg-signal"
                    style={{ height: `${item.paid}%` }}
                  />
                </div>
                <span className="font-mono text-[8.5px] leading-none text-[#686b72]">
                  {item.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className={`${c.card} p-3.5`}>
          <div className="flex items-center justify-between gap-2">
            <p className={c.label}>Metode pembayaran</p>
            <p className="font-mono text-[8.5px] text-[#686b72]">% kas masuk</p>
          </div>
          <div className="mt-3.5 space-y-2.5">
            {METHODS.map((method, index) => (
              <div key={method.label}>
                <div className="flex items-center justify-between gap-2 text-[10px]">
                  <span className="text-[#4c4f56]">{method.label}</span>
                  <span className="font-mono text-[9.5px] font-medium text-ink tabular-nums">
                    {method.value}%
                  </span>
                </div>
                <div className={`${c.progress} mt-1.5`}>
                  <span
                    className={`block h-full rounded-full ${
                      index === 0 ? 'bg-signal' : 'bg-[#bfc1bb]'
                    }`}
                    style={{ width: `${method.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={`${c.card} overflow-hidden`}>
        <div className={c.tableHead}>
          <p className={c.label}>Tagihan terbaru</p>
          <span className="font-mono text-[8.5px] text-[#686b72]">
            3 dari 1.248 invoice
          </span>
        </div>
        {INVOICES.map((invoice) => (
          <div key={invoice.initials} className={c.row}>
            <span className={c.avatar}>{invoice.initials}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] leading-[1.3] font-medium tracking-[-0.01em] text-ink">
                {invoice.name}
              </p>
              <p className="truncate text-[9.5px] leading-[1.4] text-[#63666d]">
                {invoice.plan}
              </p>
            </div>
            <span className="shrink-0 font-mono text-[10px] font-medium text-ink tabular-nums">
              {invoice.amount}
            </span>
            <span className={`${badgeClass(invoice.tone)} shrink-0`}>
              {invoice.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
