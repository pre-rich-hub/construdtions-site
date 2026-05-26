import Link from 'next/link'
import { ArrowLeft, MapPin, Briefcase, DollarSign, Calendar } from 'lucide-react'
import { ProjectDetail } from '../types'

interface ProjectDetailViewProps {
  project: ProjectDetail
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  return (
    <>
      {/* Back Link */}
      <section className="pt-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Link href="/projects" className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors mb-8">
            <ArrowLeft size={20} />
            Back to Projects
          </Link>
        </div>
      </section>

      {/* Hero Image */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-muted rounded-xl overflow-hidden h-96 relative flex items-center justify-center">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-muted-foreground text-sm font-medium">Image unavailable</span>
          )}
        </div>
      </section>

      {/* Project Details */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h1 className="text-5xl font-display font-bold text-primary mb-4">
                {project.title}
              </h1>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-secondary/5 rounded-lg p-4">
                  <MapPin size={20} className="text-accent mb-2" />
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-semibold text-foreground">{project.location}</p>
                </div>
                <div className="bg-secondary/5 rounded-lg p-4">
                  <Briefcase size={20} className="text-accent mb-2" />
                  <p className="text-sm text-muted-foreground">Type</p>
                  <p className="font-semibold text-foreground">{project.category}</p>
                </div>
                <div className="bg-secondary/5 rounded-lg p-4">
                  <DollarSign size={20} className="text-accent mb-2" />
                  <p className="text-sm text-muted-foreground">Value</p>
                  <p className="font-semibold text-foreground">{project.value}</p>
                </div>
                <div className="bg-secondary/5 rounded-lg p-4">
                  <Calendar size={20} className="text-accent mb-2" />
                  <p className="text-sm text-muted-foreground">Year</p>
                  <p className="font-semibold text-foreground">{project.year}</p>
                </div>
              </div>

              <div className="border-t border-border pt-8 mb-8">
                <h2 className="text-2xl font-display font-bold text-primary mb-4">Project Overview</h2>
                <p className="text-lg text-foreground/80 leading-relaxed mb-8">
                  {project.description}
                </p>

                <h3 className="text-xl font-display font-bold text-primary mb-4">Key Highlights</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {project.highlights.map((highlight: string, i: number) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="text-foreground/80">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Gallery */}
              <div className="border-t border-border pt-8">
                <h2 className="text-2xl font-display font-bold text-primary mb-6">Project Gallery</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {project.gallery.map((image: string, i: number) => {
                    const getGalleryItemStyles = (index: number) => {
                      if (index === 0) {
                        return "md:col-span-2 h-80 md:h-[400px]"
                      }
                      if (index === 1) {
                        return "md:col-span-1 h-80 md:h-[400px]"
                      }
                      return "md:col-span-3 h-64 md:h-[280px]"
                    }
                    return (
                      <div key={i} className={`overflow-hidden rounded-lg bg-muted flex items-center justify-center relative ${getGalleryItemStyles(i)}`}>
                        {image ? (
                          <img
                            src={image}
                            alt={`${project.title} - Image ${i + 1}`}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <span className="text-muted-foreground text-xs font-medium">Image unavailable</span>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-secondary/5 rounded-xl p-8 sticky top-24">
                <h3 className="text-xl font-display font-bold text-primary mb-6">Project Details</h3>
                
                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Client</p>
                    <p className="font-semibold text-foreground">{project.details.client}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Duration</p>
                    <p className="font-semibold text-foreground">{project.details.duration}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Team Size</p>
                    <p className="font-semibold text-foreground">{project.details.team}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Status</p>
                    <p className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-semibold">
                      {project.details.status}
                    </p>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors font-medium text-center block mt-8"
                >
                  Request Similar Project
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
