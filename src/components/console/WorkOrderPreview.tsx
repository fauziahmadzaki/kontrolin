import { Check } from 'lucide-react'
import { badgeClass, type BadgeVariant } from '#/components/ui/styles'
import { consoleStyles as c } from './consoleClasses'

type Card = {
  id: string
  title: string
  customer: string
  meta: string
  priority?: string
  priorityTone?: BadgeVariant
  done?: boolean
  tech?: { initials: string; name: string }
  status?: string
  statusTone?: BadgeVariant
}

type Column = {
  title: string
  count: number
  cards: Card[]
}

const COLUMNS: Column[] = [
  {
    title: 'Baru',
    count: 3,
    cards: [
      {
        id: 'WO-2491',
        title: 'Gangguan ONT',
        customer: 'Siti Rahma · Kemang',
        meta: '08:12',
        priority: 'Tinggi',
        priorityTone: 'danger',
      },
      {
        id: 'WO-2490',
        title: 'Pasang baru',
        customer: 'Andi Wijaya · Home 50',
        meta: '08:04',
        priority: 'Normal',
        priorityTone: 'neutral',
      },
      {
        id: 'WO-2489',
        title: 'Cek koneksi',
        customer: 'Dewi Lestari · Manahan',
        meta: '07:58',
        priority: 'Normal',
        priorityTone: 'neutral',
      },
    ],
  },
  {
    title: 'Dikerjakan',
    count: 2,
    cards: [
      {
        id: 'WO-2487',
        title: 'Putus fiber',
        customer: 'Budi Santoso · Solo Baru',
        meta: '07:55',
        priority: 'Tinggi',
        priorityTone: 'danger',
        tech: { initials: 'RA', name: 'Rizky A.' },
        status: 'Perjalanan',
        statusTone: 'signal',
      },
      {
        id: 'WO-2485',
        title: 'Ganti ONT',
        customer: 'Agus Pratama · Kerten',
        meta: '07:40',
        priority: 'Normal',
        priorityTone: 'neutral',
        tech: { initials: 'DP', name: 'Dimas P.' },
        status: 'Dikerjakan',
        statusTone: 'signal',
      },
    ],
  },
  {
    title: 'Selesai',
    count: 4,
    cards: [
      {
        id: 'WO-2482',
        title: 'Migrasi paket',
        customer: 'Rina Wulandari · Gayam',
        meta: 'Selesai 10:42',
        done: true,
      },
      {
        id: 'WO-2479',
        title: 'Cek redaman',
        customer: 'Agus P. · Kerten',
        meta: 'Selesai 09:58',
        done: true,
      },
      {
        id: 'WO-2476',
        title: 'Setting router',
        customer: 'Dewi Lestari · Manahan',
        meta: 'Selesai 09:21',
        done: true,
      },
    ],
  },
]

function KanbanCard({ card }: { card: Card }) {
  return (
    <div className={c.kanbanCard}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[8.5px] font-medium tracking-[0.04em] text-[#686b72]">
          {card.id}
        </span>
        {card.done ? (
          <span className="inline-flex items-center gap-1 font-mono text-[8.5px] font-medium text-success">
            <Check size={10} strokeWidth={2} aria-hidden="true" />
            Selesai
          </span>
        ) : (
          <span className={badgeClass(card.priorityTone ?? 'neutral')}>
            {card.priority}
          </span>
        )}
      </div>

      <p className="mt-1.5 text-[11.5px] leading-[1.25] font-semibold tracking-[-0.015em] text-ink">
        {card.title}
      </p>
      <p className="mt-1 truncate text-[9.5px] leading-[1.4] text-[#63666d]">
        {card.customer}
      </p>

      <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[#e8e8e4] pt-2">
        <span className="inline-flex min-w-0 items-center gap-1 font-mono text-[8.5px] text-[#686b72]">
          {card.done ? (
            <span
              className="size-1.5 flex-none rounded-full bg-success"
              aria-hidden="true"
            />
          ) : null}
          <span className="truncate">{card.meta}</span>
        </span>
        {card.tech ? (
          <span className="inline-flex flex-none items-center gap-1">
            <span className="grid size-[18px] place-items-center rounded-full bg-[#e9e9e5] font-mono text-[7px] font-medium text-[#4c4f56]">
              {card.tech.initials}
            </span>
            <span className="text-[9px] text-[#555960]">{card.tech.name}</span>
          </span>
        ) : null}
      </div>

      {card.status ? (
        <div className="mt-2">
          <span className={badgeClass(card.statusTone ?? 'neutral')}>
            {card.status}
          </span>
        </div>
      ) : null}
    </div>
  )
}

export function WorkOrderPreview() {
  return (
    <div className="space-y-3">
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className={c.label}>Papan kerja · Hari ini</p>
          <h3 className={`${c.heading} mt-1`}>Work Order Manager</h3>
        </div>
        <span className={c.chip}>Cabang Solo Raya</span>
      </header>

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <div className={`${c.card} p-2.5 sm:p-3`}>
          <p className={c.label}>Tiket aktif</p>
          <p className="mt-2 text-[15px] leading-none font-semibold tracking-[-0.035em] text-ink tabular-nums sm:text-[18px]">
            38
          </p>
          <p className="mt-2 text-[9.5px] leading-[1.35] text-[#63666d]">
            <span className="font-medium text-danger">6</span> butuh perhatian
          </p>
        </div>

        <div className={`${c.card} p-2.5 sm:p-3`}>
          <p className={c.label}>SLA terpenuhi</p>
          <p className="mt-2 text-[15px] leading-none font-semibold tracking-[-0.035em] text-ink tabular-nums sm:text-[18px]">
            96%
          </p>
          <div className={`${c.progress} mt-2.5`}>
            <span className={c.progressBar} style={{ width: '96%' }} />
          </div>
          <p className="mt-1.5 text-[9.5px] leading-[1.35] text-[#63666d]">
            target 94%
          </p>
        </div>

        <div className={`${c.card} p-2.5 sm:p-3`}>
          <p className={c.label}>Respons</p>
          <p className="mt-2 flex items-baseline gap-1 text-[15px] leading-none font-semibold tracking-[-0.035em] text-ink tabular-nums sm:text-[18px]">
            18
            <span className="text-[9.5px] font-medium tracking-normal text-[#63666d]">
              mnt
            </span>
          </p>
          <p className="mt-2 text-[9.5px] leading-[1.35] text-[#63666d]">
            <span className="font-medium text-success">−4 mnt</span> dari target
          </p>
        </div>
      </div>

      <div className={c.kanban}>
        {COLUMNS.map((column) => (
          <div key={column.title} className={c.kanbanCol}>
            <div className={c.kanbanColHead}>
              <span>{column.title}</span>
              <span className={c.kanbanCount}>{column.count}</span>
            </div>
            <div className="space-y-2">
              {column.cards.map((card) => (
                <KanbanCard key={card.id} card={card} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
