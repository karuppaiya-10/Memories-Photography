import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const toSlug = (text) =>
  String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s_-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

const formatApiError = (err, fallback) => {
  if (err?.code === 'ECONNABORTED') {
    return 'Request timed out. The backend server may be waking up—please try again.';
  }
  if (!err?.response || err?.code === 'ERR_NETWORK') {
    return 'Cannot reach the server. Please check your internet connection or backend status.';
  }
  if (err.response.status === 401) {
    return 'Your admin session has expired. Please log in again.';
  }
  const data = err.response.data;
  if (!data) {
    return `${fallback} (HTTP ${err.response.status})`;
  }
  if (typeof data === 'string') {
    return `${fallback} (HTTP ${err.response.status})`;
  }
  if (data.detail) {
    return String(data.detail);
  }
  if (data.error) {
    return String(data.error);
  }
  if (typeof data === 'object') {
    const formatted = Object.entries(data)
      .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : String(v)}`)
      .join(' | ');
    return formatted || fallback;
  }
  return fallback;
};

const AdminServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Full form modal state
  const [showForm, setShowForm] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [slugEdited, setSlugEdited] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    description: '',
    icon: '',
    price: '',
    duration: '',
    is_active: true,
    order: 0,
  });

  // Quick inline price edit state
  const [editingPriceId, setEditingPriceId] = useState(null);
  const [quickPriceValue, setQuickPriceValue] = useState('');
  const [savingPriceId, setSavingPriceId] = useState(null);

  useEffect(() => {
    document.title = 'Services & Pricing — Memories Admin';
    const openNewOnLoad = window.location.search.includes('action=new');
    fetchServices(openNewOnLoad);
  }, []);

  const getNextOrder = (list) => {
    if (!Array.isArray(list) || list.length === 0) return 1;
    const maxOrder = list.reduce((max, item) => Math.max(max, Number(item.order) || 0), 0);
    return Math.max(list.length, maxOrder) + 1;
  };

  const fetchServices = async (openNewModal = false) => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/admin/services/?page_size=500');
      const data = res.data.results || res.data;
      const list = Array.isArray(data) ? data : [];
      // Sort in ascending order matching PublicServiceListView (order, id)
      list.sort((a, b) => ((a.order || 0) - (b.order || 0)) || (a.id - b.id));
      setServices(list);
      if (openNewModal) {
        setFormData({
          title: '',
          slug: '',
          description: '',
          icon: '',
          price: '',
          duration: '',
          is_active: true,
          order: getNextOrder(list),
        });
        setEditingService(null);
        setSlugEdited(false);
        setFormError('');
        setShowForm(true);
      }
    } catch (err) {
      setError(formatApiError(err, 'Failed to load services. Please check backend connection.'));
      if (openNewModal) {
        resetForm();
        setShowForm(true);
      }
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
    if (name === 'slug') {
      setSlugEdited(true);
    }
    setFormData((prev) => {
      const next = {
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      };
      if (name === 'title' && !editingService && !slugEdited) {
        next.slug = toSlug(value);
      }
      return next;
    });
  };

  const resetForm = () => {
    setFormData({
      title: '',
      slug: '',
      description: '',
      icon: '',
      price: '',
      duration: '',
      is_active: true,
      order: getNextOrder(services),
    });
    setEditingService(null);
    setSlugEdited(false);
    setFormError('');
  };

  const handleAddNew = () => {
    resetForm();
    setShowForm(true);
  };

  const handleEdit = (service) => {
    setFormData({
      title: service.title,
      slug: service.slug,
      description: service.description || '',
      icon: service.icon || '',
      price: service.price || '',
      duration: service.duration || '',
      is_active: Boolean(service.is_active),
      order: service.order ?? 0,
    });
    setEditingService(service);
    setSlugEdited(true);
    setFormError('');
    setShowForm(true);
  };

  const handleDelete = async (service) => {
    if (!window.confirm(`Are you sure you want to delete "${service.title}"?`)) {
      return;
    }
    try {
      await api.delete(`/admin/services/${service.id}/`);
      setServices((prev) => prev.filter((s) => s.id !== service.id));
      showNotification(`"${service.title}" has been deleted.`);
    } catch (err) {
      setError(formatApiError(err, 'Failed to delete service.'));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError('');
    setError('');

    const cleanTitle = formData.title.trim();
    const cleanSlug = toSlug(formData.slug || cleanTitle);

    if (!cleanTitle) {
      setFormError('Service title is required.');
      setSubmitting(false);
      return;
    }
    if (!cleanSlug) {
      setFormError('Slug is required and must contain letters or numbers.');
      setSubmitting(false);
      return;
    }

    const parsedOrder = parseInt(formData.order, 10);
    const payload = {
      title: cleanTitle,
      slug: cleanSlug,
      description: formData.description.trim(),
      price: formData.price.trim(),
      duration: formData.duration.trim(),
      icon: formData.icon.trim(),
      order: Number.isNaN(parsedOrder) || parsedOrder < 0 ? 0 : parsedOrder,
      is_active: formData.is_active,
    };

    try {
      if (editingService) {
        const res = await api.put(`/admin/services/${editingService.id}/`, payload);
        setServices((prev) =>
          prev
            .map((s) => (s.id === editingService.id ? res.data : s))
            .sort((a, b) => ((a.order || 0) - (b.order || 0)) || (a.id - b.id))
        );
        showNotification(`Service "${payload.title}" and price updated successfully!`);
      } else {
        const res = await api.post('/admin/services/', payload);
        setServices((prev) =>
          [...prev, res.data].sort((a, b) => ((a.order || 0) - (b.order || 0)) || (a.id - b.id))
        );
        showNotification(`New service "${payload.title}" created successfully!`);
      }

      setShowForm(false);
      resetForm();
    } catch (err) {
      setFormError(formatApiError(err, 'Failed to save service. Please check the fields and try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  // Quick inline price save
  const startEditingPrice = (service) => {
    setEditingPriceId(service.id);
    setQuickPriceValue(service.price || '');
  };

  const cancelEditingPrice = () => {
    setEditingPriceId(null);
    setQuickPriceValue('');
  };

  const saveQuickPrice = async (service) => {
    setSavingPriceId(service.id);
    setError('');
    try {
      const res = await api.patch(`/admin/services/${service.id}/`, {
        price: quickPriceValue.trim(),
      });
      setServices((prev) =>
        prev.map((s) => (s.id === service.id ? { ...s, price: res.data.price } : s))
      );
      showNotification(`Price updated for "${service.title}": ${res.data.price}`);
      setEditingPriceId(null);
    } catch (err) {
      setError('Failed to update price. Please try again.');
    } finally {
      setSavingPriceId(null);
    }
  };

  // Quick toggle active status
  const toggleActiveStatus = async (service) => {
    try {
      const newStatus = !service.is_active;
      const res = await api.patch(`/admin/services/${service.id}/`, {
        is_active: newStatus,
      });
      setServices((prev) =>
        prev.map((s) => (s.id === service.id ? { ...s, is_active: res.data.is_active } : s))
      );
      showNotification(
        `"${service.title}" is now ${newStatus ? 'Active' : 'Hidden from site'}.`
      );
    } catch (err) {
      setError('Failed to change service status.');
    }
  };

  const filteredServices = services.filter((s) =>
    s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (s.price && s.price.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (s.duration && s.duration.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (loading) return <LoadingSpinner />;

  return (
    <div className="admin-services-page">
      {/* 1. Header with Breadcrumb & Action Button */}
      <div className="admin-services-header">
        <div className="services-header-left">
          <div className="services-red-kicker">—— SERVICES MANAGEMENT</div>
          <h1 className="services-admin-title">Photography Packages &amp; Pricing</h1>
          <p className="services-admin-subtitle">
            Showing all <strong>{services.length} services</strong>. Click the price or edit button to update pricing and packages displayed on your website.
          </p>
        </div>
        <div className="services-header-right">
          <button className="btn-add-service-gold" onClick={handleAddNew}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span>Add Service</span>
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

      {/* 2. Controls & Search Bar */}
      <div className="services-controls-bar">
        <div className="services-search-box">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search service by name or price (e.g. Wedding, ₹75,000)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="services-search-input"
          />
          {searchTerm && (
            <button className="search-clear-btn" onClick={() => setSearchTerm('')}>✕</button>
          )}
        </div>

        <div className="services-summary-badges">
          <span className="badge-stat">
            Total: <strong>{services.length}</strong>
          </span>
          <span className="badge-stat active-count">
            Active: <strong>{services.filter((s) => s.is_active).length}</strong>
          </span>
        </div>
      </div>

      {/* 3. Services Table with Quick Price Edit */}
      {filteredServices.length === 0 ? (
        <div className="services-empty-card">
          <p>No services match your search "{searchTerm}".</p>
          <button className="btn btn--gold-outline btn--sm" onClick={() => setSearchTerm('')}>
            Clear Search
          </button>
        </div>
      ) : (
        <div className="services-table-wrapper">
          <table className="services-modern-table">
            <thead>
              <tr>
                <th style={{ width: '60px' }}>#</th>
                <th>Service Name &amp; Description</th>
                <th style={{ width: '180px' }}>Duration</th>
                <th style={{ width: '260px' }}>Price Details (Click to edit)</th>
                <th style={{ width: '100px' }}>Status</th>
                <th style={{ width: '140px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredServices.map((service, index) => {
                const isEditingPrice = editingPriceId === service.id;
                const isSavingPrice = savingPriceId === service.id;
                const displayOrder = service.order ? String(service.order).padStart(2, '0') : String(index + 1).padStart(2, '0');

                return (
                  <tr key={service.id} className={!service.is_active ? 'row-inactive' : ''}>
                    {/* Index / Order */}
                    <td className="cell-order">
                      <span className="order-number">{displayOrder}</span>
                    </td>

                    {/* Title & Description */}
                    <td className="cell-title">
                      <div className="service-title-wrap">
                        <span className="service-name-text">{service.title}</span>
                        {service.description && (
                          <p className="service-desc-snippet">{service.description}</p>
                        )}
                      </div>
                    </td>

                    {/* Duration */}
                    <td className="cell-duration">
                      <span className="duration-pill">
                        {service.duration || 'Flexible Duration'}
                      </span>
                    </td>

                    {/* Price Details with Inline Editor */}
                    <td className="cell-price">
                      {isEditingPrice ? (
                        <div className="inline-price-edit-box">
                          <input
                            type="text"
                            value={quickPriceValue}
                            onChange={(e) => setQuickPriceValue(e.target.value)}
                            className="inline-price-input"
                            placeholder="e.g. Starting from ₹75,000"
                            autoFocus
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') saveQuickPrice(service);
                              if (e.key === 'Escape') cancelEditingPrice();
                            }}
                          />
                          <button
                            className="btn-quick-save"
                            onClick={() => saveQuickPrice(service)}
                            disabled={isSavingPrice}
                            title="Save Price"
                          >
                            {isSavingPrice ? '...' : '✓'}
                          </button>
                          <button
                            className="btn-quick-cancel"
                            onClick={cancelEditingPrice}
                            disabled={isSavingPrice}
                            title="Cancel"
                          >
                            ✕
                          </button>
                        </div>
                      ) : (
                        <div
                          className="price-display-group"
                          onClick={() => startEditingPrice(service)}
                          title="Click to quickly edit price"
                        >
                          <span className="price-tag-gold">
                            {service.price ? service.price : '₹ Price on Request'}
                          </span>
                          <button
                            className="price-edit-icon-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              startEditingPrice(service);
                            }}
                            title="Edit Price"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                          </button>
                        </div>
                      )}
                    </td>

                    {/* Active Status */}
                    <td className="cell-status">
                      <button
                        className={`status-toggle-pill ${service.is_active ? 'active' : 'hidden'}`}
                        onClick={() => toggleActiveStatus(service)}
                        title="Click to toggle visibility"
                      >
                        <span className="status-dot"></span>
                        {service.is_active ? 'Active' : 'Hidden'}
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="cell-actions">
                      <div className="action-buttons-group">
                        <button
                          className="btn-action-edit"
                          onClick={() => handleEdit(service)}
                          title="Edit Service Details"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 20h9" />
                            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                          </svg>
                          <span>Edit</span>
                        </button>
                        <button
                          className="btn-action-delete"
                          onClick={() => handleDelete(service)}
                          title="Delete Service"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* 4. Full Edit / Add Service Modal */}
      {showForm && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-box">
            <div className="modal-topbar">
              <h3 className="modal-title">
                {editingService ? `Edit Service: ${editingService.title}` : 'Add New Service'}
              </h3>
              <button className="modal-close-btn" onClick={() => setShowForm(false)}>
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="service-modal-form">
              {formError && (
                <div className="admin-error-banner" role="alert">
                  <span>{formError}</span>
                  <button
                    type="button"
                    onClick={() => setFormError('')}
                    className="btn-dismiss-err"
                    aria-label="Dismiss error"
                  >
                    ✕
                  </button>
                </div>
              )}
              <div className="modal-form-grid">
                {/* Title */}
                <div className="form-field-wrap">
                  <label>Service Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g. Wedding Photography"
                    required
                  />
                </div>

                {/* Slug */}
                <div className="form-field-wrap">
                  <label>Slug (URL key) *</label>
                  <input
                    type="text"
                    name="slug"
                    value={formData.slug}
                    onChange={handleInputChange}
                    placeholder="e.g. wedding-photography"
                    required
                  />
                </div>

                {/* Price Details - HIGHLIGHTED */}
                <div className="form-field-wrap highlight-price-field">
                  <label>
                    <span className="gold-star">★</span> Price Details *
                  </label>
                  <input
                    type="text"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="e.g. Starting from ₹75,000"
                    className="price-highlight-input"
                  />
                  <small className="field-hint">This exact text is displayed on the website card.</small>
                </div>

                {/* Duration */}
                <div className="form-field-wrap">
                  <label>Duration / Coverage</label>
                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    placeholder="e.g. Full Day Coverage / 3-4 Hours"
                  />
                </div>

                {/* Order */}
                <div className="form-field-wrap">
                  <label>Display Order</label>
                  <input
                    type="number"
                    name="order"
                    value={formData.order}
                    onChange={handleInputChange}
                    min="0"
                    placeholder="1 to 14"
                  />
                </div>

                {/* Icon identifier */}
                <div className="form-field-wrap">
                  <label>Icon Type</label>
                  <input
                    type="text"
                    name="icon"
                    value={formData.icon}
                    onChange={handleInputChange}
                    placeholder="e.g. camera, video, ring, baby, etc."
                  />
                </div>
              </div>

              {/* Description */}
              <div className="form-field-wrap full-width">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Short description highlighting the photography package features..."
                />
              </div>

              {/* Active Toggle */}
              <div className="form-checkbox-row">
                <label className="checkbox-container">
                  <input
                    type="checkbox"
                    name="is_active"
                    checked={formData.is_active}
                    onChange={handleInputChange}
                  />
                  <span className="checkbox-label">Visible &amp; Active on Website</span>
                </label>
              </div>

              {/* Modal Buttons */}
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
                    : editingService
                    ? 'Save Changes & Price'
                    : 'Create Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminServices;
