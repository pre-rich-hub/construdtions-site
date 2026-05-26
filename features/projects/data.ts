import { Project, ProjectDetail } from './types'

export const allProjects: Project[] = [
  { id: 1, title: 'Metropolitan Tower', location: 'New York, USA', category: 'Commercial', image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80&fit=crop', value: '$450M', year: 2023 },
  { id: 2, title: 'Highway Expansion', location: 'Toronto, Canada', category: 'Infrastructure', image: 'https://images.unsplash.com/photo-1581092161562-40038f56c22f?w=800&q=80&fit=crop', value: '$280M', year: 2023 },
  { id: 3, title: 'Riverside Residences', location: 'London, UK', category: 'Residential', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80&fit=crop', value: '$320M', year: 2022 },
  { id: 4, title: 'Industrial Complex', location: 'Singapore', category: 'Industrial', image: 'https://images.unsplash.com/photo-1513739963900-bca2df33e308?w=800&q=80&fit=crop', value: '$195M', year: 2023 },
  { id: 5, title: 'Downtown Retail Hub', location: 'Sydney, Australia', category: 'Commercial', image: 'https://images.unsplash.com/photo-1486307160160-cf78b2f70aa7?w=800&q=80&fit=crop', value: '$280M', year: 2022 },
  { id: 6, title: 'Rail Transit System', location: 'Tokyo, Japan', category: 'Infrastructure', image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80&fit=crop', value: '$520M', year: 2021 },
  { id: 7, title: 'Eco-District Development', location: 'Berlin, Germany', category: 'Residential', image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80&fit=crop', value: '$410M', year: 2022 },
  { id: 8, title: 'Logistics Distribution Center', location: 'Dubai, UAE', category: 'Industrial', image: 'https://images.unsplash.com/photo-1513739963900-bca2df33e308?w=800&q=80&fit=crop', value: '$165M', year: 2023 },
  { id: 9, title: 'Business District', location: 'Toronto, Canada', category: 'Commercial', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80&fit=crop', value: '$550M', year: 2021 },
  { id: 10, title: 'Bridge Infrastructure', location: 'San Francisco, USA', category: 'Infrastructure', image: 'https://images.unsplash.com/photo-1581092161562-40038f56c22f?w=800&q=80&fit=crop', value: '$380M', year: 2020 },
  { id: 11, title: 'Urban Housing Project', location: 'Stockholm, Sweden', category: 'Residential', image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80&fit=crop', value: '$290M', year: 2022 },
  { id: 12, title: 'Manufacturing Facility', location: 'Munich, Germany', category: 'Industrial', image: 'https://images.unsplash.com/photo-1513739963900-bca2df33e308?w=800&q=80&fit=crop', value: '$210M', year: 2023 },
]

export const projectsData: Record<string, ProjectDetail> = {
  '1': {
    title: 'Metropolitan Tower',
    location: 'New York, USA',
    category: 'Commercial',
    value: '$450M',
    year: 2023,
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80&fit=crop',
    description: 'A 45-story modern office tower in Manhattan\'s financial district featuring sustainable design, premium amenities, and cutting-edge smart building technology.',
    details: {
      client: 'Premium Developments Inc.',
      duration: '36 months',
      team: '450+ professionals',
      status: 'Completed'
    },
    gallery: [
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80&fit=crop',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&q=80&fit=crop',
      'https://images.unsplash.com/photo-1513739963900-bca2df33e308?w=400&q=80&fit=crop',
    ],
    highlights: [
      'LEED Gold Certification',
      'Smart Building Integration',
      '450,000 sq ft office space',
      '200-car underground parking',
      'Advanced security systems',
      'State-of-the-art HVAC'
    ]
  },
  '2': {
    title: 'Highway Expansion',
    location: 'Toronto, Canada',
    category: 'Infrastructure',
    value: '$280M',
    year: 2023,
    image: 'https://images.unsplash.com/photo-1581092161562-40038f56c22f?w=1200&q=80&fit=crop',
    description: 'A comprehensive highway expansion project adding 4 lanes and modern infrastructure to connect the Greater Toronto Area.',
    details: {
      client: 'Ministry of Transportation',
      duration: '42 months',
      team: '600+ professionals',
      status: 'Completed'
    },
    gallery: [
      'https://images.unsplash.com/photo-1581092161562-40038f56c22f?w=400&q=80&fit=crop',
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80&fit=crop',
      'https://images.unsplash.com/photo-1513739963900-bca2df33e308?w=400&q=80&fit=crop',
    ],
    highlights: [
      '45 km of new highway',
      '12 new interchanges',
      'Advanced drainage systems',
      'Smart traffic management',
      'Environmental mitigation',
      'Zero-incident safety record'
    ]
  }
}
