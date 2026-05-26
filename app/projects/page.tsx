import { Navbar, Footer } from '@/components/layout'
import { ProjectsHero, ProjectsGrid, ProjectsStats, allProjects } from '@/features/projects'

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <ProjectsHero />
      <ProjectsGrid projects={allProjects} />
      <ProjectsStats />
      <Footer />
    </main>
  )
}
