const METRICS = [
  {
    label: 'Efisiensi tagihan',
    value: '3×',
    unit: 'lebih cepat',
    note: 'Rekonsiliasi otomatis, tanpa input ulang.',
  },
  {
    label: 'Respons work order',
    value: '2×',
    unit: 'lebih cepat',
    note: 'Penugasan teknisi langsung dari antrean dan peta.',
  },
  {
    label: 'Akurasi data homepass',
    value: '98,6%',
    unit: '',
    note: 'Satu sumber data untuk ODP, port, dan pelanggan.',
  },
  {
    label: 'Kepuasan pelanggan',
    value: '24/7',
    unit: 'dukungan',
    note: 'Riwayat tiket dan percakapan tetap dalam konteks.',
  },
]

export function PartnerSection() {
  return (
    <section className="bg-paper text-ink">
      <div className="shell">
        <div className="grid gap-x-10 gap-y-10 pt-[var(--section-y)] pb-12 lg:grid-cols-12 lg:pb-14">
          <div
            className="transition-[opacity,transform] duration-700 ease-out lg:col-span-6 xl:col-span-5"
            data-reveal
          >
            <h2 className="type-section text-balance">
              Mengapa ISP terdepan memilih Kontrolin.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-mute">
              Dibangun untuk jaringan nyata. Dirancang untuk pertumbuhan yang
              tenang.
            </p>
          </div>

          <div
            className="transition-[opacity,transform] duration-700 ease-out lg:col-span-5 lg:col-start-8 lg:justify-self-end lg:pt-1 xl:col-span-4 xl:col-start-9"
            data-reveal
            data-reveal-delay="90"
          >
            <p className="eyebrow max-w-[36ch] leading-[1.75] text-mute">
              Menyatukan billing, lapangan, dan pelanggan dalam satu alur kerja.
            </p>
          </div>
        </div>

        <div
          className="grid gap-px border-t border-line bg-line transition-[opacity,transform] duration-700 ease-out sm:grid-cols-2 lg:grid-cols-4"
          data-reveal
        >
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col bg-paper px-5 py-6 lg:px-6 lg:py-7"
            >
              <p className="eyebrow text-mute">{metric.label}</p>
              <p className="mt-8 flex items-baseline gap-2 lg:mt-10">
                <span className="text-[clamp(2.35rem,3.4vw,3rem)] leading-none font-medium tracking-[-0.05em] text-ink tabular-nums">
                  {metric.value}
                </span>
                {metric.unit ? (
                  <span className="text-[13px] font-medium tracking-[-0.01em] text-mute">
                    {metric.unit}
                  </span>
                ) : null}
              </p>
              <p className="mt-3 max-w-[27ch] text-[13px] leading-[1.55] text-mute">
                {metric.note}
              </p>
            </div>
          ))}
        </div>

        <p className="pt-4 pb-7 text-right font-mono text-[9.5px] tracking-[0.07em] text-mute-2 uppercase">
          *Angka ilustratif untuk menggambarkan manfaat platform
        </p>
      </div>
    </section>
  )
}
