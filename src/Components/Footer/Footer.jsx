
import React, { useState } from 'react';
import './Footer.css';

export default function Footer() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  const handleSmoothScroll = (e, sectionId) => {
    e.preventDefault();
    const target = document.getElementById(sectionId);
    if (target) {
      const headerHeight = 74;
      const topPos =
        target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({
        top: topPos,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <footer className="nx-footer-wrapper" id="footer">
        {/* 1. GRADIENT CTA BANNER */}
        <div className="nx-footer-cta-banner">
          <div className="nx-footer-cta-inner">
            <span className="nx-footer-cta-kicker">
              LET&apos;S WORK TOGETHER
            </span>
            <h2 className="nx-footer-cta-heading">
              Have a Project or Role in Mind? Let&apos;s Build Something Great
            </h2>

            <button
              type="button"
              className="nx-footer-estimate-btn"
              onClick={() => setIsQuoteOpen(true)}
            >
              Get In Touch <span>&#8250;</span>
            </button>

            <div className="nx-footer-quick-call">
              Or call directly
              <a href="tel:+918355909569">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
                </svg>
                +91 83559 09569
              </a>
            </div>
          </div>
        </div>

        {/* 2. MAIN 4-COLUMN FOOTER */}
        <div className="nx-footer-main">
          <div className="nx-footer-container">
            <div className="nx-footer-grid">
              {/* Column 1: Brand + Resume Preview & Download */}
              <div>
                <a
                  href="#home"
                  className="nx-footer-logo"
                  onClick={(e) => handleSmoothScroll(e, 'home')}
                >
                  SHI<span>F</span>A&nbsp;MANIH<span>AR</span>
                </a>

                <p className="nx-footer-about">
                  Full Stack &amp; MERN Stack Developer crafting responsive
                  React.js interfaces, scalable web applications, and modern
                  admin dashboards from Mumbai, India.
                </p>

                <div className="nx-footer-resume-actions">
                  <button
                    type="button"
                    className="nx-footer-cv-preview-btn"
                    onClick={() => setIsResumeOpen(true)}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    Preview Resume
                  </button>

                  <a
                    href="/images/Shifa_Manihar_Resume.pdf"
                    download="Shifa_Manihar_Resume.pdf"
                    className="nx-footer-cv-download-btn"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Download CV
                  </a>
                </div>
              </div>

              {/* Column 2: Contact Info */}
              <div>
                <h4 className="nx-footer-col-title">Contact Info</h4>
                <ul className="nx-footer-contact-list">
                  <li className="nx-footer-contact-item">
                    <div className="nx-footer-contact-icon" aria-hidden="true">
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </div>
                    <div className="nx-footer-contact-text">
                      <span>Email</span>
                      <a href="mailto:shifamanihar3@gmail.com">
                        shifamanihar3@gmail.com
                      </a>
                    </div>
                  </li>

                  <li className="nx-footer-contact-item">
                    <div className="nx-footer-contact-icon" aria-hidden="true">
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    <div className="nx-footer-contact-text">
                      <span>Phone</span>
                      <a href="tel:+918355909569">+91 83559 09569</a>
                    </div>
                  </li>

                  <li className="nx-footer-contact-item">
                    <div className="nx-footer-contact-icon" aria-hidden="true">
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                    <div className="nx-footer-contact-text">
                      <span>Location</span>
                      <p>Mumbai, Maharashtra, India</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Column 3: Quick Navigation */}
              <div>
                <h4 className="nx-footer-col-title">Quick Links</h4>
                <ul className="nx-footer-links-list">
                  <li>
                    <a href="#home" onClick={(e) => handleSmoothScroll(e, 'home')}>
                      &#8250; Home
                    </a>
                  </li>
                  <li>
                    <a href="#about" onClick={(e) => handleSmoothScroll(e, 'about')}>
                      &#8250; About Me
                    </a>
                  </li>
                  <li>
                    <a href="#services" onClick={(e) => handleSmoothScroll(e, 'services')}>
                      &#8250; Services
                    </a>
                  </li>
                  <li>
                    <a href="#work" onClick={(e) => handleSmoothScroll(e, 'work')}>
                      &#8250; My Work
                    </a>
                  </li>
                  <li>
                    <a href="#journey" onClick={(e) => handleSmoothScroll(e, 'journey')}>
                      &#8250; Journey
                    </a>
                  </li>
                  <li>
                    <a href="#review" onClick={(e) => handleSmoothScroll(e, 'review')}>
                      &#8250; Credentials
                    </a>
                  </li>
                </ul>
              </div>

               
              
{/* Column 4: Featured Live Apps */}
<div>
  <h4 className="nx-footer-col-title">Featured Live Apps</h4>
  <ul className="nx-footer-links-list">
    <li>
      <a
        href="https://pro-vistaar.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
      >
        &#8250; PRO Vistaar Interior
      </a>
    </li>

    <li>
      <a
        href="https://rjcollege-chatbot.netlify.app/"
        target="_blank"
        rel="noopener noreferrer"
      >
        &#8250; RJ College Chatbot
      </a>
    </li>

    <li>
      <a
        href="https://aeloria-five.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
      >
        &#8250; Aeloria
      </a>
    </li>

    <li>
      <a
        href="https://jannahcandlevibes.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
      >
        &#8250; Jannah Candle Vibes
      </a>
    </li>
  </ul>
</div>

            </div>

            {/* 3. BOTTOM SOCIAL LINKS & COPYRIGHT */}
            <div className="nx-footer-bottom">
              <div className="nx-footer-social-links">
                {/* GitHub */}
                <a
                  href="https://github.com/shifamanihar"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  GitHub
                </a>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com/in/shifa-manihar-05b2a2376"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  LinkedIn
                </a>

                {/* Email */}
                <a href="mailto:shifamanihar3@gmail.com" aria-label="Email">
                  Email
                </a>

                {/* Call */}
                <a href="tel:+918355909569" aria-label="Call">
                  Call
                </a>
              </div>

              <p>
                © {new Date().getFullYear()} — Crafted by{' '}
                <span>Shifa Manihar</span> (Mumbai, India).
              </p>
            </div>
          </div>
        </div>

        {/* RESUME PREVIEW & DOWNLOAD MODAL */}
        {isResumeOpen && (
          <div
            className="nx-footer-modal-overlay"
            onClick={() => setIsResumeOpen(false)}
          >
            <div
              className="nx-footer-resume-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <h3>Shifa Manihar — Curriculum Vitae</h3>

              <iframe
                src="/images/Shifa_Manihar_Resume.pdf"
                title="Shifa Manihar Resume"
                width="100%"
                height="500px"
              />

              <a
                href="/images/Shifa_Manihar_Resume.pdf"
                download="Shifa_Manihar_Resume.pdf"
              >
                Download PDF
              </a>

              <button
                type="button"
                className="nx-footer-modal-close"
                onClick={() => setIsResumeOpen(false)}
                aria-label="Close Resume Preview"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* WRITE A MESSAGE MODAL -> Emails directly to shifamanihar3@gmail.com */}
        {isQuoteOpen && (
          <div
            className="nx-footer-modal-overlay"
            onClick={() => setIsQuoteOpen(false)}
          >
            <div
              className="nx-footer-quote-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <h3>Write a Message</h3>

              <button
                type="button"
                className="nx-footer-modal-close"
                onClick={() => setIsQuoteOpen(false)}
                aria-label="Close modal"
              >
                ×
              </button>

              <form
                action="https://formsubmit.co/shifamanihar3@gmail.com"
                method="POST"
              >
                <input type="hidden" name="_subject" value="New Portfolio Message" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="text" name="_honey" style={{ display: 'none' }} />

                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                />

                <textarea
                  name="message"
                  placeholder="Write your message"
                  required
                />

                <button type="submit">
                  Submit &#8250;
                </button>
              </form>
            </div>
          </div>
        )}
      </footer>
    </>
  );
}
