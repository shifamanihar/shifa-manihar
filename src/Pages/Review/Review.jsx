
import React, { useState, useEffect } from 'react';
import './Review.css';

const CERTIFICATES_LIST = [
  // 2026
  { id: 1, title: 'Certificate #01', issuer: 'University of Mumbai 2026', src: '/images/1.webp', type: 'image' },
  { id: 2, title: 'Certificate #02', issuer: 'Nebula EdTech & IT • React Development 2026', src: '/images/2.webp', type: 'image' },
  { id: 14, title: 'InAmigos Internship', issuer: 'Technical Fest • 1 st Prize 2026', src: '/images/14.webp', type: 'image' },
  { id: 23, title: 'Certificate #23', issuer: 'Annual Sports Day • Volunteering', src: '/images/23.webp', type: 'image' },
  { id: 3, title: 'Certificate #03', issuer: 'Philo-Fest 2026 • Department of Philosophy', src: '/images/3.webp', type: 'image' },
  { id: 4, title: 'Certificate #04', issuer: 'InAmigos Foundation • Internship 2026', src: '/images/4.webp', type: 'image' },
  { id: 5, title: 'Certificate #05', issuer: 'Technical Fest • 1 st Prize 2026', src: '/images/5.webp', type: 'image' },
  { id: 6, title: 'Certificate #06', issuer: 'Department of Philosophy • Seminar 2026', src: '/images/6.webp', type: 'image' },
  { id: 15, title: 'Nebula IT Internship', issuer: 'Philo-Fest 2026• 1 st Prize', src: '/images/15.webp', type: 'image' },
  { id: 16, title: 'Certificate #16', issuer: 'Certificate of Appreciation 2026', src: '/images/16.webp', type: 'image' },
  { id: 17, title: 'Certificate #17', issuer: 'Philo-Fest 2026 • 1 st Prize', src: '/images/17.webp', type: 'image' },
  { id: 18, title: 'Certificate #18', issuer: 'Certificate of Appreciation Good Educator 2026', src: '/images/18.webp', type: 'image' },
  { id: 19, title: 'Certificate #19', issuer: 'Philo-Fest 2026 • 1 st Prize', src: '/images/19.webp', type: 'image' },

  // 2025
  { id: 7, title: 'Certificate #07', issuer: 'Participation • Academic Event 2025', src: '/images/7.webp', type: 'image' },
  { id: 11, title: 'Certificate #11', issuer: 'Participation • Academic Event 2025', src: '/images/11.webp', type: 'image' },
  { id: 20, title: 'Certificate #20', issuer: 'RJ College 2025 • Placement Cell', src: '/images/20.webp', type: 'image' },

  // 2024
  { id: 8, title: 'Certificate #08', issuer: 'University • Certificate of Participation 2024', src: '/images/8.webp', type: 'image' },
  { id: 9, title: 'Certificate #09', issuer: 'Academic Achievement 2024', src: '/images/9.webp', type: 'image' },
  { id: 10, title: 'Certificate #10', issuer: 'Certificate of Appreciation 2024', src: '/images/10.webp', type: 'image' },
  { id: 12, title: 'Certificate #12', issuer: 'Certificate of Participation 2024', src: '/images/12.webp', type: 'image' },
  { id: 13, title: 'Certificate #13', issuer: 'Poster Making Competition 2024', src: '/images/13.webp', type: 'image' },
  { id: 22, title: 'Certificate #22', issuer: 'Eden Jr College 2024 • 2nd Prize', src: '/images/22.webp', type: 'image' },

  // 2023
  { id: 21, title: 'Certificate #21', issuer: 'Eden Jr College 2023 • 1st Prize', src: '/images/21.webp', type: 'image' },
  { id: 24, title: 'Certificate #24', issuer: 'Eden Jr College 2023 • 1st Prize', src: '/images/24.webp', type: 'image' },
];

const ENDORSEMENTS = [
  {
    id: 'nebula-review',
    tag: 'Internship Mentorship',
    author: 'Nebula IT Engineering Team',
    role: 'Frontend (React.js) Internship Mentor',
    quote:
      'Shifa consistently delivered clean, reusable React.js components and responsive admin dashboard interfaces ahead of schedule. Her attention to UI detail and API integration stood out throughout her internship.',
  },
  {
    id: 'provistaar-review',
    tag: 'Client Web Platform',
    author: 'PRO Vistaar Solutions',
    role: 'Interior Design Platform Project',
    quote:
      'The website and admin content management system built by Shifa gave our interior design portfolio a sleek, modern digital presence that works smoothly across mobile and desktop devices.',
  },
  {
    id: 'inamigos-review',
    tag: 'AI & Web Development',
    author: 'InAmigos Foundation (IAF)',
    role: 'AI Web Development Internship',
    quote:
      'A proactive and fast learner who combined AI tools with modern web development practices to turn practical project requirements into polished, user-friendly interfaces.',
  },
  {
    id: 'rj-faculty-review',
    tag: 'Academic Leadership',
    author: 'Department of IT — RJ College',
    role: 'TY B.Sc. IT Class Representative & Field Project',
    quote:
      'Maintaining a 9.6 SGPA while leading as Class Representative and building practical student tools like the RJ College Chatbot reflects Shifa’s dedication and technical leadership.',
  },
];

export default function Review() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ENDORSEMENTS.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? ENDORSEMENTS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % ENDORSEMENTS.length);
  };

  const currentReview = ENDORSEMENTS[activeIndex];

  // Two identical certificate sets create a seamless infinite carousel.
  // Each set contains 3 rows and all 24 original certificates.
  const renderCertificateGroup = (groupIndex) => (
    <div
      className="nx-cert-loop-group"
      key={`certificate-group-${groupIndex}`}
      aria-hidden={groupIndex === 1 ? 'true' : undefined}
    >
      {CERTIFICATES_LIST.map((cert) => (
        <div
          key={`${groupIndex}-${cert.id}`}
          className="nx-cert-wall-item"
          onClick={() => cert.src && setSelectedCert(cert)}
          role="button"
          tabIndex={groupIndex === 1 ? -1 : 0}
          onKeyDown={(e) => {
            if (
              groupIndex === 0 &&
              (e.key === 'Enter' || e.key === ' ')
            ) {
              e.preventDefault();
              if (cert.src) setSelectedCert(cert);
            }
          }}
        >
          <div className="nx-cert-thumb-frame">
            <div className="nx-cert-thumb-inner">
              {cert.type === 'image' && (
                <img
                  src={cert.src}
                  alt={cert.title}
                  loading="lazy"
                />
              )}

              {cert.type === 'pdf' && (
                <div className="nx-cert-pdf-thumb">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#e60072"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                  <span>PDF Certificate</span>
                </div>
              )}
            </div>
          </div>

          <span className="nx-cert-wall-caption">
            {cert.issuer}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <>
      <section className="nx-review-section" id="review">
        <div className="nx-review-container">

          {/* Section Header */}
          <div className="nx-review-header">
            <span className="nx-review-kicker">
              VERIFIED CREDENTIALS
            </span>

            <h2 className="nx-review-title">
              My <span>Certifications</span> &amp; Achievements
            </h2>

            <p className="nx-review-subtitle">
              Click on any certificate below to view the verified credential in
              full screen.
            </p>
          </div>

          {/* Automatic Infinite Certificate Carousel */}
          <div className="nx-cert-carousel-viewport">
            <div className="nx-cert-carousel-track">
              {renderCertificateGroup(0)}
              {renderCertificateGroup(1)}
            </div>
          </div>

          {/* Testimonials */}
          <div className="nx-testimonial-wrapper">

            <div className="nx-testimonial-left">
              <span className="nx-review-kicker">
                FEEDBACK &amp; IMPACT
              </span>

              <h3>What Mentors &amp; Collaborators Say</h3>

              <p>
                From production ReactJS dashboards at Nebula IT to full-stack
                MERN platforms and college leadership, here is feedback from
                teams I have worked with.
              </p>

              <div className="nx-review-controls">
                <button
                  type="button"
                  className="nx-rev-arrow-btn"
                  onClick={handlePrev}
                  aria-label="Previous review"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>

                <button
                  type="button"
                  className="nx-rev-arrow-btn"
                  onClick={handleNext}
                  aria-label="Next review"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="nx-luxury-quote-card">
              <svg
                className="nx-watermark-quote"
                width="74"
                height="74"
                viewBox="0 0 24 24"
                fill="#050748"
                aria-hidden="true"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>

              <span className="nx-endorsement-category">
                {currentReview.tag}
              </span>

              <p className="nx-luxury-quote-text">
                &ldquo;{currentReview.quote}&rdquo;
              </p>

              <div className="nx-luxury-author-footer">
                <div className="nx-author-meta">
                  <div
                    className="nx-verified-emblem"
                    aria-hidden="true"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>

                  <div>
                    <h5>{currentReview.author}</h5>
                    <span>{currentReview.role}</span>
                  </div>
                </div>

                <div className="nx-review-dots">
                  {ENDORSEMENTS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`nx-rev-dot ${
                        idx === activeIndex ? 'active' : ''
                      }`}
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View review ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Existing Certificate Popup */}
      {selectedCert && (
        <div
          className="nx-cert-modal-overlay"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="nx-cert-modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="nx-cert-floating-close"
              onClick={() => setSelectedCert(null)}
              aria-label="Close certificate"
            >
              &times;
            </button>

            {selectedCert.type === 'pdf' ? (
              <iframe
                src={selectedCert.src}
                title={selectedCert.title}
                width="100%"
                height="100%"
              />
            ) : (
              <img
                src={selectedCert.src}
                alt={selectedCert.title}
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}
