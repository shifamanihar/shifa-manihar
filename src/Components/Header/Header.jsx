import React, { useState, useEffect } from 'react';
import './Header.css';

const NAV_LINKS = [
  { label: 'HOME', sectionId: 'home' },
  { label: 'ABOUT', sectionId: 'about' },
  { label: 'SERVICES', sectionId: 'services' },
  { label: 'WORK', sectionId: 'work' },
  { label: 'JOURNEY', sectionId: 'journey' },
  { label: 'REVIEW', sectionId: 'review' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  // Theme preference
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      return localStorage.getItem('shifa-theme') === 'dark';
    } catch {
      return false;
    }
  });

  // Apply theme globally and save preference
  useEffect(() => {
    const theme = isDarkMode ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', theme);

    try {
      localStorage.setItem('shifa-theme', theme);
    } catch {
      // Continue even if browser storage is unavailable
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((previousMode) => !previousMode);
  };

  useEffect(() => {
    const handleScroll = () => {
      const homeEl = document.getElementById('home');
      const threshold = homeEl ? Math.max(80, homeEl.offsetHeight - 100) : 80;

      setIsScrolled(window.scrollY > threshold || window.scrollY > 80);

      const scrollPos = window.scrollY + 140;

      for (const item of NAV_LINKS) {
        const sectionEl = document.getElementById(item.sectionId);

        if (sectionEl) {
          const top = sectionEl.offsetTop;
          const height = sectionEl.offsetHeight;

          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    setActiveSection(sectionId);
    setMobileMenuOpen(false);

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
      <header className={`nx-header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nx-header-container">

          {/* Brand Logo */}
          <a
            href="#home"
            className="nx-logo"
            onClick={(e) => scrollToSection(e, 'home')}
          >
            SHI<span className="nx-logo-accent">F</span>A
            MANIH<span className="nx-logo-accent">AR</span>
          </a>

          {/* Right Menu + Action Buttons */}
          <div className="nx-nav-right">
            <ul className={`nx-nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
              {NAV_LINKS.map((item) => (
                <li key={item.sectionId} className="nx-nav-item">
                  <a
                    href={`#${item.sectionId}`}
                    className={
                      activeSection === item.sectionId ? 'active' : ''
                    }
                    onClick={(e) => scrollToSection(e, item.sectionId)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="nx-header-actions">

              {/* Elegant Light / Dark Mode Toggle */}
              <button
                type="button"
                className={`nx-theme-toggle ${isDarkMode ? 'dark-active' : ''}`}
                onClick={toggleTheme}
                aria-label={
                  isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'
                }
                aria-pressed={isDarkMode}
                title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
              >
                <span className="nx-theme-toggle-track">
                  <span className="nx-theme-toggle-icon">
                    {isDarkMode ? (
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M12 3a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0V4a1 1 0 0 1 1-1zm0 15a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0v-1a1 1 0 0 1 1-1zM4 11h1a1 1 0 1 1 0 2H4a1 1 0 1 1 0-2zm15 0h1a1 1 0 1 1 0 2h-1a1 1 0 1 1 0-2zM5.64 4.22a1 1 0 0 1 1.42 0l.7.71a1 1 0 0 1-1.41 1.41l-.71-.7a1 1 0 0 1 0-1.42zm10.6 10.6a1 1 0 0 1 1.42 0l.7.71a1 1 0 0 1-1.41 1.41l-.71-.7a1 1 0 0 1 0-1.42zM18.36 4.22a1 1 0 0 1 0 1.42l-.71.7a1 1 0 0 1-1.41-1.41l.7-.71a1 1 0 0 1 1.42 0zM7.76 14.82a1 1 0 0 1 0 1.41l-.7.71a1 1 0 0 1-1.42-1.41l.71-.71a1 1 0 0 1 1.41 0zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10z" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M20.2 15.6A8.5 8.5 0 0 1 8.4 3.8 8.6 8.6 0 1 0 20.2 15.6z" />
                      </svg>
                    )}
                  </span>
                </span>
              </button>

              {/* Direct Call Circle Button */}
              <a
                href="tel:8355909569"
                className="nx-call-circle-btn"
                title="Call 8355909569"
                aria-label="Call 8355909569"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
                </svg>
              </a>

              {/* Request A Quote Button */}
              <button
                type="button"
                className="nx-quote-pill-btn"
                onClick={() => setIsQuoteModalOpen(true)}
              >
                Request A Quote
              </button>

              {/* Mobile Hamburger Toggle */}
              <button
                type="button"
                className="nx-mobile-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Menu"
                aria-expanded={mobileMenuOpen}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  {mobileMenuOpen ? (
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                  ) : (
                    <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Write a Message Popup Modal */}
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

            <form action="https://formsubmit.co" method="POST">
              <input
                type="hidden"
                name="_subject"
                value="New Portfolio Message — SHIFA  (Shifa Manihar)"
              />

              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <input
                type="text"
                name="_honey"
                style={{ display: 'none' }}
              />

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