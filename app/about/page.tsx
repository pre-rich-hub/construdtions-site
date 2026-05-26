import { Navbar, Footer } from '@/components/layout'
import {
  AboutHero,
  CompanyHistory,
  CompanyValues,
  LeadershipTeam,
  Certifications,
  teamMembers,
  values,
} from '@/features/about'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <AboutHero />
      <CompanyHistory />
      <CompanyValues values={values} />
      <LeadershipTeam members={teamMembers} />
      <Certifications />
      <Footer />
    </main>
  )
}
