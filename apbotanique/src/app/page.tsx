'use client'

import Hero from '@/components/sections/Hero'
import QuickInfo from '@/components/sections/QuickInfo'
import PriceHighlight from '@/components/sections/PriceHighlight'
import About from '@/components/sections/About'
import Gallery from '@/components/sections/Gallery'
import Location from '@/components/sections/Location'
import Region from '@/components/sections/Region'
import OptionalItems from '@/components/sections/OptionalItems'
import FloorPlan from '@/components/sections/FloorPlan'
import Video from '@/components/sections/Video'
import RegionDevelopment from '@/components/sections/RegionDevelopment'
import Valorization from '@/components/sections/Valorization'
import PropertyHighlights from '@/components/sections/PropertyHighlights'
import Contact from '@/components/sections/Contact'
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp'
import { useScrollTracking } from '@/hooks/useScrollTracking'

export default function Home() {
  useScrollTracking()
  return (
    <main className="min-h-screen">
      <Hero />
      <Video />
      <QuickInfo />
      <PriceHighlight />
      <About />
      <Gallery />
      <FloorPlan />
      <PropertyHighlights />
      <Location />
      <Region />
      <Valorization />
      <RegionDevelopment />
      <OptionalItems />
      <Contact />
      <FloatingWhatsApp />

      {/* Portal admin — bem no final da página */}
      <section className="py-6 bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-sm mx-auto opacity-70 hover:opacity-100 transition-opacity">
            <p className="text-xs text-gray-500 mb-2">Portal administrativo</p>
            <a
              href="/admin"
              className="inline-flex items-center gap-2 text-xs text-gray-600 underline underline-offset-2 hover:text-gray-900"
            >
              Acessar painel
            </a>
          </div>
        </div>
      </section>

      <div className="sr-only">
        <h2>Apartamento à Venda Curitiba Jardim Botânico</h2>
        <p>
          Apartamento 2 quartos suíte à venda no Jardim Botânico Curitiba. Imóvel com 2 vagas,
          área gourmet, acabamento de luxo. Preço R$ 799.000. Condomínio taxa ordinária R$ 378,99/mês.
          Próximo ao Parc Autódromo e à revitalização da Av. Maurício Fruet. Contato: Eliane Ferreira Corretora (41) 99649-5225.
        </p>
      </div>
    </main>
  )
}
