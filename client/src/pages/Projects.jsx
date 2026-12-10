import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';

const initialProjects = [
  {
    id: 1,
    title: 'Cultural Celebration',
    slug: 'cultural-celebration',
    image: '/images/project-cultural.jpg',
    description: 'Capturing the rich traditions, vibrant culture and timeless beauty of our heritage.',
  },
  {
    id: 2,
    title: 'Couple Portraits',
    slug: 'couple-portraits',
    image: '/images/project-portrait.jpg',
    description: 'Beautiful moments, natural expressions, forever together.',
  },
  {
    id: 3,
    title: 'Pre-Wedding Stories',
    slug: 'pre-wedding-stories',
    image: '/images/project-prewedding.jpg',
    description: 'Love, laughter and the journey to forever, captured beautifully.',
  },
];

const Projects = () => {
  const [projects, setProjects] = useState(initialProjects);

  useEffect(() => {
    document.title = 'Projects — Memories Photography Trichy';
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await api.get('/projects/?page_size=20');
      const data = res.data.results || res.data;
      if (Array.isArray(data) && data.length > 0) {
        // Map backend projects with fallback to initial images
        const mapped = data.map((p, idx) => {
          let fallbackImg = '/images/project-cultural.jpg';
          if (p.slug === 'couple-portraits' || idx === 1) fallbackImg = '/images/project-portrait.jpg';
          if (p.slug === 'pre-wedding-stories' || idx === 2) fallbackImg = '/images/project-prewedding.jpg';
          if (p.slug === 'traditional-wedding') fallbackImg = '/images/projects/traditional-wedding.jpg';
          if (p.slug === 'birthday-celebration') fallbackImg = '/images/projects/birthday.jpg';
          if (p.slug === 'temple-wedding') fallbackImg = '/images/projects/temple-wedding.jpg';

          return {
            id: p.id,
            title: p.title,
            slug: p.slug,
            description: p.description,
            image: p.cover_image || fallbackImg,
          };
        });
        setProjects(mapped);
      }
    } catch {
      // Keep initialProjects fallback gracefully
    }
  };

  return (
    <div className="page projects-page">
      <div className="projects-mockup-wrapper">
        <div className="hero-bg" />
        <div className="hero-cultural-overlay" />

        <div className="projects-container">
          {/* Top Hero Banner */}
          <header className="projects-hero-banner">
            <div className="projects-hero-left">
              <div className="projects-kicker-line">OUR WORK</div>
              <h1 className="projects-hero-title">
                <span className="title-white">Project</span>
                <span className="title-red">s</span>
              </h1>
              <p className="projects-hero-desc">
                Explore a collection of our best work, where every frame tells a story.
              </p>
            </div>

            <img
              src="/images/project-hero-camera.jpg"
              alt="Professional photography camera at Memories Photography Trichy"
              className="projects-hero-cam-art"
            />
          </header>

          {/* Projects Grid */}
          <div className="projects-mockup-grid">
            {projects.map((project) => (
              <article key={project.id} className="project-mockup-card">
                <div className="project-card-image-wrap">
                  <img
                    src={project.image}
                    alt={`${project.title} photography by Memories Photography Trichy`}
                    loading="lazy"
                  />
                </div>

                <div className="project-card-content">
                  <h2 className="project-card-headline">{project.title}</h2>
                  <p className="project-card-summary">{project.description}</p>

                  <Link to="/contact" className="project-card-action-link">
                    View Project <span className="action-arrow">&rarr;</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
