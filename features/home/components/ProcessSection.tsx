export default function ProcessSection() {
  const steps = [
    {
      number: '01',
      title: 'Discovery & Site Review',
      description: 'Comprehensive site analysis and stakeholder consultations to understand scope and constraints.',
    },
    {
      number: '02',
      title: 'Planning & Cost Strategy',
      description: 'Detailed project planning with transparent budget forecasting and risk assessment.',
    },
    {
      number: '03',
      title: 'Engineering Coordination',
      description: 'Expert engineering teams align design, safety, and technical specifications.',
    },
    {
      number: '04',
      title: 'Construction Execution',
      description: 'Disciplined on-site management with real-time progress tracking and quality control.',
    },
    {
      number: '05',
      title: 'Quality Control',
      description: 'Rigorous inspections and testing at every phase to ensure standards compliance.',
    },
    {
      number: '06',
      title: 'Handover & Support',
      description: 'Professional project closeout with documentation, warranties, and long-term support.',
    },
  ]

  return (
    <section className="py-20 md:py-32 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-tight mb-6 text-white">
            From Concept to Completion
          </h2>
          <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
            Our proven six-stage process ensures clarity, safety, and successful delivery at every milestone.
          </p>
        </div>

        {/* Timeline - Desktop */}
        <div className="hidden md:block">
          {/* Connector Line */}
          <div className="absolute h-1 bg-accent/30 hidden md:block" style={{ width: '100%', top: '50%' }} />

          {/* Steps Grid */}
          <div className="grid grid-cols-3 gap-8 relative">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Circle Connector */}
                <div className="absolute w-12 h-12 bg-accent rounded-full flex items-center justify-center font-bold text-accent-foreground left-1/2 transform -translate-x-1/2 -top-6 z-10 border-4 border-primary">
                  ✓
                </div>

                {/* Content Card */}
                <div className="pt-12 pb-6">
                  <div className="text-4xl font-bold text-accent mb-3 opacity-40">{step.number}</div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-sm text-primary-foreground/80 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom connector */}
          <div className="h-1 bg-gradient-to-r from-accent via-accent to-transparent mt-6" />
        </div>

        {/* Timeline - Mobile */}
        <div className="md:hidden space-y-8">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-6 relative">
              {/* Timeline Circle */}
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center font-bold text-accent-foreground flex-shrink-0 z-10">
                  {index + 1}
                </div>
                {index < steps.length - 1 && (
                  <div className="w-1 h-12 bg-accent/30 my-2" />
                )}
              </div>

              {/* Content */}
              <div className="pb-4">
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-primary-foreground/80 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
