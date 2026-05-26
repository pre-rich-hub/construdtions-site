import Image from 'next/image'
import { Shield, CheckCircle, Leaf } from 'lucide-react'

export default function SafetyQualitySection() {
  const features = [
    {
      icon: Shield,
      title: 'Safety Standards',
      description: 'Strict site supervision, trained teams, and zero-incident protocols on every project',
    },
    {
      icon: CheckCircle,
      title: 'Quality Control',
      description: 'Rigorous inspections and testing throughout every phase of construction',
    },
    {
      icon: Leaf,
      title: 'Sustainable Delivery',
      description: 'Environmental responsibility and sustainable practices integrated into all work',
    },
  ]

  return (
    <section className="relative py-24 md:py-40 overflow-hidden isolate">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1600&q=85"
          alt="Construction workers"
          fill
          className="object-cover"
          unoptimized
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10">
        {/* Content */}
        <div className="mb-16">
          <h2 className="hero-title text-white mb-6">Safety Is Built Into Every Stage</h2>
          <p className="text-xl text-white/90 max-w-2xl leading-relaxed">
            Safety and quality aren&apos;t afterthoughts—they&apos;re fundamental to how we work. Every project, every day, every team member commits to our rigorous safety protocols and quality standards.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-sm p-8 border border-white/20 hover:border-accent/50 transition-all">
                <Icon className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-12 border-t border-white/20">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">0</div>
            <div className="text-white/80 text-sm font-medium">OSHA Incidents Last 5 Years</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">100%</div>
            <div className="text-white/80 text-sm font-medium">Regulatory Compliance Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">ISO 9001</div>
            <div className="text-white/80 text-sm font-medium">Certified Quality Management</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">20M+</div>
            <div className="text-white/80 text-sm font-medium">Hours Without Incident</div>
          </div>
        </div>
      </div>
    </section>
  )
}
