export function ProjectsStats() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-accent font-display font-bold text-5xl mb-2">420+</div>
            <p className="text-muted-foreground">Projects Completed</p>
          </div>
          <div>
            <div className="text-accent font-display font-bold text-5xl mb-2">$8B+</div>
            <p className="text-muted-foreground">Total Project Value</p>
          </div>
          <div>
            <div className="text-accent font-display font-bold text-5xl mb-2">18</div>
            <p className="text-muted-foreground">Countries</p>
          </div>
          <div>
            <div className="text-accent font-display font-bold text-5xl mb-2">2,500+</div>
            <p className="text-muted-foreground">Team Members</p>
          </div>
        </div>
      </div>
    </section>
  )
}
