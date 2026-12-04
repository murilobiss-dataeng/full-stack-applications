'use client'

import { useEffect, useState } from 'react'
import { ArrowUp, Share2 } from 'lucide-react'

const SITE_URL = process.env['NEXT_PUBLIC_SITE_URL'] || 'https://maite.vercel.app'

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  async function shareSite() {
    if (navigator.share) {
      try {
        await navigator.share({ url: SITE_URL })
        return
      } catch {
        /* cancelled — fallback */
      }
    }

    window.open(`https://wa.me/?text=${encodeURIComponent(SITE_URL)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-2 sm:right-6">
      <button
        type="button"
        onClick={shareSite}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-lilac-500 shadow-soft ring-1 ring-lilac-100 transition hover:bg-lilac-50"
        aria-label="Compartilhar site"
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
