import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function FinalCTASection() {
  return (
    <section className="relative min-h-[480px] md:min-h-[560px] flex items-center py-20 md:py-32 overflow-hidden isolate">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85"
          alt="Modern city skyline"
          fill
          className="object-cover"
          unoptimized
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-10 text-center relative z-10">
        {/* Main Headline */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-[-0.04em]">
          Have a Project in Mind?
        </h2>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-12 leading-relaxed">
          Share your site, timeline, and goals. Our team will help you plan the next step with clarity and confidence.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/contact"
            className="btn-primary bg-accent text-accent-foreground hover:opacity-90 transition-opacity inline-flex items-center gap-2 group"
          >
            Request a Quote
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/services"
            className="btn-outline border-2 border-white text-white hover:bg-white/10 transition-colors inline-flex items-center gap-2"
          >
            Explore Services
          </Link>
        </div>

        {/* Bottom Text */}
        <p className="text-white/70 text-sm mt-10">
          Our team typically responds within 24 hours. Let&apos;s start building something great.
        </p>
      </div>
    </section>
  )
}
