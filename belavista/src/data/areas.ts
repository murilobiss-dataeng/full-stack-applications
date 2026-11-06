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

/**
 * Áreas A: das plantas CAD OSMAR ABRIL 2011.
 * Soma das coberturas (útil das plantas) = 167,74 m².
 * Área construída de referência do imóvel = 183 m²
 * (diferença ≈ paredes / cadastro — ver reconciliation).
 */
export const AREA_CONSTRUIDA_REFERENCIA = 183

export const floorsAtual: FloorBlock[] = [
  {
    id: 'terreo',
    title: 'Térreo',
    subtitle: 'Social, serviço, churrasqueira e garagem',
    items: [
      { id: 'hall', name: 'Hall', m2: 4.98 },
      { id: 'estar', name: 'Estar', m2: 12.1 },
      { id: 'circ', name: 'Circulação da escada', m2: 2.72 },
      { id: 'esc', name: 'Escada', m2: 2.14 },
      { id: 'dep', name: 'Depósito', m2: 1.55 },
      { id: 'is', name: 'Lavabo (I.S.)', m2: 2.16 },
      { id: 'cozinha', name: 'Jantar / Cozinha', m2: 17.93 },
      { id: 'servico', name: 'Área de serviço', m2: 4.5 },
      {
        id: 'churras',
        name: 'Churrasqueira (hoje semi-aberta)',
        m2: 7.54,
        note: 'Na reforma vira cozinha fechada',
      },
      { id: 'garagem', name: 'Garagem', m2: 23.3 },
    ],
  },
  {
    id: 'superior',
    title: 'Pavimento superior',
    subtitle: 'Suíte, quartos, banheiros e sacadas',
    items: [
      { id: 'suite', name: 'Suíte', m2: 10.94 },
      { id: 'closet', name: 'Closet', m2: 4.33 },
      { id: 'is-suite', name: 'Banheiro da suíte', m2: 6.25 },
      { id: 'sac-suite', name: 'Sacada da suíte', m2: 2.97 },
      { id: 'q1', name: 'Quarto 1', m2: 9.32 },
      { id: 'sac1', name: 'Sacada quarto 1', m2: 2.24 },
      { id: 'q2', name: 'Quarto 2', m2: 9.92 },
      { id: 'sac2', name: 'Sacada quarto 2', m2: 2.23 },
      { id: 'is-social', name: 'Banheiro social', m2: 3.68 },
      { id: 'circ-sup', name: 'Circulação da escada', m2: 2.1 },
      { id: 'esc-sup', name: 'Escada', m2: 4.94 },
    ],
  },
  {
    id: 'sotao',
    title: 'Sótão',
    subtitle: 'Estar alto, WC e sacada',
    items: [
      { id: 'estar-s', name: 'Estar', m2: 19.79 },
      { id: 'sac-s', name: 'Sacada', m2: 3.05 },
      { id: 'is-s', name: 'Banheiro (I.S.)', m2: 3.12 },
      { id: 'esc-s', name: 'Escada', m2: 3.94 },
    ],
  },
]

/** Áreas externas (não entram na soma construída das plantas). */
export const areasExternas: AreaItem[] = [
  { id: 'patio', name: 'Pátio gramado (fundo)', m2: 51.92, note: 'Onde entra o gourmet novo' },
  { id: 'ceramica', name: 'Cerâmica externa (planta)', m2: 70.64, note: 'Pavimento externo' },
  { id: 'grama-frente', name: 'Grama da frente', m2: 15.99 },
]

export const sum = (items: AreaItem[]) =>
  Math.round(items.reduce((a, b) => a + b.m2, 0) * 100) / 100

/** Soma item a item das áreas cobertas A: das 3 plantas. */
export const somaPlantasCobertas = sum(floorsAtual.flatMap((f) => f.items))

export const porPavimento = {
  terreo: sum(floorsAtual.find((f) => f.id === 'terreo')!.items),
  superior: sum(floorsAtual.find((f) => f.id === 'superior')!.items),
  sotao: sum(floorsAtual.find((f) => f.id === 'sotao')!.items),
}

/**
 * Diferença entre a referência de 183 m² e a soma A: das plantas.
 * Tipicamente paredes, espessuras e arredondamento cadastral/IPTU.
 */
export const diferencaCadastro =
  Math.round((AREA_CONSTRUIDA_REFERENCIA - somaPlantasCobertas) * 100) / 100

export const construidaAtual = AREA_CONSTRUIDA_REFERENCIA

/** Proposta de reforma. */
export const proposta = {
  cozinhaAtual: 17.93,
  churrasqueiraAtual: 7.54,
  cozinhaAmpliada: 25.47,
  gourmetNovo: 28.0,
  gourmetDims: '7,00 × 4,00 m',
  patioAtual: 51.92,
  patioRestante: 23.92,
  ganhoGourmet: 28.0,
  conceito:
    'Fechar a churrasqueira atual como cozinha nova (ambiente interno), em conceito aberto com a sala de estar. Espaço gourmet novo no fundo do pátio.',
}

export const floorsPropostaTerreo: AreaItem[] = [
  { id: 'hall', name: 'Hall', m2: 4.98 },
  {
    id: 'estar',
    name: 'Estar (conceito aberto com a cozinha)',
    m2: 12.1,
  },
  { id: 'circ', name: 'Circulação da escada', m2: 2.72 },
  { id: 'esc', name: 'Escada', m2: 2.14 },
  { id: 'dep', name: 'Depósito', m2: 1.55 },
  { id: 'is', name: 'Lavabo (I.S.)', m2: 2.16 },
  {
    id: 'cozinha',
    name: 'Cozinha nova fechada (absorve churrasqueira)',
    m2: 25.47,
    note: '17,93 + 7,54 · integrada em aberto com o estar',
  },
  { id: 'servico', name: 'Área de serviço', m2: 4.5 },
  {
    id: 'gourmet',
    name: 'Espaço gourmet coberto (novo)',
    m2: 28.0,
    note: 'No fundo da casa / pátio gramado',
  },
  { id: 'garagem', name: 'Garagem', m2: 23.3 },
  {
    id: 'patio',
    name: 'Pátio gramado restante',
    m2: 23.92,
    note: '51,92 − 28,00',
  },
]

export const construidaProposta =
  Math.round((AREA_CONSTRUIDA_REFERENCIA + proposta.gourmetNovo) * 100) / 100

/** @deprecated use porPavimento / somaPlantasCobertas */
export const totaisAtual = {
  interiorTerreo: porPavimento.terreo,
  garagem: 23.3,
  patioGramado: 51.92,
  ceramicaExterna: 70.64,
  interiorSuperior: porPavimento.superior,
  sacadasSuperior: sum(
    floorsAtual
      .find((f) => f.id === 'superior')!
      .items.filter((i) => i.id.startsWith('sac')),
  ),
  interiorSotao: porPavimento.sotao,
  sacadaSotao: 3.05,
}
