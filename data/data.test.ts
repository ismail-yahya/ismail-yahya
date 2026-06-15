import { describe, it, expect } from 'vitest';

import { certifications } from './certifications';
import { experience } from './experience';
import { faq } from './faq';
import { skills } from './skills';
import { stats } from './stats';

describe('static data files validation', () => {
  it('should validate skills.ts conforms to Skill schema', () => {
    expect(skills.length).toBeGreaterThan(0);
    skills.forEach((skill) => {
      expect(typeof skill.name).toBe('string');
      expect(typeof skill.category).toBe('string');
    });
  });

  it('should validate certifications.ts conforms to Certification schema', () => {
    expect(certifications.length).toBeGreaterThan(0);
    certifications.forEach((cert) => {
      expect(typeof cert.title).toBe('string');
      expect(typeof cert.issuer).toBe('string');
      expect(cert.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(typeof cert.credentialUrl).toBe('string');
      expect(typeof cert.logoImage).toBe('string');
    });
  });

  it('should validate experience.ts conforms to Experience schema', () => {
    expect(experience.length).toBeGreaterThan(0);
    experience.forEach((exp) => {
      expect(typeof exp.role).toBe('string');
      expect(typeof exp.organization).toBe('string');
      expect(exp.startDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (exp.endDate !== null) {
        expect(exp.endDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
      expect(Array.isArray(exp.contributions)).toBe(true);
      exp.contributions.forEach((contrib) => {
        expect(typeof contrib).toBe('string');
      });
      expect(typeof exp.isCurrent).toBe('boolean');
    });
  });

  it('should validate faq.ts conforms to FaqItem schema', () => {
    expect(faq.length).toBeGreaterThan(0);
    faq.forEach((item) => {
      expect(typeof item.question).toBe('string');
      expect(typeof item.answer).toBe('string');
      expect(typeof item.order).toBe('number');
    });
  });

  it('should validate stats.ts conforms to Stat schema', () => {
    expect(stats.length).toBeGreaterThan(0);
    stats.forEach((stat) => {
      expect(typeof stat.label).toBe('string');
      expect(typeof stat.value).toBe('string');
      expect(typeof stat.unit).toBe('string');
      expect(typeof stat.chartType).toBe('string');
    });
  });
});
