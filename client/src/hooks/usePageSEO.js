import { useEffect } from 'react';

const SITE_ORIGIN = 'https://memories-photography-1.onrender.com';

function normalizeCanonicalPath(path) {
  if (!path || path === '/') return '/';
  const withLeadingSlash = path.startsWith('/') ? path : `/${path}`;
  return withLeadingSlash.replace(/\/+$/, '') || '/';
}

/**
 * Updates document title, meta description, robots directive, and canonical URL.
 */
export function usePageSEO({ title, description, canonicalPath, noindex = false }) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }

    if (description) {
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', description);
    }

    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) {
      metaRobots = document.createElement('meta');
      metaRobots.setAttribute('name', 'robots');
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute('content', noindex ? 'noindex, nofollow' : 'index, follow');

    const existingCanonical = document.querySelector('link[rel="canonical"]');
    if (noindex) {
      if (existingCanonical) {
        existingCanonical.remove();
      }
    } else if (canonicalPath) {
      const normalized = normalizeCanonicalPath(canonicalPath);
      const href = normalized === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${normalized}`;
      if (existingCanonical) {
        existingCanonical.setAttribute('href', href);
      } else {
        const canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        canonicalLink.setAttribute('href', href);
        document.head.appendChild(canonicalLink);
      }
    }
  }, [title, description, canonicalPath, noindex]);
}
