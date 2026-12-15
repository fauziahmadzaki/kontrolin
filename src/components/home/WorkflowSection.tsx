const STEPS = [
  {
    index: '01',
    title: 'Hubungkan data',
    body: 'Impor pelanggan, paket, dan perangkat. Sinkronkan router, RADIUS, dan gateway pembayaran yang sudah Anda gunakan.',
  },
  {
    index: '02',
    title: 'Jalankan operasional',
    body: 'Terbitkan tagihan, tugaskan work order, dan petakan homepass dari satu dasbor — dengan peran dan hak akses yang rapi.',
  },
  {
    index: '03',
    title: 'Kendalikan pertumbuhan',
    body: 'Pantau kas, performa teknisi, dan peluang pasar dalam laporan real-time yang siap dibawa ke rapat direksi.',
  },
]

const INTEGRATION_GROUPS = [
  {
    label: 'Jaringan',
    items: ['MikroTik', 'FreeRADIUS', 'GenieACS', 'SNMP'],
  },
  {
    label: 'Pembayaran',
    items: ['QRIS', 'Virtual Account', 'E-Wallet', 'Kartu'],
  },
  {
    label: 'Komunikasi',
    items: ['WhatsApp', 'Email', 'SMS', 'Portal pelanggan'],
  },
  {
    label: 'Peta & data',
    items: ['OpenStreetMap', 'Impor CSV', 'API terbuka'],
  },
]

export function WorkflowSection() {
  return (
    <section id="alur-kerja" className="bg-paper text-ink">
      <div className="shell">
        <div className="section-y border-b border-line">
          <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12 lg:items-end">
            <div
              className="transition-[opacity,transform] duration-700 ease-out lg:col-span-7"
              data-reveal
            >
              <p className="eyebrow text-mute">Alur kerja</p>
              <h2 className="type-section mt-5 text-balance">
                Dari tagihan pertama hingga tiket selesai.
              </h2>
            </div>

            <div
              className="transition-[opacity,transform] duration-700 ease-out lg:col-span-5"
              data-reveal
              data-reveal-delay="90"
            >
              <p className="max-w-[42ch] text-[15px] leading-[1.75] text-mute">
                Tiga langkah untuk memindahkan operasional ISP Anda ke Kontrolin.
                Tanpa menghentikan layanan yang sedang berjalan.
              </p>
            </div>
          </div>

          <div
            className="mt-12 grid gap-px border-t border-line bg-line transition-[opacity,transform] duration-700 ease-out md:grid-cols-3 lg:mt-16"
            data-reveal
          >
            {STEPS.map((step) => (
              <div key={step.index} className="bg-paper p-6 md:p-7 lg:p-8">
                <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-signal">
                  /{step.index}
                </span>
                <h3 className="mt-6 text-[1.375rem] leading-[1.15] font-medium tracking-[-0.03em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[36ch] text-sm leading-[1.7] text-mute">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          id="integrasi"
          className="section-y grid gap-x-10 gap-y-12 lg:grid-cols-12"
        >
          <div
            className="transition-[opacity,transform] duration-700 ease-out lg:col-span-5 lg:pr-8"
            data-reveal
          >
            <p className="eyebrow text-mute">Integrasi</p>
            <h2 className="type-section mt-5 text-balance">
              Terhubung dengan ekosistem yang sudah Anda pakai.
            </h2>
            <p className="mt-6 max-w-[40ch] text-[15px] leading-[1.75] text-mute">
              Kontrolin tidak meminta Anda membongkar semuanya. Hubungkan
              perangkat, pembayaran, dan kanal komunikasi yang sudah berjalan,
              lalu kelola semuanya dari satu tempat.
            </p>
          </div>

          <div
            className="grid gap-x-8 gap-y-8 transition-[opacity,transform] duration-700 ease-out sm:grid-cols-2 lg:col-span-7"
            data-reveal
            data-reveal-delay="90"
          >
            {INTEGRATION_GROUPS.map((group) => (
              <div key={group.label} className="border-t border-line pt-5">
                <p className="eyebrow text-mute">{group.label}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <span className="inline-flex h-8 items-center rounded-full border border-line bg-surface px-3.5 text-[13px] font-medium tracking-[-0.01em] text-ink transition-colors duration-200 hover:border-ink">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <p className="font-mono text-[9.5px] leading-relaxed tracking-[0.06em] text-mute-2 uppercase sm:col-span-2">
              Konektor menyesuaikan kesiapan integrasi masing-masing penyedia.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
