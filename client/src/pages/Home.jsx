import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { usePageSEO } from '../hooks/usePageSEO';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Button from '../components/ui/Button';

const Home = () => {
  const { siteSettings, photographer, loading } = useData();

  usePageSEO({
    title: 'Memories Photography Trichy | Wedding & Candid Photography',
    description:
      'Memories Photography Trichy offers luxury Wedding Photography in Trichy, Candid Photography, Pre-Wedding Photography, and cinematic storytelling across Tamil Nadu.',
    canonicalPath: '/',
  });

  if (loading) return <LoadingSpinner />;

  return (
    <div className="page home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <h1 className="hero-title">
            {siteSettings?.site_name ? (
              siteSettings.site_name.trim().toLowerCase() === 'memories photography' ? (
                <>
                  <span className="hero-title-line">Memories</span>
                  <span className="hero-title-line">Photography</span>
                </>
              ) : (
                siteSettings.site_name.includes(' ') ? (
                  <>
                    <span className="hero-title-line">{siteSettings.site_name.split(' ')[0]}</span>
                    <span className="hero-title-line">{siteSettings.site_name.split(' ').slice(1).join(' ')}</span>
                  </>
                ) : (
                  <span className="hero-title-line">{siteSettings.site_name}</span>
                )
              )
            ) : (
              <>
                <span className="hero-title-line">Memories</span>
                <span className="hero-title-line">Photography</span>
              </>
            )}
          </h1>
          <p className="hero-tagline">
            {siteSettings?.tagline || 'Capturing Moments, Creating Memories.'}
          </p>
          <p className="hero-text">
            {photographer?.location || 'Trichy, Tamil Nadu'} &#8226; Premium Cinematographic Photography
          </p>
          <div className="hero-cta">
            <Link to="/services">
              <Button variant="outline" size="lg">Explore Services</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg">Book a Session</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
