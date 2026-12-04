import Hero from '@/components/Hero'
import RsvpSection from '@/components/RsvpSection'
import MaiteMoments from '@/components/MaiteMoments'
import About from '@/components/About'
import Attractions from '@/components/Attractions'
import Location from '@/components/Location'
import FloatingActions from '@/components/FloatingActions'

export default function Home() {
  return (
    <main className="min-h-screen bg-party">
      <Hero />
      <RsvpSection />
      <MaiteMoments />
      <About />
      <Attractions />
      <Location />
      <FloatingActions />
    </main>
  )
}
