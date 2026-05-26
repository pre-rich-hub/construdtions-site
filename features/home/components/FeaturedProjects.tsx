import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function FeaturedProjectsSection() {
  const projects = [
    {
      id: 1,
      title: 'Meridian Business Tower',
      location: 'London, UK',
      category: 'Commercial',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
      featured: true,
    },
    {
      id: 2,
      title: 'Vista Residences',
      location: 'Dubai, UAE',
      category: 'Residential',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
      featured: true,
    },
    {
      id: 3,
      title: 'Harbor Bridge Expansion',
      location: 'Sydney, Australia',
      category: 'Infrastructure',
      year: '2022',
      image: 'https://media.istockphoto.com/id/2255396221/photo/suspension-bridge-over-harbor-city-skyline-view.webp?a=1&b=1&s=612x612&w=0&k=20&c=MF48xnNhjgd6wZVxE4z4xmeOH5uO9uvmAgufrp842yA=',
    },
    {
      id: 4,
      title: 'Northline Logistics Hub',
      location: 'Berlin, Germany',
      category: 'Industrial',
      year: '2022',
      image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1600&q=85',
    },
    {
      id: 5,
      title: 'Solara Hotel & Resort',
      location: 'Barcelona, Spain',
      category: 'Hospitality',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=85',
    },
    {
      id: 6,
      title: 'Greenfield Industrial Park',
      location: 'Singapore',
      category: 'Industrial',
      year: '2022',
      image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=85',
    },
  ]

  const getCardClasses = (index: number) => {
    if (index === 0) {
      return {
        colSpan: 'md:col-span-3 min-h-[420px] md:min-h-[580px]',
        padding: 'p-10',
        tagMargin: 'mb-4',
        titleSize: 'text-3xl md:text-4xl',
        hasYear: true
      }
    }
    if (index === 1) {
      return {
        colSpan: 'md:col-span-2 min-h-[360px] md:min-h-[380px]',
        padding: 'p-8',
        tagMargin: 'mb-3',
        titleSize: 'text-2xl',
        hasYear: true
      }
    }
    if (index === 2) {
      return {
        colSpan: 'md:col-span-1 min-h-[360px] md:min-h-[380px]',
        padding: 'p-6',
        tagMargin: 'mb-3',
        titleSize: 'text-xl',
        hasYear: true
      }
    }
    return {
      colSpan: 'md:col-span-1 min-h-[280px] md:min-h-[320px]',
      padding: 'p-6',
      tagMargin: 'mb-3',
      titleSize: 'text-lg',
      hasYear: false
    }
  }

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="mb-16 md:mb-24 flex justify-between items-end">
          <div>
            <h2 className="section-title mb-6">Selected Projects Across Global Markets</h2>
            <p className="section-subtitle max-w-2xl">
              Our portfolio spans continents and sectors. Each project represents our commitment to excellence, innovation, and client success.
            </p>
          </div>
          <Link
            href="/projects"
            className="hidden lg:flex items-center gap-2 text-accent font-semibold hover:gap-4 transition-all"
          >
            View All <ArrowRight size={20} />
          </Link>
        </div>

        {/* Projects Single Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const config = getCardClasses(index)
            return (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className={`group relative overflow-hidden rounded-sm shadow-sm hover:shadow-xl transition-all duration-300 ${config.colSpan}`}
              >
                {/* Image */}
                <div className="absolute inset-0 bg-muted">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                      unoptimized
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-muted text-muted-foreground text-sm font-medium">
                      Image unavailable
                    </div>
                  )}
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                {/* Content */}
                <div className={`absolute inset-0 flex flex-col justify-end ${config.padding} group-hover:translate-y-0 translate-y-2 transition-transform duration-300`}>
                  <div className={`flex items-center gap-3 ${config.tagMargin}`}>
                    <span className="inline-block bg-accent text-accent-foreground px-3 py-1 text-xs font-semibold rounded-sm uppercase tracking-wider">
                      {project.category}
                    </span>
                    {config.hasYear && (
                      <span className="text-white/70 text-xs font-medium">{project.year}</span>
                    )}
                  </div>
                  <h3 className={`${config.titleSize} font-bold text-white mb-2`}>{project.title}</h3>
                  <p className="text-white/90 text-sm font-medium">{project.location}</p>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Mobile CTA */}
        <div className="lg:hidden mt-12 flex justify-center">
          <Link
            href="/projects"
            className="btn-secondary bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  )
}
