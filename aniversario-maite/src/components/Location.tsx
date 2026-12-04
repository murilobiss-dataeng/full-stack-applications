'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Navigation, Instagram } from 'lucide-react'
import { party } from '@/data/party'

export default function Location() {
  return (
    <section id="local" className="px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs uppercase tracking-[0.22em] text-lilac-500">Localização</p>
          <h2 className="mt-3 font-display text-3xl text-ink-900 sm:text-4xl">
            Onde será essa festa?
          </h2>
          <p className="mt-3 text-sm text-ink-600">{party.tagline}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 overflow-hidden rounded-[1.75rem] bg-white shadow-card ring-1 ring-blush-100"
        >
          <div className="aspect-[16/11] w-full bg-lilac-50">
            <iframe
              title="Mapa Buffet Star Happy Bacacheri"
              src={party.mapsEmbed}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="p-5 sm:p-6">
            <div className="flex gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-blush-400" aria-hidden />
              <div>
                <p className="font-medium text-ink-900">{party.venue}</p>
                {party.addressLines.map((line) => (
                  <p key={line} className="mt-0.5 text-sm leading-relaxed text-ink-600">
                    {line}
                  </p>
                ))}
                <p className="mt-3 text-sm text-ink-700">
                  Telefone:{' '}
                  <a href={`tel:${party.phoneTel}`} className="font-medium text-lilac-500">
                    {party.phoneDisplay}
                  </a>
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-ink-600">
                  <Instagram className="h-3.5 w-3.5" aria-hidden />
                  {party.instagram}
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={party.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-blush-400 px-5 text-sm font-semibold text-white transition hover:bg-blush-500 active:scale-[0.98]"
              >
                <Navigation className="h-4 w-4" aria-hidden />
                Como chegar
              </a>
              <a
                href={`tel:${party.phoneTel}`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink-800 ring-1 ring-lilac-200 transition hover:bg-lilac-50 active:scale-[0.98]"
              >
                <Phone className="h-4 w-4" aria-hidden />
                Ligar
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
