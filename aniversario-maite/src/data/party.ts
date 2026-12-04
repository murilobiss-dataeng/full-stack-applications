export const party = {
  honoree: 'Maitê',
  eventTitle: 'Aniversário de 1 aninho da Maitê',
  ageLabel: '1 aninho',
  inviteLead: 'Você está convidado!',
  inviteLine: 'Vamos comemorar um dia muito especial!',
  celebrationLine: 'Meu primeiro aniversário!',
  dateLabel: '27 de março de 2027',
  weekdayLabel: 'sábado',
  timeLabel: 'Das 18h às 22h',
  /** Contagem regressiva — 27/03/2027 18:00 America/Sao_Paulo (UTC-3) */
  eventStartIso: '2027-03-27T18:00:00-03:00',
  venue: 'Buffet Star Happy — Unidade Bacacheri',
  venueShort: 'Buffet Star Happy Bacacheri',
  address: 'R. Nicarágua, 1094 - Bacacheri, Curitiba - PR, 82510-170',
  addressLines: ['R. Nicarágua, 1094 — Bacacheri', 'Curitiba - PR · CEP 82510-170'],
  phoneDisplay: '(41) 3501-4112',
  phoneTel: '+554135014112',
  whatsappVenue: '554135014112',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Buffet+Star+Happy+Bacacheri+Curitiba',
  mapsEmbed:
    'https://www.google.com/maps?q=Buffet+Star+Happy+Bacacheri+R.+Nicar%C3%A1gua,+1094+Curitiba&output=embed',
  officialSite: 'https://www.buffetstarhappy.com.br/',
  festaPage: 'https://www.buffetstarhappy.com.br/faca-sua-festa/',
  instagram: '@buffetstarhappy.bacacheri',
  tagline: 'Muito mais que uma festa, uma experiência inesquecível',
  durationNote: 'Festa com duração de 4 horas (+ 30 min de tolerância)',
}

export const AGE_RANGES = [
  { value: '0-3', label: 'De 0 a 3 anos' },
  { value: '4-7', label: 'De 4 a 7 anos' },
  { value: '7+', label: 'Mais de 7 anos' },
] as const

export type AgeRange = (typeof AGE_RANGES)[number]['value']

/** Atrações da apresentação comercial Bacacheri + site oficial */
export const attractions = [
  {
    id: 'baby',
    title: 'Área Baby',
    description: 'Circuito especial para os pequeninos, com segurança e carinho.',
    icon: 'Baby',
  },
  {
    id: 'brinquedao',
    title: 'Super Brinquedão',
    description: 'Estrutura de 12 metros com aventuras, tobogã em espiral e muita energia.',
    icon: 'Castle',
  },
  {
    id: 'labamba',
    title: 'Labamba',
    description: 'Atração clássica para animar a festa e tirar sorrisos.',
    icon: 'Sparkles',
  },
  {
    id: 'tombo',
    title: 'Tombo Legal',
    description: 'Brincadeiras e muita risada para toda a criançada.',
    icon: 'Smile',
  },
  {
    id: 'roda',
    title: 'Mini Roda Gigante',
    description: 'Uma volta mágica para deixar o dia ainda mais especial.',
    icon: 'FerrisWheel',
  },
  {
    id: 'mezanino',
    title: 'Mezanino com jogos',
    description: 'Pebolim, sinuca, simulador, air game e multijogos para os maiores.',
    icon: 'Gamepad2',
  },
] as const

export const extraToys = [
  'Cama elástica',
  'Piscina de bolinhas',
  'Campo de futebol',
  'Foot Kids',
  'Camarim de fantasias',
  'Área Montessoriana',
  'Desafio de Heróis',
  'Kiddy Rider',
  'Basquete eletrônico',
]

export const venueHighlights = [
  'Ambiente climatizado',
  'Estacionamento próprio para 20 carros',
  'Fraldário equipado',
  'Acessibilidade para cadeirantes',
  'Equipe de festa completa',
  'Som ambiente e TV a cabo',
  'Sistema interno de câmeras',
  'Espaço pensado para conforto dos pais e diversão das crianças',
]

export const gallery = [
  { src: '/images/venue/pdf-17.jpg', alt: 'Brinquedão do Buffet Star Happy' },
  { src: '/images/venue/pdf-07.jpg', alt: 'Decoração de festa no salão' },
  { src: '/images/venue/pdf-12.jpg', alt: 'Mesa temática no buffet' },
  { src: '/images/venue/pdf-13.jpg', alt: 'Ambiente preparado para celebração' },
  { src: '/images/venue/pdf-08.jpg', alt: 'Detalhe da decoração' },
  { src: '/images/venue/pdf-22.jpg', alt: 'Espaço de convivência' },
  { src: '/images/venue/pdf-36.jpg', alt: 'Área de brinquedos' },
  { src: '/images/venue/pdf-45.jpg', alt: 'Salão do Buffet Star Happy Bacacheri' },
  { src: '/images/venue/pdf-10.jpg', alt: 'Estrutura do buffet' },
]
