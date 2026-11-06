'use client'

import { useMemo, useState } from 'react'

const FOTO_IDS = [
  '7180490918.jpg',
  '7180490979.jpg',
  '7180491116.webp',
  '7180491207.webp',
  '7180491345.jpg',
  '7180491504.jpg',
  '7180491614.jpg',
  '7180491869.jpg',
  '7180491951.jpg',
  '7180492046.webp',
  '7180492183.webp',
  '7180492304.jpg',
  '7180492425.webp',
  '7180492540.jpg',
  '7180492641.jpg',
  '7180492731.jpg',
  '7180492846.webp',
  '7180492941.webp',
  '7180493047.webp',
  '7180493133.jpg',
  '7180493244.jpg',
  '7180493323.webp',
  '7180493521.webp',
  '7180493618.jpg',
  '7180493787.jpg',
  '7180493889.webp',
  '7180493999.jpg',
  '7180494075.jpg',
]

export default function Gallery() {
  const photos = useMemo(() => FOTO_IDS.map((f) => `/fotos/${f}`), [])
  const [open, setOpen] = useState<string | null>(null)

  return (
    <section id="fotos" className="border-t border-white/10 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="text-xs uppercase tracking-[0.3em] text-ink-400">Atual</p>
        <h2 className="mt-3 font-display text-4xl text-ink-50">Fotos da casa</h2>
        <div className="mt-10 columns-2 gap-3 md:columns-3 lg:columns-4">
          {photos.map((src) => (
            <button
              key={src}
              type="button"
              onClick={() => setOpen(src)}
              className="mb-3 block w-full overflow-hidden border border-white/10 focus:outline-none focus:ring-2 focus:ring-sage-500"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="Foto da casa" className="w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      {open ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={open} alt="Ampliada" className="max-h-[90vh] max-w-full object-contain" />
        </div>
      ) : null}
    </section>
  )
}
