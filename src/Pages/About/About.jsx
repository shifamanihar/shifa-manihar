import React, { useState } from 'react';
import './About.css';

export default function About() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <>
      <section className="nx-about-section" id="about">
        <div className="nx-about-container">
          {/* LEFT COLUMN: Compact Circular Avatar + Key Profile Highlights Card */}
          <div className="nx-about-media-wrap">
            <div className="nx-about-dots-decor" aria-hidden="true"></div>

            <div className="nx-about-profile-card">
              {/* Top Profile Header with Compact Circular Image */}
              <div className="nx-profile-top-row">
                <div className="nx-avatar-ring">
                  <img
                    src="/images/profile.jpg.png"
                    alt="Shifa Manihar — SHIFNEX Technologies"
                  />
                </div>

                <div className="nx-profile-badge-info">
                  <span className="nx-status-pill">
                    <span className="nx-status-dot"></span> Open to Opportunities
                  </span>
                  <h3>Shifa Manihar</h3>
                  <p>Mumbai, Maharashtra, India</p>
                </div>
              </div>

              {/* Clean Highlights Grid Filling the Card Space */}
              <div className="nx-profile-highlights-grid">
                <div className="nx-highlight-tile">
                  <div className="nx-tile-icon pink" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                      <path d="M6 12v5c3 3 9 3 12 0v-5" />
                    </svg>
                  </div>
                  <div>
                    <strong>9.6 SGPA (A+)</strong>
                    <span>TY B.Sc. IT · RJ College</span>
                  </div>
                </div>

                <div className="nx-highlight-tile">
                  <div className="nx-tile-icon purple" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                      <rect x="2" y="7" width="20" height="14" rx="2" />
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    </svg>
                  </div>
                  <div>
                    <strong>2 Internships</strong>
                    <span>Nebula IT &amp; InAmigos</span>
                  </div>
                </div>

                <div className="nx-highlight-tile">
                  <div className="nx-tile-icon cyan" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" />
                    </svg>
                  </div>
                  <div>
                    <strong>10+ Live Projects</strong>
                    <span>MERN, React &amp; Next.js</span>
                  </div>
                </div>

                <div className="nx-highlight-tile">
                  <div className="nx-tile-icon amber" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                      <path d="M4 22h16" />
                      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                    </svg>
                  </div>
                  <div>
                    <strong>4x 1st Prize</strong>
                    <span>Tech &amp; IoT Competitions</span>
                  </div>
                </div>
              </div>

              {/* Core Stack Strip */}
              <div className="nx-profile-stack-bar">
                <span>React.js</span>
                <span>Next.js</span>
                <span>Node.js</span>
                <span>MongoDB</span>
                <span>TypeScript</span>
              </div>
            </div>

            <div className="nx-about-stripes-decor" aria-hidden="true"></div>
          </div>

          {/* RIGHT COLUMN: Exact Niwax Layout */}
          <div className="nx-about-content">
            <span className="nx-about-kicker">ABOUT ME</span>
            <h2 className="nx-about-name">Shifa Manihar</h2>
            <p className="nx-about-role">
              Recruiter & Software Engineering Focused &amp; Full-Stack ReactJS Developer
            </p>

            <p className="nx-about-quote-text">
              <span className="nx-quote-mark open" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </span>
              I am a final-year B.Sc. Information Technology student at Ramniranjan Jhunjhunwala College (Autonomous), University of Mumbai, maintaining a 9.6 SGPA alongside hands-on software development internships at Nebula IT and InAmigos Foundation. As a Full-Stack and MERN Developer, I specialize in building fast, responsive React.js and Next.js interfaces, secure Node.js & Express REST APIs, and scalable web applications—including AELORIA, AI Support CRM, PRO Vistaar, and SiteForce—that solve real-world problems with clean code and intuitive UI/UX.
              <span className="nx-quote-mark close" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.57-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v10h9.983z" />
                </svg>
              </span>
            </p>

            {/* Explore Resume Button -> Opens Resume Preview & Download Modal */}
            <button
              type="button"
              className="nx-explore-resume-btn"
              onClick={() => setIsResumeOpen(true)}
            >
              Explore Resume <span>&#8250;</span>
            </button>
          </div>
        </div>
      </section>

      {/* Resume Preview & Download Modal (/images/Shifa_Manihar_Resume.pdf) */}
      {isResumeOpen && (
        <div
          className="nx-resume-overlay"
          onClick={() => setIsResumeOpen(false)}
        >
          <div
            className="nx-resume-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="nx-resume-modal-header">
              <h3>Shifa Manihar — Curriculum Vitae (Preview)</h3>

              <div className="nx-resume-header-actions">
                <a
                  href="/images/Shifa_Manihar_Resume.pdf"
                  download="Shifa_Manihar_Resume.pdf"
                  className="nx-resume-download-btn"
                >
                  Download CV
                </a>
                <button
                  type="button"
                  className="nx-resume-close-btn"
                  onClick={() => setIsResumeOpen(false)}
                  aria-label="Close Resume Preview"
                >
                  &times;
                </button>
              </div>
            </div>

            <div className="nx-resume-viewer-body">
              <iframe
                src="/images/Shifa_Manihar_Resume.pdf"
                title="Shifa Manihar Resume Preview"
                className="nx-resume-iframe"
              />
            </div>

            <div className="nx-resume-modal-footer">
              <span className="nx-resume-footer-note">
                Want an offline copy? Click Download PDF to save directly.
              </span>
              <a
                href="/images/Shifa_Manihar_Resume.pdf"
                download="Shifa_Manihar_Resume.pdf"
                className="nx-resume-download-btn"
              >
                Download PDF
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
