'use client'

import { floorsAtual, floorsPropostaTerreo, sum, totaisAtual, construidaAtual } from '@/data/areas'
import { m2 } from '@/lib/format'

export default function Areas() {
  return (
    <section id="areas" className="border-t border-white/10 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="text-xs uppercase tracking-[0.3em] text-clay-400">Levantamento</p>
        <h2 className="mt-3 font-display text-4xl text-ink-50 md:text-5xl">Áreas item a item</h2>
        <p className="mt-4 max-w-2xl text-ink-300">
          Valores A: das plantas CAD OSMAR Abril 2011. Área construída considerada (interiores +
          garagem + sacadas + sótão útil): {m2(construidaAtual)}.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: 'Interior térreo*', v: totaisAtual.interiorTerreo },
            { t: 'Interior superior*', v: totaisAtual.interiorSuperior },
            { t: 'Sótão útil*', v: totaisAtual.interiorSotao },
            { t: 'Pátio gramado', v: totaisAtual.patioGramado },
          ].map((x) => (
            <div key={x.t} className="border border-white/10 px-4 py-3">
              <p className="text-xs text-ink-400">{x.t}</p>
              <p className="font-display text-xl text-ink-50">{m2(x.v)}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-ink-500">* sem cerâmica externa / pátio</p>

        <div className="mt-12 space-y-10">
          {floorsAtual.map((floor) => (
            <div key={floor.id}>
              <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <h3 className="font-display text-2xl text-ink-50">{floor.title}</h3>
                  <p className="text-sm text-ink-400">{floor.subtitle}</p>
                </div>
                <p className="text-sm text-sage-300">Σ {m2(sum(floor.items))}</p>
              </div>
              <ul className="divide-y divide-white/5">
                {floor.items.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-wrap items-baseline justify-between gap-2 py-2.5 text-sm"
                  >
                    <span className="text-ink-200">
                      {item.name}
                      {item.note ? (
                        <span className="ml-2 text-xs text-ink-500">· {item.note}</span>
                      ) : null}
                    </span>
                    <span className="tabular-nums text-ink-50">{m2(item.m2)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 border border-sage-500/25 bg-sage-700/10 p-6 md:p-8">
          <h3 className="font-display text-2xl text-sage-300">Térreo proposto</h3>
          <p className="mt-1 text-sm text-ink-400">Após absorver a churrasqueira e criar o gourmet</p>
          <ul className="mt-6 divide-y divide-white/10">
            {floorsPropostaTerreo.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-baseline justify-between gap-2 py-2.5 text-sm"
              >
                <span className="text-ink-200">
                  {item.name}
                  {item.note ? (
                    <span className="ml-2 text-xs text-ink-500">· {item.note}</span>
                  ) : null}
                </span>
                <span className="tabular-nums text-ink-50">{m2(item.m2)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-right text-sm text-sage-300">
            Σ térreo proposto {m2(sum(floorsPropostaTerreo))}
          </p>
        </div>
      </div>
    </section>
  )
}
