import { Navbar, Footer } from '@/components/layout'
import { ProjectDetailView, getProjectById } from '@/features/projects'

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params
  const project = getProjectById(id)

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <ProjectDetailView project={project} />
      <Footer />
    </main>
  )
}
