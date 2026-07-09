export interface Stat {
  id: string
  value: number
  suffix: string
  label: string
  /** When true, display value as-is without count-up (e.g. 100%) */
  exact?: boolean
}

/** Realistic placeholders — replace with verified company metrics */
export const stats: Stat[] = [
  {
    id: 'projects',
    value: 50,
    suffix: '+',
    label: 'Projects Completed',
  },
  {
    id: 'years',
    value: 8,
    suffix: '+',
    label: 'Years of Experience',
  },
  {
    id: 'compliance',
    value: 100,
    suffix: '%',
    label: 'Code-Compliant Engineering',
    exact: true,
  },
]
