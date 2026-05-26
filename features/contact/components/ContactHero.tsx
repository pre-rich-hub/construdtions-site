import Image from 'next/image'

export function ContactHero() {
  return (
    <section className="relative min-h-[360px] md:min-h-[440px] flex items-center pt-20 overflow-hidden isolate">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85"
          alt="AtlasWorks modern office space"
          fill
          className="object-cover"
          unoptimized
                />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 w-full relative z-10">
        <h1 className="text-5xl lg:text-6xl font-display font-bold text-white mb-6">
          Get In Touch
        </h1>
        <p className="text-xl text-white/80 max-w-2xl leading-relaxed">
          Ready to discuss your next project? Contact our team today for a free consultation.
        </p>
      </div>
    </section>
  )
}
