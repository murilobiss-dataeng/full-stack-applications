'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="topo" className="relative min-h-[100svh] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: "url('/images/hero-fachada.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/55 via-ink-950/45 to-ink-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(10,12,10,0.55)_100%)]" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-24">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-4 text-xs uppercase tracking-[0.35em] text-sage-300"
        >
          Projeto de reforma · 3 pavimentos
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.08 }}
          className="font-display text-[clamp(3.2rem,12vw,7.5rem)] leading-[0.9] tracking-tight text-ink-50"
        >
          Belavista
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 max-w-xl text-base text-ink-200 md:text-lg"
        >
          Ampliar a cozinha onde hoje fica a churrasqueira e montar um espaço gourmet no pátio
          gramado do fundo — com o levantamento de área item a item das plantas originais.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.8 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <a
            href="#proposta"
            className="rounded-full bg-sage-500 px-6 py-3 text-sm font-medium text-ink-950 hover:bg-sage-400 transition-colors"
          >
            Ver proposta
          </a>
          <a
            href="#areas"
            className="rounded-full border border-white/25 px-6 py-3 text-sm text-ink-100 hover:bg-white/5 transition-colors"
          >
            Áreas m²
          </a>
        </motion.div>
      </div>
    </section>
  )
}
