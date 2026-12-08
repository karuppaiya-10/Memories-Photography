import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const CATEGORY_CHOICES = [
  { value: 'wedding', label: 'Weddings' },
  { value: 'portrait', label: 'Couples' },
  { value: 'event', label: 'Events' },
  { value: 'portrait', label: 'Portraits' },
  { value: 'cultural', label: 'Traditional' },
  { value: 'travel', label: 'Pre-Wedding' },
];

const AdminGallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showUpload, setShowUpload] = useState(false);
  const [editingImage, setEditingImage] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({
    image: null,
    caption: '',
    category: 'wedding',
    project: '',
    is_featured: false,
  });
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    document.title = 'Gallery - Memories Admin';
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const [galleryRes, projectsRes] = await Promise.all([
        api.get('/admin/gallery/'),
        api.get('/admin/projects/'),
      ]);
      const galleryData = galleryRes.data.results || galleryRes.data;
      const projectsData = projectsRes.data.results || projectsRes.data;
      setImages(Array.isArray(galleryData) ? galleryData : []);
      setProjects(Array.isArray(projectsData) ? projectsData : []);
    } catch (err) {
      setError('Failed to load gallery data.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please select a valid image file.');
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setError('Image file size must be under 10MB.');
        return;
      }
      setFormData((prev) => ({ ...prev, image: file }));
      setImagePreview(URL.createObjectURL(file));
      setError('');
    }
  };

  const resetForm = () => {
    setFormData({
      image: null,
      caption: '',
      category: 'wedding',
      project: '',
      is_featured: false,
    });
    setImagePreview(null);
    setEditingImage(null);
  };

  const handleUploadNew = () => {
    resetForm();
    setShowUpload(true);
  };

  const handleEdit = (image) => {
    setFormData({
      image: null,
      caption: image.caption || '',
      category: image.category || 'wedding',
      project: image.project || '',
      is_featured: image.is_featured || false,
    });
    setImagePreview(image.image || null);
    setEditingImage(image);
    setShowUpload(true);
  };

  const handleDelete = async (image) => {
    if (
      !window.confirm(
        `Are you sure you want to delete this image?`
      )
    ) {
      return;
    }
    try {
      await api.delete(`/admin/gallery/${image.id}/`);
      setImages((prev) => prev.filter((i) => i.id !== image.id));
    } catch (err) {
      setError('Failed to delete image.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    if (!formData.image && !editingImage) {
      setError('Please select an image to upload.');
      setSubmitting(false);
      return;
    }

    try {
      const payload = new FormData();
      if (formData.image) {
        payload.append('image', formData.image);
      }
      payload.append('caption', formData.caption);
      payload.append('category', formData.category);
      if (formData.project) {
        payload.append('project', formData.project);
      }
      payload.append('is_featured', formData.is_featured);

      if (editingImage) {
        await api.put(`/admin/gallery/${editingImage.id}/`, payload, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      } else {
        await api.post('/admin/gallery/', payload, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      }

      await fetchData();
      setShowUpload(false);
      resetForm();
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          'Failed to save image. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    setShowUpload(false);
    resetForm();
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="admin-gallery">
      <div className="admin-section-header">
        <h2>Gallery</h2>
        <button className="btn btn--gold" onClick={handleUploadNew}>
          + Upload Photo
        </button>
      </div>

      {error && <div className="admin-error">{error}</div>}

      {showUpload && (
        <div className="admin-form-overlay">
          <div className="admin-form-container">
            <h3>{editingImage ? 'Edit Image' : 'Upload Photo'}</h3>
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="form-group">
                <label>Image {editingImage ? '' : '*'}
                </label>
                <input
                  type="file"
                  name="image"
                  onChange={handleImageChange}
                  accept="image/*"
                />
                {imagePreview && (
                  <div className="image-preview">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      style={{
                        maxWidth: '200px',
                        maxHeight: '150px',
                        objectFit: 'cover',
                        marginTop: '10px',
                      }}
                    />
                  </div>
                )}
              </div>

              <div className="form-group">
                <label>Caption</label>
                <input
                  type="text"
                  name="caption"
                  value={formData.caption}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                >
                  {CATEGORY_CHOICES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Project</label>
                <select
                  name="project"
                  value={formData.project}
                  onChange={handleInputChange}
                >
                  <option value="">None</option>
                  {projects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="is_featured"
                    checked={formData.is_featured}
                    onChange={handleInputChange}
                  />
                  <span>Featured image</span>
                </label>
              </div>

              <div className="admin-form-actions">
                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={handleCancel}
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn--gold"
                  disabled={submitting}
                >
                  {submitting
                    ? 'Saving...'
                    : editingImage
                    ? 'Update Image'
                    : 'Upload Image'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {images.length === 0 ? (
        <div className="admin-empty-state">
          <h3>No gallery images yet</h3>
          <button className="btn btn--gold" onClick={handleUploadNew}>
            + Upload Your First Image
          </button>
        </div>
      ) : (
        <div className="admin-gallery-grid">
          {images.map((image) => (
            <div key={image.id} className="admin-gallery-item">
              {image.image ? (
                <img
                  src={image.image}
                  alt={image.caption || 'Gallery image'}
                  className="admin-gallery-img"
                />
              ) : (
                <div className="admin-gallery-placeholder">No Image</div>
              )}
              <div className="admin-gallery-item-info">
                <span className="admin-gallery-caption">
                  {image.caption || 'No caption'}
                </span>
                <span className="admin-gallery-category">
                  {image.category}
                </span>
              </div>
              <div className="admin-gallery-actions">
                <button
                  className="btn btn--sm btn--gold"
                  onClick={() => handleEdit(image)}
                >
                  Edit
                </button>
                <button
                  className="btn btn--sm btn--outline"
                  onClick={() => handleDelete(image)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminGallery;
