import Image from 'next/image'

export function ProjectsStats() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 isolate overflow-hidden bg-black text-white">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=85"
          alt="Projects Stats Background"
          fill
          className="object-cover opacity-50"
          unoptimized
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-accent font-display font-bold text-5xl mb-2">420+</div>
            <p className="text-white/80">Projects Completed</p>
          </div>
          <div>
            <div className="text-accent font-display font-bold text-5xl mb-2">$8B+</div>
            <p className="text-white/80">Total Project Value</p>
          </div>
          <div>
            <div className="text-accent font-display font-bold text-5xl mb-2">18</div>
            <p className="text-white/80">Countries</p>
          </div>
          <div>
            <div className="text-accent font-display font-bold text-5xl mb-2">2,500+</div>
            <p className="text-white/80">Team Members</p>
          </div>
        </div>
      </div>
    </section>
  )
}
