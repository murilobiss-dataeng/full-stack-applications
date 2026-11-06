'use client'

import { motion } from 'framer-motion'
import ProposalDiagram from './ProposalDiagram'
import { proposta, construidaAtual, construidaProposta, somaPlantasCobertas } from '@/data/areas'
import { m2 } from '@/lib/format'

const renders = [
  {
    src: '/images/proposta-fachada.jpg',
    alt: 'Fachada com pintura moderna grafite',
    label: 'Fachada renovada',
  },
  {
    src: '/images/proposta-cozinha-ampliada.jpg',
    alt: 'Cozinha ampliada no lugar da churrasqueira',
    label: 'Cozinha ampliada',
  },
  {
    src: '/images/proposta-fundo-gourmet.jpg',
    alt: 'Fundo com piscina, deck e gourmet em vidro',
    label: 'Fundo · piscina + gourmet',
  },
  {
    src: '/images/proposta-gourmet-detalhe.jpg',
    alt: 'Interior do gourmet com vidro e churrasqueira',
    label: 'Gourmet · vidro e churrasqueira',
  },
  {
    src: '/images/ref-gourmet-estilo.jpg',
    alt: 'Referência de estilo desejado',
    label: 'Referência de estilo',
  },
]

export default function Proposal() {
  return (
    <section id="proposta" className="relative border-t border-white/10 bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-sage-400">Proposta</p>
          <h2 className="mt-3 font-display text-4xl text-ink-50 md:text-5xl text-balance">
            Cozinha fechada + gourmet no fundo
          </h2>
          <p className="mt-4 max-w-2xl text-ink-300">
            Fechar a churrasqueira atual ({m2(proposta.churrasqueiraAtual)}) como{' '}
            <strong className="text-ink-50">cozinha nova interna</strong> (
            {m2(proposta.cozinhaAtual)} → {m2(proposta.cozinhaAmpliada)}), em{' '}
            <strong className="text-ink-50">conceito aberto com a sala de estar</strong>. O espaço
            gourmet novo ({m2(proposta.gourmetNovo)}, {proposta.gourmetDims}) fica no{' '}
            <strong className="text-ink-50">fundo da casa</strong>, no pátio gramado — não colado na
            cozinha.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { label: 'Construída ref. (183)', value: m2(construidaAtual) },
            { label: 'Soma A: plantas', value: m2(somaPlantasCobertas) },
            { label: 'Após + gourmet', value: m2(construidaProposta) },
          ].map((s) => (
            <div key={s.label} className="border border-white/10 bg-ink-900/50 px-5 py-4">
              <p className="text-xs uppercase tracking-wider text-ink-400">{s.label}</p>
              <p className="mt-1 font-display text-2xl text-sage-300">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <ProposalDiagram />
        </div>

        <div className="mt-14">
          <h3 className="font-display text-2xl text-ink-50">Como ficaria</h3>
          <p className="mt-2 max-w-xl text-sm text-ink-400">
            Direção visual: gourmet fechado em vidro preto, deck e piscina no fundo — no espírito da
            referência. São estudos de intenção, não projeto executivo.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {renders.map((r, i) => (
              <motion.figure
                key={r.src}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="group overflow-hidden border border-white/10 bg-ink-900"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={r.src}
                  alt={r.alt}
                  className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />
                <figcaption className="px-4 py-3 text-sm text-ink-300">{r.label}</figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
