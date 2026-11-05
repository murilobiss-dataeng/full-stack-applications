'use client';

export default function About () {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 font-heading">
              Composição do Condomínio
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Arrecadação de <strong>setembro/2026</strong> — transparência total dos valores
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-4 sm:gap-6">
            <div className="space-y-4 sm:space-y-6">
              <div className="bg-gradient-to-br from-green-500 to-green-600 p-5 sm:p-6 rounded-2xl text-white">
                <h3 className="text-lg sm:text-xl font-bold mb-4">Valores Fixos</h3>
                <div className="space-y-3 text-sm sm:text-base">
                  <div className="flex justify-between items-start gap-3">
                    <span>Taxa Ordinária</span>
                    <span className="font-bold whitespace-nowrap">R$ 378,99</span>
                  </div>
                  <div className="flex justify-between items-start gap-3">
                    <span>Fundo de Obras</span>
                    <span className="font-bold whitespace-nowrap">R$ 99,76</span>
                  </div>
                  <div className="flex justify-between items-start gap-3">
                    <span>Fundo de Reserva</span>
                    <span className="font-bold whitespace-nowrap">R$ 37,90</span>
                  </div>
                  <div className="border-t border-white/30 pt-3 mt-3">
                    <div className="flex justify-between items-center text-base sm:text-lg font-bold">
                      <span>Total Fixo</span>
                      <span>R$ 516,65</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-5 sm:p-6 rounded-2xl border border-blue-200">
                <h3 className="text-lg sm:text-xl font-bold text-blue-900 mb-4">Consumo — Setembro/2026</h3>
                <div className="space-y-3 text-sm sm:text-base">
                  <div className="flex justify-between items-start gap-3">
                    <span className="text-blue-700">Água e Esgoto<br /><span className="text-xs text-blue-500">1364 / 1381 (17 m³)</span></span>
                    <span className="font-bold text-blue-900 whitespace-nowrap">R$ 132,80</span>
                  </div>
                  <div className="flex justify-between items-start gap-3">
                    <span className="text-blue-700">Consumo de Gás<br /><span className="text-xs text-blue-500">623 / 629 (6 m³)</span></span>
                    <span className="font-bold text-blue-900 whitespace-nowrap">R$ 96,00</span>
                  </div>
                  <div className="border-t border-blue-300 pt-3 mt-3">
                    <div className="flex justify-between items-center font-bold text-blue-900">
                      <span>Total Variável</span>
                      <span>R$ 228,80</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <div className="bg-yellow-50 p-5 sm:p-6 rounded-2xl border border-yellow-200 text-center">
                <h3 className="text-xl sm:text-2xl font-bold text-yellow-800 mb-2">Taxa Ordinária</h3>
                <p className="text-3xl sm:text-4xl font-bold text-yellow-900 mb-2">R$ 378,99</p>
                <p className="text-sm text-yellow-700">
                  Valor base do condomínio mensal
                </p>
              </div>

              <div className="bg-green-50 p-5 sm:p-6 rounded-2xl border border-green-200 text-center">
                <h3 className="text-xl sm:text-2xl font-bold text-green-800 mb-2">+ de R$ 80.000</h3>
                <p className="text-sm text-green-700">
                  Em caixa para obras de melhoria, pintura e manutenção
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-5 sm:p-6 rounded-2xl text-white text-center">
                <h3 className="text-lg sm:text-xl font-bold mb-2">Total Geral Mensal</h3>
                <div className="text-3xl sm:text-4xl font-bold mb-2">R$ 745,45</div>
                <p className="text-gray-300 text-xs sm:text-sm">
                  Fixo + variável (referência set/2026)
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 bg-gradient-to-r from-green-500 to-green-600 p-5 sm:p-8 rounded-2xl text-white text-center">
            <h3 className="text-xl sm:text-2xl font-bold mb-3">Condomínio com caixa saudável</h3>
            <p className="text-sm sm:text-base mb-4 opacity-95">
              Taxa ordinária de <strong>R$ 378,99</strong> e mais de <strong>R$ 80.000</strong> em caixa
              para melhorias — boa gestão e previsibilidade de custos.
            </p>
            <div className="flex flex-wrap justify-center gap-2 text-xs sm:text-sm">
              <span className="bg-white/20 px-3 py-1 rounded-full">Gestão transparente</span>
              <span className="bg-white/20 px-3 py-1 rounded-full">Localização premium</span>
              <span className="bg-white/20 px-3 py-1 rounded-full">Infraestrutura completa</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
