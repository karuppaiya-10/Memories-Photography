import React from 'react';

const BlogPostCard = ({ post }) => {
  const formatDate = (dateString) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <article className="blog-card">
      {post.featured_image && (
        <img
          src={post.featured_image}
          alt={post.title}
          className="blog-card-image"
          loading="lazy"
        />
      )}
      <div className="blog-card-content">
        {post.published_date && (
          <time className="blog-card-date">{formatDate(post.published_date)}</time>
        )}
        <h3 className="blog-card-title">{post.title}</h3>
        <p className="blog-card-excerpt">{post.excerpt}</p>
        <a href={`/blog/${post.slug}`} className="blog-card-link">
          Read More
        </a>
      </div>
    </article>
  );
};

export default BlogPostCard;
