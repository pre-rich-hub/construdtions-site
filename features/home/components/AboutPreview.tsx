import Image from 'next/image'
import Link from 'next/link'
import { Check } from 'lucide-react'

export default function AboutPreviewSection() {
  const mainImage = "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=85"
  const subImage = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=85"

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left: Image Collage */}
          <div className="relative w-full h-[480px] md:h-[560px]">
            {/* Main Large Image */}
            <div className="relative w-[75%] h-[85%] rounded-sm overflow-hidden bg-muted shadow-md flex items-center justify-center">
              {mainImage ? (
                <Image
                  src={mainImage}
                  alt="Construction team collaboration"
                  fill
                  className="object-cover"
                  unoptimized
                />
              ) : (
                <span className="text-muted-foreground text-sm font-medium">Image unavailable</span>
              )}
            </div>
            
            {/* Small Overlapping Image */}
            <div className="absolute bottom-0 right-[5%] w-[45%] h-[40%] rounded-sm overflow-hidden bg-muted border-4 border-background shadow-lg z-10 flex items-center justify-center">
              {subImage ? (
                <Image
                  src={subImage}
                  alt="Modern commercial building"
                  fill
                  className="object-cover"
                  unoptimized
                />
              ) : (
                <span className="text-muted-foreground text-xs font-medium">Image unavailable</span>
              )}
            </div>

            {/* Stat Card Overlay */}
            <div className="absolute top-[10%] right-0 bg-primary text-primary-foreground border-l-4 border-accent p-5 rounded-sm shadow-xl z-20 max-w-[180px]">
              <div className="font-display font-bold text-3xl text-accent">25+</div>
              <div className="text-xs uppercase tracking-wider font-semibold text-white/95 mt-1 leading-tight">
                Years of Excellence
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <div className="mb-6">
              <span className="inline-block bg-accent text-accent-foreground px-4 py-1.5 text-sm font-semibold rounded-sm uppercase tracking-wider mb-6">
                About AtlasBuild
              </span>
            </div>

            <h2 className="section-title mb-6">Built on Precision, Safety, and Long-Term Trust</h2>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              For over two decades, AtlasBuild Group has delivered technically demanding construction projects across commercial, residential, industrial, and infrastructure sectors. Our work combines disciplined planning, skilled engineering, and a safety-first culture that sets industry standards.
            </p>

            {/* Highlights */}
            <div className="space-y-4 mb-10">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-6 h-6 bg-accent rounded-sm flex items-center justify-center mt-0.5">
                  <Check size={16} className="text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Safety First Culture</h3>
                  <p className="text-muted-foreground text-sm">Zero-incident mentality across all operations and sites</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-6 h-6 bg-accent rounded-sm flex items-center justify-center mt-0.5">
                  <Check size={16} className="text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Quality Excellence</h3>
                  <p className="text-muted-foreground text-sm">Rigorous inspections and adherence to international standards</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-6 h-6 bg-accent rounded-sm flex items-center justify-center mt-0.5">
                  <Check size={16} className="text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Sustainable Delivery</h3>
                  <p className="text-muted-foreground text-sm">Environmental responsibility integrated into every project</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <Link
              href="/about"
              className="btn-secondary bg-primary text-primary-foreground hover:opacity-90 transition-opacity inline-flex"
            >
              Explore Our Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
