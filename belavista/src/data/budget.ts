export type BudgetLine = {
  id: string
  name: string
  description: string
  value: number
  source: 'planilhado' | 'estimado'
}

export type BudgetGroup = {
  id: string
  title: string
  note?: string
  lines: BudgetLine[]
}

/** Valores planilhados pelo usuário + estimativas complementares (Curitiba/região, 2026). */
export const budgetGroups: BudgetGroup[] = [
  {
    id: 'ja-planilhado',
    title: 'Já planilhado',
    note: 'Valores que você já estimou',
    lines: [
      {
        id: 'pintura',
        name: 'Pintura interna e externa',
        description:
          'Repintura completa: fachada grafite/carvão moderna, internos claros com detalhes em madeira.',
        value: 15000,
        source: 'planilhado',
      },
      {
        id: 'ar',
        name: 'Ar-condicionado (infra + 5 pontos)',
        description:
          'Referência de equipamentos: sótão R$18k · sala/cozinha R$24k · suíte R$12k · quarto 1 R$9k · quarto 2 R$9k. Orçamento consolidado planilhado em R$25.000 (infra + instalação dos 5 pontos).',
        value: 25000,
        source: 'planilhado',
      },
      {
        id: 'demolicao',
        name: 'Demolição da churrasqueira + alvenaria',
        description:
          'Demolição da churrasqueira atual, alvenaria, reboco, adequações e porta de correr para integrar à cozinha.',
        value: 15000,
        source: 'planilhado',
      },
      {
        id: 'solar',
        name: 'Placa solar + infraestrutura',
        description: 'Sistema fotovoltaico com inversor, estrutura de fixação e quadro/infra.',
        value: 20000,
        source: 'planilhado',
      },
    ],
  },
  {
    id: 'cozinha-acabamento',
    title: 'Cozinha ampliada — acabamento',
    note: 'Estimativa após a obra estrutural da churrasqueira',
    lines: [
      {
        id: 'marcenaria',
        name: 'Marcenaria planejada',
        description: 'Armários sob medida ~6–8 m lineares, ilha/península, acabamento fosco premium.',
        value: 32000,
        source: 'estimado',
      },
      {
        id: 'bancada',
        name: 'Bancada e frontão',
        description: 'Quartzo ou porcelanato grande formato na bancada + splash (~4–5 m lineares).',
        value: 12000,
        source: 'estimado',
      },
      {
        id: 'piso-cozinha',
        name: 'Piso e rodapé (área ampliada)',
        description: 'Troca/emenda de porcelanato na faixa da antiga churrasqueira (~8–10 m²).',
        value: 4500,
        source: 'estimado',
      },
      {
        id: 'eletrica-cozinha',
        name: 'Elétrica e iluminação da cozinha',
        description: 'Pontos extras, pendentes, fita LED sob armário, reforço de circuito.',
        value: 5500,
        source: 'estimado',
      },
      {
        id: 'eletronicos',
        name: 'Eletros (cooktop / forno / coifa)',
        description: 'Kit intermediário-alto: cooktop indução, forno embutido e coifa.',
        value: 14000,
        source: 'estimado',
      },
    ],
  },
  {
    id: 'gourmet',
    title: 'Espaço gourmet (~28 m²) — estilo referência',
    note: 'Pavilhão no fundo com fechamento em vidro preto, churrasqueira e mesa — como a foto de referência',
    lines: [
      {
        id: 'estrutura',
        name: 'Estrutura e cobertura',
        description: 'Pavilhão coberto ~28 m², laje/telhado plano e forro com iluminação linear.',
        value: 35000,
        source: 'estimado',
      },
      {
        id: 'piso-gourmet',
        name: 'Piso interno do gourmet',
        description: 'Porcelanato grande formato contínuo com o deck externo.',
        value: 10000,
        source: 'estimado',
      },
      {
        id: 'churras-nova',
        name: 'Churrasqueira + bancada gourmet',
        description: 'Churrasqueira embutida inox, pia, gabinete e bancada em pedra.',
        value: 18000,
        source: 'estimado',
      },
      {
        id: 'fechamentos',
        name: 'Fechamento em vidro (esquadria preta)',
        description: 'Portas de correr floor-to-ceiling em alumínio preto + vidro temperado (estilo referência).',
        value: 28000,
        source: 'estimado',
      },
      {
        id: 'eletrica-hidro',
        name: 'Elétrica, hidráulica e iluminação',
        description: 'Água, esgoto, arandelas, fita LED no beiral e spots.',
        value: 9000,
        source: 'estimado',
      },
      {
        id: 'mobiliario',
        name: 'Mobiliário',
        description: 'Mesa de jantar madeira 8–10 lugares + cadeiras.',
        value: 12000,
        source: 'estimado',
      },
    ],
  },
  {
    id: 'piscina-deck',
    title: 'Piscina + deck (estilo referência)',
    note: 'Opcional no pátio entre a casa e o gourmet — faixa estimada Curitiba',
    lines: [
      {
        id: 'piscina',
        name: 'Piscina (vinil/fibra ou alvenaria compacta)',
        description: 'Piscina retangular ~6–8 m, escada, bordo e casa de máquinas básica.',
        value: 65000,
        source: 'estimado',
      },
      {
        id: 'deck',
        name: 'Deck em madeira + guarda-corpo',
        description: 'Deck claro tipo cumaru/composite ~25–35 m² + guarda-corpo de vidro.',
        value: 22000,
        source: 'estimado',
      },
      {
        id: 'iluminacao-externa',
        name: 'Iluminação e acabamento externo',
        description: 'Fita LED no perímetro do deck, espreguiçadeiras e guarda-sol.',
        value: 8000,
        source: 'estimado',
      },
    ],
  },
  {
    id: 'complementares',
    title: 'Complementares da reforma',
    note: 'Itens que costumam aparecer no caminho',
    lines: [
      {
        id: 'paisagismo',
        name: 'Paisagismo residual',
        description: 'Jardineiras, forração e árvores estreitas (tipo thuja) no fundo.',
        value: 8000,
        source: 'estimado',
      },
      {
        id: 'hidraulica',
        name: 'Adequações hidráulicas gerais',
        description: 'Ajustes após demolição, registros e reforço na cozinha/gourmet.',
        value: 5000,
        source: 'estimado',
      },
      {
        id: 'gesso',
        name: 'Gesso e sanca (áreas sociais)',
        description: 'Revisão de forro na cozinha/estar após abertura da churrasqueira.',
        value: 6000,
        source: 'estimado',
      },
      {
        id: 'limpeza',
        name: 'Entulho, limpeza e proteção',
        description: 'Caçamba, proteção de piso e limpeza final pós-obra.',
        value: 3500,
        source: 'estimado',
      },
    ],
  },
]

export function groupTotal(group: BudgetGroup) {
  return group.lines.reduce((a, l) => a + l.value, 0)
}

export function sumBySource(source: BudgetLine['source']) {
  return budgetGroups
    .flatMap((g) => g.lines)
    .filter((l) => l.source === source)
    .reduce((a, l) => a + l.value, 0)
}

export const totalPlanilhado = sumBySource('planilhado')
export const totalEstimado = sumBySource('estimado')
export const totalGeral = totalPlanilhado + totalEstimado

/** Contingência sugerida 10% sobre o total. */
export const contingencia = Math.round(totalGeral * 0.1)
export const totalComContingencia = totalGeral + contingencia

export const gourmetTotal = groupTotal(
  budgetGroups.find((g) => g.id === 'gourmet')!,
)

export function brl(n: number) {
  return n.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  })
}
