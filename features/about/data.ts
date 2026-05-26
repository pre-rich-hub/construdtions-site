import { Users, Award, Globe, Zap } from 'lucide-react'
import { TeamMember, CompanyValue } from './types'

export const teamMembers: TeamMember[] = [
  { name: 'Marcus Williams', role: 'CEO & Founder', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80&fit=crop' },
  { name: 'Elena Rodriguez', role: 'Chief Operations Officer', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80&fit=crop' },
  { name: 'James Patterson', role: 'Chief Technical Officer', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80&fit=crop' },
  { name: 'Sarah Johnson', role: 'VP of Projects', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80&fit=crop' },
]

export const values: CompanyValue[] = [
  { icon: Award, title: 'Excellence', description: 'We strive for the highest standards in every project.' },
  { icon: Users, title: 'Collaboration', description: 'We believe in working together to achieve great results.' },
  { icon: Globe, title: 'Global Vision', description: 'We think globally while executing locally.' },
  { icon: Zap, title: 'Innovation', description: 'We embrace new technologies and methods.' },
]
