'use client'

import { useEffect, useState } from 'react'
import { ArrowUp, Share2 } from 'lucide-react'
import { party } from '@/data/party'

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  async function shareWhatsApp() {
    const url =
      process.env['NEXT_PUBLIC_SITE_URL'] ||
      (typeof window !== 'undefined' ? window.location.href : '')
    const text = `Você está convidado para o 1 aninho da ${party.honoree}! 🎉 ${party.dateLabel}, ${party.timeLabel} · ${party.venueShort}. Confirme presença: ${url}`

    if (navigator.share) {
      try {
        await navigator.share({ title: party.eventTitle, text, url })
        return
      } catch {
        /* user cancelled or unsupported — fallback */
      }
    }

    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-2 sm:right-6">
      <button
        type="button"
        onClick={shareWhatsApp}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-lilac-500 shadow-soft ring-1 ring-lilac-100 transition hover:bg-lilac-50"
        aria-label="Compartilhar convite"
      >
        <Share2 className="h-5 w-5" />
      </button>
      {showTop ? (
        <a
          href="#topo"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blush-400 text-white shadow-soft transition hover:bg-blush-500"
          aria-label="Voltar ao topo"
        >
          <ArrowUp className="h-5 w-5" />
        </a>
      ) : null}
    </div>
  )
}
