import { Project, ProjectDetail } from './types'

export const allProjects: Project[] = [
  { id: 1, title: 'Metropolitan Tower', location: 'New York, USA', category: 'Commercial', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85', value: '$450M', year: 2023 },
  { id: 2, title: 'Highway Expansion', location: 'Toronto, Canada', category: 'Infrastructure', image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1600&q=85', value: '$280M', year: 2023 },
  { id: 3, title: 'Riverside Residences', location: 'London, UK', category: 'Residential', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85', value: '$320M', year: 2022 },
  { id: 4, title: 'Industrial Complex', location: 'Singapore', category: 'Industrial', image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1600&q=85', value: '$195M', year: 2023 },
  { id: 5, title: 'Downtown Retail Hub', location: 'Sydney, Australia', category: 'Commercial', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85', value: '$280M', year: 2022 },
  { id: 6, title: 'Rail Transit System', location: 'Tokyo, Japan', category: 'Infrastructure', image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1600&q=85', value: '$520M', year: 2021 },
  { id: 7, title: 'Eco-District Development', location: 'Berlin, Germany', category: 'Residential', image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=85', value: '$410M', year: 2022 },
  { id: 8, title: 'Logistics Distribution Center', location: 'Dubai, UAE', category: 'Industrial', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=85', value: '$165M', year: 2023 },
  { id: 9, title: 'Business District', location: 'Toronto, Canada', category: 'Commercial', image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1600&q=85', value: '$550M', year: 2021 },
  { id: 10, title: 'Bridge Infrastructure', location: 'San Francisco, USA', category: 'Infrastructure', image: 'https://images.unsplash.com/photo-1531157640771-60543fce1b43?auto=format&fit=crop&w=1600&q=85', value: '$380M', year: 2020 },
  { id: 11, title: 'Urban Housing Project', location: 'Stockholm, Sweden', category: 'Residential', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85', value: '$290M', year: 2022 },
  { id: 12, title: 'Manufacturing Facility', location: 'Munich, Germany', category: 'Industrial', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=85', value: '$210M', year: 2023 },
]

export const projectsData: Record<string, ProjectDetail> = {
  '1': {
    title: 'Metropolitan Tower',
    location: 'New York, USA',
    category: 'Commercial',
    value: '$450M',
    year: 2023,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
    description: 'A 45-story modern office tower in Manhattan\'s financial district featuring sustainable design, premium amenities, and cutting-edge smart building technology.',
    details: { client: 'Premium Developments Inc.', duration: '36 months', team: '450+ professionals', status: 'Completed' },
    gallery: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=800&q=85',
    ],
    highlights: ['LEED Gold Certification', 'Smart Building Integration', '450,000 sq ft office space', '200-car underground parking', 'Advanced security systems', 'State-of-the-art HVAC']
  },
  '2': {
    title: 'Highway Expansion',
    location: 'Toronto, Canada',
    category: 'Infrastructure',
    value: '$280M',
    year: 2023,
    image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1600&q=85',
    description: 'A comprehensive highway expansion project adding 4 lanes and modern infrastructure to connect the Greater Toronto Area.',
    details: { client: 'Ministry of Transportation', duration: '42 months', team: '600+ professionals', status: 'Completed' },
    gallery: [
      'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1531157640771-60543fce1b43?auto=format&fit=crop&w=800&q=85',
    ],
    highlights: ['45 km of new highway', '12 new interchanges', 'Advanced drainage systems', 'Smart traffic management', 'Environmental mitigation', 'Zero-incident safety record']
  },
  '3': {
    title: 'Riverside Residences',
    location: 'London, UK',
    category: 'Residential',
    value: '$320M',
    year: 2022,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    description: 'A high-end luxury residential development offering modern apartments with panoramic views of the River Thames, featuring sustainable designs and high-quality concrete structures.',
    details: { client: 'Thameside Luxury Living', duration: '30 months', team: '350+ professionals', status: 'Completed' },
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=85',
    ],
    highlights: ['BREEAM Excellent Rating', 'Private river docks', 'Underground smart garages', 'Rooftop communal gardens', 'Triple glazed acoustic windows', 'Thermal efficiency systems']
  },
  '4': {
    title: 'Industrial Complex',
    location: 'Singapore',
    category: 'Industrial',
    value: '$195M',
    year: 2023,
    image: 'https://images.unsplash.com/photo-158109288338-2314dddb7ece?auto=format&fit=crop&w=1600&q=85',
    description: 'A state-of-the-art industrial manufacturing and logistics complex designed for efficient supply chain flow, heavy machine operations, and workspace safety.',
    details: { client: 'SGP Logistics Group', duration: '24 months', team: '280+ professionals', status: 'Completed' },
    gallery: [
      'https://images.unsplash.com/photo-158109288338-2314dddb7ece?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=85',
    ],
    highlights: ['High-load flooring structure', 'Automated sorting zones', 'Solar-paneled warehouse roofs', '24/7 climate control systems', 'Advanced fire safety zones', 'Heavy transport docking bays']
  },
  '5': {
    title: 'Downtown Retail Hub',
    location: 'Sydney, Australia',
    category: 'Commercial',
    value: '$280M',
    year: 2022,
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85',
    description: 'A massive shopping center and mixed-use commercial space in downtown Sydney featuring glass canopy architecture and energy-efficient building systems.',
    details: { client: 'Pacific Retail Corp', duration: '32 months', team: '400+ professionals', status: 'Completed' },
    gallery: [
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=800&q=85',
    ],
    highlights: ['Glass canopy atrium', '150 retail store spaces', 'Integrated subway exit access', 'Graywater recycling plant', 'Natural ventilation layout', 'LED digital facade system']
  },
  '6': {
    title: 'Rail Transit System',
    location: 'Tokyo, Japan',
    category: 'Infrastructure',
    value: '$520M',
    year: 2021,
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1600&q=85',
    description: 'A major infrastructure project building high-speed rail transit stations, concrete elevated pathways, and integrated ticketing halls.',
    details: { client: 'East Japan Railway Company', duration: '48 months', team: '800+ professionals', status: 'Completed' },
    gallery: [
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1531157640771-60543fce1b43?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=85',
    ],
    highlights: ['Seismic reinforcement tech', 'High-speed track integration', 'Multi-level terminal lobbies', 'Solar power roofing grids', 'Acoustic sound barrier walls', 'Accessibility-first design']
  },
  '7': {
    title: 'Eco-District Development',
    location: 'Berlin, Germany',
    category: 'Residential',
    value: '$410M',
    year: 2022,
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=85',
    description: 'A modern, sustainable urban residential neighborhood prioritizing low carbon footprints, solar energy, and communal green plazas.',
    details: { client: 'Berlin Green Spaces', duration: '36 months', team: '500+ professionals', status: 'Completed' },
    gallery: [
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=85',
    ],
    highlights: ['Net-zero carbon design', 'District heating network', 'Rainwater retention basins', 'Bicycle highway integration', 'Wood-concrete hybrid structures', 'Smart grid energy networks']
  },
  '8': {
    title: 'Logistics Distribution Center',
    location: 'Dubai, UAE',
    category: 'Industrial',
    value: '$165M',
    year: 2023,
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=85',
    description: 'A large logistics facility optimized for cargo shipping and freight distributions with smart temperature control and automated docks.',
    details: { client: 'Emirates Logistics Corp', duration: '20 months', team: '220+ professionals', status: 'Completed' },
    gallery: [
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=85',
    ],
    highlights: ['50 cargo dock doors', 'Cold chain storage rooms', 'Hazardous material zones', 'Automated stacker systems', 'Heavy trailer transit flow', 'Real-time air tracking system']
  },
  '9': {
    title: 'Business District',
    location: 'Toronto, Canada',
    category: 'Commercial',
    value: '$550M',
    year: 2021,
    image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1600&q=85',
    description: 'A multi-building commercial office district featuring concrete and steel architectures, connecting plazas, and premium public transit access.',
    details: { client: 'Metro Properties Ltd', duration: '40 months', team: '600+ professionals', status: 'Completed' },
    gallery: [
      'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=85',
    ],
    highlights: ['LEED Platinum standards', '3 corporate office towers', 'Central heating/cooling plant', 'Public green park space', 'Fiber optic backbone network', 'Underground shopping walks']
  },
  '10': {
    title: 'Bridge Infrastructure',
    location: 'San Francisco, USA',
    category: 'Infrastructure',
    value: '$380M',
    year: 2020,
    image: 'https://images.unsplash.com/photo-1529926691761-20fb82067c71?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QnJpZGdlJTIwSW5mcmFzdHJ1Y3R1cmV8ZW58MHx8MHx8fDA%3D',
    description: 'A massive cable-stayed bridge infrastructure project designed to withstand high-velocity wind loads and major seismic activities.',
    details: { client: 'California DOT', duration: '50 months', team: '700+ professionals', status: 'Completed' },
    gallery: [
      'https://images.unsplash.com/photo-1536099629323-44806c1ea264?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8QnJpZGdlJTIwSW5mcmFzdHJ1Y3R1cmV8ZW58MHx8MHx8fDA%3D',
      'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=85',
    ],
    highlights: ['Cable-stayed bridge design', 'High-strength steel pillars', 'Seismic damper installations', 'Bicycle/pedestrian paths', 'LED smart illumination system', 'Real-time structural monitoring']
  },
  '11': {
    title: 'Urban Housing Project',
    location: 'Stockholm, Sweden',
    category: 'Residential',
    value: '$290M',
    year: 2022,
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85',
    description: 'A high-density modern housing district in Stockholm designed using Scandinavian wood aesthetics, advanced insulation, and communal spaces.',
    details: { client: 'Svea Fastigheter', duration: '28 months', team: '300+ professionals', status: 'Completed' },
    gallery: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=85',
    ],
    highlights: ['Passive house technology', 'FSC-certified timber builds', 'Geothermal heat pumps', 'Community nursery school', 'Car-sharing club stations', 'Rooftop solar batteries']
  },
  '12': {
    title: 'Manufacturing Facility',
    location: 'Munich, Germany',
    category: 'Industrial',
    value: '$210M',
    year: 2023,
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=85',
    description: 'A state-of-the-art manufacturing factory designed for automotive assembly and robotic integrations with optimized acoustics and waste pipelines.',
    details: { client: 'Bavarian Motor Works', duration: '26 months', team: '340+ professionals', status: 'Completed' },
    gallery: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=800&q=85',
    ],
    highlights: ['Heavy robotic rail systems', 'High-voltage electric grids', 'Advanced wastewater treatment', 'Soundproof test chambers', 'Zero-emission waste filters', 'Smart climate ventilation']
  }
}
