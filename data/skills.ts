export interface Skill {
  name: string
  level: number
}

export interface SkillCategory {
  category: string
  icon: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Frontend',
    icon: '⚡',
    skills: [
      { name: 'React.js', level: 95 },
      { name: 'Next.js', level: 93 },
      { name: 'TypeScript', level: 88 },
      { name: 'JavaScript (ES6+)', level: 95 },
      { name: 'jQuery', level: 80 },
    ],
  },
  {
    category: 'UI & Styling',
    icon: '🎨',
    skills: [
      { name: 'Tailwind CSS', level: 94 },
      { name: 'HTML / CSS / SCSS', level: 95 },
      { name: 'Bootstrap', level: 90 },
      { name: 'Ant Design', level: 85 },
      { name: 'Material UI', level: 83 },
      { name: 'Shadcn UI', level: 87 },
      { name: 'Chakra UI', level: 80 },
      { name: 'Figma', level: 100 },
      { name: 'TanStack Table', level: 85 },
    ],
  },
  {
    category: 'Backend & Database',
    icon: '🛠',
    skills: [
      { name: 'Python / Django', level: 88 },
      { name: 'FastAPI / Flask', level: 82 },
      { name: 'Node.js', level: 78 },
      { name: 'REST APIs', level: 92 },
      { name: 'Firebase (Auth / Firestore / Storage)', level: 90 },
      { name: 'PostgreSQL', level: 83 },
      { name: 'MongoDB / Prisma', level: 80 },
      { name: 'SQLite', level: 85 },
    ],
  },
  {
    category: 'State Management & Tools',
    icon: '🔧',
    skills: [
      { name: 'React Query (TanStack)', level: 90 },
      { name: 'Redux / Redux Toolkit', level: 88 },
      { name: 'Zustand', level: 84 },
      { name: 'Context API', level: 92 },
      { name: 'Git / GitHub', level: 93 },
      { name: 'Docker', level: 75 },
      { name: 'Postman / Swagger', level: 88 },
    ],
  },
  {
    category: 'Soft Skills',
    icon: '🤝',
    skills: [
      { name: 'Problem Solving', level: 95 },
      { name: 'Communication (Urdu, Pashto, English)', level: 92 },
      { name: 'Leadership', level: 88 },
      { name: 'Mentoring', level: 85 },
      { name: 'Critical Thinking', level: 92 },
      { name: 'Time Management', level: 90 },
      { name: 'Ownership & Accountability', level: 95 },
      { name: 'Continuous Learning', level: 98 },
      { name: 'Team Collaboration', level: 93 },
      { name: 'Eager to Face New Challenges', level: 99 },
    ],
  },
]

export const techStack = [
  'React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Django',
  'FastAPI', 'Firebase', 'PostgreSQL', 'MongoDB', 'React Query',
  'Redux Toolkit', 'Zustand', 'Node.js', 'Shadcn UI', 'Docker',
]
