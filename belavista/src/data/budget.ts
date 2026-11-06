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
    title: 'Espaço gourmet (~28 m²)',
    note: 'Pavilhão coberto no fundo do pátio gramado — estimativa média Curitiba',
    lines: [
      {
        id: 'estrutura',
        name: 'Estrutura e cobertura',
        description: 'Pilares, vigas metálicas ou concreto, telhado/pergola fechada ~28 m².',
        value: 32000,
        source: 'estimado',
      },
      {
        id: 'piso-gourmet',
        name: 'Piso e impermeabilização',
        description: 'Base, impermeabilização e porcelanato externo antiderrapante.',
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
        name: 'Fechamentos em vidro / portas',
        description: 'Portas de correr ou cortina de vidro em 1 ou 2 faces (opcional premium).',
        value: 14000,
        source: 'estimado',
      },
      {
        id: 'eletrica-hidro',
        name: 'Elétrica, hidráulica e iluminação',
        description: 'Ponto de água, esgoto, tomadas, spots e pendentes externos.',
        value: 8000,
        source: 'estimado',
      },
      {
        id: 'mobiliario',
        name: 'Mobiliário e décor',
        description: 'Mesa 8 lugares, sofá outdoor, banquetas e acessórios.',
        value: 10000,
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
        name: 'Paisagismo do pátio restante',
        description: 'Gramado ~24 m², canteiros e iluminação de jardim.',
        value: 7000,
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
