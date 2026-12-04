'use client'

import { motion } from 'framer-motion'
import { CalendarHeart, Clock3, MapPin } from 'lucide-react'
import { party } from '@/data/party'
import Countdown from './Countdown'

export default function About() {
  return (
    <section id="festa" className="px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-xs uppercase tracking-[0.22em] text-lilac-500">Sobre a festa</p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-ink-900 sm:text-4xl">
            Um dia cheio de alegria está chegando!
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-700">
            Estamos preparando uma festa muito especial para celebrar o primeiro aninho da Maitê!
            Queremos compartilhar esse momento com pessoas queridas, com muita diversão, carinho e
            memórias inesquecíveis.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mt-8 grid gap-3"
        >
          <div className="rounded-[1.75rem] bg-white/90 p-5 shadow-card ring-1 ring-blush-100">
            <div className="flex items-start gap-3">
              <CalendarHeart className="mt-0.5 h-5 w-5 text-blush-400" aria-hidden />
              <div>
                <p className="text-xs uppercase tracking-wider text-ink-600">Quando</p>
                <p className="mt-1 font-medium text-ink-900">
                  {party.dateLabel}
                  <span className="font-normal text-ink-600"> ({party.weekdayLabel})</span>
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-700">
                  <Clock3 className="h-3.5 w-3.5 text-lilac-400" aria-hidden />
                  {party.timeLabel}
                </p>
              </div>
            </div>
          </div>

          <a
            href="#local"
            className="rounded-[1.75rem] bg-gradient-to-br from-lilac-50 to-blush-50 p-5 shadow-card ring-1 ring-lilac-100 transition hover:brightness-[1.02]"
          >
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 text-lilac-500" aria-hidden />
              <div>
                <p className="text-xs uppercase tracking-wider text-ink-600">Onde</p>
                <p className="mt-1 font-medium text-ink-900">{party.venue}</p>
                {party.addressLines.map((line) => (
                  <p key={line} className="text-sm text-ink-600">
                    {line}
                  </p>
                ))}
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-blush-400">
                  Ver mapa e rotas →
                </p>
              </div>
            </div>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mt-8"
        >
          <p className="mb-3 text-center text-xs uppercase tracking-[0.2em] text-gold-600">
            Contagem para o grande dia
          </p>
          <Countdown />
        </motion.div>
      </div>
    </section>
  )
}
