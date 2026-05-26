import Image from 'next/image'
import { CompanyValue } from '../types'

interface CompanyValuesProps {
  values: CompanyValue[]
}

export function CompanyValues({ values }: CompanyValuesProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column: Heading & Overlapping Image Collage */}
          <div>
            <h2 className="text-4xl font-display font-bold text-primary mb-8">Our Core Values</h2>
            
            <div className="relative w-full h-[380px] md:h-[440px] mb-8 lg:mb-0">
              {/* Main Image */}
              <div className="relative w-[75%] h-[85%] rounded-sm overflow-hidden shadow-md">
                <Image
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=600&q=85"
                  alt="Construction work in progress"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>

              {/* Overlapping Secondary Image */}
              <div className="absolute bottom-0 right-0 w-[50%] h-[45%] rounded-sm overflow-hidden border-4 border-background shadow-lg z-10">
                <Image
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=400&q=85"
                  alt="Reviewing engineering plans"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>
          </div>

          {/* Right Column: Values Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div key={index} className="bg-card rounded-sm p-6 border border-border/80 shadow-sm hover:shadow-md transition-shadow">
                  <Icon className="text-accent mb-4" size={32} />
                  <h3 className="font-display font-bold text-primary mb-2 text-lg">{value.title}</h3>
                  <p className="text-foreground/70 text-sm leading-relaxed">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
