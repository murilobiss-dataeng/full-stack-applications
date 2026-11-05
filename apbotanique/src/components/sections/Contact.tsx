'use client';

interface ContactProps {
  onWhatsAppClick?: () => void;
  onPhoneClick?: () => void;
}

const WA_URL =
  'https://wa.me/5541996495225?text=' +
  encodeURIComponent(
    'Olá! Tenho interesse no apartamento do Residencial Botanique, no Jardim Botânico. Gostaria de saber mais informações.'
  );

export default function Contact ({onWhatsAppClick, onPhoneClick}: ContactProps) {
  return (
    <section id="contato" className="py-12 sm:py-16 bg-gradient-to-br from-green-600 to-green-800 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 font-heading text-white">
            Reserve agora
          </h2>

          <div className="bg-white/10 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-white/20 mb-6 sm:mb-8">
            <h3 className="text-xl sm:text-2xl font-bold mb-2 font-heading text-white">
              Eliane Ferreira Corretora
            </h3>
            <p className="text-sm sm:text-base mb-4 text-green-100">
              Atendimento direto para visitas e informações
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <div className="bg-white/20 px-4 py-2 rounded-lg">
                <span className="text-sm font-semibold text-green-100">(41) 99649-5225</span>
              </div>
              <a
                href="https://www.instagram.com/elianeferreira.corretora/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/20 px-4 py-2 rounded-lg hover:bg-white/30 transition-colors"
              >
                <span className="text-sm font-semibold text-green-100">@elianeferreira.corretora</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (typeof window !== 'undefined' && window.trackWhatsAppClick) {
                  window.trackWhatsAppClick();
                }
                onWhatsAppClick?.();
              }}
              className="bg-green-500 text-white px-6 py-3.5 rounded-xl text-base font-semibold hover:bg-green-400 transition-colors flex items-center justify-center gap-2"
            >
              WhatsApp
            </a>
            <a
              href="tel:+5541996495225"
              onClick={() => {
                if (typeof window !== 'undefined' && window.trackPhoneCall) {
                  window.trackPhoneCall();
                }
                onPhoneClick?.();
              }}
              className="bg-white text-green-700 px-6 py-3.5 rounded-xl text-base font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
            >
              Ligar
            </a>
          </div>

          <div className="mt-6 sm:mt-8 text-green-100 text-sm sm:text-base space-y-2">
            <p>Agende sua visita e conheça o apartamento pessoalmente.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <span>Jardim Botânico, Curitiba</span>
              <span>R$ 799.000</span>
              <span>~80 m² · 2 quartos</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
