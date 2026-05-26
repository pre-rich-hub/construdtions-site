import { Service } from '../types'

interface ServicesGridProps {
  services: Service[]
}

export function ServicesGrid({ services }: ServicesGridProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-20">
          {services.map((service, index) => (
            <div key={service.id} id={service.id} className="scroll-mt-24">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Image */}
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  {service.image ? (
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full rounded-xl object-cover h-96"
                    />
                  ) : (
                    <div className="w-full rounded-xl bg-muted h-96 flex items-center justify-center text-muted-foreground text-sm font-medium">
                      Image unavailable
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <h2 className="text-4xl font-display font-bold text-primary mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    {service.fullDescription}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-secondary/50 rounded-lg p-4">
                      <div className="text-accent font-display font-bold text-2xl">{service.projects}+</div>
                      <p className="text-foreground/70 text-sm">Projects</p>
                    </div>
                    <div className="bg-secondary/50 rounded-lg p-4">
                      <div className="text-accent font-display font-bold text-2xl">{service.value}</div>
                      <p className="text-foreground/70 text-sm">Value Delivered</p>
                    </div>
                  </div>

                  {/* Features */}
                  <div>
                    <h3 className="font-display font-bold text-primary mb-4">Specializations:</h3>
                    <ul className="grid grid-cols-2 gap-3">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-foreground/70">
                          <div className="w-2 h-2 bg-accent rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
