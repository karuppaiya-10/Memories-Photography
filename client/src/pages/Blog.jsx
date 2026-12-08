import React from 'react';
import BlogList from '../components/blog/BlogList';

const Blog = () => {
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
