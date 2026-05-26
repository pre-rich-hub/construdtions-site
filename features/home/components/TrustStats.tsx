export default function TrustStatsSection() {
  const stats = [
    {
      number: '420+',
      label: 'Projects Delivered',
    },
    {
      number: '25+',
      label: 'Years of Experience',
    },
    {
      number: '18',
      label: 'Countries Served',
    },
    {
      number: '120+',
      label: 'Engineers & Specialists',
    },
  ]

  return (
    <section className="bg-primary text-primary-foreground py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 text-accent">
                {stat.number}
              </div>
              <div className="text-sm md:text-base font-medium text-primary-foreground/90 uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
