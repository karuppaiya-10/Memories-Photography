import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import LoadingSpinner from '../common/LoadingSpinner';
import BlogPostCard from './BlogPostCard';

const BlogList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchPosts = async (page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`/posts/?page=${page}`);
      setPosts(res.data.results || res.data);
      setNextPage(res.data.next);
      setPrevPage(res.data.previous);
      setCurrentPage(page);
    } catch (err) {
      setError('Failed to load blog posts. Please try again later.');
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleNext = () => {
    if (nextPage) {
      const url = new URL(nextPage, window.location.origin);
      const pageNum = url.searchParams.get('page');
      fetchPosts(pageNum || currentPage + 1);
    }
  };

  const handlePrev = () => {
    if (prevPage) {
      const url = new URL(prevPage, window.location.origin);
      const pageNum = url.searchParams.get('page');
      fetchPosts(pageNum || currentPage - 1);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <div className="blog-error">{error}</div>;
  }

  if (!posts.length) {
    return (
      <div className="blog-empty">
        <h3>No blog posts available</h3>
        <p>Check back soon for new content.</p>
      </div>
    );
  }

  return (
    <section className="blog-section">
      <div className="container">
        <h2 className="blog-title">Latest Stories</h2>
        <div className="blog-grid">
          {posts.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>

        {(nextPage || prevPage) && (
          <nav className="blog-pagination">
            {prevPage && (
              <button
                className="btn btn-outline"
                onClick={handlePrev}
              >
                Previous
              </button>
            )}
            <span className="blog-page-info">Page {currentPage}</span>
            {nextPage && (
              <button
                className="btn btn-outline"
                onClick={handleNext}
              >
                Next
              </button>
            )}
          </nav>
        )}
      </div>
    </section>
  );
};

export default BlogList;
