import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const AdminEnquiries = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [viewingEnquiry, setViewingEnquiry] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    document.title = 'Enquiries - Memories Admin';
    fetchEnquiries();
  }, []);

  const fetchEnquiries = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/admin/messages/');
      const data = res.data.results || res.data;
      setEnquiries(Array.isArray(data) ? data : []);
    } catch (err) {
      setError('Failed to load enquiries.');
    } finally {
      setLoading(false);
    }
  };

  const handleView = (enquiry) => {
    setViewingEnquiry(enquiry);
  };

  const handleMarkContacted = async (enquiry) => {
    setActionLoading(true);
    try {
      await api.patch(`/admin/messages/${enquiry.id}/`, {
        is_read: true,
      });
      setEnquiries((prev) =>
        prev.map((e) =>
          e.id === enquiry.id ? { ...e, is_read: true } : e
        )
      );
      if (viewingEnquiry?.id === enquiry.id) {
        setViewingEnquiry({ ...enquiry, is_read: true });
      }
    } catch (err) {
      setError('Failed to update enquiry status.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (enquiry) => {
    if (
      !window.confirm(
        `Are you sure you want to delete this enquiry from ${enquiry.name}?`
      )
    ) {
      return;
    }
    setActionLoading(true);
    try {
      await api.delete(`/admin/messages/${enquiry.id}/`);
      setEnquiries((prev) => prev.filter((e) => e.id !== enquiry.id));
      if (viewingEnquiry?.id === enquiry.id) {
        setViewingEnquiry(null);
      }
    } catch (err) {
      setError('Failed to delete enquiry.');
    } finally {
      setActionLoading(false);
    }
  };

  const closeModal = () => setViewingEnquiry(null);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="admin-enquiries">
      <div className="admin-section-header">
        <h2>Enquiries</h2>
      </div>

      {error && <div className="admin-error">{error}</div>}

      {enquiries.length === 0 ? (
        <div className="admin-empty-state">
          <h3>No enquiries yet</h3>
        </div>
      ) : (
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Subject</th>
                <th>Submitted</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.map((enquiry) => (
                <tr key={enquiry.id}>
                  <td>{enquiry.name}</td>
                  <td>{enquiry.phone || '-'}</td>
                  <td>{enquiry.email}</td>
                  <td>{enquiry.subject}</td>
                  <td>
                    {new Date(enquiry.created_at).toLocaleDateString(
                      'en-US',
                      {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      }
                    )}
                  </td>
                  <td>
                    <span
                      className={`status-badge ${
                        enquiry.is_read ? 'read' : 'unread'
                      }`}
                    >
                      {enquiry.is_read ? 'Contacted' : 'Pending'}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn--sm btn--gold"
                      onClick={() => handleView(enquiry)}
                    >
                      View
                    </button>
                    <button
                      className="btn btn--sm btn--outline"
                      onClick={() => handleDelete(enquiry)}
                      disabled={actionLoading}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {viewingEnquiry && (
        <div className="admin-modal-overlay" onClick={closeModal}>
          <div
            className="admin-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-modal-header">
              <h3>Enquiry from {viewingEnquiry.name}</h3>
              <button
                className="admin-modal-close"
                onClick={closeModal}
              >
                ×
              </button>
            </div>
            <div className="admin-modal-body">
              <div className="enquiry-detail-grid">
                <div className="enquiry-detail-row">
                  <span className="detail-label">Name:</span>
                  <span className="detail-value">
                    {viewingEnquiry.name}
                  </span>
                </div>
                <div className="enquiry-detail-row">
                  <span className="detail-label">Phone:</span>
                  <span className="detail-value">
                    {viewingEnquiry.phone || '-'}
                  </span>
                </div>
                <div className="enquiry-detail-row">
                  <span className="detail-label">Email:</span>
                  <span className="detail-value">
                    {viewingEnquiry.email}
                  </span>
                </div>
                <div className="enquiry-detail-row">
                  <span className="detail-label">Subject:</span>
                  <span className="detail-value">
                    {viewingEnquiry.subject}
                  </span>
                </div>
                <div className="enquiry-detail-row">
                  <span className="detail-label">Submitted:</span>
                  <span className="detail-value">
                    {new Date(
                      viewingEnquiry.created_at
                    ).toLocaleString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
                <div className="enquiry-detail-row">
                  <span className="detail-label">Status:</span>
                  <span className="detail-value">
                    <span
                      className={`status-badge ${
                        viewingEnquiry.is_read ? 'read' : 'unread'
                      }`}
                    >
                      {viewingEnquiry.is_read
                        ? 'Contacted'
                        : 'Pending'}
                    </span>
                  </span>
                </div>
                <div className="enquiry-detail-full">
                  <span className="detail-label">Message:</span>
                  <div className="detail-message">
                    {viewingEnquiry.message}
                  </div>
                </div>
              </div>
            </div>
            <div className="admin-modal-footer">
              {!viewingEnquiry.is_read && (
                <button
                  className="btn btn--gold"
                  onClick={() => handleMarkContacted(viewingEnquiry)}
                  disabled={actionLoading}
                >
                  {actionLoading
                    ? 'Saving...'
                    : 'Mark as Contacted'}
                </button>
              )}
              <button
                className="btn btn--outline"
                onClick={() => handleDelete(viewingEnquiry)}
                disabled={actionLoading}
              >
                {actionLoading ? 'Deleting...' : 'Delete Enquiry'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEnquiries;
