import * as React from 'react';

import BlogPreviewSection from '@/components/sections/BlogPreviewSection';
import CertificationsSection from '@/components/sections/CertificationsSection';
import ContactSection from '@/components/sections/ContactSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import FAQSection from '@/components/sections/FAQSection';
import HeroSection from '@/components/sections/HeroSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import SkillsSection from '@/components/sections/SkillsSection';
import StatsSection from '@/components/sections/StatsSection';
import { getPortfolioRepos, REVALIDATE_INTERVAL } from '@/lib/github';
import { getAllPosts } from '@/lib/posts';

export const revalidate = REVALIDATE_INTERVAL;

/**
 * Home page server component that fetches dynamic projects and blog posts
 * at build time, and renders the single-scroll sections.
 */
export default async function Home(): Promise<React.JSX.Element> {
  const [projects, posts] = await Promise.all([getPortfolioRepos(), getAllPosts(true)]);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'İsmail Yahya',
    url: siteUrl,
    image: `${siteUrl}/favicon.ico`,
    jobTitle: 'Full Stack Developer & AI Engineer',
    sameAs: ['https://github.com/ismail-yahya'],
    knowsAbout: [
      'Web Development',
      'Software Engineering',
      'Artificial Intelligence',
      'Full Stack Development',
      'React',
      'Next.js',
      'TypeScript',
    ],
  };

  return (
    <main className="mx-auto max-w-5xl px-6 py-24 flex flex-col gap-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <HeroSection />
      <StatsSection />
      <ProjectsSection projects={projects} />
      <SkillsSection />
      <CertificationsSection />
      <ExperienceSection />
      <BlogPreviewSection posts={posts} />
      <FAQSection />
      <ContactSection />
    </main>
  );
}
