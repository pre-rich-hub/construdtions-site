import { Navbar, Footer } from '@/components/layout'
import { ServicesHero, ServicesGrid, WhyChooseUs, services } from '@/features/services'

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <ServicesHero />
      <ServicesGrid services={services} />
      <WhyChooseUs />
      <Footer />
    </main>
  )
}
