import Image from 'next/image'
import { Zap, Award, Users } from 'lucide-react'

export function WhyChooseUs() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 isolate overflow-hidden bg-black text-white">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1600&q=85"
          alt="Why Choose Us Background"
          fill
          className="object-cover opacity-50"
          unoptimized
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-display font-bold text-white mb-12 text-center">
          Why Choose AtlasWorks
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-8 text-white hover:bg-white/15 transition-colors">
            <Award className="text-accent mb-4" size={32} />
            <h3 className="font-display font-bold text-white mb-3 text-lg">Industry Leadership</h3>
            <p className="text-white/80">
              25+ years of excellence with a track record of delivering projects that set industry standards.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-8 text-white hover:bg-white/15 transition-colors">
            <Users className="text-accent mb-4" size={32} />
            <h3 className="font-display font-bold text-white mb-3 text-lg">Expert Team</h3>
            <p className="text-white/80">
              Highly skilled professionals with deep expertise in project management, engineering, and construction.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-8 text-white hover:bg-white/15 transition-colors">
            <Zap className="text-accent mb-4" size={32} />
            <h3 className="font-display font-bold text-white mb-3 text-lg">Innovation & Quality</h3>
            <p className="text-white/80">
              Cutting-edge techniques and rigorous quality control ensure exceptional outcomes every time.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
