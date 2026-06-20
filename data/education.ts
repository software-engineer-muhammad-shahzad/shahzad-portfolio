export interface Education {
  id: string
  degree: string
  field: string
  institution: string
  location: string
  startYear: string
  endYear: string
  current: boolean
}

export const education: Education[] = [
  {
    id: '1',
    degree: 'Bachelor of Science',
    field: 'Software Engineering',
    institution: 'Virtual University of Pakistan',
    location: 'Pakistan',
    startYear: '2020',
    endYear: '2024',
    current: false,
  },
]
