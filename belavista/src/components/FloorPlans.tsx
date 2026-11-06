'use client'

import { useState } from 'react'

const plans = [
  { id: 'terreo', label: 'Térreo', src: '/plantas/terreo.png' },
  { id: 'superior', label: 'Superior', src: '/plantas/superior.png' },
  { id: 'sotao', label: 'Sótão', src: '/plantas/sotao.png' },
]

export default function FloorPlans() {
  const [active, setActive] = useState<(typeof plans)[number]>(plans[0]!)

  return (
    <section id="plantas" className="border-t border-white/10 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="text-xs uppercase tracking-[0.3em] text-ink-400">Documentação</p>
        <h2 className="mt-3 font-display text-4xl text-ink-50">Plantas originais</h2>
        <p className="mt-3 text-ink-300">OSMAR Abril 2011 — lote ~10 m de frente.</p>

        <div className="mt-8 flex flex-wrap gap-2">
          {plans.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(p)}
              className={`rounded-full px-4 py-2 text-sm transition-colors ${
                active.id === p.id
                  ? 'bg-sage-500 text-ink-950'
                  : 'border border-white/15 text-ink-300 hover:bg-white/5'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="mt-6 overflow-hidden border border-white/10 bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={active.src} alt={`Planta ${active.label}`} className="mx-auto max-h-[80vh] w-auto" />
        </div>
        <p className="mt-3 text-xs text-ink-500">
          PDFs também em <code className="text-ink-400">/plantas/{'{terreo,superior,sotao}'}.pdf</code>
        </p>
      </div>
    </section>
  )
}
