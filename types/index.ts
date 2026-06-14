export interface Project {
  name: string;
  description: string;
  primaryLanguage: string;
  topics: string[];
  stargazersCount: number;
  coverImageUrl: string;
  repoUrl: string;
  homepageUrl: string | null;
  hasCoverImage: boolean;
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  readingTime: number;
  coverImage: string;
  published: boolean;
  content: string;
}

export const PROFICIENCY_LEVELS = ['beginner', 'intermediate', 'advanced'] as const;
export type ProficiencyLevel = (typeof PROFICIENCY_LEVELS)[number];

export interface Skill {
  name: string;
  category: string;
  yearsOfUse: number;
  proficiencyLevel: ProficiencyLevel;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  logoImage: string;
}

export interface Experience {
  role: string;
  organization: string;
  startDate: string;
  endDate: string | null;
  contributions: string[];
  isCurrent: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
  order: number;
}

export interface Stat {
  label: string;
  value: string;
  unit: string;
  chartType: string;
}
