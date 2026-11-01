import React from 'react';
import { personalInfo, interests } from '../data/portfolio.js';
import { useReveal } from '../App.jsx';
import './About.css';

function About() {
  const [ref, visible] = useReveal();

  return (
    <section id="about" className="section about" aria-label="About me">
      <div className="container">
        <div ref={ref} className={`about__inner${visible ? ' about__inner--visible' : ''}`}>
          {/* Text */}
          <div className="about__text">
            <p className="section-label">About</p>
            <h2 className="section-title">
              A Little <span>About Me</span>
            </h2>
            <p className="about__desc">{personalInfo.aboutMe}</p>

            {/* Interest Tags */}
            <div className="about__tags" aria-label="Interests">
              {interests.map((tag, i) => (
                <span key={i} className="about__tag">
                  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                    <circle cx="5" cy="5" r="3" fill="var(--mint)" opacity="0.7" />
                  </svg>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Decorative side panel */}
          <div className="about__panel" aria-hidden="true">
            <div className="about__panel-card">
              <div className="about__panel-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </div>
              <p className="about__panel-label">Code Every Day</p>
              <p className="about__panel-sub">Problem solving is a habit</p>
            </div>
            <div className="about__panel-card">
              <div className="about__panel-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <p className="about__panel-label">Always Learning</p>
              <p className="about__panel-sub">DSA, Dev, AI/ML</p>
            </div>
            <div className="about__panel-card">
              <div className="about__panel-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </div>
              <p className="about__panel-label">Open to Intern</p>
              <p className="about__panel-sub">Ready to contribute</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
