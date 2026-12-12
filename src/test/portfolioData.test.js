import { describe, expect, it } from 'vitest';
import {
  interests,
  navItems,
  personalInfo,
  profiles,
  projects,
  skills,
  socialLinks,
} from '../data/portfolio.js';

describe('portfolio configuration integrity', () => {
  it('defines valid navigation anchors matching portfolio sections', () => {
    const hrefs = navItems.map((item) => item.href);
    expect(hrefs).toEqual(['#about', '#skills', '#projects', '#profiles', '#contact']);
    for (const item of navItems) {
      expect(item.label.trim().length).toBeGreaterThan(0);
      expect(item.href.startsWith('#')).toBe(true);
    }
  });

  it('contains consistent contact email and external profile links', () => {
    expect(personalInfo.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(socialLinks.email).toBe(`mailto:${personalInfo.email}`);
    expect(socialLinks.github).toMatch(/^https:\/\/github\.com\//);
    expect(socialLinks.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\//);
    expect(socialLinks.leetcode).toMatch(/^https:\/\/leetcode\.com\//);
  });

  it('provides non-placeholder projects with valid repository and demo URLs', () => {
    expect(projects.length).toBeGreaterThanOrEqual(3);
    for (const project of projects) {
      expect(project.isPlaceholder).toBe(false);
      expect(project.title.trim().length).toBeGreaterThan(0);
      expect(project.tags.length).toBeGreaterThan(0);
      expect(project.features.length).toBeGreaterThan(0);
      expect(project.githubUrl).toMatch(/^https:\/\//);
      expect(project.demoUrl).toMatch(/^https:\/\//);
    }
  });

  it('defines non-empty skills, interests, and coding profiles', () => {
    expect(skills.length).toBeGreaterThan(0);
    expect(interests.length).toBeGreaterThan(0);
    expect(profiles.length).toBeGreaterThanOrEqual(3);
    for (const skill of skills) {
      expect(skill.name.trim().length).toBeGreaterThan(0);
      expect(skill.category.trim().length).toBeGreaterThan(0);
    }
  });
});
