import React, { useEffect, useState } from 'react';
import { personalInfo, socialLinks } from '../data/portfolio.js';
import './Hero.css';

// Terminal lines that appear one-by-one
const TERMINAL_LINES = [
  { prompt: '>', text: 'const developer = {', color: 'var(--text-primary)' },
  { prompt: ' ', text: '  name: "Ninganna Pundalik",', color: '#9FFFE0' },
  { prompt: ' ', text: '  degree: "B.Tech CSE",', color: '#9FFFE0' },
  { prompt: ' ', text: '  stack: ["React", "Node.js", "Java"],', color: '#9FFFE0' },
  { prompt: ' ', text: '  loves: ["DSA", "Full-Stack", "AI/ML"],', color: '#9FFFE0' },
  { prompt: ' ', text: '  isAvailable: true', color: '#4DFF88' },
  { prompt: '>', text: '};', color: 'var(--text-primary)' },
  { prompt: '>', text: 'developer.start();', color: '#C7FFE9' },
];

function TerminalWindow() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [cursorBlink, setCursorBlink] = useState(true);

  useEffect(() => {
    if (visibleLines < TERMINAL_LINES.length) {
      const t = setTimeout(() => setVisibleLines(v => v + 1), 350);
      return () => clearTimeout(t);
    }
  }, [visibleLines]);

  return (
    <div className="terminal" aria-label="Developer terminal illustration" aria-hidden="true">
      {/* Window chrome */}
      <div className="terminal__header">
        <div className="terminal__dots">
          <span className="terminal__dot terminal__dot--red" />
          <span className="terminal__dot terminal__dot--yellow" />
          <span className="terminal__dot terminal__dot--green" />
        </div>
        <span className="terminal__title">developer.js</span>
      </div>
      {/* Body */}
      <div className="terminal__body">
        <div className="terminal__line terminal__line--comment">
          <span className="terminal__num">1</span>
          <span style={{ color: '#6B7974' }}>// — Ninganna Pundalik —</span>
        </div>
        {TERMINAL_LINES.map((line, i) => (
          <div
            key={i}
            className={`terminal__line${i < visibleLines ? ' terminal__line--visible' : ''}`}
          >
            <span className="terminal__num">{i + 2}</span>
            <span className="terminal__prompt" style={{ color: 'var(--mint)', opacity: 0.5 }}>
              {line.prompt === '>' ? '›' : ' '}
            </span>
            <span style={{ color: line.color, fontFamily: 'var(--font-mono)' }}>{line.text}</span>
          </div>
        ))}
        {/* Cursor */}
        <div className="terminal__line terminal__line--visible" style={{ marginTop: '0.25rem' }}>
          <span className="terminal__num">{TERMINAL_LINES.length + 2}</span>
          <span className="terminal__prompt" style={{ color: 'var(--mint)', opacity: 0.5 }}>›</span>
          <span className="terminal__cursor" />
        </div>
      </div>
      {/* Decorative mint glow */}
      <div className="terminal__glow" />
    </div>
  );
}

function AvailabilityBadge() {
  const { isAvailableForInternship, availabilityLabel } = personalInfo;
  if (!isAvailableForInternship) return null;

  return (
    <div className="availability-badge" role="status" aria-label={availabilityLabel}>
      <span className="availability-dot" aria-hidden="true" />
      <span className="availability-text">{availabilityLabel}</span>
    </div>
  );
}

function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="hero" aria-label="Introduction">
      {/* Background elements */}
      <div className="hero__bg-grid" aria-hidden="true" />
      <div className="hero__bg-radial" aria-hidden="true" />

      <div className="container hero__inner">
        {/* Left: Content */}
        <div className="hero__content">
          <p className="hero__eyebrow animate-fade-up">
            HELLO, WORLD! I'M NINGANNA SHIRASHYAD.....
          </p>

          <h1 className="hero__heading animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Building{' '}
            <span className="hero__heading-highlight">Ideas Into Reality.</span>
          </h1>

          <p className="hero__desc animate-fade-up" style={{ animationDelay: '0.2s' }}>
            {personalInfo.intro}
          </p>

          <div className="hero__badge-wrap animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <AvailabilityBadge />
          </div>

          <div className="hero__actions animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <button
              className="btn btn-primary"
              onClick={() => scrollTo('projects')}
              aria-label="Scroll to projects section"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
              Explore My Projects
            </button>
            <a
              href={personalInfo.resumeUrl}
              download="Ninganna_Pundalik_Resume.pdf"
              className="btn btn-outline"
              aria-label="Download resume PDF"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download Resume
            </a>
            <button
              className="btn btn-ghost"
              onClick={() => scrollTo('contact')}
              aria-label="Scroll to contact section"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              Contact Me
            </button>
          </div>
        </div>

        {/* Right: Terminal */}
        <div className="hero__visual animate-fade" style={{ animationDelay: '0.5s' }}>
          <TerminalWindow />
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero__scroll-hint" aria-hidden="true">
        <div className="hero__scroll-line" />
        <span>scroll</span>
      </div>
    </section>
  );
}

export default Hero;
