import { type Skill } from '@/types';

export const skills: Skill[] = [
  // Languages
  { name: 'TypeScript', category: 'Languages' },
  { name: 'JavaScript', category: 'Languages' },
  { name: 'Python', category: 'Languages' },
  { name: 'SQL', category: 'Languages' },

  // Front-End
  { name: 'React', category: 'Front-End' },
  { name: 'Next.js', category: 'Front-End' },
  { name: 'Tailwind CSS', category: 'Front-End' },
  { name: 'Framer Motion', category: 'Front-End' },

  // Back-End & Databases
  { name: 'Node.js', category: 'Back-End' },
  { name: 'NestJS', category: 'Back-End' },
  { name: 'FastAPI', category: 'Back-End' },
  { name: 'PostgreSQL', category: 'Back-End' },
  { name: 'Supabase', category: 'Back-End' },

  // ML & AI
  { name: 'TensorFlow', category: 'ML & AI' },
  { name: 'PyTorch', category: 'ML & AI' },
  { name: 'OpenCV', category: 'ML & AI' },
  { name: 'MediaPipe', category: 'ML & AI' },
  { name: 'Google Gemini API', category: 'ML & AI' },

  // Tools & Workflow
  { name: 'Git & GitHub', category: 'Tools & Workflow' },
  { name: 'Docker', category: 'Tools & Workflow' },
  { name: 'Turborepo', category: 'Tools & Workflow' },
];
