import React from 'react';
import BlogList from '../components/blog/BlogList';
import { usePageSEO } from '../hooks/usePageSEO';

const Blog = () => {
  usePageSEO({
    title: 'Photography Blog & Stories | Memories Photography Trichy',
    description:
      'Read photography tips, golden hour guides, and behind-the-scenes stories from Memories Photography Trichy covering weddings, traditions, and candid portraits.',
    canonicalPath: '/blog',
  });

  return (
    <main className="blog-page">
      <div className="page-header">
        <h1>Stories & Insights</h1>
        <p>Photography tips, behind-the-scenes stories, and more</p>
      </div>
      <BlogList />
    </main>
  );
};

export default Blog;
