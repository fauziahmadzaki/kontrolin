import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react'
import { ArrowUpRight, Check, ChevronDown, X } from 'lucide-react'
import {
  buttonClass,
  dialogClass,
  fieldInput,
  fieldLabel,
  fieldSelect,
  iconButtonClass,
} from '#/components/ui/styles'

type DemoContextValue = {
  openDemo: () => void
  openDemoForPlan: (planName: string) => void
}

const DemoContext = createContext<DemoContextValue | null>(null)

export function useDemo() {
  const context = useContext(DemoContext)
  if (!context) {
    throw new Error('useDemo must be used inside <DemoProvider>')
  }
  return context
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [planName, setPlanName] = useState<string | null>(null)
  const openDemo = useCallback(() => {
    setPlanName(null)
    setOpen(true)
  }, [])
  const openDemoForPlan = useCallback((nextPlanName: string) => {
    setPlanName(nextPlanName)
    setOpen(true)
  }, [])
  const closeDemo = useCallback(() => setOpen(false), [])
  const value = useMemo(
    () => ({ openDemo, openDemoForPlan }),
    [openDemo, openDemoForPlan],
  )

  return (
    <DemoContext.Provider value={value}>
      {children}
      <DemoDialog open={open} onClose={closeDemo} planName={planName} />
    </DemoContext.Provider>
  )
}

const SUBSCRIBER_OPTIONS = [
  'Di bawah 250 pelanggan',
  '250 – 1.000 pelanggan',
  '1.000 – 5.000 pelanggan',
  'Di atas 5.000 pelanggan',
]

const PLAN_SUBSCRIBER_DEFAULT: Record<string, string> = {
  Rintis: SUBSCRIBER_OPTIONS[0],
  Tumbuh: SUBSCRIBER_OPTIONS[1],
  Kendali: SUBSCRIBER_OPTIONS[2],
  'Skala khusus': SUBSCRIBER_OPTIONS[3],
}

type DemoDialogProps = {
  open: boolean
  onClose: () => void
  planName: string | null
}

function DemoDialog({ open, onClose, planName }: DemoDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    nama: '',
    isp: '',
    email: '',
    whatsapp: '',
    subscribers: SUBSCRIBER_OPTIONS[1],
  })

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open) {
      if (!dialog.open) dialog.showModal()
      document.body.style.overflow = 'hidden'
      const frame = window.requestAnimationFrame(() => {
        dialog
          .querySelector<HTMLElement>('[data-autofocus="true"]')
          ?.focus({ preventScroll: true })
      })
      return () => {
        window.cancelAnimationFrame(frame)
      }
    }

    if (dialog.open) dialog.close()
    document.body.style.overflow = ''
    return undefined
  }, [open])

  useEffect(() => {
    if (!open) return
    setSubmitted(false)
    if (planName && PLAN_SUBSCRIBER_DEFAULT[planName]) {
      const subscribers = PLAN_SUBSCRIBER_DEFAULT[planName]
      setForm((current) => ({ ...current, subscribers }))
    }
  }, [open, planName])

  useEffect(() => {
    if (!submitted) return
    const dialog = dialogRef.current
    const frame = window.requestAnimationFrame(() => {
      dialog
        ?.querySelector<HTMLElement>('[data-success-focus="true"]')
        ?.focus({ preventScroll: true })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [submitted])

  useEffect(() => {
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const update = (key: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <dialog
      ref={dialogRef}
      className={dialogClass}
      aria-labelledby="demo-dialog-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
    >
      <div
        className="h-1 bg-[linear-gradient(90deg,var(--color-ink)_0%,#16399c_42%,var(--color-signal)_75%,#7db1ff_100%)]"
        aria-hidden="true"
      />

      {submitted ? (
        <div className="px-6 py-9 sm:px-10 sm:py-11">
          <div className="grid size-12 place-items-center rounded-full bg-signal-soft text-signal-deep">
            <Check size={22} strokeWidth={2} aria-hidden="true" />
          </div>
          <p className="eyebrow mt-7 text-mute">Permintaan demo</p>
          <h2
            id="demo-dialog-title"
            className="mt-3 text-[1.75rem] leading-[1.1] font-medium tracking-[-0.035em] text-balance sm:text-[2rem]"
          >
            Terima kasih, {form.nama.split(' ')[0] || 'Bapak/Ibu'}.
          </h2>
          <p className="mt-4 max-w-[42ch] text-[0.9375rem] leading-relaxed text-mute">
            Permintaan demo untuk{' '}
            <span className="font-medium text-ink">{form.isp || 'ISP Anda'}</span>
            {planName ? (
              <>
                {' '}
                pada paket{' '}
                <span className="font-medium text-ink">{planName}</span>
              </>
            ) : null}{' '}
            sudah tercatat di pratinjau ini. Pada implementasi produksi, data
            akan diteruskan ke CRM atau email bisnis tim Kontrolin.
          </p>
          <div className="mt-7 rounded-md border border-line bg-paper px-4 py-3 font-mono text-[10px] leading-relaxed tracking-[0.04em] text-mute uppercase">
            Pratinjau prototipe · tidak ada data yang dikirim ke server
          </div>
          <button
            type="button"
            className={buttonClass({ className: 'mt-7 w-full sm:w-auto' })}
            onClick={onClose}
            data-success-focus="true"
          >
            Selesai
          </button>
        </div>
      ) : (
        <div className="px-6 py-7 sm:px-10 sm:py-9">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow text-mute">Jadwalkan demo</p>
              <h2
                id="demo-dialog-title"
                className="mt-3 max-w-[17ch] text-[1.625rem] leading-[1.08] font-medium tracking-[-0.035em] text-balance sm:text-[2rem]"
              >
                Lihat Kontrolin bekerja untuk ISP Anda.
              </h2>
            </div>
            <button
              type="button"
              className={iconButtonClass('light', '-mt-1 shrink-0')}
              onClick={onClose}
              aria-label="Tutup dialog"
            >
              <X size={16} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          <p className="mt-4 max-w-[48ch] text-[0.9375rem] leading-relaxed text-mute">
            Isi data singkat ISP Anda. Kami siapkan sesi 30 menit yang
            disesuaikan dengan skala jaringan dan alur kerja tim Anda.
          </p>

          {planName ? (
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-signal/20 bg-signal-soft px-3 py-1.5 font-mono text-[10px] font-medium tracking-[0.06em] text-signal-deep uppercase">
              <span
                className="size-1.5 rounded-full bg-signal"
                aria-hidden="true"
              />
              Paket yang diminati: {planName}
            </div>
          ) : null}

          <form className="mt-7 grid gap-5" onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={fieldLabel} htmlFor="demo-nama">
                  Nama lengkap
                </label>
                <input
                  id="demo-nama"
                  name="nama"
                  className={fieldInput}
                  placeholder="Contoh: Fauzi Rahman"
                  autoComplete="name"
                  required
                  value={form.nama}
                  onChange={(event) => update('nama', event.target.value)}
                  data-autofocus="true"
                />
              </div>
              <div>
                <label className={fieldLabel} htmlFor="demo-isp">
                  Nama ISP
                </label>
                <input
                  id="demo-isp"
                  name="isp"
                  className={fieldInput}
                  placeholder="Contoh: NusaNet"
                  autoComplete="organization"
                  required
                  value={form.isp}
                  onChange={(event) => update('isp', event.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={fieldLabel} htmlFor="demo-email">
                  Email bisnis
                </label>
                <input
                  id="demo-email"
                  name="email"
                  type="email"
                  className={fieldInput}
                  placeholder="nama@isp.co.id"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={(event) => update('email', event.target.value)}
                />
              </div>
              <div>
                <label className={fieldLabel} htmlFor="demo-whatsapp">
                  Nomor WhatsApp
                </label>
                <input
                  id="demo-whatsapp"
                  name="whatsapp"
                  type="tel"
                  inputMode="tel"
                  className={fieldInput}
                  placeholder="08xx xxxx xxxx"
                  autoComplete="tel"
                  required
                  value={form.whatsapp}
                  onChange={(event) => update('whatsapp', event.target.value)}
                />
              </div>
            </div>

            <div>
              <label className={fieldLabel} htmlFor="demo-subscribers">
                Jumlah pelanggan aktif
              </label>
              <div className="relative">
                <select
                  id="demo-subscribers"
                  name="subscribers"
                  className={fieldSelect}
                  value={form.subscribers}
                  onChange={(event) => update('subscribers', event.target.value)}
                >
                  {SUBSCRIBER_OPTIONS.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
                <ChevronDown
                  size={15}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-mute"
                />
              </div>
            </div>

            <div className="mt-1 flex flex-col gap-4">
              <button
                type="submit"
                className={buttonClass({ className: 'h-12 w-full' })}
              >
                Kirim permintaan demo
                <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </button>
              <p className="text-center font-mono text-[9.5px] leading-relaxed tracking-[0.04em] text-mute-2 uppercase">
                Pratinjau prototipe · data tidak dikirim ke server
              </p>
            </div>
          </form>
        </div>
      )}
    </dialog>
  )
}
