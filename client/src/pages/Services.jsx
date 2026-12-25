import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import { usePageSEO } from '../hooks/usePageSEO';

// Minimalist scalable SVG Icons matching the mockup
const ServiceIcon = ({ type }) => {
  switch (type) {
    case 'camera':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
          <circle cx="12" cy="13" r="4"></circle>
        </svg>
      );
    case 'video':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="23 7 16 12 23 17 23 7"></polygon>
          <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
        </svg>
      );
    case 'users':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      );
    case 'ring':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="14" r="7"></circle>
          <path d="M12 7l-2-3h4l-2 3z"></path>
        </svg>
      );
    case 'cake':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"></path>
          <path d="M4 16s2-1 4 0 4 0 4 0 2-1 4 0 4 0 4 0"></path>
          <line x1="2" y1="21" x2="22" y2="21"></line>
          <line x1="12" y1="7" x2="12" y2="11"></line>
          <circle cx="12" cy="4" r="1.5"></circle>
        </svg>
      );
    case 'baby':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M9 10h.01"></path>
          <path d="M15 10h.01"></path>
          <path d="M9.5 15a3.5 3.5 0 0 0 5 0"></path>
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      );
    case 'mountain':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 3l4 8 5-5 5 15H2L8 3z"></path>
        </svg>
      );
    case 'studio':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M3 12h3m12 0h3M12 3v3m0 12v3"></path>
          <rect x="5" y="5" width="14" height="14" rx="2"></rect>
        </svg>
      );
    case 'candid':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <circle cx="12" cy="12" r="4"></circle>
          <line x1="12" y1="2" x2="12" y2="4"></line>
        </svg>
      );
    case 'traditional':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 9h20L12 2z"></path>
          <path d="M4 9v11h16V9"></path>
          <path d="M9 20v-6h6v6"></path>
        </svg>
      );
    case 'calendar':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
      );
    case 'drone':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="8" y="8" width="8" height="8" rx="2"></rect>
          <circle cx="4" cy="4" r="2"></circle>
          <circle cx="20" cy="4" r="2"></circle>
          <circle cx="4" cy="20" r="2"></circle>
          <circle cx="20" cy="20" r="2"></circle>
          <line x1="6" y1="6" x2="9" y2="9"></line>
          <line x1="18" y1="6" x2="15" y2="9"></line>
          <line x1="6" y1="18" x2="9" y2="15"></line>
          <line x1="18" y1="18" x2="15" y2="15"></line>
        </svg>
      );
    case 'box':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
          <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
          <line x1="12" y1="22.08" x2="12" y2="12"></line>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
          <circle cx="12" cy="13" r="4"></circle>
        </svg>
      );
  }
};

const getFallbackImage = (iconType = '', title = '') => {
  const key = `${iconType} ${title}`.toLowerCase();
  if (key.includes('video')) return '/images/services/02-wedding-videography.jpg';
  if (key.includes('pre-wedding') || key.includes('prewedding')) return '/images/services/03-pre-wedding-photography.jpg';
  if (key.includes('engagement') || key.includes('ring')) return '/images/services/04-engagement-photography.jpg';
  if (key.includes('birthday') || key.includes('cake')) return '/images/services/05-birthday-photography.jpg';
  if (key.includes('baby')) return '/images/services/06-baby-photoshoot.jpg';
  if (key.includes('maternity') || key.includes('heart')) return '/images/services/07-maternity-photoshoot.jpg';
  if (key.includes('outdoor') || key.includes('mountain')) return '/images/services/08-outdoor-photoshoot.jpg';
  if (key.includes('studio')) return '/images/services/09-indoor-studio-photoshoot.jpg';
  if (key.includes('candid')) return '/images/services/10-candid-photography.jpg';
  if (key.includes('traditional')) return '/images/services/11-traditional-photography.jpg';
  if (key.includes('event') || key.includes('calendar')) return '/images/services/12-event-photography.jpg';
  if (key.includes('drone')) return '/images/services/13-drone-photography.jpg';
  if (key.includes('product') || key.includes('box')) return '/images/services/14-product-photography.jpg';
  return '/images/services/01-wedding-photography.jpg';
};

const normalizeSlugKey = (text = '') =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');

const formatServicePrice = (rawPrice) => {
  if (!rawPrice || !String(rawPrice).trim()) return 'On Request';
  const cleaned = String(rawPrice).replace(/^Starting from\s*/i, '').trim();
  if (!cleaned) return 'On Request';
  if (cleaned.startsWith('₹') || !/\d/.test(cleaned)) return cleaned;
  return `₹${cleaned}`;
};

const servicesData = [
  {
    id: '01',
    title: 'Wedding Photography',
    description: 'Timeless wedding moments captured with a perfect blend of candid and traditional photography.',
    price: '₹XX,XXX',
    img: '/images/services/01-wedding-photography.jpg',
    iconType: 'camera'
  },
  {
    id: '02',
    title: 'Wedding Videography',
    description: 'Cinematic wedding films that bring your special moments back to life.',
    price: '₹XX,XXX',
    img: '/images/services/02-wedding-videography.jpg',
    iconType: 'video'
  },
  {
    id: '03',
    title: 'Pre-Wedding Photography',
    description: 'Creative and romantic couple sessions designed around your story.',
    price: '₹XX,XXX',
    img: '/images/services/03-pre-wedding-photography.jpg',
    iconType: 'users'
  },
  {
    id: '04',
    title: 'Engagement Photography',
    description: 'Beautifully capture the excitement and emotions of your engagement.',
    price: '₹XX,XXX',
    img: '/images/services/04-engagement-photography.jpg',
    iconType: 'ring'
  },
  {
    id: '05',
    title: 'Birthday Photography',
    description: 'Fun, vibrant photography for birthdays and unforgettable celebrations.',
    price: '₹XX,XXX',
    img: '/images/services/05-birthday-photography.jpg',
    iconType: 'cake'
  },
  {
    id: '06',
    title: 'Baby Photoshoot',
    description: 'Natural and adorable portraits capturing precious childhood moments.',
    price: '₹XX,XXX',
    img: '/images/services/06-baby-photoshoot.jpg',
    iconType: 'baby'
  },
  {
    id: '07',
    title: 'Maternity Photoshoot',
    description: 'Elegant maternity portraits celebrating the beautiful journey of motherhood.',
    price: '₹XX,XXX',
    img: '/images/services/07-maternity-photoshoot.jpg',
    iconType: 'heart'
  },
  {
    id: '08',
    title: 'Outdoor Photoshoot',
    description: 'Creative portraits captured in beautiful outdoor locations.',
    price: '₹XX,XXX',
    img: '/images/services/08-outdoor-photoshoot.jpg',
    iconType: 'mountain'
  },
  {
    id: '09',
    title: 'Indoor Studio Photoshoot',
    description: 'Professional studio portraits with controlled lighting and premium setups.',
    price: '₹XX,XXX',
    img: '/images/services/09-indoor-studio-photoshoot.jpg',
    iconType: 'studio'
  },
  {
    id: '10',
    title: 'Candid Photography',
    description: 'Authentic, unscripted moments captured naturally as they happen.',
    price: '₹XX,XXX',
    img: '/images/services/10-candid-photography.jpg',
    iconType: 'candid'
  },
  {
    id: '11',
    title: 'Traditional Photography',
    description: 'Classic photography focused on important rituals, family moments, and celebrations.',
    price: '₹XX,XXX',
    img: '/images/services/11-traditional-photography.jpg',
    iconType: 'traditional'
  },
  {
    id: '12',
    title: 'Event Photography',
    description: 'Complete photography coverage for events and special occasions.',
    price: '₹XX,XXX',
    img: '/images/services/12-event-photography.jpg',
    iconType: 'calendar'
  },
  {
    id: '13',
    title: 'Drone Photography',
    description: 'Stunning aerial perspectives for weddings, events, and outdoor productions.',
    price: '₹XX,XXX',
    img: '/images/services/13-drone-photography.jpg',
    iconType: 'drone'
  },
  {
    id: '14',
    title: 'Product Photography',
    description: 'Professional product images designed to showcase your products beautifully.',
    price: '₹XX,XXX',
    img: '/images/services/14-product-photography.jpg',
    iconType: 'box'
  }
];

const Services = () => {
  const [services, setServices] = useState(servicesData);

  usePageSEO({
    title: 'Photography Services & Packages | Memories Photography Trichy',
    description:
      'Explore Wedding Photography in Trichy, Pre-Wedding Photography, Candid Photography, Event Photography in Trichy, maternity, baby, drone, and studio packages.',
    canonicalPath: '/services',
  });

  useEffect(() => {
    api.get('/services-list/?page_size=100')
      .then((res) => {
        const data = res.data.results || res.data;
        if (Array.isArray(data) && data.length > 0) {
          const matchedIds = new Set();

          const updatedBase = servicesData.map((item) => {
            const expectedSlug = normalizeSlugKey(item.title);
            const match = data.find(
              (d) =>
                (d.title && d.title.toLowerCase().trim() === item.title.toLowerCase().trim()) ||
                (d.slug && d.slug.toLowerCase().trim() === expectedSlug)
            );
            if (match) {
              matchedIds.add(match.id);
              return {
                ...item,
                title: match.title || item.title,
                price: match.price ? match.price.replace(/^Starting from\s*/i, '').trim() : item.price,
                description: match.description || item.description,
              };
            }
            return item;
          });

          const addedServices = data
            .filter((d) => !matchedIds.has(d.id))
            .map((d) => ({
              id: `db-${d.id}`,
              title: d.title,
              description: d.description || 'Custom photography package tailored to your special moments.',
              price: formatServicePrice(d.price),
              img: getFallbackImage(d.icon, d.title),
              iconType: (d.icon || 'camera').toLowerCase().trim(),
            }));

          setServices([...updatedBase, ...addedServices]);
        }
      })
      .catch(() => {
        // Fallback gracefully to default servicesData
      });
  }, []);

  return (
    <div className="page services-page">
      <div className="services-mockup-wrapper">
        <div className="hero-bg" />
        <div className="hero-cultural-overlay" />

        {/* Hero Banner Header */}
        <header className="services-hero-header">
          <div className="services-header-content">
            <div className="services-header-kicker">
              OUR SERVICES
            </div>
            <h1 className="services-header-title">
              <span className="title-white">Professional Photography</span>
              <span className="title-gold">&amp; Videography Services</span>
            </h1>
            <p className="services-header-desc">
              From intimate celebrations to grand events, we capture your special moments
              with creativity, passion, and perfection.
            </p>
          </div>

          <img
            src="/images/services-hero-cam.jpg"
            alt="Professional DSLR Photography Camera"
            className="services-header-cam-art"
          />
        </header>

        {/* 4-Column Grid of 14 Service Cards + 1 Spanning CTA */}
        <section className="services-mockup-grid">
          {services.map((item) => (
            <article key={item.id} className="service-mockup-card">
              <div className="service-card-thumbnail-wrap">
                <img src={item.img} alt={`${item.title} services by Memories Photography Trichy`} loading="lazy"/>
              </div>

              <div className="service-card-header-row">
                <span className="service-card-icon-symbol">
                  <ServiceIcon type={item.iconType} />
                </span>
                <h3 className="service-card-heading">{item.title}</h3>
              </div>

              <p className="service-card-info-desc">
                {item.description}
              </p>

              <div className="service-card-bottom-bar">
                <div className="service-card-price-group">
                  <span className="price-sub-label">Starting from</span>
                  <span className="price-main-val">
                    {formatServicePrice(item.price)}
                  </span>
                </div>
                <Link to="/contact" className="service-card-book-action">
                  Book Now
                </Link>
              </div>
            </article>
          ))}

          {/* Spanning 2-Column CTA Banner Card (Row 4, Columns 3 & 4) */}
          <div className="services-cta-span-card">
            <img
              src="/images/services-cta-banner.jpg"
              alt="Through Our Lens"
              className="services-cta-lens-backdrop"
            />
            <div className="services-cta-content-wrap">
              <div className="services-cta-kicker">
                LET'S CREATE
              </div>
              <h2 className="services-cta-headline">
                Your Story<br />Through Our Lens
              </h2>
              <p className="services-cta-sub">
                Every moment is unique. Let us capture yours with creativity and care.
              </p>
              <Link to="/contact" className="services-cta-btn">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                Book a Photoshoot &nbsp;&rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* Minimal Signature Footer */}
        <footer className="services-brand-signature">
          <span className="services-sig-name">Memories Photography</span>
          <p className="services-sig-tagline">Capturing Moments, Creating Memories.</p>
        </footer>
      </div>
    </div>
  );
};

export default Services;
