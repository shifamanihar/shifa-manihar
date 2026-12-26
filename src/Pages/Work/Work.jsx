
import React, { useState } from 'react';
import './Work.css';

const WORK_ROWS = [
  {
    rowClass: 'nx-work-row-wide-left',
    items: [
      {
        id: 'provistaar',
        title: 'PRO Vistaar — Interior Design Website',
        subtitle: 'React.js, Vite, JavaScript, CSS',
        videoSrc: '/images/provistaar.mp4',
        techStack: ['React.js', 'Vite', 'JavaScript', 'CSS3', 'Admin CMS'],
        highlights: [
          'Developed a responsive interior design website with reusable components, navigation, services, and portfolio sections.',
          'Implemented an admin dashboard management system for managing website content and related operations.',
        ],
        liveUrl: 'https://pro-vistaar.vercel.app/',
        githubUrl: 'https://github.com/shifamanihar/pro-vistaar',
      },
      {
        id: 'aeloria',
        title: 'AELORIA — AI-Powered Learning Platform',
        subtitle: 'MERN Stack • Full-Stack Web Application',
        videoSrc: '/images/aloria.mp4',
        techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT'],
        highlights: [
          'Developed an AI-powered programming and technology learning platform with complete client and server applications.',
          'Includes secure user authentication, course management, student dashboard, and an admin dashboard for platform management.',
        ],
        liveUrl: 'https://aeloria-five.vercel.app/',
        githubUrl: 'https://github.com/Hudakhan979/AELORIA',
      },
    ],
  },
  {
    rowClass: 'nx-work-row-wide-right',
    items: [
      {
        id: 'crm-support',
        title: 'AI Support CRM — Customer Management System',
        subtitle: 'React.js, Node.js • Intelligent Support Portal',
        videoSrc: '/images/crm.mp4',
        techStack: ['React.js', 'AI Support Workflows', 'Ticket Management', 'Dashboard UI'],
        highlights: [
          'Built an AI-assisted Customer Relationship Management and support ticketing dashboard for streamlined client resolution.',
          'Features real-time ticket tracking, automated support categorization, and responsive analytics views.',
        ],
        liveUrl: 'https://crm-support-sm19.vercel.app/',
        githubUrl: 'https://github.com/shifamanihar/ai-support-crm',
      },
      {
        id: 'jannah-candle-vibes',
        title: 'Jannah Candle Vibes — Handcrafted Storefront',
        subtitle: 'React.js, E-Commerce UI • Product Showcase',
        videoSrc: '/images/jannahcandlevibe.mp4',
        techStack: ['React.js', 'Responsive E-Commerce', 'Product Gallery', 'Modern CSS'],
        highlights: [
          'Designed and developed a modern e-commerce storefront for handcrafted floral candles, diyas, and gift bouquets.',
          'Features curated product collections, smooth browsing experience, and mobile-first responsive design.',
        ],
        liveUrl: 'https://jannahcandlevibes.vercel.app/',
        githubUrl: 'https://github.com/shifamanihar/jannah-candle-vibes',
      },
    ],
  },
  {
    rowClass: 'nx-work-row-wide-left',
    items: [
      {
        id: 'siteforce',
        title: 'SiteForce — Labour Attendance Suite',
        subtitle: 'Next.js, TypeScript • Workforce Management',
        videoSrc: '/images/labourmanagement.mp4',
        techStack: ['Next.js', 'TypeScript', 'Attendance Tracking', 'Payroll & Logs'],
        highlights: [
          'High-fidelity Labour Attendance Management System built with Next.js and TypeScript for multi-site workforce tracking.',
          'Streamlines daily contractor check-ins, attendance analytics, and site workforce reporting.',
        ],
        liveUrl: 'https://siteforce-labour-suite.vercel.app/',
        githubUrl: 'https://github.com/shifamanihar/labour-attendance-prototype',
      },
      {
        id: 'spotify',
        title: 'Spotify Music Player — Web Audio App',
        subtitle: 'HTML5, CSS3, JavaScript • Interactive UI',
        videoSrc: '/images/spotify.mp4',
        techStack: ['HTML5 Audio', 'CSS3', 'JavaScript ES6', 'Responsive UI'],
        highlights: [
          'Modern Spotify-inspired music player featuring background playback, media controls, and instant search functionality.',
          'Built with pure HTML, CSS, and JavaScript with a sleek responsive interface.',
        ],
        liveUrl: 'https://spotify-music-player-nine.vercel.app/',
        githubUrl: 'https://github.com',
      },
    ],
  },
  {
    rowClass: 'nx-work-row-wide-right',
    items: [
      {
        id: 'rjcollege',
        title: 'RJ College Chatbot — Academic Field Project',
        subtitle: 'JavaScript • University of Mumbai B.Sc. IT',
        videoSrc: '/images/rjcollege.mp4',
        techStack: ['JavaScript', 'Chatbot UI', 'B.Sc. IT Practical', 'Netlify'],
        highlights: [
          'Interactive college assistant chatbot developed as a TY B.Sc. IT field project at Ramniranjan Jhunjhunwala College (Autonomous), Mumbai.',
          'Helps students quickly access college information, courses, and campus guidance.',
        ],
        liveUrl: 'https://rjcollege-chatbot.netlify.app/',
        githubUrl: 'https://github.com/shifamanihar/My-Field-Project-',
      },
      {
        id: 'nebula-admin',
        title: 'Nebula Admin Panel — Management Dashboard',
        subtitle: 'React.js • Internship Production Dashboard',
        videoSrc: '/images/nebulaadmin.mp4',
        techStack: ['React.js', 'REST APIs', 'Reusable UI', 'Dashboard Interfaces'],
        highlights: [
          'Developed responsive administrative dashboard interfaces and reusable UI components during my React Developer internship at Nebula IT.',
          'Worked on frontend performance optimization, API integration, and structured data views.',
        ],
        liveUrl: '',
        githubUrl: 'https://github.com',
      },
    ],
  },
  {
    rowClass: 'nx-work-row-wide-left',
    items: [
      {
        id: 'nebula-main-site',
        title: 'Nebulait — EdTech & IT Services Platform',
        subtitle: 'React.js • Production Web Application',
        videoSrc: '/images/nebula.mp4',
        techStack: ['React.js', 'Component Architecture', 'Responsive UI', 'Vercel'],
        highlights: [
          'Built and maintained the official Nebulait EdTech & IT Services web platform during my Frontend React Developer internship.',
          'Implemented responsive service pages, smooth user navigation, and modern UI layouts.',
        ],
        liveUrl: 'https://nebula-main-site.vercel.app/',
        githubUrl: 'https://github.com/nebulaiit/Nebula-Main-Site',
      },
      {
        id: 'ai-learning-hub',
        title: 'AI Learning Hub — Interactive AI Portal',
        subtitle: 'AI Web Development • InAmigos Foundation Project',
        videoSrc: '/images/Aihub.mp4',
        techStack: ['AI Web Tools', 'Responsive Design', 'Interactive Learning'],
        highlights: [
          'Developed an AI-focused learning hub showcasing structured AI resources, interactive modules, and modern web UX.',
          'Created as part of practical AI web development deliverables with clean documentation and live deployment.',
        ],
        liveUrl: 'https://ai-learning-hub-d6lw.b12sites.com/',
        githubUrl: 'https://docs.google.com/document/d/1cVnmBWY0d_PjiPiS8QUaIWMdY9xrGNy3jvOLeqbMLs0/edit?tab=t.0',
        repoLabel: 'Project Documentation',
      },
    ],
  },
];

export default function Work() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <section className="nx-work-section" id="work">
        <div className="nx-work-container">

          {/* Section Header */}
          <div className="nx-work-header">
            <span className="nx-work-kicker">OUR WORK</span>
            <h2 className="nx-work-title">Our Latest Creative Work</h2>
          </div>

          {/* Alternating Asymmetric Rows */}
          <div className="nx-work-rows">
            {WORK_ROWS.map((row, rowIndex) => (
              <div key={rowIndex} className={row.rowClass}>
                {row.items.map((project) => (
                  <article
                    key={project.id}
                    className="nx-work-card"
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="nx-work-media-box">
                      <video
                        src={project.videoSrc}
                        autoPlay
                        muted
                        loop
                        playsInline
                      />

                      <span className="nx-work-hover-pill">
                        <i className="fas fa-info-circle"></i> View Details &amp; Links
                      </span>
                    </div>

                    <div className="nx-work-caption">
                      <h4>{project.title}</h4>
                      <p>{project.subtitle}</p>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>

          {/* View All Repositories Button */}
          <div className="nx-work-footer-cta">
            <a
              href="https://github.com/shifamanihar"
              target="_blank"
              rel="noopener noreferrer"
              className="nx-github-all-btn"
            >
              <i className="fab fa-github"></i> Explore All 11 Repositories on GitHub
            </a>
          </div>

        </div>
      </section>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="nx-proj-modal-overlay"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="nx-proj-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="nx-proj-modal-header">
              <h3>{selectedProject.title}</h3>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>

            <div className="nx-proj-modal-body">
              <video
                src={selectedProject.videoSrc}
                controls
                autoPlay
                muted
                loop
                playsInline
              />

              <h4>{selectedProject.subtitle}</h4>

              <div className="nx-proj-modal-highlights">
                {selectedProject.highlights.map((highlight, index) => (
                  <p key={index}>{highlight}</p>
                ))}
              </div>

              <div className="nx-proj-modal-tech">
                <h4>Technologies Used</h4>

                <div>
                  {selectedProject.techStack.map((tech, index) => (
                    <span key={index}>{tech}</span>
                  ))}
                </div>
              </div>

              <div className="nx-proj-modal-links">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fas fa-external-link-alt"></i>{' '}
                    Live Project Demo
                  </a>
                )}

                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className={selectedProject.repoLabel ? 'fas fa-file-alt' : 'fab fa-github'}></i>{' '}
                    {selectedProject.repoLabel || 'GitHub Repository'}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
