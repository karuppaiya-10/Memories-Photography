import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api/client';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [recentProjects, setRecentProjects] = useState([]);
  const [recentEnquiries, setRecentEnquiries] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Dashboard - Memories Admin';
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const [statsRes, projectsRes, enquiriesRes] = await Promise.all([
        api.get('/admin/stats/'),
        api.get('/admin/projects/'),
        api.get('/admin/messages/'),
      ]);
      setStats(statsRes.data);

      const projectsData = projectsRes.data.results || projectsRes.data;
      setRecentProjects(
        Array.isArray(projectsData) ? projectsData.slice(0, 5) : []
      );

      const enquiriesData = enquiriesRes.data.results || enquiriesRes.data;
      setRecentEnquiries(
        Array.isArray(enquiriesData) ? enquiriesData.slice(0, 5) : []
      );
    } catch (err) {
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="admin-error-banner">
        <span>{error}</span>
        <button onClick={fetchData} className="btn-retry">Retry</button>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-view">
      {/* 1. Header Banner */}
      <section className="dash-hero-section">
        <div className="dash-hero-left">
          <div className="dash-red-badge">—— DASHBOARD</div>
          <h1 className="dash-hero-title">Welcome back, Admin</h1>
          <p className="dash-hero-desc">
            Here's an overview of your portfolio and client enquiries.
          </p>
        </div>
        <div className="dash-hero-right">
          <div className="dash-cam-banner-card">
            <img
              src="/images/admin-cam-banner.jpg"
              alt="Good Photos Tell Great Stories"
              className="dash-cam-banner-img"
            />
          </div>
        </div>
      </section>

      {/* 2. Stat Cards Grid (4 Cards) */}
      <section className="dash-stats-grid">
        {/* Total Projects */}
        <div className="dash-stat-card stat-gold-card">
          <div className="dash-stat-top">
            <div className="dash-stat-icon-wrap icon-gold">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
              </svg>
            </div>
          </div>
          <div className="dash-stat-number">{stats?.projects ?? 0}</div>
          <div className="dash-stat-label">Total Projects</div>
          <div className="dash-stat-pill pill-gold">
            <span className="pill-arrow">↗</span> Active in portfolio
          </div>
        </div>

        {/* Total Services */}
        <div className="dash-stat-card stat-ruby-card">
          <div className="dash-stat-top">
            <div className="dash-stat-icon-wrap icon-ruby">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="4" />
                <line x1="4.93" y1="4.93" x2="9.17" y2="9.17" />
                <line x1="14.83" y1="9.17" x2="19.07" y2="4.93" />
                <line x1="14.83" y1="14.83" x2="19.07" y2="19.07" />
                <line x1="4.93" y1="19.07" x2="9.17" y2="14.83" />
              </svg>
            </div>
          </div>
          <div className="dash-stat-number">{stats?.services ?? 14}</div>
          <div className="dash-stat-label">Total Services</div>
          <div className="dash-stat-pill pill-ruby">
            <span className="pill-arrow">↗</span> Offered to clients
          </div>
        </div>

        {/* Total Enquiries */}
        <div className="dash-stat-card stat-gold-card">
          <div className="dash-stat-top">
            <div className="dash-stat-icon-wrap icon-gold">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
          </div>
          <div className="dash-stat-number">{stats?.messages ?? 0}</div>
          <div className="dash-stat-label">Total Enquiries</div>
          <div className="dash-stat-pill pill-gold">
            <span className="pill-arrow">↗</span> Received so far
          </div>
        </div>

        {/* Pending Enquiries */}
        <div className="dash-stat-card stat-ruby-card">
          <div className="dash-stat-top">
            <div className="dash-stat-icon-wrap icon-ruby">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
          </div>
          <div className="dash-stat-number">{stats?.unread_messages ?? 0}</div>
          <div className="dash-stat-label">Pending Enquiries</div>
          <div className="dash-stat-pill pill-ruby">
            <span className="pill-arrow">↗</span> Needs attention
          </div>
        </div>
      </section>

      {/* 3. Quick Actions */}
      <section className="dash-quick-actions-section">
        <h3 className="section-title">
          <span className="bolt-icon">⚡</span> Quick Actions
        </h3>
        <div className="dash-action-cards-grid">
          {/* Add Project */}
          <Link to="/admin/projects?action=new" className="dash-action-card">
            <div className="action-card-left">
              <div className="action-icon-circle action-gold-circle">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </div>
              <div className="action-texts">
                <span className="action-main-title">Add Project</span>
                <span className="action-sub-text">Upload new portfolio work</span>
              </div>
            </div>
            <div className="action-arrow-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </div>
          </Link>

          {/* Add Service */}
          <Link to="/admin/services?action=new" className="dash-action-card">
            <div className="action-card-left">
              <div className="action-icon-circle action-ruby-circle">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </div>
              <div className="action-texts">
                <span className="action-main-title">Add Service</span>
                <span className="action-sub-text">Create a photography package</span>
              </div>
            </div>
            <div className="action-arrow-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </div>
          </Link>
        </div>
      </section>

      {/* 4. Bottom Split Columns */}
      <section className="dash-panels-grid">
        {/* Left Column: Recent Projects */}
        <div className="dash-panel-card">
          <div className="panel-header">
            <div className="panel-title-group">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
                <circle cx="9" cy="9" r="2"/>
                <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
              </svg>
              <h4>Recent Projects</h4>
            </div>
            <Link to="/admin/projects" className="panel-view-all-link">
              View All <span>→</span>
            </Link>
          </div>

          <div className="panel-body">
            {recentProjects.length === 0 ? (
              <div className="dash-empty-state">
                <p>No projects found.</p>
                <Link to="/admin/projects?action=new" className="btn btn--gold-outline btn--sm">
                  + Create First Project
                </Link>
              </div>
            ) : (
              <div className="recent-projects-list">
                {recentProjects.map((project) => (
                  <div key={project.id} className="recent-project-row">
                    <div className="project-row-left">
                      {project.cover_image ? (
                        <img
                          src={project.cover_image}
                          alt={project.title}
                          className="project-row-thumb"
                        />
                      ) : (
                        <div className="project-row-thumb-fallback">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
                            <rect width="18" height="18" x="3" y="3" rx="2" />
                            <circle cx="9" cy="9" r="2" />
                          </svg>
                        </div>
                      )}
                      <div className="project-row-meta">
                        <span className="project-row-title">{project.title}</span>
                        <span className="project-row-sub">
                          {project.category || 'Portfolio'} {project.location ? `· ${project.location}` : ''}
                        </span>
                      </div>
                    </div>

                    <div className="project-row-right">
                      <span className="project-row-date">
                        {formatDate(project.date || project.created_at)}
                      </span>
                      <button
                        className="project-row-action-btn"
                        onClick={() => navigate('/admin/projects')}
                        title="Edit Project"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="1.5" />
                          <circle cx="12" cy="5" r="1.5" />
                          <circle cx="12" cy="19" r="1.5" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Recent Enquiries */}
        <div className="dash-panel-card">
          <div className="panel-header">
            <div className="panel-title-group">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <h4>Recent Enquiries</h4>
            </div>
            <Link to="/admin/enquiries" className="panel-view-all-link">
              View All <span>→</span>
            </Link>
          </div>

          <div className="panel-body">
            {recentEnquiries.length === 0 ? (
              <div className="enquiries-empty-container">
                <div className="sparkle-envelope-wrapper">
                  <div className="sparkle-halo"></div>
                  <span className="sparkle-star star-1">✦</span>
                  <span className="sparkle-star star-2">✦</span>
                  <span className="sparkle-star star-3">✦</span>
                  <span className="sparkle-star star-4">✦</span>
                  <div className="sparkle-icon-box">
                    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                </div>
                <h4 className="enquiry-empty-heading">No enquiries found.</h4>
                <p className="enquiry-empty-sub">
                  New enquiries will appear here when customers contact you.
                </p>
              </div>
            ) : (
              <div className="recent-enquiries-list">
                {recentEnquiries.map((enquiry) => (
                  <div key={enquiry.id} className="recent-enquiry-row">
                    <div className="enquiry-row-top">
                      <span className="enquiry-row-name">{enquiry.name}</span>
                      <span
                        className={`enquiry-row-badge ${
                          enquiry.is_read ? 'badge-read' : 'badge-pending'
                        }`}
                      >
                        {enquiry.is_read ? 'Read' : 'Pending'}
                      </span>
                    </div>
                    <p className="enquiry-row-subject">
                      {enquiry.subject || enquiry.message?.slice(0, 45) || 'Photography Enquiry'}
                    </p>
                    <div className="enquiry-row-meta">
                      <span>{enquiry.email}</span>
                      <span>{formatDate(enquiry.created_at)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
