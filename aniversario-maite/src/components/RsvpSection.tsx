'use client'

import { motion } from 'framer-motion'
import RsvpForm from './RsvpForm'

export default function RsvpSection() {
  return (
    <section id="confirmacao" className="bg-gradient-to-b from-lilac-50/80 to-blush-50/60 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-center"
        >
          <p className="text-xs uppercase tracking-[0.22em] text-blush-400">RSVP</p>
          <h2 className="mt-3 font-display text-3xl text-ink-900 sm:text-4xl">
            Você vem comemorar com a gente?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-700 sm:text-base">
            Para organizarmos tudo com muito carinho, confirme sua presença preenchendo os dados de
            cada convidado.
          </p>
        </motion.div>
        <RsvpForm />
      </div>
    </section>
  )
}
