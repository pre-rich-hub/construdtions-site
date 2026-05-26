import Image from 'next/image'
import Link from 'next/link'

export default function ServicesSection() {
  const services = [
    {
      id: 1,
      title: 'Commercial Construction',
      description: 'Office towers, retail centers, and commercial complexes designed for modern business.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
      icon: '01',
    },
    {
      id: 2,
      title: 'Residential Development',
      description: 'Premium residential projects from single-family homes to large-scale apartment complexes.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
      icon: '02',
    },
    {
      id: 3,
      title: 'Infrastructure & Civil Works',
      description: 'Roads, bridges, tunnels, and critical infrastructure projects that connect communities.',
      image: 'https://images.unsplash.com/photo-1769940446112-141321193a0b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fEluZnJhc3RydWN0dXJlJTIwJTI2JTIwQ2l2aWwlMjBXb3Jrc3xlbnwwfHwwfHx8MA%3D%3D',
      icon: '03',
    },
    {
      id: 4,
      title: 'Industrial Facilities',
      description: 'Manufacturing plants, warehouses, and specialized industrial structures built for efficiency.',
      image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1600&q=85',
      icon: '04',
    },
    {
      id: 5,
      title: 'Renovation & Modernization',
      description: 'Strategic renovations that preserve heritage while integrating modern systems and sustainability.',
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85',
      icon: '05',
    },
    {
      id: 6,
      title: 'Project Management',
      description: 'End-to-end project delivery with rigorous oversight, risk management, and stakeholder coordination.',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1600&q=85',
      icon: '06',
    },
  ]

  const getServiceCardStyles = (index: number) => {
    if (index === 0) {
      return "md:col-span-3 min-h-[420px] md:min-h-[580px]"
    }
    if (index === 1) {
      return "md:col-span-2 min-h-[360px] md:min-h-[380px]"
    }
    if (index === 2) {
      return "md:col-span-1 min-h-[360px] md:min-h-[380px]"
    }
    return "md:col-span-1 min-h-[280px] md:min-h-[320px]"
  }

  return (
    <section className="py-20 md:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <h2 className="section-title mb-6">Construction Services Built for Complex Projects</h2>
          <p className="section-subtitle max-w-2xl">
            Comprehensive construction solutions across all sectors. From concept to completion, we manage every detail with precision and expertise.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Link
              key={service.id}
              href={`/services#${service.id}`}
              className={`group relative overflow-hidden bg-white rounded-sm shadow-sm hover:shadow-xl transition-all duration-300 ${getServiceCardStyles(index)}`}
            >
              {/* Image */}
              <div className="absolute inset-0 overflow-hidden">
                {service.image ? (
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    unoptimized
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-muted text-muted-foreground text-sm font-medium">
                    Image unavailable
                  </div>
                )}
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative h-full flex flex-col justify-between p-8">
                {/* Service Number */}
                <div className="text-5xl font-bold text-white/20 group-hover:text-accent/50 transition-colors">
                  {service.icon}
                </div>

                {/* Text Content */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-accent transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed">{service.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
