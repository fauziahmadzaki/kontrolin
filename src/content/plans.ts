export type PlanId = 'rintis' | 'tumbuh' | 'kendali'

export type Plan = {
  id: PlanId
  index: string
  name: string
  audience: string
  summary: string
  priceMonthly: number
  customerLimit: number
  customerLabel: string
  ctaLabel: string
  featured?: boolean
  highlightPrefix?: string
  highlights: string[]
}

export const PLANS: Plan[] = [
  {
    id: 'rintis',
    index: '01',
    name: 'Rintis',
    audience: 'Untuk RT/RW Net & ISP pemula',
    summary:
      'Mulai tertata. Tagih, catat, dan tangani gangguan pelanggan tanpa spreadsheet.',
    priceMonthly: 150000,
    customerLimit: 250,
    customerLabel: 'Hingga 250 pelanggan aktif',
    ctaLabel: 'Mulai dengan Rintis',
    highlights: [
      'Manajemen pelanggan & paket',
      'Tagihan otomatis + pengingat jatuh tempo',
      'Ticketing & work order dasar',
      'WhatsApp gateway untuk notifikasi tagihan',
      'Payment gateway QRIS & virtual account',
      'Integrasi 1 router MikroTik',
      '1 cabang · hingga 3 pengguna admin',
      'Laporan dasar & support jam kerja',
    ],
  },
  {
    id: 'tumbuh',
    index: '02',
    name: 'Tumbuh',
    audience: 'Untuk ISP yang mulai melebarkan jaringan',
    summary:
      'Jaringan meluas, kendali tetap satu. Visibilitas penuh atas homepass, OLT, dan tim lapangan.',
    priceMonthly: 500000,
    customerLimit: 1000,
    customerLabel: 'Hingga 1.000 pelanggan aktif',
    ctaLabel: 'Pilih Tumbuh',
    featured: true,
    highlightPrefix: 'Semua fitur Rintis, ditambah:',
    highlights: [
      'WebGIS Homepass Manager: peta rumah terlewati & kapasitas ODP',
      'Integrasi OLT ZTE, HSGQ, dan vendor yang didukung',
      'Monitoring jaringan: status perangkat & alarm',
      'Hingga 5 router MikroTik + auto-provisioning',
      'Ticketing SLA & work order dengan checklist + bukti foto',
      'WhatsApp broadcast terjadwal & template kustom',
      'Hingga 3 cabang/POP · 10 pengguna · laporan lanjutan',
      'Support prioritas, respons 1×24 jam',
    ],
  },
  {
    id: 'kendali',
    index: '03',
    name: 'Kendali',
    audience: 'Untuk ISP multi-area dengan tim operasional besar',
    summary:
      'Operasional penuh dalam satu komando. Skala besar, otomasi, dan kendali tanpa batas.',
    priceMonthly: 1500000,
    customerLimit: 5000,
    customerLabel: 'Hingga 5.000 pelanggan aktif',
    ctaLabel: 'Diskusikan Kendali',
    highlightPrefix: 'Semua fitur Tumbuh, ditambah:',
    highlights: [
      'Otomasi penuh: auto-isolir, auto-reaktivasi, dunning bertingkat',
      'Router & OLT tanpa batas praktis, multi-POP, multi-vendor',
      'Dashboard NOC, SNMP, alert & histori performa jaringan',
      'WebGIS Homepass + layer ODC/ODP & analitik ekspansi',
      'Portal pelanggan dengan branding sendiri',
      'API & webhook, integrasi kustom, dan audit log',
      'Cabang/POP & pengguna tanpa batas, role granular',
      'SLA support, onboarding & migrasi data didampingi',
    ],
  },
]

export const CUSTOM_PLAN = {
  name: 'Skala khusus',
  description:
    'Untuk lebih dari 5.000 pelanggan atau kebutuhan integrasi khusus.',
}

export type FeatureValue = boolean | string

export type PlanFeatureRow = {
  label: string
  values: Record<PlanId, FeatureValue>
}

export type PlanFeatureGroup = {
  title: string
  rows: PlanFeatureRow[]
}

export const PLAN_FEATURE_GROUPS: PlanFeatureGroup[] = [
  {
    title: 'Operasional inti',
    rows: [
      {
        label: 'Manajemen pelanggan',
        values: { rintis: true, tumbuh: true, kendali: true },
      },
      {
        label: 'Automated billing system',
        values: {
          rintis: 'Tagihan & pengingat',
          tumbuh: 'Siklus fleksibel + rekonsiliasi',
          kendali: 'Dunning + otomasi penuh',
        },
      },
      {
        label: 'Ticketing system',
        values: {
          rintis: 'Dasar',
          tumbuh: 'SLA & omnichannel',
          kendali: 'SLA & eskalasi',
        },
      },
      {
        label: 'Work order management',
        values: {
          rintis: 'Dasar',
          tumbuh: 'Checklist & bukti foto',
          kendali: 'Prioritas & laporan',
        },
      },
    ],
  },
  {
    title: 'Pembayaran & komunikasi',
    rows: [
      {
        label: 'Payment gateway',
        values: {
          rintis: 'QRIS & VA',
          tumbuh: 'Semua channel',
          kendali: 'Semua channel',
        },
      },
      {
        label: 'WhatsApp gateway',
        values: {
          rintis: 'Notifikasi tagihan',
          tumbuh: 'Broadcast & template',
          kendali: 'Broadcast & template',
        },
      },
      {
        label: 'Portal pelanggan',
        values: { rintis: false, tumbuh: true, kendali: 'Branding sendiri' },
      },
    ],
  },
  {
    title: 'Jaringan & lapangan',
    rows: [
      {
        label: 'WebGIS Homepass Manager',
        values: { rintis: false, tumbuh: true, kendali: 'Analitik ekspansi' },
      },
      {
        label: 'Integrasi router (MikroTik)',
        values: {
          rintis: '1 router',
          tumbuh: 'Hingga 5 router',
          kendali: 'Tanpa batas, multi-POP',
        },
      },
      {
        label: 'Integrasi OLT (ZTE, HSGQ, dll.)',
        values: {
          rintis: false,
          tumbuh: 'Vendor didukung',
          kendali: 'Multi-vendor + provisioning',
        },
      },
      {
        label: 'Monitoring jaringan',
        values: {
          rintis: false,
          tumbuh: 'Perangkat & alarm',
          kendali: 'NOC, SNMP, histori',
        },
      },
    ],
  },
  {
    title: 'Skala & dukungan',
    rows: [
      {
        label: 'Batas pelanggan aktif',
        values: {
          rintis: '250 pelanggan',
          tumbuh: '1.000 pelanggan',
          kendali: '5.000 pelanggan',
        },
      },
      {
        label: 'Cabang / POP',
        values: { rintis: '1', tumbuh: 'Hingga 3', kendali: 'Tanpa batas' },
      },
      {
        label: 'Pengguna admin',
        values: {
          rintis: 'Hingga 3',
          tumbuh: 'Hingga 10',
          kendali: 'Tanpa batas + audit log',
        },
      },
      {
        label: 'Laporan',
        values: {
          rintis: 'Dasar',
          tumbuh: 'Lanjutan',
          kendali: 'Eksekutif + ekspor',
        },
      },
      {
        label: 'API & webhook',
        values: { rintis: false, tumbuh: false, kendali: true },
      },
      {
        label: 'Dukungan',
        values: {
          rintis: 'Jam kerja',
          tumbuh: 'Prioritas 1×24 jam',
          kendali: 'SLA + onboarding',
        },
      },
    ],
  },
]

function formatNumber(value: number) {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

export function formatRupiah(value: number) {
  return `Rp ${formatNumber(value)}`
}

export function formatCustomerLimit(value: number) {
  return `${formatNumber(value)} pelanggan`
}
