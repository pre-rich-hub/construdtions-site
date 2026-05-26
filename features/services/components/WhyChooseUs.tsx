import { Zap, Award, Users } from 'lucide-react'

export function WhyChooseUs() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/5">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-display font-bold text-primary mb-12 text-center">
          Why Choose AtlasWorks
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-card rounded-xl p-8 border border-border">
            <Award className="text-accent mb-4" size={32} />
            <h3 className="font-display font-bold text-primary mb-3 text-lg">Industry Leadership</h3>
            <p className="text-foreground/70">
              25+ years of excellence with a track record of delivering projects that set industry standards.
            </p>
          </div>

          <div className="bg-card rounded-xl p-8 border border-border">
            <Users className="text-accent mb-4" size={32} />
            <h3 className="font-display font-bold text-primary mb-3 text-lg">Expert Team</h3>
            <p className="text-foreground/70">
              Highly skilled professionals with deep expertise in project management, engineering, and construction.
            </p>
          </div>

          <div className="bg-card rounded-xl p-8 border border-border">
            <Zap className="text-accent mb-4" size={32} />
            <h3 className="font-display font-bold text-primary mb-3 text-lg">Innovation & Quality</h3>
            <p className="text-foreground/70">
              Cutting-edge techniques and rigorous quality control ensure exceptional outcomes every time.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
