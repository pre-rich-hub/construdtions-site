export interface Project {
  id: number
  title: string
  location: string
  category: string
  image: string
  value: string
  year: number
}

export interface ProjectDetails {
  client: string
  duration: string
  team: string
  status: string
}

export interface ProjectDetail {
  title: string
  location: string
  category: string
  value: string
  year: number
  image: string
  description: string
  details: ProjectDetails
  gallery: string[]
  highlights: string[]
}
