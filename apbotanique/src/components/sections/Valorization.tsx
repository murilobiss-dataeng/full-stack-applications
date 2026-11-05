'use client';

const CBN_URL =
  'https://cbncuritiba.com.br/materias/governo-do-parana-anuncia-pacote-de-investimentos-em-avenida-que-conecta-curitiba-a-pinhais/';

const PARC_URL = 'https://www.parcautodromo.com.br/';

export default function Valorization () {
  return (
    <section id="valorizacao" className="py-12 sm:py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-green-700 mb-2">
            Valorização da região
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 font-heading mb-2">
            O que está acontecendo no entorno
          </h2>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
            Investimentos públicos e privados próximos ao Residencial Botanique que reforçam o potencial de valorização do imóvel.
          </p>
        </div>

        {/* Bloco 1 — Obra Maurício Fruet / CBN */}
        <article className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6 sm:mb-8">
          <a href={CBN_URL} target="_blank" rel="noopener noreferrer" className="block">
            <img
              src="/images/valorizacao/mauricio-fruet-obras.png"
              alt="Projeto de revitalização da Av. Prefeito Maurício Fruet — Governo do Paraná"
              className="w-full h-48 sm:h-64 md:h-80 object-cover"
            />
          </a>
          <div className="p-5 sm:p-7">
            <p className="text-xs text-gray-500 mb-2">CBN Curitiba · 02/06/2026</p>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 font-heading leading-snug">
              Governo do Paraná anuncia pacote de investimentos na avenida que conecta Curitiba a Pinhais
            </h3>
            <p className="text-sm sm:text-base text-gray-600 mb-4 leading-relaxed">
              Revitalização das avenidas <strong>Prefeito Maurício Fruet</strong> (Curitiba) e Ayrton Senna (Pinhais),
              com investimento estimado de <strong>R$ 160 milhões</strong>, modernização de 9,45 km de vias,
              novo viaduto e canaleta exclusiva para ônibus — obra na porta do Residencial Botanique.
            </p>
            <ul className="text-sm text-gray-700 space-y-1.5 mb-5">
              <li>• Novo viaduto conectando Maurício Fruet à Av. Iraí</li>
              <li>• Extensão do expresso biarticulado até o Terminal Metropolitano de Pinhais</li>
              <li>• Requalificação de pavimento, iluminação e paisagismo</li>
              <li>• Prazo estimado de execução: 26 meses após contratação</li>
            </ul>
            <a
              href={CBN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-5 py-3 rounded-xl transition-colors"
            >
              Ler matéria completa na CBN Curitiba
            </a>
          </div>
        </article>

        {/* Bloco 2 — Parc Autódromo */}
        <article className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <a href={PARC_URL} target="_blank" rel="noopener noreferrer" className="block">
            <img
              src="/images/valorizacao/parc-autodromo.jpg"
              alt="Parc Autódromo — masterplan do empreendimento"
              className="w-full h-48 sm:h-64 md:h-80 object-cover object-center bg-gray-100"
            />
          </a>
          <div className="p-5 sm:p-7">
            <p className="text-xs text-gray-500 mb-2">Empreendimento · ~1,8 km</p>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 font-heading leading-snug">
              Parc Autódromo
            </h3>
            <p className="text-sm sm:text-base text-gray-600 mb-5 leading-relaxed">
              Grande projeto urbano ao lado da região do Jardim Botânico / Cajuru, com parque, lazer e
              infraestrutura de alto padrão — um dos principais vetores de valorização do entorno do Botanique.
            </p>
            <a
              href={PARC_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full sm:w-auto bg-gray-900 hover:bg-black text-white text-sm font-semibold px-5 py-3 rounded-xl transition-colors"
            >
              Conhecer o Parc Autódromo
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
