import React, { useState } from 'react';
import api from '../api/client';
import { usePageSEO } from '../hooks/usePageSEO';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  usePageSEO({
    title: 'Contact & Book a Photoshoot | Memories Photography Trichy',
    description:
      'Contact Memories Photography Trichy to book Wedding Photography in Trichy, Pre-Wedding Photography, or Event Photography in Trichy. Request a custom quote today.',
    canonicalPath: '/contact',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await api.post('/contact/', {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.service ? `Enquiry for ${formData.service}` : 'Photoshoot Enquiry',
        message: `Selected Service: ${formData.service || 'Not specified'}\n\n${formData.message}`,
      });
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
      });
    } catch (err) {
      setError('Failed to send message. Please try again or call us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToForm = () => {
    const formElement = document.getElementById('contact-form-card');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
      const firstInput = formElement.querySelector('input[name="name"]');
      if (firstInput) firstInput.focus();
    }
  };

  return (
    <div className="page contact-page">
      <div className="contact-mockup-wrapper">
        <div className="hero-bg" />
        <div className="hero-cultural-overlay" />

        <div className="contact-container">
          
          {/* Top Hero Banner */}
          <section className="contact-hero-banner">
            <div className="contact-hero-left">
              <div className="contact-kicker-line">
                GET IN TOUCH
              </div>
              <h1 className="contact-hero-title">
                <span className="title-white">Contact</span>
                <span className="title-rose">Us</span>
              </h1>
              <p className="contact-hero-tagline">
                LET'S CAPTURE YOUR SPECIAL MOMENTS
              </p>
              <p className="contact-hero-desc">
                Have a question, need a quote, or want to book a photoshoot? We'd love to hear from you!
                Get in touch with us, and let's create something beautiful together.
              </p>
            </div>

            <img
              src="/images/contact-hero-camera.jpg"
              alt="Professional Camera"
              className="contact-hero-cam-art"
            />
          </section>

          {/* 4 Quick Contact Info Cards */}
          <section className="contact-quick-cards-grid">
            {/* Phone */}
            <a href="tel:9384399230" className="contact-info-card">
              <div className="contact-info-card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <div className="contact-info-card-content">
                <span className="contact-card-label">PHONE</span>
                <span className="contact-card-val">9384399230</span>
              </div>
            </a>

            {/* Email */}
            <a href="mailto:memoriesphotography53@gmail.com" className="contact-info-card">
              <div className="contact-info-card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <div className="contact-info-card-content">
                <span className="contact-card-label">EMAIL</span>
                <span className="contact-card-val">memoriesphotography53@gmail.com</span>
              </div>
            </a>

            {/* Location */}
            <div className="contact-info-card">
              <div className="contact-info-card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div className="contact-info-card-content">
                <span className="contact-card-label">LOCATION</span>
                <span className="contact-card-val" title="TRICHY - PERAMBALUR - THURAIYUR & ALL OVER INDIA">
                  TRICHY - PERAMBALUR - THURAIYUR &amp; ALL OVER INDIA
                </span>
              </div>
            </div>

            {/* Instagram */}
            <a
              href="https://instagram.com/memories_photography_trichy"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card"
            >
              <div className="contact-info-card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </div>
              <div className="contact-info-card-content">
                <span className="contact-card-label">INSTAGRAM</span>
                <span className="contact-card-val">memories_photography_trichy</span>
              </div>
            </a>
          </section>

          {/* Main 2-Panel Section */}
          <div className="contact-main-grid">
            
            {/* Left Panel: Photographer Picture & Business Hours */}
            <aside className="contact-left-panel">
              <div className="contact-panel-photo-wrap">
                <img
                  src="/images/contact-photographer.jpg"
                  alt="We're Here to Help — Memories Photography"
                />
              </div>

              <div className="contact-hours-block">
                <div className="contact-panel-kicker">
                  BUSINESS HOURS
                </div>
                <div className="contact-hours-table">
                  <div className="contact-hour-row">
                    <span className="hour-day">Monday - Friday</span>
                    <span className="hour-time">9:00 AM – 7:00 PM</span>
                  </div>
                  <div className="contact-hour-row">
                    <span className="hour-day">Saturday</span>
                    <span className="hour-time">9:00 AM – 6:00 PM</span>
                  </div>
                  <div className="contact-hour-row">
                    <span className="hour-day">Sunday</span>
                    <span className="hour-time">10:00 AM – 4:00 PM</span>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Panel: Send Us a Message Form */}
            <section className="contact-right-panel" id="contact-form-card">
              <div className="contact-kicker-line">
                SEND US A MESSAGE
              </div>
              <h2 className="contact-form-title">
                Get in <span className="title-rose">Touch</span>
              </h2>
              <p className="contact-form-sub">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>

              {success ? (
                <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                  <h3 style={{ color: '#ff6b6b', fontFamily: 'Playfair Display', fontSize: '1.8rem', marginBottom: '12px' }}>
                    Thank You!
                  </h3>
                  <p style={{ color: '#e0e0e0', marginBottom: '24px', lineHeight: 1.6 }}>
                    Your message has been received successfully. We will get in touch with you shortly.
                  </p>
                  <button
                    type="button"
                    className="contact-send-btn"
                    onClick={() => setSuccess(false)}
                  >
                    Send Another Message &rarr;
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-mockup-form">
                  {error && (
                    <div style={{ color: '#ff6b6b', fontSize: '0.85rem', marginBottom: '8px' }}>
                      {error}
                    </div>
                  )}

                  <div className="form-inputs-row">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name *"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="contact-input-field"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email *"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="contact-input-field"
                    />
                  </div>

                  <div className="form-inputs-row">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number *"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="contact-input-field"
                    />
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="contact-input-field"
                    >
                      <option value="">Select Service</option>
                      <option value="Wedding Photography">Wedding Photography</option>
                      <option value="Wedding Videography">Wedding Videography</option>
                      <option value="Pre-Wedding Photography">Pre-Wedding Photography</option>
                      <option value="Engagement Photography">Engagement Photography</option>
                      <option value="Birthday Photography">Birthday Photography</option>
                      <option value="Baby Photoshoot">Baby Photoshoot</option>
                      <option value="Maternity Photoshoot">Maternity Photoshoot</option>
                      <option value="Outdoor Photoshoot">Outdoor Photoshoot</option>
                      <option value="Indoor Studio Photoshoot">Indoor Studio Photoshoot</option>
                      <option value="Candid Photography">Candid Photography</option>
                      <option value="Traditional Photography">Traditional Photography</option>
                      <option value="Event Photography">Event Photography</option>
                      <option value="Drone Photography">Drone Photography</option>
                      <option value="Product Photography">Product Photography</option>
                    </select>
                  </div>

                  <textarea
                    name="message"
                    rows="4"
                    placeholder="Your Message *"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="contact-input-field contact-textarea-field"
                  />

                  <button
                    type="submit"
                    disabled={submitting}
                    className="contact-send-btn"
                  >
                    {submitting ? 'Sending...' : 'Send Message →'}
                  </button>
                </form>
              )}
            </section>
          </div>

          {/* Bottom CTA Banner */}
          <section className="contact-bottom-cta">
            <div className="contact-bottom-cta-kicker">
              LET'S CREATE TOGETHER
            </div>
            <h2 className="contact-bottom-cta-headline">
              Your Moments. <span className="title-rose">Our Perspective.</span>
            </h2>
            <button
              type="button"
              onClick={scrollToForm}
              className="contact-book-session-outline-btn"
            >
              Book a Photoshoot &nbsp;&rarr;
            </button>
          </section>

          {/* Mockup Signature Footer */}
          <footer className="contact-mockup-footer">
            <div className="contact-footer-logo">
              <img src="/images/logo.png" alt="Memories Photography" />
            </div>

            <div>
              &copy; {new Date().getFullYear()} Memories Photography. All rights reserved.
            </div>

            <div className="contact-footer-socials">
              {/* Instagram */}
              <a
                href="https://instagram.com/memories_photography_trichy"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-link"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-link"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-link"
                aria-label="YouTube"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                </svg>
              </a>

              {/* X / Twitter */}
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-link"
                aria-label="X (Twitter)"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </footer>

        </div>
      </div>
    </div>
  );
};

export default Contact;
