import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Navbar from '../components/Navbar.jsx';
import { navItems, socialLinks } from '../data/portfolio.js';

describe('Navbar component', () => {
  it('renders brand identity, navigation links, and Hire Me CTA', () => {
    render(<Navbar />);

    expect(screen.getByLabelText('Main navigation')).toBeInTheDocument();
    expect(screen.getByLabelText('Back to top')).toHaveTextContent('NINGANNA');

    for (const item of navItems) {
      const links = screen.getAllByRole('link', { name: item.label });
      expect(links.length).toBeGreaterThanOrEqual(1);
      expect(links[0]).toHaveAttribute('href', item.href);
    }

    const hireMeLink = screen.getByRole('link', { name: 'Email Ninganna' });
    expect(hireMeLink).toHaveAttribute('href', socialLinks.email);
  });

  it('toggles mobile drawer state and body scroll lock on hamburger click', async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    const toggleBtn = screen.getByRole('button', { name: 'Open menu' });
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggleBtn);
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute(
      'aria-expanded',
      'true'
    );
    expect(document.body.style.overflow).toBe('hidden');

    await user.click(screen.getByRole('button', { name: 'Close menu' }));
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
    expect(document.body.style.overflow).toBe('');
  });

  it('scrolls smoothly to target section when present and does not throw when absent', async () => {
    const user = userEvent.setup();
    const targetSection = document.createElement('section');
    targetSection.id = 'projects';
    const scrollSpy = vi.fn();
    targetSection.scrollIntoView = scrollSpy;
    document.body.appendChild(targetSection);

    render(<Navbar />);

    const projectsLinks = screen.getAllByRole('link', { name: 'Projects' });
    await user.click(projectsLinks[0]);
    expect(scrollSpy).toHaveBeenCalledWith({ behavior: 'smooth' });

    // Negative case: missing section in DOM should fail gracefully without throwing
    const aboutLinks = screen.getAllByRole('link', { name: 'About' });
    await expect(user.click(aboutLinks[0])).resolves.not.toThrow();

    document.body.removeChild(targetSection);
  });
});
