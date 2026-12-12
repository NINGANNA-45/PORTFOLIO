import React from 'react';
import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from '../App.jsx';
import { personalInfo, projects, skills } from '../data/portfolio.js';

describe('Portfolio App integration & UI behavior', () => {
  it('renders all sections, projects, skills, profiles, and contact details', () => {
    render(<App />);

    // Hero
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Building Ideas Into Reality.'
    );
    expect(screen.getByRole('status', { name: personalInfo.availabilityLabel })).toBeInTheDocument();
    const resumeLink = screen.getByRole('link', { name: 'Download resume PDF' });
    expect(resumeLink).toHaveAttribute('href', personalInfo.resumeUrl);
    expect(resumeLink).toHaveAttribute('download', 'Ninganna_Pundalik_Resume.pdf');

    // Skills
    const skillsList = screen.getByRole('list', { name: 'Technology skills' });
    for (const skill of skills) {
      expect(within(skillsList).getByText(skill.name)).toBeInTheDocument();
    }

    // Projects
    for (const project of projects) {
      const card = screen.getByRole('article', { name: `Project: ${project.title}` });
      expect(card).toBeInTheDocument();
      const demoLink = within(card).getByRole('link', {
        name: `Open live demo of ${project.title}`,
      });
      expect(demoLink).toHaveAttribute('href', project.demoUrl);
      expect(demoLink).toHaveAttribute('rel', 'noopener noreferrer');
    }

    // Contact & Footer
    const emailLink = screen.getByRole('link', {
      name: `Send email to ${personalInfo.email}`,
    });
    expect(emailLink).toHaveAttribute('href', `mailto:${personalInfo.email}`);
    expect(screen.getByRole('contentinfo')).toHaveTextContent(personalInfo.displayName);
  });

  it('scrolls to Projects and Contact sections when Hero action buttons are clicked', async () => {
    const user = userEvent.setup();
    render(<App />);

    const projectsSection = document.getElementById('projects');
    const contactSection = document.getElementById('contact');
    const projectsScrollSpy = vi.fn();
    const contactScrollSpy = vi.fn();
    projectsSection.scrollIntoView = projectsScrollSpy;
    contactSection.scrollIntoView = contactScrollSpy;

    await user.click(screen.getByRole('button', { name: 'Scroll to projects section' }));
    expect(projectsScrollSpy).toHaveBeenCalledWith({ behavior: 'smooth' });

    await user.click(screen.getByRole('button', { name: 'Scroll to contact section' }));
    expect(contactScrollSpy).toHaveBeenCalledWith({ behavior: 'smooth' });
  });

  it('reveals sections when IntersectionObserver fires and skips animation for reduced motion', () => {
    // Negative + positive IntersectionObserver check
    const callbacks = [];
    const disconnectSpy = vi.fn();
    vi.spyOn(window, 'IntersectionObserver').mockImplementation(function (cb) {
      callbacks.push(cb);
      return {
        observe: vi.fn(),
        unobserve: vi.fn(),
        disconnect: disconnectSpy,
      };
    });

    const { container } = render(<App />);
    const aboutInner = container.querySelector('.about__inner');
    expect(aboutInner).not.toHaveClass('about__inner--visible');

    // Non-intersecting entry keeps section hidden
    act(() => {
      callbacks.forEach((cb) => cb([{ isIntersecting: false }]));
    });
    expect(aboutInner).not.toHaveClass('about__inner--visible');

    // Intersecting entry reveals section
    act(() => {
      callbacks.forEach((cb) => cb([{ isIntersecting: true }]));
    });
    expect(aboutInner).toHaveClass('about__inner--visible');
    expect(disconnectSpy).toHaveBeenCalled();

    // Reduced-motion mode reveals immediately without waiting for observer
    vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const reducedRender = render(<App />);
    expect(reducedRender.container.querySelector('.about__inner')).toHaveClass(
      'about__inner--visible'
    );
  });
});
