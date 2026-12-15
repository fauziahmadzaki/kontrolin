export type ModuleId = 'billing' | 'work-order' | 'homepass' | 'support'

export type ModuleContent = {
  id: ModuleId
  index: string
  /** Short label used in the module tab bar. */
  tab: string
  /** Full product name. */
  name: string
  /** One-line outcome shown in the feature list. */
  result: string
  description: string
  features: string[]
}

export const MODULES: ModuleContent[] = [
  {
    id: 'billing',
    index: '01',
    tab: 'Billing',
    name: 'Billing Terpusat',
    result: 'Tagihan akurat, kas real-time.',
    description:
      'Terbitkan tagihan, catat pembayaran, dan pantau arus kas dari satu sumber data. Tidak ada lagi rekap manual yang telat atau angka yang berbeda antar cabang.',
    features: [
      'Siklus tagihan otomatis per paket, cabang, dan tanggal jatuh tempo.',
      'Rekonsiliasi QRIS, virtual account, dan e-wallet tanpa input ulang.',
      'Laporan kas, piutang, dan pendapatan per area secara real-time.',
    ],
  },
  {
    id: 'work-order',
    index: '02',
    tab: 'Work Order',
    name: 'Work Order Manager',
    result: 'Tiket rapi, teknisi lebih cepat.',
    description:
      'Dari keluhan pelanggan hingga pekerjaan lapangan selesai, setiap tiket punya pemilik, prioritas, dan jejak waktu yang jelas.',
    features: [
      'Antrean tiket dengan prioritas, SLA, dan riwayat lengkap.',
      'Penugasan teknisi dan rute kunjungan dalam beberapa klik.',
      'Checklist lapangan, foto bukti kerja, dan laporan otomatis.',
    ],
  },
  {
    id: 'homepass',
    index: '03',
    tab: 'Homepass',
    name: 'Homepass Manager',
    result: 'Peta jaringan, peluang lebih terlihat.',
    description:
      'Petakan rumah terlewati, kapasitas ODP, dan peluang pemasangan baru. Tim sales dan lapangan melihat data jaringan yang sama.',
    features: [
      'Peta sebaran homepass dengan status terlewati dan terhubung.',
      'Monitor kapasitas ODP, port, dan ketersediaan koneksi.',
      'Target area pemasaran berdasarkan celah cakupan di lapangan.',
    ],
  },
  {
    id: 'support',
    index: '04',
    tab: 'Support',
    name: 'ISP Support System',
    result: 'Dukungan lengkap, operasi tanpa putus.',
    description:
      'Layanan pelanggan, inventaris perangkat, dan tools operasional ISP lainnya dalam satu ruang kerja yang saling terhubung.',
    features: [
      'Inbox tiket omnichannel dengan riwayat pelanggan dalam konteks.',
      'Data pelanggan, langganan, dan perangkat dalam satu profil.',
      'Alur eskalasi dan balasan cepat untuk tim support Anda.',
    ],
  },
]

export function getModule(id: ModuleId) {
  return MODULES.find((module) => module.id === id) ?? MODULES[0]
}
