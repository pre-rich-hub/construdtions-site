import Image from 'next/image'
import { Award } from 'lucide-react'

export function Certifications() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden isolate">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85"
          alt="AtlasBuild Global Presence"
          fill
          className="object-cover"
          unoptimized
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/75" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10">
        <h2 className="text-4xl font-display font-bold text-white mb-12 text-center">Certifications & Awards</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-sm p-8 border border-white/20 text-center hover:border-accent/50 transition-all">
            <Award className="text-accent mx-auto mb-4" size={32} />
            <h3 className="font-display font-bold text-white mb-2">ISO 9001</h3>
            <p className="text-white/80 text-sm">Quality Management Systems</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-sm p-8 border border-white/20 text-center hover:border-accent/50 transition-all">
            <Award className="text-accent mx-auto mb-4" size={32} />
            <h3 className="font-display font-bold text-white mb-2">ISO 14001</h3>
            <p className="text-white/80 text-sm">Environmental Management</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-sm p-8 border border-white/20 text-center hover:border-accent/50 transition-all">
            <Award className="text-accent mx-auto mb-4" size={32} />
            <h3 className="font-display font-bold text-white mb-2">LEED Certified</h3>
            <p className="text-white/80 text-sm">Sustainable Building Practice</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-sm p-8 border border-white/20 text-center hover:border-accent/50 transition-all">
            <Award className="text-accent mx-auto mb-4" size={32} />
            <h3 className="font-display font-bold text-white mb-2">Best Contractor 2023</h3>
            <p className="text-white/80 text-sm">Global Construction Awards</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-sm p-8 border border-white/20 text-center hover:border-accent/50 transition-all">
            <Award className="text-accent mx-auto mb-4" size={32} />
            <h3 className="font-display font-bold text-white mb-2">Innovation Award</h3>
            <p className="text-white/80 text-sm">Infrastructure Excellence 2023</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-sm p-8 border border-white/20 text-center hover:border-accent/50 transition-all">
            <Award className="text-accent mx-auto mb-4" size={32} />
            <h3 className="font-display font-bold text-white mb-2">Safety Excellence</h3>
            <p className="text-white/80 text-sm">Zero-Incident Leadership</p>
          </div>
        </div>
      </div>
    </section>
  )
}
