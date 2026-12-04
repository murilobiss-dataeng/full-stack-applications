'use client'

import { motion } from 'framer-motion'
import { party } from '@/data/party'

export default function MaiteMoments() {
  return (
    <section id="momentos" className="relative overflow-hidden px-5 py-16 sm:px-8 sm:py-20">
      <div className="pointer-events-none absolute -left-20 top-10 h-56 w-56 rounded-full bg-blush-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-10 h-48 w-48 rounded-full bg-lilac-200/40 blur-3xl" />

      <div className="relative mx-auto max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          className="text-center"
        >
          <p className="text-xs uppercase tracking-[0.22em] text-blush-400">Nossa princesa</p>
          <h2 className="mt-3 font-display text-3xl text-ink-900 sm:text-4xl">
            Um aninho de <span className="font-script text-[2.6rem] text-blush-500 sm:text-[3.2rem]">{party.honoree}</span>
          </h2>
          <p className="mx-auto mt-3 max-w-md font-display text-base italic leading-relaxed text-ink-700">
            Doze meses de descobertas, sorrisos e amor — reunidos em um filmezinho especial.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="mx-auto mt-8 max-w-sm overflow-hidden rounded-[1.75rem] bg-ink-900 shadow-soft ring-1 ring-blush-100"
        >
          <video
            className="aspect-[9/16] h-auto w-full object-cover"
            controls
            playsInline
            preload="metadata"
            poster="/images/hero/maite-hero.jpg"
            aria-label={`Vídeo com momentos da ${party.honoree}`}
          >
            <source src="/videos/maite-moments.mp4" type="video/mp4" />
            Seu navegador não reproduz este vídeo.
          </video>
        </motion.div>
      </div>
    </section>
  )
}
