'use client'

import {
  budgetGroups,
  brl,
  contingencia,
  gourmetTotal,
  groupTotal,
  totalComContingencia,
  totalEstimado,
  totalGeral,
  totalPlanilhado,
} from '@/data/budget'

export default function Budget() {
  return (
    <section id="orcamento" className="border-t border-white/10 bg-ink-950 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="text-xs uppercase tracking-[0.3em] text-clay-400">Orçamento</p>
        <h2 className="mt-3 font-display text-4xl text-ink-50 md:text-5xl">Custos estimados</h2>
        <p className="mt-4 max-w-2xl text-ink-300">
          Mistura do que você já planilhou com faixas estimadas de mercado (Curitiba/região). Não é
          orçamento fechado de empreiteiro — use como base para pedir cotações.
        </p>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Já planilhado', value: totalPlanilhado },
            { label: 'Estimativas novas', value: totalEstimado },
            { label: 'Só o gourmet', value: gourmetTotal },
            { label: 'Total + 10% contingência', value: totalComContingencia },
          ].map((c) => (
            <div key={c.label} className="border border-white/10 bg-ink-900/40 px-4 py-4">
              <p className="text-xs uppercase tracking-wider text-ink-400">{c.label}</p>
              <p className="mt-1 font-display text-2xl text-ink-50">{brl(c.value)}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 space-y-12">
          {budgetGroups.map((group) => {
            const sub = groupTotal(group)
            return (
              <div key={group.id} id={group.id === 'gourmet' ? 'gourmet-custo' : undefined}>
                <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-3">
                  <div>
                    <h3 className="font-display text-2xl text-ink-50">{group.title}</h3>
                    {group.note ? <p className="text-sm text-ink-400">{group.note}</p> : null}
                  </div>
                  <p className="text-sm font-medium text-sage-300">Parcial {brl(sub)}</p>
                </div>
                <ul className="space-y-4">
                  {group.lines.map((line) => (
                    <li
                      key={line.id}
                      className="grid gap-2 border-b border-white/5 pb-4 md:grid-cols-[1fr_auto] md:gap-6"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-ink-100">{line.name}</p>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                              line.source === 'planilhado'
                                ? 'bg-sage-600/30 text-sage-300'
                                : 'bg-clay-600/25 text-clay-400'
                            }`}
                          >
                            {line.source === 'planilhado' ? 'planilhado' : 'estimado'}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-ink-400">{line.description}</p>
                      </div>
                      <p className="tabular-nums text-lg text-ink-50 md:text-right">{brl(line.value)}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        <div className="mt-12 border border-white/15 bg-ink-900/70 p-6 md:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="text-ink-300">Soma dos grupos</p>
            <p className="font-display text-2xl text-ink-50">{brl(totalGeral)}</p>
          </div>
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3 border-t border-white/10 pt-3">
            <p className="text-ink-400">Contingência sugerida (10%)</p>
            <p className="tabular-nums text-ink-200">{brl(contingencia)}</p>
          </div>
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3 border-t border-sage-500/30 pt-4">
            <p className="text-sage-300">Total estimado com reserva</p>
            <p className="font-display text-3xl text-sage-300">{brl(totalComContingencia)}</p>
          </div>
          <p className="mt-4 text-xs text-ink-500">
            Gourmet sozinho: {brl(gourmetTotal)}. Faixa típica para ~28 m² coberto premium: R$
            80–110 mil, conforme fechamento em vidro e acabamento da churrasqueira.
          </p>
        </div>
      </div>
    </section>
  )
}
