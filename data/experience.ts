export interface Experience {
  id: string
  company: string
  role: string
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Freelance'
  startDate: string
  endDate: string
  current: boolean
  location: string
  responsibilities: string[]
  achievements: string[]
  techStack: string[]
}

export const experiences: Experience[] = [
  {
    id: '1',
    company: 'TERABIT IT',
    role: 'Full-Stack Developer',
    type: 'Full-time',
    startDate: 'Jun 2024',
    endDate: 'Present',
    current: true,
    location: 'Rawalpindi, Pakistan',
    responsibilities: [
      'Sole engineer on a production-grade Healthcare Clinic Management Super Admin Platform — built with Next.js and Firebase, owning the complete architecture end-to-end',
      'Built a separate Clinic Admin Panel for branch-level staff with role-scoped access and real-time Firestore synchronization',
      'Engineered multi-branch clinic management, user administration, and RBAC covering Super Admin, Branch Manager, and Clinic Staff roles',
      'Built clinic approval and onboarding workflows with full CRUD operations for clinic lifecycle management',
      'Developed invoice approval and change-request flows with audit-ready status tracking',
      'Designed Firestore collections for multi-tenant data isolation with Firebase Security Rules enforcing per-role access boundaries',
      'Implemented secure Firebase Authentication with custom claims for server-side route protection in Next.js App Router',
    ],
    achievements: [
      'Delivered full production Super Admin Platform and Admin Panel as sole engineer — from database schema to deployed UI',
      'Real-time Firestore sync keeps all connected admin sessions updated without polling',
      'RBAC prevents any cross-tenant data access — zero unauthorized access incidents post-launch',
      'Both platforms live in production serving real clinic operations',
    ],
    techStack: ['Next.js', 'TypeScript', 'Firebase Auth', 'Firestore', 'Firebase Storage', 'Cloud Functions', 'Firebase Security Rules', 'Tailwind CSS', 'React Query'],
  },
  {
    id: '2',
    company: 'VEEIVS PVT LTD',
    role: 'Full-Stack Developer',
    type: 'Full-time',
    startDate: 'Mar 2025',
    endDate: 'Mar 2026',
    current: false,
    location: 'Remote',
    responsibilities: [
      'Sole frontend engineer on SpeedTech Lights — migrated a legacy jQuery automotive e-commerce storefront to Next.js with SSR-powered catalog, dynamic filtering, PayPal checkout, and PDF invoicing',
      'Collaborated as core frontend engineer on CareWinners — a production-grade Full-Stack Non-Medicated Care Services Marketplace built with React.js and Django',
      'Built dual-sided marketplace (caregiver + care-seeker) with complex multi-step appointment scheduling and role-based routing',
      'Integrated real-time WebSocket chat with Firebase and LiveSocket for low-latency in-app messaging between caregivers and clients',
      'Implemented Stripe payment pipeline covering subscription plans, one-time payments, and invoice generation',
      'Built interactive Recharts analytics dashboards and live agent tracking for platform-wide operational visibility',
      'Used React Query, Redux Toolkit, and React Hook Form + Zod across deeply nested multi-form workflows',
    ],
    achievements: [
      'SpeedTech Lights live at speedtechlights.com — full jQuery-to-Next.js migration delivered as sole frontend engineer',
      'CareWinners live at portal.carewinners.com — dual-sided marketplace serving real caregivers and care-seekers',
      'WebSocket + Firebase chat delivering sub-100ms message latency in production',
      'Stripe payment pipeline fully operational — subscriptions and one-time payments processing in production',
    ],
    techStack: ['Next.js', 'React.js', 'TypeScript', 'Django', 'Django REST Framework', 'WebSockets', 'Firebase', 'Stripe', 'React Query', 'Redux Toolkit', 'Recharts', 'Tailwind CSS'],
  },
  {
    id: '3',
    company: 'Outscalers',
    role: 'Full-Stack Developer',
    type: 'Full-time',
    startDate: 'Aug 2022',
    endDate: 'Aug 2023',
    current: false,
    location: 'Remote',
    responsibilities: [
      'Developed and shipped multiple real-time communication solutions covering AI-powered chatbots, user-to-user WebSocket messaging, and a multi-agent support system',
      'Built an intelligent AI chatbot with LLM integration that automates user interactions and escalates to human agents based on confidence scoring',
      'Engineered a multi-agent support system with dynamic agent assignment based on real-time availability and queue management',
      'Developed an admin interface for monitoring active chats, responding to customer queries, and managing agent assignments in real time',
      'Implemented chat persistence, typing indicators, online/offline presence, and notification system across all chat modes',
      'Managed WebSocket connection state across Next.js App Router with a singleton context provider persisted across route transitions',
    ],
    achievements: [
      'AI chatbot autonomously handles routine queries — significantly reduced agent workload post-launch',
      'Multi-agent system ensures no chat goes unattended with dynamic queue and assignment management',
      'Sub-100ms message delivery latency achieved across user-to-user and bot conversations in production',
      'Platform live at chatbotsystem.vercel.app — real-time communication operational',
    ],
    techStack: ['Next.js', 'React.js', 'TypeScript', 'JavaScript', 'WebSockets', 'AI/LLM Integration', 'Tailwind CSS', 'REST APIs'],
  },
  {
    id: '4',
    company: 'Freelance / Independent Projects',
    role: 'Frontend Developer',
    type: 'Freelance',
    startDate: 'Jan 2021',
    endDate: 'Jul 2022',
    current: false,
    location: 'Remote',
    responsibilities: [
      'Built and shipped responsive React.js web applications from Figma designs with pixel-perfect accuracy',
      'Implemented complex UI patterns — data tables (TanStack Table), charts, multi-step forms, and infinite scroll',
      'Integrated REST APIs and managed client state with React Query, Redux Toolkit, and Context API',
      'Optimized Core Web Vitals achieving Lighthouse scores above 90 across all delivered projects',
      'Worked with UI libraries including Ant Design, Material UI, Shadcn UI, and Tailwind CSS',
    ],
    achievements: [
      'Shipped 10+ production-grade frontend applications across diverse business domains',
      'Reduced page load times by 40–60% through lazy loading, code splitting, and image optimization',
      'Built foundational skills in React, TypeScript, and Django that enabled progression to full-stack roles',
    ],
    techStack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'React Query', 'Ant Design', 'Shadcn UI', 'TanStack Table'],
  },
]
