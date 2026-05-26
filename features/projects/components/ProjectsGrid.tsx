'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Project } from '../types'

interface ProjectsGridProps {
  projects: Project[]
}

export function ProjectsGrid({ projects }: ProjectsGridProps) {
  const [activeCategory, setActiveCategory] = useState('All')
  const categories = ['All', 'Commercial', 'Infrastructure', 'Residential', 'Industrial']

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((project) => project.category === activeCategory)

  const getProjectCardStyles = (index: number) => {
    // Dynamic repeating pattern for columns and heights
    const pattern = index % 3
    if (pattern === 0) {
      return {
        container: 'md:col-span-2 col-span-1',
        imageWrapper: 'h-80 md:h-[420px]',
        titleSize: 'text-xl md:text-2xl',
      }
    }
    if (pattern === 1) {
      return {
        container: 'md:col-span-1 col-span-1',
        imageWrapper: 'h-72 md:h-[340px]',
        titleSize: 'text-lg md:text-xl',
      }
    }
    return {
      container: 'md:col-span-1 col-span-1',
      imageWrapper: 'h-64 md:h-[280px]',
      titleSize: 'text-base md:text-lg',
    }
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full transition-colors font-medium cursor-pointer ${
                category === activeCategory
                  ? 'bg-primary text-primary-foreground'
                  : 'border-2 border-primary text-primary hover:bg-primary/5'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Bento Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => {
            const style = getProjectCardStyles(index)
            return (
              <Link href={`/projects/${project.id}`} key={project.id} className={style.container}>
                <div className="group cursor-pointer">
                  <div className={`relative overflow-hidden rounded-xl mb-4 bg-secondary ${style.imageWrapper}`}>
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-muted text-muted-foreground text-sm">
                        Image unavailable
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className={`${style.titleSize} font-display font-bold text-primary group-hover:text-accent transition-colors`}>
                        {project.title}
                      </h3>
                    </div>
                    <p className="text-muted-foreground text-sm">{project.location}</p>
                    <div className="flex justify-between items-center pt-2">
                      <div className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium">
                        {project.category}
                      </div>
                      <span className="text-accent font-bold text-sm">{project.value}</span>
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
