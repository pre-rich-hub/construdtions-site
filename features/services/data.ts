import { Service } from './types'

export const services: Service[] = [
  {
    id: 'commercial',
    title: 'Commercial Construction',
    description: 'From concept to completion, we deliver world-class commercial spaces.',
    fullDescription: 'Our commercial construction expertise spans office towers, retail centers, mixed-use developments, and corporate headquarters. We combine architectural excellence with efficient project delivery.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
    features: [
      'Office Towers & Complexes',
      'Retail Centers',
      'Mixed-Use Developments',
      'Corporate Headquarters',
      'Data Centers',
      'Hospitality Spaces'
    ],
    projects: 120,
    value: '$650M'
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure Development',
    description: 'Building the backbone of modern cities and nations.',
    fullDescription: 'We design and construct critical infrastructure including highways, bridges, railways, utilities, and public works. Our projects connect communities and enable economic growth.',
    image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1600&q=85',
    features: [
      'Highway Systems',
      'Bridge Construction',
      'Railway Projects',
      'Water Infrastructure',
      'Utility Networks',
      'Public Works'
    ],
    projects: 95,
    value: '$820M'
  },
  {
    id: 'residential',
    title: 'Residential Projects',
    description: 'Creating communities where people thrive.',
    fullDescription: 'From single-family homes to large residential complexes, we build sustainable communities with quality finishes, modern amenities, and thoughtful design.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    features: [
      'High-Rise Residences',
      'Suburban Communities',
      'Affordable Housing',
      'Luxury Developments',
      'Mixed-Income Housing',
      'Sustainable Homes'
    ],
    projects: 110,
    value: '$520M'
  },
  {
    id: 'industrial',
    title: 'Industrial Solutions',
    description: 'Purpose-built facilities for manufacturing and logistics.',
    fullDescription: 'We construct manufacturing plants, warehouses, distribution centers, and industrial complexes optimized for efficiency, safety, and operational excellence.',
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1600&q=85',
    features: [
      'Manufacturing Plants',
      'Warehouses',
      'Distribution Centers',
      'Cold Storage',
      'Industrial Parks',
      'Logistics Hubs'
    ],
    projects: 95,
    value: '$480M'
  },
]
