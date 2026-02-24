export interface WorkExperience {
  role: string
  company: string
  period: string
  description?: string
}

export interface Education {
  degree: string
  institution: string
  period: string
  courses?: string[]
}

export interface Skills {
  frontend: string[]
  backend: string[]
  tools: string[]
}

export const workExperience: WorkExperience[] = [
  {
    role: 'Full Stack Developer',
    company: 'Modell Aachen',
    period: 'Sep 2024 – Present',
  },
  {
    role: 'Frontend Developer',
    company: 'Modell Aachen',
    period: 'Jul 2023 – Aug 2024',
  },
  {
    role: 'Frontend Developer',
    company: 'TLK Energy',
    period: 'Nov 2019 – Jun 2023',
    description:
      'Built a React/TypeScript web interface for thermodynamics simulations — enabling clients to visualize and optimize system performance for buildings and machines.',
  },
]

export const education: Education[] = [
  {
    degree: 'M.Sc. Computer Science',
    institution: 'RWTH Aachen University',
    period: '2020 – 2022',
    courses: ['Data Science', 'Machine Learning', 'Text Mining', 'Web Mining', 'Social Data Science'],
  },
  {
    degree: 'B.Sc. Computer Science',
    institution: 'RWTH Aachen University',
    period: '2017 – 2020',
    courses: ['Computer Graphics', 'Web Technologies', 'Functional Programming', 'Numerical Mathematics'],
  },
]

export const skills: Skills = {
  frontend: ['React', 'Vue', 'TypeScript', 'Nuxt', 'Astro'],
  backend: ['Elixir', 'Python', 'Perl', 'FastAPI'],
  tools: ['Git', 'Docker', 'Pygame'],
}
