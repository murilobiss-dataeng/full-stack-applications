'use client'

import {
  AREA_CONSTRUIDA_REFERENCIA,
  areasExternas,
  diferencaCadastro,
  floorsAtual,
  floorsPropostaTerreo,
  porPavimento,
  somaPlantasCobertas,
  sum,
} from '@/data/areas'
import { m2 } from '@/lib/format'

export default function Areas() {
  return (
    <section id="areas" className="border-t border-white/10 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="text-xs uppercase tracking-[0.3em] text-clay-400">Levantamento</p>
        <h2 className="mt-3 font-display text-4xl text-ink-50 md:text-5xl">
          Área construída — item a item
        </h2>
        <p className="mt-4 max-w-2xl text-ink-300">
          Valores A: das plantas OSMAR Abril 2011. A referência do imóvel é{' '}
          <strong className="text-ink-50">{m2(AREA_CONSTRUIDA_REFERENCIA)}</strong> de área
          construída.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: 'Térreo (planta)', v: porPavimento.terreo },
            { t: 'Superior (planta)', v: porPavimento.superior },
            { t: 'Sótão (planta)', v: porPavimento.sotao },
            { t: 'Σ coberta (plantas)', v: somaPlantasCobertas },
          ].map((x) => (
            <div key={x.t} className="border border-white/10 px-4 py-3">
              <p className="text-xs text-ink-400">{x.t}</p>
              <p className="font-display text-xl text-ink-50">{m2(x.v)}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 border border-sage-500/30 bg-sage-700/10 p-5 md:p-6">
          <h3 className="font-display text-xl text-sage-300">Como chega nos 183 m²</h3>
          <ul className="mt-4 space-y-2 text-sm text-ink-200">
            <li className="flex justify-between gap-4">
              <span>Soma item a item (A: cobertas nas 3 plantas)</span>
              <span className="tabular-nums text-ink-50">{m2(somaPlantasCobertas)}</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>Paredes / espessuras / arredondamento cadastral</span>
              <span className="tabular-nums text-ink-50">+ {m2(diferencaCadastro)}</span>
            </li>
            <li className="flex justify-between gap-4 border-t border-white/10 pt-2 font-medium text-sage-300">
              <span>Área construída de referência</span>
              <span className="tabular-nums">{m2(AREA_CONSTRUIDA_REFERENCIA)}</span>
            </li>
          </ul>
          <p className="mt-3 text-xs text-ink-500">
            A diferença de {m2(diferencaCadastro)} é o que normalmente separa a soma dos compartimentos
            da planta (área útil/coberta rotulada) da área construída do cadastro/anúncio.
          </p>
        </div>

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

        <div className="mt-10">
          <h3 className="font-display text-xl text-ink-50">Externas (não somam nos 183)</h3>
          <ul className="mt-4 divide-y divide-white/5">
            {areasExternas.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-baseline justify-between gap-2 py-2.5 text-sm"
              >
                <span className="text-ink-300">
                  {item.name}
                  {item.note ? (
                    <span className="ml-2 text-xs text-ink-500">· {item.note}</span>
                  ) : null}
                </span>
                <span className="tabular-nums text-ink-400">{m2(item.m2)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 border border-sage-500/25 bg-sage-700/10 p-6 md:p-8">
          <h3 className="font-display text-2xl text-sage-300">Térreo proposto</h3>
          <p className="mt-1 text-sm text-ink-400">
            Churrasqueira fechada como cozinha · conceito aberto com o estar · gourmet no fundo
          </p>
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
