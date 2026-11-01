import React from 'react';
import { projects, socialLinks } from '../data/portfolio.js';
import { useReveal } from '../App.jsx';
import './Projects.css';

function TagBadge({ label }) {
  return <span className="project-tag">{label}</span>;
}

function ProjectCard({ project, index }) {
  return (
    <article
      className="project-card"
      style={{ animationDelay: `${index * 0.1}s` }}
      aria-label={`Project: ${project.title}`}
    >
      {/* Header */}
      <div className="project-card__header">
        <span className="project-card__icon" aria-hidden="true">{project.icon}</span>
        {project.isPlaceholder && (
          <span className="project-card__badge">Coming Soon</span>
        )}
      </div>

      {/* Content */}
      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>

        {/* Features list */}
        {project.features && project.features.length > 0 && (
          <ul className="project-card__features" aria-label={`Key features of ${project.title}`}>
            {project.features.map((feature, i) => (
              <li key={i} className="project-card__feature-item">
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" style={{ flexShrink: 0, marginTop: '3px' }}>
                  <circle cx="5" cy="5" r="3" fill="var(--mint)" opacity="0.7" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        )}

        {/* Tags */}
        <div className="project-card__tags" aria-label="Technologies used">
          {project.tags.map(tag => (
            <TagBadge key={tag} label={tag} />
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="project-card__actions">
        {/* Live Demo — primary prominent button */}
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary project-card__btn"
            aria-label={`Open live demo of ${project.title}`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            Live Demo
          </a>
        )}

        {/* GitHub — smaller secondary ghost button */}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost project-card__btn project-card__btn--sm"
            aria-label={`View ${project.title} source on GitHub`}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </a>
        )}
      </div>
    </article>
  );
}

function Projects() {
  const [ref, visible] = useReveal();

  return (
    <section id="projects" className="section projects" aria-label="Featured projects">
      <div className="container">
        <div ref={ref} className={`projects__inner${visible ? ' projects__inner--visible' : ''}`}>
          <div className="projects__header">
            <p className="section-label">Projects</p>
            <h2 className="section-title">
              Things I've <span>Built</span>
            </h2>
            <p className="section-desc">
              A selection of full-stack and data-driven projects I've built — each one reflecting real problem-solving, hands-on development, and continuous learning.
            </p>
          </div>

          {/* Grid */}
          <div className="projects__grid" role="list" aria-label="Project cards">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>

          {/* CTA */}
          <div className="projects__cta">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              aria-label="View all projects on GitHub"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              Explore More on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
