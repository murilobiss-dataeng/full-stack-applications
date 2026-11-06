import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Proposal from '@/components/Proposal'
import Areas from '@/components/Areas'
import Budget from '@/components/Budget'
import FloorPlans from '@/components/FloorPlans'
import Gallery from '@/components/Gallery'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-ink-950 text-ink-50">
      <Nav />
      <Hero />
      <Proposal />
      <Areas />
      <Budget />
      <FloorPlans />
      <Gallery />
      <Footer />
    </main>
  )
}
