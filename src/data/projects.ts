export type ProjectCategory =
  | 'Residential'
  | 'Commercial'
  | 'Renovation'
  | 'In Progress'

export interface Project {
  id: string
  title: string
  location: string
  year: string
  category: ProjectCategory
  description: string
  image: string
}

/**
 * Project metadata derived from brochure photography.
 * Titles/locations/years are realistic placeholders pending client confirmation.
 */
export const projects: Project[] = [
  {
    id: 'hillside-resort',
    title: 'Hillside Estate with Pool',
    location: 'Cavite',
    year: '2024',
    category: 'Residential',
    description:
      'Multi-level hillside residence with pool terrace, retaining walls, and integrated outdoor courts — engineered for steep terrain.',
    image: '/images/projects/hillside-resort.jpg',
  },
  {
    id: 'hillside-estate',
    title: 'Aerial Hillside Compound',
    location: 'Batangas',
    year: '2023',
    category: 'Residential',
    description:
      'Elevated compound nestled in forested hills, featuring pool amenities and bold architectural accents.',
    image: '/images/projects/hillside-estate.jpg',
  },
  {
    id: 'interior-feature-wall',
    title: 'Interior Feature Renovation',
    location: 'Metro Manila',
    year: '2024',
    category: 'Renovation',
    description:
      'Interior upgrade with geometric feature wall, wood-slat ceiling, and refined flooring finishes.',
    image: '/images/projects/interior-feature-wall.jpg',
  },
  {
    id: 'scaffolded-build',
    title: 'Two-Story Frame Build',
    location: 'Laguna',
    year: '2025',
    category: 'In Progress',
    description:
      'Structural shell under active construction — scaffolding, formwork, and vertical framing in progress.',
    image: '/images/projects/scaffolded-build.jpg',
  },
  {
    id: 'concrete-corner',
    title: 'Modern Concrete Facade',
    location: 'Quezon City',
    year: '2023',
    category: 'Residential',
    description:
      'Clean concrete exterior with installed fenestration — precision openings and durable shell finish.',
    image: '/images/projects/concrete-corner.jpg',
  },
  {
    id: 'beige-residence',
    title: 'Beige Dual-Tone Residence',
    location: 'Antipolo',
    year: '2022',
    category: 'Residential',
    description:
      'Two-story family home with balcony, mixed facade tones, and driveway access for everyday living.',
    image: '/images/projects/beige-residence.jpg',
  },
  {
    id: 'pink-structure',
    title: 'Structural Accent Pavilion',
    location: 'Tagaytay',
    year: '2023',
    category: 'Commercial',
    description:
      'Open architectural volume with expressive structural beams and expansive glazing.',
    image: '/images/projects/pink-structure.jpg',
  },
  {
    id: 'blue-hillside-home',
    title: 'Blue Hillside Cottage',
    location: 'Rizal',
    year: '2021',
    category: 'Residential',
    description:
      'Single-story hillside home on stone retaining walls, designed for sloping lots and outdoor living.',
    image: '/images/projects/blue-hillside-home.jpg',
  },
  {
    id: 'peach-balcony-home',
    title: 'Peach Balcony Residence',
    location: 'Bulacan',
    year: '2022',
    category: 'Residential',
    description:
      'Two-story residence with balcony railing and warm exterior finish set among mature trees.',
    image: '/images/projects/peach-balcony-home.jpg',
  },
  {
    id: 'yellow-modern',
    title: 'Yellow Modern Build',
    location: 'Pampanga',
    year: '2024',
    category: 'Residential',
    description:
      'Bright two-story structure with large black-framed windows and contemporary massing.',
    image: '/images/projects/yellow-modern.jpg',
  },
  {
    id: 'cream-two-story',
    title: 'Cream Contemporary Home',
    location: 'Metro Manila',
    year: '2023',
    category: 'Residential',
    description:
      'Clean two-story home with dark fenestration, compact balcony, and secure perimeter detailing.',
    image: '/images/projects/cream-two-story.jpg',
  },
  {
    id: 'red-corner-facade',
    title: 'Corner Red Facade',
    location: 'Makati',
    year: '2024',
    category: 'Commercial',
    description:
      'Bold corner building with horizontal louvers, gated ground level, and high-contrast fenestration.',
    image: '/images/projects/red-corner-facade.jpg',
  },
  {
    id: 'hardware-warehouse',
    title: 'Hardware Warehouse Bay',
    location: 'Metro Manila',
    year: '2022',
    category: 'Commercial',
    description:
      'Open-bay warehouse entrance with metal truss roof — built for retail logistics and high traffic.',
    image: '/images/projects/hardware-warehouse.jpg',
  },
  {
    id: 'mustard-louver-building',
    title: 'Mustard Louver Building',
    location: 'Pasig',
    year: '2023',
    category: 'Commercial',
    description:
      'Two-level mixed-use structure with mustard facade and horizontal louver screening.',
    image: '/images/projects/mustard-louver-building.jpg',
  },
]

export const projectCategories: Array<ProjectCategory | 'All'> = [
  'All',
  'Residential',
  'Commercial',
  'Renovation',
  'In Progress',
]
