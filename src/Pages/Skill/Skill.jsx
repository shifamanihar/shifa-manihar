import React, { useState } from 'react';
import './Skill.css';

const FILTER_TABS = [
  { id: 'all', label: 'All Skills' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'data', label: 'Data & Databases' },
  { id: 'tools', label: 'Tools & AI' },
];

const SKILLS_DATA = [
  // FRONTEND
  {
    id: 'react',
    name: 'React.js',
    category: 'frontend',
    categoryLabel: 'Frontend',
    level: 95,
    description: 'Reusable component architecture, hooks, state management, and production dashboards.',
    iconBg: '#eef6ff',
    iconColor: '#0284c7',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <circle cx="12" cy="12" r="2.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(30 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(150 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(90 12 12)" />
      </svg>
    ),
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'frontend',
    categoryLabel: 'Frontend',
    level: 88,
    description: 'Modern server-rendered & high-fidelity web apps like SiteForce Labour Suite.',
    iconBg: '#f1f5f9',
    iconColor: '#050748',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M9 15V9l7 9M15 9v5" />
      </svg>
    ),
  },
  {
    id: 'javascript',
    name: 'JavaScript (ES6+)',
    category: 'frontend',
    categoryLabel: 'Frontend',
    level: 92,
    description: 'Async/await, REST API integration, DOM manipulation, and interactive web logic.',
    iconBg: '#fef9c3',
    iconColor: '#ca8a04',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M10 15v-4M14 15c1.5 0 2-.8 2-1.8 0-1.2-2-1.2-2-2.4 0-.8.6-1.3 1.8-1.3" />
      </svg>
    ),
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    categoryLabel: 'Frontend',
    level: 85,
    description: 'Strongly-typed React & Next.js interfaces for scalable SaaS dashboards.',
    iconBg: '#e0f2fe',
    iconColor: '#0369a1',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M7 9h6M10 9v7M15 16c1.4 0 2-.7 2-1.6 0-1.1-2-1.1-2-2.2 0-.7.6-1.2 1.7-1.2" />
      </svg>
    ),
  },
  {
    id: 'html-css',
    name: 'HTML5 & CSS3',
    category: 'frontend',
    categoryLabel: 'Frontend',
    level: 96,
    description: 'Pixel-accurate layouts, Flexbox, CSS Grid, animations, and cross-browser UI.',
    iconBg: '#fdf2f5',
    iconColor: '#e60072',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },

  // BACKEND
  {
    id: 'nodejs-express',
    name: 'Node.js & Express.js',
    category: 'backend',
    categoryLabel: 'Backend',
    level: 88,
    description: 'RESTful APIs, JWT authentication, middleware, and scalable MERN server architecture.',
    iconBg: '#ecfdf5',
    iconColor: '#059669',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2" />
        <path d="M12 12v10M12 12l9-5M12 12L3 7" />
      </svg>
    ),
  },
  {
    id: 'java',
    name: 'Core Java & OOP',
    category: 'backend',
    categoryLabel: 'Backend',
    level: 84,
    description: 'Object-oriented programming, data structures, and University of Mumbai B.Sc. IT coursework.',
    iconBg: '#fff7ed',
    iconColor: '#ea580c',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
        <line x1="6" y1="2" x2="6" y2="4" />
        <line x1="10" y1="2" x2="10" y2="4" />
        <line x1="14" y1="2" x2="14" y2="4" />
      </svg>
    ),
  },

  // MOBILE
  {
    id: 'mobile-responsive',
    name: 'Mobile-First Responsive UI',
    category: 'mobile',
    categoryLabel: 'Mobile',
    level: 95,
    description: 'Adaptive touch-friendly layouts, fluid grids, and mobile browser optimization.',
    iconBg: '#f3e8ff',
    iconColor: '#7e22ce',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="6" y="2" width="12" height="20" rx="2.5" />
        <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    id: 'react-native',
    name: 'React Native & PWA',
    category: 'mobile',
    categoryLabel: 'Mobile',
    level: 80,
    description: 'Cross-platform mobile components, progressive web apps, and mobile media controls.',
    iconBg: '#eef2ff',
    iconColor: '#4338ca',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M9 7h6M9 11h6M9 15h4" />
      </svg>
    ),
  },

  // DATA & DATABASES
  {
    id: 'mongodb',
    name: 'MongoDB & Mongoose',
    category: 'data',
    categoryLabel: 'Data & Databases',
    level: 89,
    description: 'NoSQL schema modeling, MongoDB Atlas cloud clusters, aggregation, and CRUD APIs.',
    iconBg: '#ecfdf5',
    iconColor: '#15803d',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
  },
  {
    id: 'sql-dbms',
    name: 'SQL & Relational DBMS',
    category: 'data',
    categoryLabel: 'Data & Databases',
    level: 86,
    description: 'Relational database design, normalized tables, joins, and structured querying.',
    iconBg: '#e0f2fe',
    iconColor: '#0284c7',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="3" y1="15" x2="21" y2="15" />
        <line x1="9" y1="9" x2="9" y2="21" />
      </svg>
    ),
  },

  // TOOLS & AI
  {
    id: 'git-github',
    name: 'Git & GitHub',
    category: 'tools',
    categoryLabel: 'Tools & AI',
    level: 92,
    description: 'Version control, branching workflows, pull requests, and 11+ public repositories.',
    iconBg: '#f1f5f9',
    iconColor: '#050748',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="18" cy="18" r="3" />
        <circle cx="6" cy="6" r="3" />
        <path d="M13 6h3a2 2 0 0 1 2 2v7" />
        <line x1="6" y1="9" x2="6" y2="21" />
      </svg>
    ),
  },
  {
    id: 'vercel-netlify',
    name: 'Vercel, Netlify & Vite',
    category: 'tools',
    categoryLabel: 'Tools & AI',
    level: 94,
    description: 'Fast Vite bundling, CI/CD cloud deployments, environment variables, and live hosting.',
    iconBg: '#fdf2f5',
    iconColor: '#e60072',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="12 3 22 20 2 20 12 3" />
      </svg>
    ),
  },
  {
    id: 'ai-gemini',
    name: 'Gemini AI & Web Chatbots',
    category: 'tools',
    categoryLabel: 'Tools & AI',
    level: 90,
    description: 'Integrating AI assistants and smart support flows in AELORIA, AI CRM, and RJ Chatbot.',
    iconBg: '#f3e8ff',
    iconColor: '#673ab7',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
  },
  {
    id: 'figma-uiux',
    name: 'UI/UX & Wireframing',
    category: 'tools',
    categoryLabel: 'Tools & AI',
    level: 91,
    description: 'User-centered layouts, design systems, interactive prototypes, and clean typography.',
    iconBg: '#fff1f2',
    iconColor: '#e11d48',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
];

export default function Skill() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredSkills =
    activeTab === 'all'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === activeTab);

   return (
    <section className="nx-skill-section" id="skills">
      <div className="nx-skill-container">
        {/* Section Header */}
        <div className="nx-skill-header">
          <span className="nx-skill-kicker">TECHNICAL ARSENAL</span>

          <h2 className="nx-skill-title">
            My <span>Skills</span> &amp; Core Technologies
          </h2>

          <p className="nx-skill-subtitle">
            Technologies, frameworks, and tools I use to build scalable
            full-stack web applications, responsive mobile interfaces, and AI
            solutions.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="nx-skill-tabs" role="tablist">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`nx-skill-tab-btn ${
                activeTab === tab.id ? 'active' : ''
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Filtered Skills Grid */}
        <div className="nx-skill-grid">
          {filteredSkills.map((skill) => (
            <div className="nx-skill-card" key={skill.id}>
              <div
                className="nx-skill-icon-box"
                style={{
                  backgroundColor: skill.iconBg,
                  color: skill.iconColor,
                }}
                aria-hidden="true"
              >
                {skill.icon}
              </div>

              <div className="nx-skill-card-content">
                <div className="nx-skill-card-heading">
                  <h3 className="nx-skill-name">{skill.name}</h3>
                  <span className="nx-skill-category">
                    {skill.categoryLabel}
                  </span>
                </div>

                <p className="nx-skill-description">
                  {skill.description}
                </p>

                <div className="nx-skill-progress">
                  <div className="nx-skill-progress-info">
                    <span>Proficiency</span>
                    <span>{skill.level}%</span>
                  </div>

                  <div className="nx-skill-bar">
                    <div
                      className="nx-skill-bar-fill"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}