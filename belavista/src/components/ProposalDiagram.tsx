/** Esquema esquemático do térreo — atual × proposta */
export default function ProposalDiagram() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <figure className="rounded-2xl border border-white/10 bg-ink-900/60 p-4 md:p-6">
        <figcaption className="mb-4 flex items-baseline justify-between">
          <span className="font-display text-xl text-ink-50">Atual</span>
          <span className="text-xs uppercase tracking-wider text-ink-400">Térreo</span>
        </figcaption>
        <svg viewBox="0 0 320 420" className="w-full" role="img" aria-label="Planta esquemática atual">
          <rect x="8" y="8" width="304" height="404" fill="none" stroke="rgba(255,255,255,0.12)" />
          <rect x="20" y="20" width="280" height="110" fill="rgba(143,160,125,0.18)" stroke="rgba(143,160,125,0.45)" />
          <text x="160" y="70" textAnchor="middle" fill="#a8b89a" fontSize="11" fontFamily="system-ui">
            Pátio gramado 51,92
          </text>
          <text x="160" y="88" textAnchor="middle" fill="#6b776b" fontSize="9" fontFamily="system-ui">
            fundo vago
          </text>
          <rect x="20" y="140" width="100" height="70" fill="rgba(176,137,104,0.28)" stroke="#b08968" />
          <text x="70" y="168" textAnchor="middle" fill="#e8d5c0" fontSize="10" fontFamily="system-ui">
            Churras. 7,54
          </text>
          <text x="70" y="184" textAnchor="middle" fill="#c4a484" fontSize="8" fontFamily="system-ui">
            semi-aberta
          </text>
          <rect x="130" y="140" width="170" height="100" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.25)" />
          <text x="215" y="188" textAnchor="middle" fill="#eef1ec" fontSize="11" fontFamily="system-ui">
            Cozinha 17,93
          </text>
          <rect x="230" y="250" width="70" height="50" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.2)" />
          <text x="265" y="278" textAnchor="middle" fill="#9aa49a" fontSize="9" fontFamily="system-ui">
            Serv.
          </text>
          <rect x="130" y="250" width="90" height="80" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" />
          <text x="175" y="292" textAnchor="middle" fill="#eef1ec" fontSize="10" fontFamily="system-ui">
            Estar
          </text>
          <rect x="20" y="220" width="100" height="150" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.18)" />
          <text x="70" y="295" textAnchor="middle" fill="#9aa49a" fontSize="10" fontFamily="system-ui">
            Garagem
          </text>
          <text x="70" y="312" textAnchor="middle" fill="#6b776b" fontSize="9" fontFamily="system-ui">
            23,30
          </text>
          <rect x="130" y="340" width="170" height="60" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)" />
          <text x="215" y="375" textAnchor="middle" fill="#9aa49a" fontSize="10" fontFamily="system-ui">
            Hall · frente
          </text>
        </svg>
      </figure>

      <figure className="rounded-2xl border border-sage-500/30 bg-ink-900/60 p-4 md:p-6">
        <figcaption className="mb-4 flex items-baseline justify-between">
          <span className="font-display text-xl text-sage-300">Proposta</span>
          <span className="text-xs uppercase tracking-wider text-sage-400">Térreo reformado</span>
        </figcaption>
        <svg viewBox="0 0 320 420" className="w-full" role="img" aria-label="Planta esquemática proposta">
          <rect x="8" y="8" width="304" height="404" fill="none" stroke="rgba(143,160,125,0.35)" />
          {/* gourmet no FUNDO */}
          <rect x="20" y="20" width="280" height="78" fill="rgba(176,137,104,0.35)" stroke="#b08968" strokeWidth="2" />
          <text x="160" y="50" textAnchor="middle" fill="#f0e2d2" fontSize="12" fontFamily="system-ui" fontWeight="600">
            Gourmet no fundo 28,00
          </text>
          <text x="160" y="68" textAnchor="middle" fill="#c4a484" fontSize="9" fontFamily="system-ui">
            7,00 × 4,00 m · churrasqueira nova
          </text>
          <rect x="20" y="106" width="280" height="44" fill="rgba(143,160,125,0.15)" stroke="rgba(143,160,125,0.4)" />
          <text x="160" y="132" textAnchor="middle" fill="#a8b89a" fontSize="10" fontFamily="system-ui">
            Gramado restante 23,92
          </text>
          {/* cozinha FECHADA + estar aberto — um bloco contínuo */}
          <rect
            x="20"
            y="160"
            width="280"
            height="120"
            fill="rgba(143,160,125,0.22)"
            stroke="#8fa07d"
            strokeWidth="2"
          />
          <text x="160" y="188" textAnchor="middle" fill="#c8cec8" fontSize="9" fontFamily="system-ui">
            conceito aberto
          </text>
          <rect x="30" y="200" width="155" height="70" fill="rgba(143,160,125,0.4)" stroke="#8fa07d" />
          <text x="107" y="230" textAnchor="middle" fill="#eef1ec" fontSize="11" fontFamily="system-ui" fontWeight="600">
            Cozinha fechada
          </text>
          <text x="107" y="248" textAnchor="middle" fill="#dce5d4" fontSize="9" fontFamily="system-ui">
            25,47 · ex-churrasqueira
          </text>
          <rect x="195" y="200" width="95" height="70" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.3)" />
          <text x="242" y="238" textAnchor="middle" fill="#eef1ec" fontSize="11" fontFamily="system-ui">
            Estar
          </text>
          <rect x="230" y="290" width="70" height="40" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.2)" />
          <text x="265" y="314" textAnchor="middle" fill="#9aa49a" fontSize="9" fontFamily="system-ui">
            Serv.
          </text>
          <rect x="20" y="290" width="100" height="100" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.18)" />
          <text x="70" y="340" textAnchor="middle" fill="#9aa49a" fontSize="10" fontFamily="system-ui">
            Garagem
          </text>
          <rect x="130" y="340" width="170" height="50" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)" />
          <text x="215" y="370" textAnchor="middle" fill="#9aa49a" fontSize="10" fontFamily="system-ui">
            Hall · frente
          </text>
        </svg>
      </figure>
    </div>
  )
}
