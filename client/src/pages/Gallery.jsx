import React, { useEffect, useState } from 'react';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Lightbox from '../components/ui/Lightbox';
import { galleryImages, galleryCategories } from '../data/galleryData';
import { StaggerChildren } from '../components/ui/ScrollReveal';

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    document.title = 'Gallery - Memories Photography Trichy';
  }, []);

  const filteredImages = activeCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  return (
    <div className="page gallery-page">
      <section className="page-hero">
        <h1>Gallery</h1>
        <p>Visual storytelling from Tamil Nadu</p>
      </section>

      <section className="section">
        <div className="container">
          <div className="category-filters">
            {galleryCategories.map((cat) => (
              <button
                key={cat.id}
                className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="gallery-masonry">
            <StaggerChildren stagger={0.03}>
              {filteredImages.map((img) => (
                <div
                  key={img.id}
                  className="gallery-masonry-item"
                  onClick={(e) => {
                    e.preventDefault();
                    const globalIndex = galleryImages.findIndex(i => i.id === img.id);
                    openLightbox(activeCategory === 'all' ? globalIndex : filteredImages.indexOf(img));
                  }}
                >
                  <img src={img.src} alt={img.caption || 'Gallery'} className="gallery-masonry-img" loading="lazy" />
                  {img.caption && (
                    <div className="gallery-caption-overlay">
                      {img.caption}
                    </div>
                  )}
                </div>
              ))}
            </StaggerChildren>
          </div>
        </div>
      </section>

      {lightboxOpen && (
        <Lightbox
          images={activeCategory === 'all' ? galleryImages : filteredImages}
          startIndex={lightboxIndex}
          onClose={closeLightbox}
        />
      )}
    </div>
  );
};

export default Gallery;
