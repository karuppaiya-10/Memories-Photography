import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand-col">
            <img src="/images/logo.png" alt="Memories Photography" className="footer-logo" />
            <div className="footer-tagline">Trichy, Tamil Nadu, India</div>
            <div className="footer-tagline-desc">Capturing Moments, Creating Memories.</div>
          </div>

          <div className="footer-col">
            <h4>Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li>Wedding Photography</li>
              <li>Candid Photography</li>
              <li>Wedding Videography</li>
              <li>Pre-Wedding Photography</li>
              <li>Portrait Photography</li>
              <li>Outdoor Photography</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li>Trichy, Tamil Nadu, India</li>
              <li>hello@memoriesphotography.in</li>
              <li>+91-98765 43210</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Memories Photography Trichy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
