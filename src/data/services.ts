export type ServiceIcon =
  | 'PenTool'
  | 'Ruler'
  | 'ClipboardList'
  | 'HardHat'
  | 'Hammer'

export interface Service {
  id: string
  title: string
  description: string
  icon: ServiceIcon
}

export const services: Service[] = [
  {
    id: 'design',
    title: 'Design & Planning',
    description:
      'Concept development, architectural design, and detailed planning tailored to your site, budget, and timeline.',
    icon: 'PenTool',
  },
  {
    id: 'structural',
    title: 'Structural Engineering',
    description:
      'Code-compliant structural analysis and engineering for residential, commercial, and industrial builds.',
    icon: 'Ruler',
  },
  {
    id: 'pm',
    title: 'Project Management',
    description:
      'End-to-end coordination — schedules, subcontractors, inspections — so nothing falls through the cracks.',
    icon: 'ClipboardList',
  },
  {
    id: 'delivery',
    title: 'Construction Delivery',
    description:
      'On-site execution with quality checkpoints at every phase. Built right, built on time.',
    icon: 'HardHat',
  },
  {
    id: 'renovation',
    title: 'Renovation & Retrofit',
    description:
      'Upgrades and structural modifications that respect existing architecture while meeting modern standards.',
    icon: 'Hammer',
  },
]
