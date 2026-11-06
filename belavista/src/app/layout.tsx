import type { Metadata } from 'next'
import { Fraunces, Outfit } from 'next/font/google'
import './globals.css'

const display = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const sans = Outfit({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Belavista — Projeto de reforma',
  description:
    'Casa geminada com três pavimentos. Proposta: cozinha ampliada na churrasqueira atual e espaço gourmet no pátio do fundo. Áreas item a item a partir das plantas OSMAR 2011.',
  metadataBase: new URL('https://belavista.vercel.app'),
  openGraph: {
    title: 'Belavista — Projeto de reforma',
    description:
      'Ampliar a cozinha onde está a churrasqueira e criar um espaço gourmet no fundo. Levantamento completo de áreas.',
    images: [{ url: '/images/hero-fachada.jpg', width: 1200, height: 630 }],
    locale: 'pt_BR',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${display.variable} ${sans.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
