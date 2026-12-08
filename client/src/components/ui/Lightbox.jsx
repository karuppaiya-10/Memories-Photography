import React, { useState, useEffect, useRef } from 'react';

const Lightbox = ({ images, startIndex, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(startIndex || 0);
  const [isVisible, setIsVisible] = useState(false);
  const overlayRef = useRef(null);

  useEffect(() => {
    setCurrentIndex(startIndex || 0);
    setIsVisible(true);
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [startIndex]);

  useEffect(() => {
    const handleKeydown = (e) => {
      if (!isVisible) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handleKeydown);
    return () => window.removeEventListener('keydown', handleKeydown);
  }, [isVisible, currentIndex]);

  const close = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  const prev = () => setCurrentIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setCurrentIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  if (!images || images.length === 0) return null;

  const img = images[currentIndex];

  return (
    <div
      ref={overlayRef}
      className={`lightbox ${isVisible ? 'open' : ''}`}
      onClick={close}
    >
      <button className="lightbox-close" onClick={(e) => { e.stopPropagation(); close(); }}>×</button>
      <button className={`lightbox-nav lightbox-prev ${!isVisible ? '' : ''}`} onClick={(e) => { e.stopPropagation(); prev(); }}>‹</button>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <img src={img.image} alt={img.caption || 'Gallery'} key={currentIndex} />
        {img.caption && <p className="lightbox-caption">{img.caption}</p>}
      </div>
      <button className="lightbox-nav lightbox-next" onClick={(e) => { e.stopPropagation(); next(); }}>›</button>
    </div>
  );
};

export default Lightbox;
