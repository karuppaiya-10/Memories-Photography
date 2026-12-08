import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const CATEGORY_CHOICES = [
  { value: 'all', label: 'All Categories' },
  { value: 'wedding', label: 'Wedding' },
  { value: 'portrait', label: 'Portrait' },
  { value: 'cultural', label: 'Cultural' },
  { value: 'event', label: 'Event' },
  { value: 'travel', label: 'Travel' },
  { value: 'nature', label: 'Nature' },
];

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Form modal state
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    description: '',
    category: 'wedding',
    location: '',
    date: '',
    is_featured: false,
    order: 0,
    cover_image: null,
  });
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    document.title = 'Projects — Memories Admin';
    fetchProjects();
    if (window.location.search.includes('action=new')) {
      handleAddNew();
    }
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/admin/projects/?page_size=50');
      const data = res.data.results || res.data;
      setProjects(Array.isArray(data) ? data : []);
    } catch (err) {
      setError('Failed to load projects. Please check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => {
      setSuccessMsg('');
    }, 4000);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      };
      // Auto-generate slug when title is typed for a new project
      if (name === 'title' && !editingProject) {
        updated.slug = value
          .toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/[\s_-]+/g, '-')
          .replace(/^-+|-+$/g, '');
      }
      return updated;
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, cover_image: file }));
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      slug: '',
      description: '',
      category: 'wedding',
      location: '',
      date: new Date().toISOString().split('T')[0],
      is_featured: false,
      order: projects.length + 1,
      cover_image: null,
    });
    setImagePreview(null);
    setEditingProject(null);
  };

  const handleAddNew = () => {
    resetForm();
    setShowForm(true);
  };

  const handleEdit = (project) => {
    setFormData({
      title: project.title || '',
      slug: project.slug || '',
      description: project.description || '',
      category: project.category || 'wedding',
      location: project.location || '',
      date: project.date ? project.date.split('T')[0] : '',
      is_featured: Boolean(project.is_featured),
      order: project.order || 0,
      cover_image: null,
    });
    setImagePreview(project.cover_image || null);
    setEditingProject(project);
    setShowForm(true);
  };

  const handleDelete = async (project) => {
    if (!window.confirm(`Are you sure you want to delete "${project.title}"?`)) {
      return;
    }
    try {
      await api.delete(`/admin/projects/${project.id}/`);
      setProjects((prev) => prev.filter((p) => p.id !== project.id));
      showNotification(`"${project.title}" has been deleted.`);
    } catch (err) {
      setError('Failed to delete project.');
    }
  };

  // Toggle Featured status directly with 1 click
  const toggleFeatured = async (project) => {
    try {
      const newStatus = !project.is_featured;
      const res = await api.patch(`/admin/projects/${project.id}/`, {
        is_featured: newStatus,
      });
      setProjects((prev) =>
        prev.map((p) =>
          p.id === project.id ? { ...p, is_featured: res.data.is_featured } : p
        )
      );
      showNotification(
        `"${project.title}" is now ${newStatus ? 'Featured ★' : 'Standard'}.`
      );
    } catch (err) {
      setError('Failed to update featured status.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    if (!formData.title.trim()) {
      setError('Title is required.');
      setSubmitting(false);
      return;
    }
    if (!formData.slug.trim()) {
      setError('Slug is required.');
      setSubmitting(false);
      return;
    }
    if (!formData.description.trim()) {
      setError('Description is required.');
      setSubmitting(false);
      return;
    }

    try {
      const payload = new FormData();
      payload.append('title', formData.title.trim());
      payload.append('slug', formData.slug.trim());
      payload.append('description', formData.description.trim());
      payload.append('category', formData.category);
      payload.append('location', formData.location.trim());
      payload.append('date', formData.date);
      payload.append('is_featured', formData.is_featured ? 'true' : 'false');
      payload.append('order', formData.order || 0);

      if (formData.cover_image instanceof File) {
        payload.append('cover_image', formData.cover_image);
      }

      if (editingProject) {
        const res = await api.put(`/admin/projects/${editingProject.id}/`, payload, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        setProjects((prev) =>
          prev.map((p) => (p.id === editingProject.id ? res.data : p))
        );
        showNotification(`Project "${formData.title}" updated successfully!`);
      } else {
        const res = await api.post('/admin/projects/', payload, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        setProjects((prev) => [res.data, ...prev]);
        showNotification(`Project "${formData.title}" created successfully!`);
      }

      setShowForm(false);
      resetForm();
    } catch (err) {
      const errDetail = err.response?.data
        ? Object.entries(err.response.data)
            .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`)
            .join(' | ')
        : 'Failed to save project. Please check required fields.';
      setError(errDetail);
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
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

  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.location && p.location.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (p.description && p.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory =
      selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) return <LoadingSpinner />;

  return (
    <div className="admin-projects-page">
      {/* 1. Top Header */}
      <div className="admin-projects-header">
        <div className="projects-header-left">
          <div className="projects-red-kicker">—— PORTFOLIO &amp; WORK</div>
          <h1 className="projects-admin-title">Projects Portfolio</h1>
          <p className="projects-admin-subtitle">
            Showing all <strong>{projects.length} projects</strong>. Click Edit to update project titles, descriptions, categories, shoot locations, or replace cover photos.
          </p>
        </div>
        <div className="projects-header-right">
          <button className="btn-add-project-gold" onClick={handleAddNew}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span>Add Project</span>
          </button>
        </div>
      </div>

      {/* Notifications */}
      {successMsg && (
        <div className="admin-success-banner">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>{successMsg}</span>
        </div>
      )}

      {error && (
        <div className="admin-error-banner">
          <span>{error}</span>
          <button onClick={() => setError('')} className="btn-dismiss-err">✕</button>
        </div>
      )}

      {/* 2. Controls, Search & Filter Bar */}
      <div className="projects-controls-bar">
        <div className="projects-search-box">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search by title, location (e.g. Trichy, Wedding)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="projects-search-input"
          />
          {searchTerm && (
            <button className="search-clear-btn" onClick={() => setSearchTerm('')}>✕</button>
          )}
        </div>

        <div className="projects-filter-group">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="projects-category-select"
          >
            {CATEGORY_CHOICES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>

          <div className="projects-summary-badges">
            <span className="badge-stat">
              Total: <strong>{projects.length}</strong>
            </span>
            <span className="badge-stat featured-count">
              Featured: <strong>{projects.filter((p) => p.is_featured).length}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* 3. Modern Projects Table */}
      {filteredProjects.length === 0 ? (
        <div className="projects-empty-card">
          <p>No projects found matching your criteria.</p>
          <button
            className="btn btn--gold-outline btn--sm"
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="projects-table-wrapper">
          <table className="projects-modern-table">
            <thead>
              <tr>
                <th style={{ width: '80px' }}>Cover</th>
                <th>Project Details</th>
                <th style={{ width: '130px' }}>Category</th>
                <th style={{ width: '180px' }}>Location</th>
                <th style={{ width: '130px' }}>Shoot Date</th>
                <th style={{ width: '120px' }}>Featured</th>
                <th style={{ width: '140px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.map((project) => (
                <tr key={project.id}>
                  {/* Thumbnail */}
                  <td className="cell-cover">
                    {project.cover_image ? (
                      <img
                        src={project.cover_image}
                        alt={project.title}
                        className="project-cover-thumb"
                      />
                    ) : (
                      <div className="project-cover-fallback">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
                          <rect width="18" height="18" x="3" y="3" rx="2" />
                          <circle cx="9" cy="9" r="2" />
                        </svg>
                      </div>
                    )}
                  </td>

                  {/* Title & Description */}
                  <td className="cell-details">
                    <div className="project-details-wrap">
                      <span className="project-title-text">{project.title}</span>
                      <p className="project-desc-snippet">{project.description}</p>
                    </div>
                  </td>

                  {/* Category Pill */}
                  <td className="cell-category">
                    <span className={`category-pill cat-${project.category}`}>
                      {project.category}
                    </span>
                  </td>

                  {/* Location */}
                  <td className="cell-location">
                    <span className="location-text">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {project.location || 'Trichy'}
                    </span>
                  </td>

                  {/* Date */}
                  <td className="cell-date">
                    <span className="date-text">{formatDate(project.date)}</span>
                  </td>

                  {/* Featured Status Toggle */}
                  <td className="cell-featured">
                    <button
                      className={`featured-toggle-btn ${project.is_featured ? 'is-featured' : 'not-featured'}`}
                      onClick={() => toggleFeatured(project)}
                      title="Click to toggle featured on home & projects"
                    >
                      {project.is_featured ? '★ Featured' : 'Standard'}
                    </button>
                  </td>

                  {/* Actions */}
                  <td className="cell-actions">
                    <div className="action-buttons-group">
                      <button
                        className="btn-action-edit"
                        onClick={() => handleEdit(project)}
                        title="Edit Project"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                        </svg>
                        <span>Edit</span>
                      </button>
                      <button
                        className="btn-action-delete"
                        onClick={() => handleDelete(project)}
                        title="Delete Project"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 4. Edit / Create Project Modal */}
      {showForm && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-box">
            <div className="modal-topbar">
              <h3 className="modal-title">
                {editingProject ? `Edit Project: ${editingProject.title}` : 'Add New Portfolio Project'}
              </h3>
              <button className="modal-close-btn" onClick={() => setShowForm(false)}>
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="project-modal-form">
              <div className="modal-form-grid">
                {/* Title */}
                <div className="form-field-wrap">
                  <label>Project Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g. Cultural Celebration"
                    required
                  />
                </div>

                {/* Slug */}
                <div className="form-field-wrap">
                  <label>Slug (URL identifier) *</label>
                  <input
                    type="text"
                    name="slug"
                    value={formData.slug}
                    onChange={handleInputChange}
                    placeholder="e.g. cultural-celebration"
                    required
                  />
                </div>

                {/* Category */}
                <div className="form-field-wrap">
                  <label>Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="modal-select-field"
                    required
                  >
                    {CATEGORY_CHOICES.filter((c) => c.value !== 'all').map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Location */}
                <div className="form-field-wrap">
                  <label>Shoot Location</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g. Trichy, Tamil Nadu"
                  />
                </div>

                {/* Date */}
                <div className="form-field-wrap">
                  <label>Shoot Date *</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                {/* Order */}
                <div className="form-field-wrap">
                  <label>Display Priority</label>
                  <input
                    type="number"
                    name="order"
                    value={formData.order}
                    onChange={handleInputChange}
                    min="0"
                    placeholder="e.g. 1, 2, 3"
                  />
                </div>
              </div>

              {/* Description */}
              <div className="form-field-wrap full-width">
                <label>Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Capturing the rich traditions, vibrant culture and timeless beauty of our heritage..."
                  required
                />
              </div>

              {/* Cover Image Upload & Preview */}
              <div className="form-field-wrap full-width image-upload-zone">
                <label>Cover Artwork Image</label>
                <div className="image-upload-flex">
                  <input
                    type="file"
                    name="cover_image"
                    onChange={handleImageChange}
                    accept="image/*"
                    className="file-input-custom"
                  />
                  {imagePreview && (
                    <div className="preview-container">
                      <img
                        src={imagePreview}
                        alt="Cover Preview"
                        className="modal-image-preview"
                      />
                      <span className="preview-label">Selected Preview</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Featured Checkbox */}
              <div className="form-checkbox-row">
                <label className="checkbox-container">
                  <input
                    type="checkbox"
                    name="is_featured"
                    checked={formData.is_featured}
                    onChange={handleInputChange}
                  />
                  <span className="checkbox-label">
                    Feature this project on the website (Shows on Home &amp; Main Portfolio)
                  </span>
                </label>
              </div>

              {/* Modal Actions */}
              <div className="modal-actions-bar">
                <button
                  type="button"
                  className="btn-modal-cancel"
                  onClick={() => setShowForm(false)}
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-modal-submit"
                  disabled={submitting}
                >
                  {submitting
                    ? 'Saving...'
                    : editingProject
                    ? 'Update Project'
                    : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProjects;
