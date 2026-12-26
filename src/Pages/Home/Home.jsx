
import React, { useState } from 'react';
import './Home.css';

const HERO_PROJECT_CARDS = [
  {
    id: 'provistaar',
    boldTitle: 'ProVistaar',
    subTitle: 'Interior Solution',
    videoSrc: '/images/provistaar.mp4',
    gradientClass: 'nx-card-grad-1',
    githubUrl: 'https://github.com',
  },
  {
    id: 'jannahcandlevibe',
    boldTitle: 'Jannah Candle Vibe',
    subTitle: 'E-Commerce Store',
    videoSrc: '/images/jannahcandlevibe.mp4',
    gradientClass: 'nx-card-grad-2',
    githubUrl: 'https://github.com',
  },
  {
    id: 'crm',
    boldTitle: 'CRM System',
    subTitle: 'Management Portal',
    videoSrc: '/images/crm.mp4',
    gradientClass: 'nx-card-grad-3',
    githubUrl: 'https://github.com',
  },
  {
    id: 'nebulaadmin',
    boldTitle: 'Nebula Admin',
    subTitle: 'Dashboard App',
    videoSrc: '/images/nebulaadmin.mp4',
    gradientClass: 'nx-card-grad-4',
    githubUrl: 'https://github.com',
  },
  {
    id: 'nebulait',
    boldTitle: 'Nebula IT',
    subTitle: 'EdTech Platform',
    videoSrc: '/images/nebula.mp4',
    gradientClass: 'nx-card-grad-5',
    githubUrl: 'https://github.com',
  },
  {
    id: 'aloria',
    boldTitle: 'Aloria',
    subTitle: 'Brand Showcase',
    videoSrc: '/images/aloria.mp4',
    gradientClass: 'nx-card-grad-6',
    githubUrl: 'https://github.com',
  },
  {
    id: 'spotify',
    boldTitle: 'Spotify Clone',
    subTitle: 'Music Web App',
    videoSrc: '/images/spotify.mp4',
    gradientClass: 'nx-card-grad-1',
    githubUrl: 'https://github.com',
  },
  {
    id: 'rjcollege',
    boldTitle: 'RJ College',
    subTitle: 'Field Project',
    videoSrc: '/images/rjcollege.mp4',
    gradientClass: 'nx-card-grad-2',
    githubUrl: 'https://github.com',
  },
  {
    id: 'labour',
    boldTitle: 'SiteForce',
    subTitle: 'Labour System',
    videoSrc: '/images/labourmanagement.mp4',
    gradientClass: 'nx-card-grad-3',
    githubUrl: 'https://github.com',
  },
];

export default function Home() {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const loopingCards = [...HERO_PROJECT_CARDS, ...HERO_PROJECT_CARDS];

  return (
    <>
      <section className="nx-hero-section" id="home">
        {/* Background Topographic Wave Lines */}
        <div className="nx-hero-wave-bg" aria-hidden="true"></div>

        <div className="nx-hero-wrapper">
          {/* LEFT COLUMN */}
          <div className="nx-hero-left">
            <h1 className="nx-hero-main-heading">
              <span>WEB DEVELOPER.</span>
              <span>REACTJS.</span>
              <span>FULL-STACK.</span>
              <span>UI/UX.</span>
            </h1>

            <p className="nx-hero-description">
              Hi, I'm <strong>Shifa Manihar</strong> — a Computer Science student
              and Full Stack Web Developer, passionate about building
              responsive web applications, interactive dashboards, and
              creative digital experiences.
            </p>

            {/* Contact Us Button -> Opens Write a Message Modal */}
            <button
              type="button"
              className="nx-hero-contact-btn"
              onClick={() => setIsContactOpen(true)}
            >
              Let's Connect <span>›</span>
            </button>

            {/* Elegant Glassmorphic Highlights Strip */}
            <div className="nx-hero-awards-strip">
              <div className="nx-strip-badge">
                <span className="nx-strip-icon" aria-hidden="true">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                    <path d="M4 22h16" />
                    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                  </svg>
                </span>

                <div className="nx-strip-text">
                  <strong>Node Js</strong>
                  <span>Express &amp; Server </span>
                </div>
              </div>

              <div className="nx-strip-divider" aria-hidden="true"></div>

              <div className="nx-strip-badge">
                <span className="nx-strip-icon" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="2.2" />
                    <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(30 12 12)" />
                    <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(150 12 12)" />
                    <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(90 12 12)" />
                  </svg>
                </span>

                <div className="nx-strip-text">
                  <strong>ReactJS</strong>
                  <span>Frontend Dev</span>
                </div>
              </div>

              <div className="nx-strip-divider" aria-hidden="true"></div>

              <div className="nx-strip-badge">
                <span className="nx-strip-icon" aria-hidden="true">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </span>

                <div className="nx-strip-text">
                  <strong>10+ Live Apps</strong>
                  <span>Full-Stack Web</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="nx-hero-right">
            {/* Play Button + Tagline */}
            <div className="nx-hero-video-intro">
              <button
                type="button"
                className="nx-hero-play-btn"
                onClick={() => setSelectedVideo(HERO_PROJECT_CARDS[0])}
                title="Play Featured Project Video"
                aria-label="Play Featured Project Video"
              >
                <span className="nx-hero-play-triangle"></span>
              </button>

              <div className="nx-hero-intro-text">
                <p>
                  I BUILD DIGITAL EXPERIENCES
                  <span>THROUGH CODE, CREATIVITY & DESIGN</span>
                </p>
              </div>
            </div>

            {/* Auto-Sliding Horizontal Video Cards Carousel */}
            <div className="nx-carousel-viewport">
              <div className="nx-carousel-track">
                {loopingCards.map((card, index) => (
                  <div
                    key={`${card.id}-${index}`}
                    className="nx-slide-card"
                    onClick={() => setSelectedVideo(card)}
                  >
                    <div className="nx-slide-video-box">
                      <video
                        src={card.videoSrc}
                        autoPlay
                        muted
                        loop
                        playsInline
                      />

                      <span className="nx-video-pill-tag">
                        <i className="fas fa-play"></i> Demo
                      </span>
                    </div>

                    <div className={`nx-slide-caption ${card.gradientClass}`}>
                      <strong>{card.boldTitle}</strong>
                      <span>{card.subTitle}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Video Lightbox Modal */}
      {selectedVideo && (
        <div
          className="nx-video-modal-overlay"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="nx-video-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="nx-video-modal-topbar">
              <span>
                {selectedVideo.boldTitle} — {selectedVideo.subTitle}
              </span>

              <button
                type="button"
                className="nx-video-modal-close"
                onClick={() => setSelectedVideo(null)}
                aria-label="Close Video"
              >
                &times;
              </button>
            </div>

            <video
              src={selectedVideo.videoSrc}
              controls
              autoPlay
              className="nx-video-modal-player"
            />
          </div>
        </div>
      )}

      {/* Write a Message Popup Modal */}
      {isContactOpen && (
        <div
          className="nx-quote-overlay"
          onClick={() => setIsContactOpen(false)}
        >
          <div
            className="nx-quote-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="nx-quote-modal-header">
              <h3>Get in Touch</h3>

              <button
                type="button"
                className="nx-modal-close-btn"
                onClick={() => setIsContactOpen(false)}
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
                value="New Portfolio Inquiry — Shifa Manihar"
              />

              <input
                type="text"
                name="_honey"
                style={{ display: 'none' }}
                tabIndex="-1"
                autoComplete="off"
              />

              <div className="nx-quote-form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                />
              </div>

              <div className="nx-quote-form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email Address"
                  required
                />
              </div>

              <div className="nx-quote-form-group">
                <textarea
                  name="message"
                  placeholder="Write your message..."
                  rows="5"
                  required
                ></textarea>
              </div>

              <button type="submit" className="nx-quote-submit-btn">
                Send Message <span>›</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
