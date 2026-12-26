
import React, { useState } from 'react';
import './Services.css';

export default function Services() {
  const [isHireModalOpen, setIsHireModalOpen] = useState(false);

  return (
    <>
      <section className="nx-services-section" id="services">
        <div className="nx-services-container">
          <div className="nx-services-bento-grid">
            {/* 1. FEATURED PURPLE CARD */}
            <div className="nx-srv-card nx-srv-featured nx-bento-wide">
              <h3>MY DEVELOPMENT EXPERTISE</h3>
              <p>
                I specialize in frontend and full-stack web development,
                building responsive ReactJS applications, interactive
                dashboards, REST APIs, and user-friendly digital experiences.
              </p>
              <a href="#work" className="nx-srv-learn-link">
                Explore My Work <span>&#8250;</span>
              </a>
            </div>

            {/* 2. WEB DEVELOPMENT CARD */}
            <div className="nx-srv-card nx-srv-pastel-1">
              <div className="nx-srv-inner">
                <div className="nx-srv-icon-box" aria-hidden="true">
                  <svg viewBox="0 0 64 64" width="60" height="60">
                    <rect x="6" y="10" width="52" height="44" rx="6" fill="#ff7eb3" />
                    <rect x="6" y="20" width="52" height="34" rx="4" fill="#ffffff" />
                    <circle cx="13" cy="15" r="2" fill="#ffffff" />
                    <circle cx="19" cy="15" r="2" fill="#ffffff" />
                    <circle cx="25" cy="15" r="2" fill="#ffffff" />
                    <rect x="13" y="27" width="16" height="10" rx="2" fill="#7c4dff" />
                    <rect x="33" y="27" width="18" height="4" rx="2" fill="#cbd5e1" />
                    <rect x="33" y="34" width="14" height="4" rx="2" fill="#cbd5e1" />
                    <rect x="13" y="42" width="38" height="5" rx="2" fill="#ffbd84" />
                  </svg>
                </div>

                <h4 className="nx-srv-title">Web Development</h4>
                <ul className="nx-srv-tags">
                  <li>REACTJS</li>
                  <li>HTML5</li>
                  <li>CSS3</li>
                  <li>JS</li>
                </ul>
                <p className="nx-srv-hover-desc">
                  I build responsive, interactive, and user-friendly websites
                  using ReactJS, modern JavaScript, and clean frontend
                  development practices.
                </p>
              </div>
            </div>

            {/* 3. FULL-STACK & APIs CARD */}
            <div className="nx-srv-card nx-srv-pastel-2">
              <div className="nx-srv-inner">
                <div className="nx-srv-icon-box" aria-hidden="true">
                  <svg viewBox="0 0 64 64" width="60" height="60">
                    <rect x="10" y="24" width="44" height="30" rx="4" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
                    <path d="M8 14h48l4 10H4l4-10z" fill="#00bcd4" />
                    <path d="M16 14l2 10h10l-1-10H16zm21 0l-1 10h10l2-10H37z" fill="#ff4081" />
                    <rect x="18" y="32" width="12" height="22" rx="2" fill="#ffd54f" />
                    <rect x="35" y="32" width="12" height="12" rx="2" fill="#7c4dff" />
                  </svg>
                </div>

                <h4 className="nx-srv-title">Full-Stack Development</h4>
                <ul className="nx-srv-tags">
                  <li>NODE.JS</li>
                  <li>EXPRESS</li>
                  <li>MONGODB</li>
                  <li>REST API</li>
                </ul>
                <p className="nx-srv-hover-desc">
                  I develop full-stack web applications, backend APIs,
                  authentication systems, and database-driven platforms using
                  the MERN stack.
                </p>
              </div>
            </div>

            {/* 4. UI/UX & DASHBOARD DESIGN CARD */}
            <div className="nx-srv-card nx-srv-pastel-3">
              <div className="nx-srv-inner">
                <div className="nx-srv-icon-box" aria-hidden="true">
                  <svg viewBox="0 0 64 64" width="60" height="60">
                    <rect x="18" y="6" width="28" height="52" rx="5" fill="#3f51b5" />
                    <rect x="21" y="12" width="22" height="38" rx="2" fill="#ffffff" />
                    <rect x="24" y="16" width="16" height="12" rx="2" fill="#ff4081" />
                    <rect x="24" y="32" width="16" height="4" rx="2" fill="#90caf9" />
                    <rect x="24" y="39" width="11" height="4" rx="2" fill="#ffca28" />
                    <circle cx="32" cy="54" r="2" fill="#ffffff" />
                  </svg>
                </div>

                <h4 className="nx-srv-title">UI/UX &amp; Dashboards</h4>
                <ul className="nx-srv-tags">
                  <li>FIGMA</li>
                  <li>DASHBOARDS</li>
                  <li>RESPONSIVE</li>
                </ul>
                <p className="nx-srv-hover-desc">
                  I create intuitive interfaces, responsive layouts, and
                  interactive admin dashboards with a focus on usability
                  and user experience.
                </p>
              </div>
            </div>

            {/* 5. TRENDING TECHNOLOGIES CARD */}
            <div className="nx-srv-card nx-srv-pastel-4">
              <div className="nx-srv-inner">
                <div className="nx-srv-icon-box" aria-hidden="true">
                  <svg viewBox="0 0 64 64" width="60" height="60">
                    <rect x="12" y="10" width="40" height="32" rx="5" fill="#26a69a" />
                    <rect x="16" y="14" width="32" height="24" rx="2" fill="#ffffff" />
                    <circle cx="32" cy="26" r="7" fill="#ff7043" />
                    <path d="M22 48h20l4 6H18l4-6z" fill="#5c6bc0" />
                    <rect x="28" y="42" width="8" height="6" fill="#9fa8da" />
                  </svg>
                </div>

                <h4 className="nx-srv-title">Technology &amp; Innovation</h4>
                <ul className="nx-srv-tags">
                  <li>REACTJS</li>
                  <li>NODE.JS</li>
                  <li>AI TOOLS</li>
                  <li>IOT</li>
                </ul>
                <p className="nx-srv-hover-desc">
                  I explore modern web technologies, AI-assisted development,
                  and IoT-based automation projects, combining technical
                  knowledge with creative problem-solving.
                </p>
              </div>
            </div>

            {/* 6. DEPLOYMENT & GROWTH CARD */}
            <div className="nx-srv-card nx-srv-pastel-5 nx-bento-wide">
              <div className="nx-srv-inner">
                <div className="nx-srv-icon-box" aria-hidden="true">
                  <svg viewBox="0 0 64 64" width="60" height="60">
                    <rect x="8" y="12" width="48" height="38" rx="6" fill="#ffffff" stroke="#dce775" strokeWidth="2" />
                    <rect x="16" y="32" width="6" height="12" rx="2" fill="#42a5f5" />
                    <rect x="26" y="26" width="6" height="18" rx="2" fill="#ec407a" />
                    <rect x="36" y="20" width="6" height="24" rx="2" fill="#ffca28" />
                    <rect x="46" y="16" width="6" height="28" rx="2" fill="#66bb6a" />
                  </svg>
                </div>

                <h4 className="nx-srv-title">Deployment &amp; Optimization</h4>
                <ul className="nx-srv-tags">
                  <li>VERCEL</li>
                  <li>GITHUB</li>
                  <li>SEO</li>
                  <li>PERFORMANCE</li>
                </ul>
                <p className="nx-srv-hover-desc">
                  I deploy web applications using Vercel and GitHub, with
                  attention to website performance, responsive design,
                  accessibility, and search engine optimization.
                </p>
              </div>
            </div>
          </div>

          {/* BOTTOM CTA BAR */}
          <div className="nx-services-cta-bar">
            <h3 className="nx-services-cta-text">
              Have a Project? <strong>Let's Build It Together</strong>
            </h3>
            <button
              type="button"
              className="nx-hire-now-btn"
              onClick={() => setIsHireModalOpen(true)}
            >
              Let's Connect <span>&#8250;</span>
            </button>
          </div>
        </div>
      </section>

      {/* Write a Message Popup Modal */}
      {isHireModalOpen && (
        <div
          className="nx-quote-overlay"
          onClick={() => setIsHireModalOpen(false)}
        >
          <div
            className="nx-quote-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="nx-quote-modal-header">
              <h3>Let's Work Together</h3>
              <button
                type="button"
                className="nx-modal-close-btn"
                onClick={() => setIsHireModalOpen(false)}
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>

            <form
  action="https://formsubmit.co/shifamanihar3@gmail.com"
  method="POST"
>
  <input
    type="hidden"
    name="_subject"
    value="Portfolio Inquiry — Shifa Manihar"
  />
  <input type="hidden" name="_captcha" value="false" />
  <input type="hidden" name="_template" value="table" />
  <input type="text" name="_honey" style={{ display: 'none' }} />

  <div className="nx-msg-form-group">
    <input
      type="text"
      name="Full Name"
      className="nx-msg-input"
      placeholder="Full Name"
      required
    />
  </div>

  <div className="nx-msg-form-group">
    <input
      type="email"
      name="Email"
      className="nx-msg-input"
      placeholder="Your Email Address"
      required
    />
  </div>

  <div className="nx-msg-form-group">
    <textarea
      name="Message"
      className="nx-msg-input"
      rows="4"
      placeholder="Tell me about your project..."
      required
    ></textarea>
  </div>

  <button type="submit" className="nx-hire-now-btn" style={{ width: '100%', justifyContent: 'center' }}>
    Send Message <span>›</span>
  </button>
</form>

          </div>
        </div>
      )}
    </>
  );
}



