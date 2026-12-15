import React from 'react';
import { Link } from 'react-router-dom';
import { usePageSEO } from '../hooks/usePageSEO';

const About = () => {
  usePageSEO({
    title: 'About Memories Photography Trichy | Our Story & Photographer',
    description:
      'Learn about Memories Photography Trichy and founder Surendar D. Discover our creative approach to Candid Photography, natural portraits, and timeless visual stories.',
    canonicalPath: '/about',
  });

  return (
    <div className="page about-page">
      <section className="hero about-hero-container">
        <div className="hero-bg" />
        <div className="hero-cultural-overlay" />

        <div className="about-mockup-grid">
          
          {/* Left Column: Content */}
          <div className="about-mockup-left">
            <div className="about-badge">
              ABOUT US
            </div>

            <h1 className="about-mockup-title">
              <span className="title-white">About Memories</span>
              <span className="title-gold">Photography</span>
            </h1>

            <p className="about-mockup-tagline">
              Capturing Moments, Creating Memories.
            </p>
            <div className="about-tagline-bar" />

            <p className="about-mockup-desc">
              <strong>Memories Photography</strong> is dedicated to capturing genuine emotions
              and turning special moments into timeless memories. Our goal is to deliver
              creative, natural, and high-quality photography that tells your unique story.
            </p>

            {/* Founder Block */}
            <div className="about-founder-row">
              <div className="about-avatar-ring">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
              <div className="about-founder-details">
                <span className="about-founder-kicker">FOUNDER</span>
                <div className="about-founder-name-line">
                  <strong>SURENDAR D</strong>
                  <span className="role-text">— &nbsp;Founder &amp; Photographer</span>
                </div>
                <p className="about-founder-bio-text">
                  With <strong>3 years of experience</strong>, Surendar founded Memories Photography
                  with a passion for photography and storytelling, creating beautiful
                  memories that last a lifetime.
                </p>
              </div>
            </div>

            {/* Bottom CTA Bar */}
            <div className="about-cta-bar">
              <div className="about-camera-icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                  <circle cx="12" cy="13" r="4"></circle>
                </svg>
                <div className="about-cam-divider-line" />
              </div>

              <Link to="/contact" className="about-book-photoshoot-btn">
                Book a Photoshoot &nbsp;&rarr;
              </Link>

              <div className="about-cta-prompts">
                <span className="prompt-question">Ready to capture your special moments?</span>
                <p className="prompt-subtext">
                  Book your photoshoot today and let us turn your moments into memories.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Collage */}
          <div className="about-mockup-right">
            <img
              src="/images/about-collage.png"
              alt="Memories Photography - Every picture has a story..."
              className="about-collage-graphic"
            />
          </div>

        </div>
      </section>
    </div>
  );
};

export default About;
