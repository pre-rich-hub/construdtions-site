import Image from 'next/image'
import { TeamMember } from '../types'

interface LeadershipTeamProps {
  members: TeamMember[]
}

export function LeadershipTeam({ members }: LeadershipTeamProps) {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 isolate overflow-hidden bg-black text-white">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85"
          alt="Leadership Team Background"
          fill
          className="object-cover opacity-50"
          unoptimized
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-display font-bold text-white mb-12 text-center">Leadership Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((member, index) => (
            <div key={index} className="text-center">
              <div className="mb-4 overflow-hidden rounded-xl h-64 bg-secondary/50 flex items-center justify-center relative">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-white/60 text-sm font-medium">Image unavailable</span>
                )}
              </div>
              <h3 className="font-display font-bold text-white text-lg mb-1">{member.name}</h3>
              <p className="text-white/80">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
