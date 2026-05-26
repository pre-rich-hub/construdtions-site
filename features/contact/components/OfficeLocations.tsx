import Image from 'next/image'
import { OfficeLocation } from '../types'

interface OfficeLocationsProps {
  offices: OfficeLocation[]
}

export function OfficeLocations({ offices }: OfficeLocationsProps) {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 isolate overflow-hidden bg-black text-white">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85"
          alt="Our Offices Background"
          fill
          className="object-cover opacity-60"
          unoptimized
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/75" />
      </div>

      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-display font-bold text-white mb-12 text-center">Our Offices</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {offices.map((office, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm overflow-hidden hover:shadow-md transition-shadow">
              {/* City Header Image */}
              <div className="relative w-full h-40 bg-secondary/50">
                {office.image ? (
                  <Image
                    src={office.image}
                    alt={`${office.city} Office`}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-muted text-muted-foreground text-xs">
                    Image unavailable
                  </div>
                )}
              </div>
              <div className="p-6 text-center text-white">
                <h3 className="text-lg font-display font-bold text-white mb-1">{office.city}</h3>
                <p className="text-sm text-white/60 mb-3">{office.region}</p>
                <p className="text-white/80 text-sm">{office.address}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
