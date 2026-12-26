import React from 'react';
import './Journey.css';

const EXPERIENCE_ITEMS = [
  {
    id: 'cr-rj',
    role: 'Class Representative (CR)',
    organization: 'Ramniranjan Jhunjhunwala College (Autonomous) · Part-time',
    period: 'Jun 2026 – Present',
    location: 'Mumbai, Maharashtra, India · On-site',
    isCurrent: true,
    points: [
      'Represent the TY B.Sc. Information Technology class and coordinate academic communication between students and faculty.',
    ],
  },
  {
    id: 'inamigos',
    role: 'AI Web Development Intern',
    organization: 'InAmigos Foundation (IAF) · Full-time',
    period: 'Jun 2026 – Aug 2026 · 3 mos',
    location: 'Mumbai, Maharashtra, India · Hybrid',
    isCurrent: false,
    points: [
      'Applied AI and modern web development concepts to build practical web modules and assigned frontend tasks.',
    ],
  },
  {
    id: 'nebula-it',
    role: 'React Developer Intern',
    organization: 'NEBULAIIT EDTECH & IT SERVICE · Full-time',
    period: 'Mar 2025 – Jun 2025 · 4 mos',
    location: 'Mumbai Metropolitan Region · Remote',
    isCurrent: false,
    points: [
      'Developed responsive React.js web applications and reusable UI components.',
      'Worked on frontend performance optimization, REST API integration, and administrative dashboard interfaces.',
    ],
  },
  {
    id: 'mvp-science',
    role: 'Science Teacher & Communicator',
    organization: 'Marathi Vidnyan Parishad · Part-time',
    period: 'Mar 2025 – Jun 2025 · 4 mos',
    location: 'Mumbai, Maharashtra, India · On-site',
    isCurrent: false,
    points: [
      'Conducted hands-on science education activities and practical demonstrations for students.',
    ],
  },
];

const EDUCATION_ITEMS = [
  {
    id: 'bsc-it',
    degree: 'Bachelor of Science in Information Technology (B.Sc. IT)',
    institution: 'Ramniranjan Jhunjhunwala College (Autonomous), Mumbai',
    period: 'Expected Graduation: 2027',
    grade: 'Current SGPA: 9.6 (A+)',
    details: [
      'University of Mumbai curriculum covering Full-Stack Web Development, DBMS, Data Structures, Java, and AI.',
      'Completed 120+ hours of University Extension Work and led technical fest initiatives.',
    ],
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC) — Science',
    institution: 'Eden High School & Jr. College, Mumbai',
    period: 'Jun 2022 – Mar 2024',
    grade: 'Grade: A+ (67%)',
    details: [
      'Focused on scientific, analytical, and mathematical foundations.',
    ],
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Gulshan E Islam Urdu High School, Mumbai',
    period: 'Graduated: 2022',
    grade: 'Percentage: 84.20%',
    details: [
      'Completed secondary education with distinction in mathematics and science.',
    ],
  },
];

export default function Journey() {
  return (
    <section className="nx-journey-section" id="journey">
      <div className="nx-journey-container">
        {/* Section Header */}
        <div className="nx-journey-header">
          <span className="nx-journey-kicker">MY JOURNEY</span>
          <h2 className="nx-journey-title">
            Professional <span>Experience</span> &amp; Academic Milestones
          </h2>
          <p className="nx-journey-subtitle">
            A timeline of my industry internships, leadership roles, and
            computer science education in Mumbai.
          </p>
        </div>

        {/* Two-Column Timeline Grid */}
        <div className="nx-journey-columns">
          {/* LEFT COLUMN: EXPERIENCE */}
          <div>
            <div className="nx-journey-col-heading">
              <div className="nx-col-icon-badge" aria-hidden="true">
                {/* Crisp Briefcase SVG Logo */}
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
              </div>
              <h3>Experience &amp; Internships</h3>
            </div>

            <div className="nx-timeline-list">
              {EXPERIENCE_ITEMS.map((item) => (
                <article key={item.id} className="nx-timeline-card">
                  <span className="nx-timeline-dot" aria-hidden="true"></span>

                  <div className="nx-timeline-meta">
                    <span className="nx-date-pill">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                      {item.period}
                    </span>
                    {item.isCurrent && (
                      <span className="nx-present-pill">Present</span>
                    )}
                  </div>

                  <h4 className="nx-timeline-role">{item.role}</h4>
                  <p className="nx-timeline-org">{item.organization}</p>
                  <p className="nx-timeline-loc">{item.location}</p>

                  <ul className="nx-timeline-points">
                    {item.points.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: EDUCATION */}
          <div>
            <div className="nx-journey-col-heading">
              <div className="nx-col-icon-badge edu" aria-hidden="true">
                {/* Crisp Graduation Cap SVG Logo */}
                <svg
                  width="23"
                  height="23"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <h3>Education</h3>
            </div>

            <div className="nx-timeline-list">
              {EDUCATION_ITEMS.map((edu) => (
                <article key={edu.id} className="nx-timeline-card edu-card">
                  <span className="nx-timeline-dot" aria-hidden="true"></span>

                  <div className="nx-timeline-meta">
                    <span className="nx-date-pill">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                      {edu.period}
                    </span>
                    <span className="nx-grade-pill">{edu.grade}</span>
                  </div>

                  <h4 className="nx-timeline-role">{edu.degree}</h4>
                  <p className="nx-timeline-org">{edu.institution}</p>

                  <ul className="nx-timeline-points" style={{ marginTop: '10px' }}>
                    {edu.details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
