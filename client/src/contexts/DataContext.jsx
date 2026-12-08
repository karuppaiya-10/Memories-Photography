import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/client';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
};

export const DataProvider = ({ children }) => {
  const [siteSettings, setSiteSettings] = useState(null);
  const [photographer, setPhotographer] = useState(null);
  const [services, setServices] = useState([]);
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [featuredGallery, setFeaturedGallery] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [
        siteRes,
        photoRes,
        servicesRes,
        projectsRes,
        galleryRes,
        testimonialsRes,
      ] = await Promise.allSettled([
        api.get('/site-settings/'),
        api.get('/photographer/'),
        api.get('/services-list/'),
        api.get('/projects/?is_featured=True'),
        api.get('/gallery/?is_featured=True'),
        api.get('/testimonials-list/'),
      ]);

      if (siteRes.status === 'fulfilled') setSiteSettings(siteRes.value.data);
      if (photoRes.status === 'fulfilled') setPhotographer(photoRes.value.data);
      if (servicesRes.status === 'fulfilled') setServices(servicesRes.value.data.results || []);
      if (projectsRes.status === 'fulfilled') setFeaturedProjects(projectsRes.value.data.results || []);
      if (galleryRes.status === 'fulfilled') setFeaturedGallery(galleryRes.value.data.results || []);
      if (testimonialsRes.status === 'fulfilled') setTestimonials(testimonialsRes.value.data.results || []);
    } catch (err) {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <DataContext.Provider
      value={{
        siteSettings,
        photographer,
        services,
        featuredProjects,
        featuredGallery,
        testimonials,
        loading,
        error,
        refetch: fetchData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
