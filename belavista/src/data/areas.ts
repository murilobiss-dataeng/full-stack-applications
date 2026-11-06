export type AreaItem = {
  id: string
  name: string
  m2: number
  note?: string
}

export type FloorBlock = {
  id: string
  title: string
  subtitle: string
  items: AreaItem[]
}

/** Áreas lidas das plantas CAD OSMAR ABRIL 2011 (valores A: da planta). */
export const floorsAtual: FloorBlock[] = [
  {
    id: 'terreo',
    title: 'Térreo',
    subtitle: 'Planta atual — social, serviço e fundo',
    items: [
      { id: 'hall', name: 'Hall', m2: 4.98 },
      { id: 'estar', name: 'Estar', m2: 12.1 },
      { id: 'circ', name: 'Circulação da escada', m2: 2.72 },
      { id: 'esc', name: 'Escada', m2: 2.14 },
      { id: 'dep', name: 'Depósito', m2: 1.55 },
      { id: 'is', name: 'Lavabo (I.S.)', m2: 2.16 },
      { id: 'cozinha', name: 'Jantar / Cozinha', m2: 17.93 },
      { id: 'servico', name: 'Área de serviço', m2: 4.5 },
      { id: 'churras', name: 'Churrasqueira (coberta)', m2: 7.54 },
      { id: 'garagem', name: 'Garagem', m2: 23.3 },
      { id: 'patio', name: 'Pátio gramado', m2: 51.92, note: 'Espaço vago do fundo' },
      { id: 'ceramica', name: 'Cerâmica externa', m2: 70.64, note: 'Pavimento externo marcado na planta' },
    ],
  },
  {
    id: 'superior',
    title: 'Pavimento superior',
    subtitle: 'Suíte, quartos e sacadas',
    items: [
      { id: 'suite', name: 'Suíte', m2: 10.94 },
      { id: 'is-suite', name: 'Banheiro da suíte', m2: 6.25 },
      { id: 'sac-suite', name: 'Sacada da suíte', m2: 2.97 },
      { id: 'q1', name: 'Quarto 1', m2: 9.32 },
      { id: 'sac1', name: 'Sacada quarto 1', m2: 2.24 },
      { id: 'q2', name: 'Quarto 2', m2: 9.92 },
      { id: 'sac2', name: 'Sacada quarto 2', m2: 2.23 },
      { id: 'circ-sup', name: 'Circulação', m2: 2.1 },
      { id: 'esc-sup', name: 'Escada', m2: 4.94 },
    ],
  },
  {
    id: 'sotao',
    title: 'Sótão',
    subtitle: 'Estar alto, WC e caixa d’água',
    items: [
      { id: 'estar-s', name: 'Estar', m2: 19.79 },
      { id: 'sac-s', name: 'Sacada', m2: 8.05 },
      { id: 'is-s', name: 'Banheiro (I.S.)', m2: 3.12 },
      { id: 'esc-s', name: 'Escada', m2: 3.94 },
    ],
  },
]

export const sum = (items: AreaItem[]) =>
  Math.round(items.reduce((a, b) => a + b.m2, 0) * 100) / 100

export const interiorTerreoIds = [
  'hall',
  'estar',
  'circ',
  'esc',
  'dep',
  'is',
  'cozinha',
  'servico',
  'churras',
]

export const interiorSuperiorIds = [
  'suite',
  'is-suite',
  'q1',
  'q2',
  'circ-sup',
  'esc-sup',
]

export const interiorSotaoIds = ['estar-s', 'is-s', 'esc-s']

export function pick(floorId: string, ids: string[]) {
  const floor = floorsAtual.find((f) => f.id === floorId)!
  return floor.items.filter((i) => ids.includes(i.id))
}

export const totaisAtual = {
  interiorTerreo: sum(pick('terreo', interiorTerreoIds)),
  garagem: 23.3,
  patioGramado: 51.92,
  ceramicaExterna: 70.64,
  interiorSuperior: sum(pick('superior', interiorSuperiorIds)),
  sacadasSuperior: sum(pick('superior', ['sac-suite', 'sac1', 'sac2'])),
  interiorSotao: sum(pick('sotao', interiorSotaoIds)),
  sacadaSotao: 8.05,
}

export const construidaAtual =
  Math.round(
    (totaisAtual.interiorTerreo +
      totaisAtual.garagem +
      totaisAtual.interiorSuperior +
      totaisAtual.sacadasSuperior +
      totaisAtual.interiorSotao +
      totaisAtual.sacadaSotao) *
      100,
  ) / 100

/** Proposta: absorver churrasqueira na cozinha + gourmet no pátio. */
export const proposta = {
  cozinhaAtual: 17.93,
  churrasqueiraAtual: 7.54,
  cozinhaAmpliada: 25.47,
  gourmetNovo: 28.0,
  gourmetDims: '7,00 × 4,00 m',
  patioAtual: 51.92,
  patioRestante: 23.92,
  ganhoCozinha: 7.54,
  ganhoGourmet: 28.0,
  ganhoTotalCobertura: 28.0, // churrasqueira já era coberta; ganho líquido = gourmet novo
}

export const floorsPropostaTerreo: AreaItem[] = [
  { id: 'hall', name: 'Hall', m2: 4.98 },
  { id: 'estar', name: 'Estar', m2: 12.1 },
  { id: 'circ', name: 'Circulação da escada', m2: 2.72 },
  { id: 'esc', name: 'Escada', m2: 2.14 },
  { id: 'dep', name: 'Depósito', m2: 1.55 },
  { id: 'is', name: 'Lavabo (I.S.)', m2: 2.16 },
  {
    id: 'cozinha',
    name: 'Cozinha ampliada (absorve churrasqueira)',
    m2: 25.47,
    note: '17,93 + 7,54',
  },
  { id: 'servico', name: 'Área de serviço', m2: 4.5 },
  {
    id: 'gourmet',
    name: 'Espaço gourmet coberto (novo)',
    m2: 28.0,
    note: 'No fundo do pátio gramado',
  },
  { id: 'garagem', name: 'Garagem', m2: 23.3 },
  {
    id: 'patio',
    name: 'Pátio gramado restante',
    m2: 23.92,
    note: '51,92 − 28,00',
  },
]

/** Cozinha+churrasqueira já somavam 25,47; ganho líquido = gourmet novo. */
export const construidaProposta =
  Math.round((construidaAtual + proposta.gourmetNovo) * 100) / 100
