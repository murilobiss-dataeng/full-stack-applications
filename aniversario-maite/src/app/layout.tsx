import type { Metadata, Viewport } from 'next'
import { Fraunces, Great_Vibes, Nunito } from 'next/font/google'
import './globals.css'
import { party } from '@/data/party'

const display = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const script = Great_Vibes({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-script',
  display: 'swap',
})

const sans = Nunito({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: `${party.eventTitle} — Convite Digital`,
  description: `Você está convidado para o ${party.ageLabel} da ${party.honoree}! ${party.dateLabel}, ${party.timeLabel}, no ${party.venue}. Confirme sua presença.`,
  metadataBase: new URL(
    process.env['NEXT_PUBLIC_SITE_URL'] || 'https://aniversario-maite.vercel.app',
  ),
  openGraph: {
    title: `${party.eventTitle} — Convite Digital`,
    description: `1 aninho · 27 de março de 2027 · 18h às 22h · Buffet Star Happy Bacacheri`,
    locale: 'pt_BR',
    type: 'website',
    images: [{ url: '/images/hero/maite-hero.jpg' }],
  },
}

export const viewport: Viewport = {
  themeColor: '#ffeaf2',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${display.variable} ${script.variable} ${sans.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
