import { MessageCircle, Plus, Send } from 'lucide-react'
import { badgeClass, type BadgeVariant } from '#/components/ui/styles'
import { consoleStyles as c } from './consoleClasses'

type Ticket = {
  id: string
  title: string
  customer: string
  plan: string
  age: string
  channel: string
  status: string
  tone: BadgeVariant
  active?: boolean
}

const TICKETS: Ticket[] = [
  {
    id: '#4821',
    title: 'Internet lambat di malam hari',
    customer: 'Rina Wulandari',
    plan: 'Home 30 Mbps',
    age: '4 mnt lalu',
    channel: 'WhatsApp',
    status: 'Sedang',
    tone: 'warning',
    active: true,
  },
  {
    id: '#4820',
    title: 'Tidak bisa login aplikasi',
    customer: 'Budi Santoso',
    plan: 'Bisnis 100 Mbps',
    age: '12 mnt lalu',
    channel: 'Email',
    status: 'Proses',
    tone: 'signal',
  },
  {
    id: '#4818',
    title: 'Pindah alamat pemasangan',
    customer: 'Siti Rahma',
    plan: 'Home 50 Mbps',
    age: '26 mnt lalu',
    channel: 'Portal',
    status: 'Baru',
    tone: 'neutral',
  },
  {
    id: '#4816',
    title: 'Ganti paket ke 100 Mbps',
    customer: 'Agus Pratama',
    plan: 'Home 50 Mbps',
    age: '41 mnt lalu',
    channel: 'WhatsApp',
    status: 'Baru',
    tone: 'neutral',
  },
]

export function SupportPreview() {
  return (
    <div className="flex flex-1 flex-col gap-3">
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className={c.label}>Inbox omnichannel · 12 terbuka</p>
          <h3 className={`${c.heading} mt-1`}>ISP Support System</h3>
        </div>
        <span className={c.chip}>Semua channel</span>
      </header>

      <div className="grid flex-1 gap-3 md:grid-cols-[0.92fr_1.08fr]">
        {/* Ticket queue (desktop / tablet) */}
        <div className={`${c.card} hidden flex-col overflow-hidden md:flex`}>
          <div className="flex items-center justify-between gap-2 border-b border-[#e8e8e4] px-3 py-2.5">
            <p className={c.label}>Antrean tiket</p>
            <span className="font-mono text-[8.5px] text-[#686b72]">
              SLA 98%
            </span>
          </div>

          <div className="flex flex-1 flex-col">
            {TICKETS.map((ticket) => (
              <div
                key={ticket.id}
                className={`border-b border-l-2 border-b-[#e8e8e4] px-3 py-2.5 last:border-b-0 ${
                  ticket.active
                    ? 'border-l-signal bg-paper'
                    : 'border-l-transparent'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[8.5px] font-medium tracking-[0.04em] text-[#686b72]">
                    {ticket.id}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[8px] text-[#686b72]">
                    <MessageCircle size={8} strokeWidth={1.8} aria-hidden="true" />
                    {ticket.channel}
                  </span>
                </div>
                <p className="mt-1 truncate text-[11px] leading-[1.35] font-medium tracking-[-0.01em] text-ink">
                  {ticket.title}
                </p>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <p className="min-w-0 truncate text-[9.5px] leading-[1.4] text-[#63666d]">
                    {ticket.customer} · {ticket.plan}
                  </p>
                  <span className={`${badgeClass(ticket.tone)} flex-none`}>
                    {ticket.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Conversation */}
        <div className={`${c.card} flex min-h-0 flex-1 flex-col overflow-hidden`}>
          <div className="flex items-start justify-between gap-2 border-b border-[#e8e8e4] px-3.5 py-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="grid size-[30px] flex-none place-items-center rounded-full bg-signal-soft font-mono text-[10px] font-medium text-signal-deep">
                RW
              </span>
              <div className="min-w-0">
                <p className="truncate text-[12px] leading-[1.25] font-semibold tracking-[-0.015em] text-ink">
                  Rina Wulandari
                </p>
                <p className="mt-0.5 truncate text-[9.5px] leading-[1.4] text-[#63666d]">
                  Home 30 Mbps · Pelanggan 14 bulan
                </p>
              </div>
            </div>
            <span className={`${badgeClass('warning')} flex-none`}>Terbuka</span>
          </div>

          <div className="flex flex-1 flex-col gap-2.5 bg-[#f1f1ee] p-3.5">
            <p className="text-center font-mono text-[8px] tracking-[0.04em] text-[#686b72] uppercase">
              Hari ini · 20:07
            </p>

            <div className={c.bubbleCustomer}>
              Malam, Kak. Sejak jam 8 internet di rumah saya lambat sekali,
              kalau malam sering putus.
            </div>

            <div className={c.bubbleAgent}>
              Halo Bu Rina, terima kasih sudah menghubungi. Kami cek koneksi di
              area Anda, mohon tunggu 2 menit ya.
            </div>

            <p className="text-center font-mono text-[8px] tracking-[0.03em] text-[#686b72]">
              Tiket diteruskan ke Tim Jaringan · 20:14
            </p>

            <div className={c.bubbleCustomer}>
              Baik, ditunggu. Terima kasih, Kak.
            </div>

            <div className={c.bubbleAgent}>
              Redaman di ONT Ibu cukup tinggi. Kami jadwalkan kunjungan teknisi
              besok pagi, ya.
            </div>
          </div>

          <div className="border-t border-[#e8e8e4] bg-surface p-2.5">
            <div className="mb-2 flex flex-wrap gap-1.5">
              {['Cek redaman', 'Buat WO', 'Kirim jadwal'].map((quick) => (
                <span
                  key={quick}
                  className="inline-flex h-[22px] items-center gap-1 rounded-full border border-[#deded9] bg-surface px-2 font-mono text-[8.5px] text-[#555960]"
                >
                  <Plus size={9} strokeWidth={2} aria-hidden="true" />
                  {quick}
                </span>
              ))}
            </div>
            <div className={c.replyBar}>
              <span className="flex-1 truncate text-[10px] text-[#686b72]">
                Tulis balasan untuk Rina…
              </span>
              <span className="grid size-7 flex-none place-items-center rounded-sm bg-ink text-white">
                <Send size={12} strokeWidth={1.8} aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
