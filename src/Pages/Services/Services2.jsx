import React, { useState } from 'react';
import './Services2.css';

export default function Services2() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isCertZoomOpen, setIsCertZoomOpen] = useState(false);

  return (
    <>
      <section className="nx-why-section" id="why-choose">
        <div className="nx-why-container">
          {/* LEFT COLUMN */}
          <div className="nx-why-left">
            <span className="nx-why-kicker">WHY CHOOSE SHIFA MANIHAR</span>
            <h2 className="nx-why-heading">
              Why My <span className="nx-why-heading-pink">Hands-On Work</span>{' '}
              Stands Out In Web &amp; App Development
            </h2>
            <p className="nx-why-intro">
              Backed by real-world industry internships, BSc IT academics at
              University of Mumbai, and 9+ deployed web applications built with
              clean, scalable architecture.
            </p>

            <div className="nx-why-list">
              <div className="nx-why-item">
                <div className="nx-why-item-icon" aria-hidden="true">
                  <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="#3f51b5" strokeWidth="2.2">
                    <rect x="6" y="10" width="36" height="26" rx="3" />
                    <path d="M14 20h10M14 26h18M6 16h36" />
                    <circle cx="34" cy="34" r="6" fill="#fff" stroke="#ff1f8e" />
                    <path d="M32 34l1.5 1.5L36.5 32" stroke="#ff1f8e" />
                  </svg>
                </div>
                <div className="nx-why-item-text">
                  <h4>6 Months ReactJS Internship — Nebula IT</h4>
                  <p>
                    Engineered modular ReactJS interfaces for the Nebulait
                    EdTech platform and built the Nebula Admin Panel with live
                    API integration.
                  </p>
                </div>
              </div>

              <div className="nx-why-item">
                <div className="nx-why-item-icon" aria-hidden="true">
                  <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="#3f51b5" strokeWidth="2.2">
                    <circle cx="24" cy="16" r="6" />
                    <path d="M12 36c0-6.6 5.4-12 12-12s12 5.4 12 12" />
                    <circle cx="11" cy="20" r="4" stroke="#ff1f8e" />
                    <circle cx="37" cy="20" r="4" stroke="#ff1f8e" />
                  </svg>
                </div>
                <div className="nx-why-item-text">
                  <h4>UI/UX &amp; AI Web Internship — InAmigos Foundation</h4>
                  <p>
                    Designed user-centered wireframes, responsive layouts, and
                    AI-enhanced web workflows focused on accessibility and speed.
                  </p>
                </div>
              </div>

              <div className="nx-why-item">
                <div className="nx-why-item-icon" aria-hidden="true">
                  <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="#3f51b5" strokeWidth="2.2">
                    <rect x="8" y="8" width="32" height="32" rx="4" />
                    <path d="M16 24l5 5 11-11" stroke="#ff1f8e" strokeWidth="2.6" />
                    <path d="M14 14h20" />
                  </svg>
                </div>
                <div className="nx-why-item-text">
                  <h4>On-Time Full-Stack Delivery &amp; Clean Code</h4>
                  <p>
                    From ProVistaar Solutions to SiteForce, every project is
                    delivered on schedule with responsive UI, REST APIs, and
                    cloud deployment.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="nx-why-right">
            <div
              className="nx-cert-frame-wrap"
              onClick={() => setIsCertZoomOpen(true)}
              title="Click to view full certificate"
            >
              <div className="nx-cert-corner-cyan" aria-hidden="true"></div>

              <div className="nx-cert-img-box">
                <img
                  src="/images/nebulacertificate.jpg"
                  alt="Shifa Manihar — Nebula IT Internship Certificate"
                />
                <span className="nx-cert-zoom-badge">
                  <i className="fas fa-search-plus"></i> Nebula IT Certificate
                </span>
              </div>

              <div className="nx-cert-corner-pink" aria-hidden="true"></div>
            </div>

            <p className="nx-why-right-desc">
              Verified 6-month Frontend (ReactJS) Developer internship
              certification from Nebula IT — recognizing real production
              contributions across web applications and dashboards.
            </p>

            <div className="nx-why-cta-block">
              <h3>
                Let&apos;s Start a{' '}
                <span className="nx-why-heading-pink">New Project</span> Together
              </h3>
              <p>
                Looking for a dedicated ReactJS or Full-Stack developer for your
                team or next web project? Let&apos;s connect today.
              </p>
              <button
                type="button"
                className="nx-outline-quote-btn"
                onClick={() => setIsQuoteModalOpen(true)}
              >
                Request A Quote <span>&#8250;</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {isCertZoomOpen && (
        <div
          className="nx-cert-lightbox"
          onClick={() => setIsCertZoomOpen(false)}
        >
          <div
            className="nx-cert-lightbox-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="nx-cert-lightbox-header">
              <span>Nebula IT — Frontend (ReactJS) Internship Certificate</span>
              <button
                type="button"
                className="nx-modal-close-btn"
                onClick={() => setIsCertZoomOpen(false)}
                aria-label="Close certificate preview"
              >
                &times;
              </button>
            </div>
            <img
              src="/images/nebulacertificate.jpg"
              alt="Shifa Manihar Nebula IT Certificate Full View"
            />
          </div>
        </div>
      )}

      {isQuoteModalOpen && (
        <div
          className="nx-quote-overlay"
          onClick={() => setIsQuoteModalOpen(false)}
        >
          <div
            className="nx-quote-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="nx-quote-modal-header">
              <h3>Write a Message</h3>
              <button
                type="button"
                className="nx-modal-close-btn"
                onClick={() => setIsQuoteModalOpen(false)}
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>

            <form
              action="https://formsubmit.co"
              method="POST"
            >
              <input
                type="hidden"
                name="_subject"
                value="New Project Inquiry — SHIFNEX (Shifa Manihar)"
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
                  name="Email Address"
                  className="nx-msg-input"
                  placeholder="Email Address"
                  required
                />
              </div>

              <div className="nx-msg-form-group">
                <input
                  type="tel"
                  name="Contact Number"
                  className="nx-msg-input"
                  placeholder="Contact Number"
                  required
                />
              </div>

              <div className="nx-msg-form-group">
                <input
                  type="text"
                  name="Subject"
                  className="nx-msg-input"
                  placeholder="Subject"
                  required
                />
              </div>

              <div className="nx-msg-form-group">
                <textarea
                  name="Message"
                  className="nx-msg-textarea"
                  placeholder="Message"
                  required
                ></textarea>
              </div>

              <button type="submit" className="nx-msg-submit-btn">
                Submit <span>&#8250;</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
