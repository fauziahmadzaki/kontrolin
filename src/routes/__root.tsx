import {
  HeadContent,
  Link,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { Logo } from '#/components/brand/Logo'
import { DemoProvider } from '#/components/site/DemoDialog'
import { buttonClass } from '#/components/ui/styles'

import appCss from '../styles.css?url'

const DEFAULT_DESCRIPTION =
  'Kontrolin menyatukan billing terpusat, work order, homepass, dan dukungan ISP dalam satu platform yang tenang dan terkendali.'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Kontrolin — Platform ISP Terpadu' },
      { name: 'description', content: DEFAULT_DESCRIPTION },
      { name: 'theme-color', content: '#0b0c0e' },
      { property: 'og:title', content: 'Kontrolin — Platform ISP Terpadu' },
      { property: 'og:description', content: DEFAULT_DESCRIPTION },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'id_ID' },
      { property: 'og:site_name', content: 'Kontrolin' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <HeadContent />
      </head>
      <body>
        <DemoProvider>{children}</DemoProvider>
        <Scripts />
      </body>
    </html>
  )
}

function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-paper px-5 text-center text-ink">
      <Link to="/" aria-label="Kontrolin — beranda" className="rounded-sm">
        <Logo />
      </Link>
      <p className="eyebrow mt-10 text-mute">404 — Halaman tidak ditemukan</p>
      <h1 className="type-section mt-4 max-w-[15ch] text-balance">
        Tautan ini tidak ada di peta.
      </h1>
      <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.7] text-mute">
        Mungkin alamatnya berubah atau sudah tidak tersedia. Kembali ke beranda
        untuk menemukan modul dan informasi yang Anda cari.
      </p>
      <Link to="/" className={buttonClass({ className: 'mt-8' })}>
        <ArrowLeft size={15} strokeWidth={1.8} aria-hidden="true" />
        Kembali ke beranda
      </Link>
    </main>
  )
}
