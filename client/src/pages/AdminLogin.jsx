import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { usePageSEO } from '../hooks/usePageSEO';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  usePageSEO({
    title: 'Admin Login — Memories Photography Trichy',
    noindex: true,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.');
      return;
    }

    setLoading(true);
    try {
      await login(username.trim(), password);
      navigate('/admin/dashboard');
    } catch (err) {
      if (err.code === 'ERR_NETWORK' || err.code === 'ERR_CONNECTION_REFUSED') {
        setError('Server is unavailable. Please make sure the backend is running.');
      } else if (err.response?.status === 401 || err.response?.status === 400) {
        setError(err.response?.data?.error || 'Invalid username or password. Please try again.');
      } else {
        setError(err.response?.data?.error || err.response?.data?.non_field_errors?.[0] || 'Login failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-cinematic-page">
      {/* Background Overlay Vignette */}
      <div className="login-cinematic-overlay" />

      {/* Artistic Motto on Top Left */}
      <div className="login-artistic-motto">
        <span>Capture</span>
        <span>Create</span>
        <span>Inspire</span>
        <div className="motto-underline" />
      </div>

      {/* Main Wrapper */}
      <div className="login-center-wrapper">
        {/* Top Logo & Branding */}
        <div className="login-top-brand">
          <div className="shutter-divider-top">
            <span className="shutter-line" />
            <div className="shutter-icon-wrap">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#b8222b" strokeWidth="1.8" />
                <path d="M12 2L15 9H9L12 2Z" fill="#b8222b" />
                <path d="M21 8L16 13L13 7L21 8Z" fill="#b8222b" />
                <path d="M21 16L14 16L16 10L21 16Z" fill="#b8222b" />
                <path d="M12 22L9 15H15L12 22Z" fill="#b8222b" />
                <path d="M3 16L8 11L11 17L3 16Z" fill="#b8222b" />
                <path d="M3 8L10 8L8 14L3 8Z" fill="#b8222b" />
              </svg>
            </div>
            <span className="shutter-line" />
          </div>

          <h2 className="brand-memories-title">
            MEM
            <span className="brand-shutter-o">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#b8222b" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" fill="#b8222b" />
                <line x1="12" y1="2" x2="12" y2="8" stroke="#b8222b" strokeWidth="1.5" />
                <line x1="22" y1="12" x2="16" y2="12" stroke="#b8222b" strokeWidth="1.5" />
                <line x1="12" y1="22" x2="12" y2="16" stroke="#b8222b" strokeWidth="1.5" />
                <line x1="2" y1="12" x2="8" y2="12" stroke="#b8222b" strokeWidth="1.5" />
              </svg>
            </span>
            RIES
          </h2>
          <div className="brand-memories-sub">PHOTOGRAPHY TRICHY</div>
        </div>

        {/* Center Login Card */}
        <div className="login-glass-card">
          {/* User Avatar Circle */}
          <div className="login-avatar-circle">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c92a34" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>

          {/* Card Headings */}
          <div className="login-card-headings">
            <h1 className="login-main-heading">
              Admin <span className="login-red-word">Login</span>
            </h1>
            <p className="login-card-subtitle">
              Access your dashboard and manage your website
            </p>
            <div className="login-heading-underline" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="login-form-body">
            {error && (
              <div className="login-error-alert">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            {/* Username Input */}
            <div className="login-input-group">
              <div className="input-icon-box">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c92a34" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoFocus
                className="login-text-input"
              />
            </div>

            {/* Password Input */}
            <div className="login-input-group">
              <div className="input-icon-box">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c92a34" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="login-text-input"
              />
              <button
                type="button"
                className="password-toggle-eye"
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.8">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.8">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="login-submit-btn"
              disabled={loading}
            >
              <span>{loading ? 'SIGNING IN...' : 'SIGN IN'}</span>
              {!loading && <span className="btn-arrow-icon">→</span>}
            </button>

            {/* Bottom Card Line */}
            <div className="login-card-footer">
              <span className="card-footer-line" />
              <span className="card-footer-text">MEMORIES PHOTOGRAPHY TRICHY</span>
              <span className="card-footer-line" />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
