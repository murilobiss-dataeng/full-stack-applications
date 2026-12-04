'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, CalendarDays } from 'lucide-react'
import { party } from '@/data/party'
import Sparkles from './Sparkles'

export default function Hero() {
  return (
    <section id="topo" className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero/maite-hero.jpg"
          alt={`Retrato da ${party.honoree}`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_28%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-blush-50/35 to-[#fff7fa]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_15%,rgba(255,247,250,0.45)_78%)]" />
      </div>

      <Sparkles />

      <div className="relative mx-auto flex min-h-[100svh] max-w-lg flex-col justify-end px-5 pb-12 pt-16 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-lilac-500">
            {party.inviteLead}
          </p>

          <div className="mx-auto mt-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 shadow-glow animate-floaty">
            <span className="font-display text-3xl font-semibold text-white">1</span>
          </div>

          <p className="mt-5 font-display text-[clamp(1.15rem,4.6vw,1.55rem)] italic leading-snug tracking-wide text-ink-700">
            {party.inviteLine}
          </p>

          <h1 className="mt-2 font-script text-[clamp(4.4rem,22vw,7rem)] leading-[0.95] text-ink-900 drop-shadow-[0_2px_18px_rgba(255,247,250,0.65)]">
            {party.honoree}
          </h1>

          <p className="mt-1 font-display text-xl italic text-blush-500 sm:text-2xl">
            {party.celebrationLine}
          </p>

          <div className="mx-auto mt-7 max-w-sm space-y-2.5">
            <div className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white/80 px-4 py-3 text-sm text-ink-800 shadow-soft backdrop-blur-md ring-1 ring-gold-300/40">
              <CalendarDays className="h-4 w-4 shrink-0 text-blush-400" aria-hidden />
              <span>
                {party.dateLabel} · {party.weekdayLabel}
                <span className="block text-xs text-ink-600 sm:inline sm:before:content-['_|_']">
                  {party.timeLabel}
                </span>
              </span>
            </div>

            <a
              href="#local"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white/70 px-4 py-3 text-sm text-ink-800 shadow-card backdrop-blur-md ring-1 ring-lilac-100 transition hover:bg-white"
            >
              <MapPin className="h-4 w-4 shrink-0 text-lilac-500" aria-hidden />
              <span className="text-left leading-snug">
                <span className="font-medium">{party.venueShort}</span>
                <span className="block text-xs text-ink-600">Bacacheri · Curitiba</span>
              </span>
            </a>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href="#confirmacao"
              className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-gradient-to-r from-blush-400 to-lilac-400 px-8 text-sm font-semibold uppercase tracking-[0.14em] text-white shadow-soft transition hover:brightness-105 active:scale-[0.98]"
            >
              Confirmar presença
            </a>
            <a
              href="#momentos"
              className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-white/85 px-8 text-sm font-semibold text-ink-800 ring-1 ring-blush-100 transition hover:bg-white"
            >
              Ver momentos
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
