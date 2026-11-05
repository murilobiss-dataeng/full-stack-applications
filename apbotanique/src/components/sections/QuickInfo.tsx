'use client';

export default function QuickInfo () {
  const infoItems = [
    {icon: '📏', value: '~80m²', label: 'Área Privativa', color: 'text-green-600'},
    {icon: '🏠', value: '113,84m²', label: 'Área Total', color: 'text-blue-600'},
    {icon: '🛏️', value: '2', label: 'Quartos', color: 'text-purple-600'},
    {icon: '🛁', value: '1', label: 'Suíte', color: 'text-pink-600'},
    {icon: '🚗', value: '2', label: 'Vagas', color: 'text-orange-600'},
    {icon: '🚿', value: '2', label: 'Banheiros', color: 'text-indigo-600'},
    {icon: '🍽️', value: 'Gourmet', label: 'Sacada ampla', color: 'text-red-600'},
    {icon: '📄', value: 'R$ 1.050', label: 'IPTU Anual', color: 'text-teal-600'},
    {icon: '🏢', value: '2020', label: '1º Morador', color: 'text-cyan-600'}
  ];

  return (
    <section className="py-8 sm:py-10 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-5 sm:mb-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-1 font-heading">
            Características do Imóvel
          </h2>
          <p className="text-sm text-gray-600 font-body">
            Detalhes deste apartamento no Residencial Botanique
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4">
          {infoItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-100 px-2 py-3 sm:p-4 text-center flex flex-col items-center justify-center min-h-[88px] sm:min-h-[110px]"
            >
              <div className="text-base sm:text-xl mb-1 leading-none">{item.icon}</div>
              <div className={`text-[11px] sm:text-sm font-bold leading-tight ${item.color}`}>
                {item.value}
              </div>
              <div className="text-[10px] sm:text-xs text-gray-500 font-body mt-0.5 leading-tight">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
