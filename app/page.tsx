import { Navbar, Footer } from '@/components/layout'
import {
  HeroCarousel,
  TrustStats,
  ServicesShowcase,
  FeaturedProjects,
  AboutPreview,
  ProcessSection,
  SafetyQuality,
  FinalCTA,
} from '@/features/home'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroCarousel />
      <TrustStats />
      <ServicesShowcase />
      <FeaturedProjects />
      <AboutPreview />
      <ProcessSection />
      <SafetyQuality />
      <FinalCTA />
      <Footer />
    </div>
  )
}
