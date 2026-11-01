import React from 'react';
import { skills } from '../data/portfolio.js';
import { useReveal } from '../App.jsx';
import './Skills.css';

// Skill icon mapping (SVG paths)
const SKILL_ICONS = {
  'Java': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8.5 3C8.5 3 6 8 8 11c2 3 7 3 7 3s-2.5 5-7.5 5"/><path d="M15.5 21c3-1 5-4 4-7-1-3-5-4-5-4s3-3 2-6"/>
    </svg>
  ),
  'Python': (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.963 3.403 5.963h2.03v-2.868s-.109-3.402 3.35-3.402h5.766s3.24.052 3.24-3.13V3.13S18.28 0 11.914 0zm-3.2 1.812a1.031 1.031 0 1 1 0 2.063 1.031 1.031 0 0 1 0-2.063z"/>
      <path d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826H20.1S24 18.211 24 12.031c0-6.18-3.403-5.963-3.403-5.963h-2.03v2.868s.109 3.402-3.35 3.402H9.451s-3.24-.052-3.24 3.13v5.402S5.72 24 12.086 24zm3.2-1.812a1.031 1.031 0 1 1 0-2.062 1.031 1.031 0 0 1 0 2.062z"/>
    </svg>
  ),
  'JavaScript': (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="none"/><path d="M3 3h18v18H3V3zm10 13.5c0 1.66 1.34 2.5 3 2.5s3-.84 3-2.5V10h-2v6.5c0 .55-.45.5-.5.5s-.5-.17-.5-.5V14h-3zm-6.5 2.4c.5.7 1.35 1.1 2.5 1.1 1.6 0 2.5-.8 2.5-2.1 0-1.2-.75-1.7-1.9-2.15l-.6-.25c-.55-.23-.8-.38-.8-.7 0-.27.2-.47.55-.47.35 0 .6.18.8.5l1.4-.9C10.5 12.52 9.8 12 8.6 12c-1.5 0-2.4.9-2.4 2.05 0 1.15.75 1.65 1.75 2.1l.6.25c.6.26.95.42.95.8 0 .33-.27.55-.75.55-.55 0-.95-.28-1.2-.73L6.5 17.9z"/>
    </svg>
  ),
  'HTML5': (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/>
    </svg>
  ),
  'CSS3': (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.413z"/>
    </svg>
  ),
  'React': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="2.5"/>
      <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(0 12 12)"/>
      <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)"/>
      <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)"/>
    </svg>
  ),
  'Node.js': (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1.85c-.27 0-.55.07-.78.2l-7.44 4.3c-.48.28-.78.8-.78 1.36v8.58c0 .56.3 1.08.78 1.36l1.95 1.12c.95.46 1.27.47 1.7.47 1.38 0 2.17-.84 2.17-2.3V8.19c0-.12-.1-.22-.22-.22H8.5c-.13 0-.23.1-.23.22v8.74c0 .65-.67 1.3-1.76.75l-2.02-1.17a.26.26 0 0 1-.13-.22V7.71c0-.09.04-.17.13-.22l7.44-4.3c.08-.04.17-.04.25 0l7.44 4.3c.09.05.13.13.13.22v8.58c0 .09-.04.17-.13.22l-7.44 4.29c-.08.04-.17.04-.25 0l-1.93-1.13c-.11-.06-.24-.07-.34-.02-.96.54-1.14.61-2.04.87-.22.07-.56.17.13.53l2.52 1.5c.24.14.5.2.79.2.28 0 .55-.07.78-.2l7.44-4.3c.48-.28.78-.8.78-1.36V7.71c0-.56-.3-1.08-.78-1.36L12.78 2.05a1.6 1.6 0 0 0-.78-.2zm4.64 6.65c-2.36 0-3.77 1-3.77 2.66 0 1.8 1.4 2.3 3.65 2.52 2.7.26 2.9.65 2.9 1.17 0 .9-.73 1.3-2.44 1.3-2.15 0-2.63-.54-2.78-1.6a.22.22 0 0 0-.22-.2h-1c-.12 0-.22.1-.22.22 0 1.27.69 2.78 4.22 2.78 2.52 0 3.97-1 3.97-2.73 0-1.72-1.17-2.18-3.63-2.5-2.49-.33-2.9-.5-2.9-1.09 0-.48.21-1.13 2.04-1.13 1.64 0 2.24.35 2.5 1.45.02.11.12.19.23.19h1.02c.06 0 .12-.02.16-.07.05-.05.07-.1.07-.17-.16-1.92-1.44-2.81-3.98-2.81z"/>
    </svg>
  ),
  'Express.js': (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 18.588a1.529 1.529 0 0 1-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 0 1-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 0 1 1.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 0 1 1.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 0 0 0 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 0 0 2.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 0 1-2.589 3.957 6.272 6.272 0 0 1-7.306-.933 6.575 6.575 0 0 1-1.64-3.685c-.063-.28-.13-.556-.138-.834a.88.88 0 0 0-.001-.165zm1.114-.228h9.066c-.064-3.076-2.001-5.258-4.53-5.184-2.673.084-4.359 2.048-4.536 5.184z"/>
    </svg>
  ),
  'SQL': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
    </svg>
  ),
  'SQLite': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      <path d="M15 19.5l3-3" strokeDasharray="2 2"/>
    </svg>
  ),
  'Git': (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.546 10.93L13.067.452a1.55 1.55 0 0 0-2.188 0L8.708 2.627l2.76 2.76a1.838 1.838 0 0 1 2.327 2.341l2.658 2.66a1.838 1.838 0 0 1 1.9 3.039 1.837 1.837 0 0 1-2.6-2.597L13.09 8.048v6.46a1.838 1.838 0 0 1 .49 3.405 1.837 1.837 0 0 1-2.186-2.964 1.838 1.838 0 0 1 1.195-.501v-6.52a1.84 1.84 0 0 1-1-.49L8.854 5.2 2.452 11.6a1.55 1.55 0 0 0 0 2.19l10.48 10.477a1.55 1.55 0 0 0 2.189 0l10.425-10.426a1.55 1.55 0 0 0 0-2.188"/>
    </svg>
  ),
  'GitHub': (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  ),
  'DSA': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>
  ),
  'OOP': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="3" width="8" height="6" rx="1"/>
      <rect x="14" y="3" width="8" height="6" rx="1"/>
      <rect x="8" y="15" width="8" height="6" rx="1"/>
      <path d="M6 9v2a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9"/>
      <line x1="12" y1="13" x2="12" y2="15"/>
    </svg>
  ),
  'FastAPI': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
    </svg>
  ),
  'REST APIs': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
    </svg>
  ),
};

const CATEGORY_COLORS = {
  Language: '#9FFFE0',
  Frontend: '#C7FFE9',
  Backend: '#A8F5D5',
  Database: '#C7FFE9',
  Tool: '#A1ADA8',
  'Core CS': '#4DFF88',
  // Legacy fallbacks
  Web: '#C7FFE9',
  Framework: '#9FFFE0',
  Runtime: '#A8F5D5',
  Concept: '#4DFF88',
};

function SkillCard({ skill, index }) {
  const icon = SKILL_ICONS[skill.name];
  const color = CATEGORY_COLORS[skill.category] || 'var(--mint)';

  return (
    <div
      className="skill-card"
      style={{ animationDelay: `${index * 0.05}s` }}
      role="listitem"
    >
      <div className="skill-card__icon" style={{ color }}>
        {icon || (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="5"/>
          </svg>
        )}
      </div>
      <div>
        <p className="skill-card__name">{skill.name}</p>
        <p className="skill-card__category">{skill.category}</p>
      </div>
    </div>
  );
}

function Skills() {
  const [ref, visible] = useReveal();

  return (
    <section id="skills" className="section skills" aria-label="Skills and technologies">
      <div className="container">
        <div ref={ref} className={`skills__inner${visible ? ' skills__inner--visible' : ''}`}>
          <div className="skills__header">
            <p className="section-label">Skills</p>
            <h2 className="section-title">
              Tools I <span>Work With</span>
            </h2>
            <p className="section-desc">
              Technologies I use to build projects, solve problems, and explore ideas. This list evolves as I continue to learn.
            </p>
          </div>

          <div className="skills__grid" role="list" aria-label="Technology skills">
            {skills.map((skill, i) => (
              <SkillCard key={skill.name} skill={skill} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
