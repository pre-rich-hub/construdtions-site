import Image from 'next/image'

export function CompanyHistory() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Story Text */}
          <div>
            <h2 className="text-4xl font-display font-bold text-primary mb-6">Our Story</h2>
            <p className="text-lg text-foreground/80 leading-relaxed mb-4">
              Founded in 1999, AtlasWorks began with a vision to revolutionize the construction industry by combining cutting-edge technology with exceptional craftsmanship. What started as a local operation has grown into a global leader.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed mb-4">
              Today, we&apos;re proud to have delivered over 420 projects across 18 countries, with a team of 2,500+ dedicated professionals. Our success is built on the trust of our clients and the expertise of our people.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              We remain committed to innovation, sustainability, and delivering projects that stand the test of time.
            </p>
          </div>

          {/* Large Company Story Image */}
          <div className="relative h-[360px] md:h-[480px] rounded-sm overflow-hidden shadow-lg bg-secondary">
            <Image
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=85"
              alt="Cranes on construction site"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        </div>

        {/* Stats Horizontal Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-12 border-t border-border">
          <div className="bg-accent/10 rounded-sm p-8 text-center hover:bg-accent/15 transition-colors">
            <div className="text-accent font-display font-bold text-4xl mb-2">25+</div>
            <p className="text-foreground/70 text-sm font-semibold uppercase tracking-wider">Years in Business</p>
          </div>
          <div className="bg-accent/10 rounded-sm p-8 text-center hover:bg-accent/15 transition-colors">
            <div className="text-accent font-display font-bold text-4xl mb-2">420+</div>
            <p className="text-foreground/70 text-sm font-semibold uppercase tracking-wider">Projects Delivered</p>
          </div>
          <div className="bg-accent/10 rounded-sm p-8 text-center hover:bg-accent/15 transition-colors">
            <div className="text-accent font-display font-bold text-4xl mb-2">$8B+</div>
            <p className="text-foreground/70 text-sm font-semibold uppercase tracking-wider">Project Value</p>
          </div>
          <div className="bg-accent/10 rounded-sm p-8 text-center hover:bg-accent/15 transition-colors">
            <div className="text-accent font-display font-bold text-4xl mb-2">18</div>
            <p className="text-foreground/70 text-sm font-semibold uppercase tracking-wider">Countries</p>
          </div>
        </div>
      </div>
    </section>
  )
}
