import { type Experience } from '@/types';

export const experience: Experience[] = [
  {
    role: 'Volunteer Front-End Developer',
    organization: 'Tech Initiatives for Volunteer Teams',
    startDate: '2026-04-01',
    endDate: null,
    contributions: [
      'Contributed as part of a small tech team building and maintaining digital platforms supporting volunteer organizations, including public-facing websites, admin dashboards, and supporting backends.',
      'Built and maintained the admin CMS dashboard using Next.js, TanStack Query, and Zod, with full CRUD functionality and type-safe form validation via React Hook Form.',
    ],
    isCurrent: true,
  },
  {
    role: 'Full Stack Developer Intern',
    organization: 'Entegre Yazılım',
    startDate: '2026-01-01',
    endDate: '2026-06-15',
    contributions: [
      'Developed a production REST API for the Seydişehir Chamber of Commerce, migrating a legacy PHP system to a modern Node.js and TypeScript stack while fully preserving the existing MySQL schema.',
      'Architected a Repository Pattern abstraction layer that translated legacy SQL logic into type-safe Knex.js queries, improving maintainability and eliminating direct SQL exposure across the codebase.',
      'Built an async audit middleware logging all CRUD operations automatically with zero impact on API response times.',
    ],
    isCurrent: false,
  },
  {
    role: 'Freelance Full Stack Developer',
    organization: 'Self-employed',
    startDate: '2025-08-01',
    endDate: '2025-10-31',
    contributions: [
      'Delivered Khottwa Academy, a full-featured multi-role LMS platform, in collaboration with a client over approximately two months.',
      'Architected role-based route segmentation for Student, Teacher, and Admin roles using Next.js Route Groups and nested layouts, reducing bundle size and eliminating unnecessary cross-role re-renders.',
      'Built a custom localStorage abstraction layer for exam state persistence, ensuring student progress survived connectivity loss without data corruption.',
    ],
    isCurrent: false,
  },
];
