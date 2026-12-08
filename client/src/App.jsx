import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import AdminLayout from './components/layout/AdminLayout';
import AdminHome from './pages/admin/AdminDashboard';
import AdminProjects from './pages/admin/AdminProjects';
import AdminGallery from './pages/admin/AdminGallery';
import AdminServices from './pages/admin/AdminServices';
import AdminEnquiries from './pages/admin/AdminEnquiries';
import ProtectedRoute from './components/common/ProtectedRoute';

function App() {
  const location = useLocation();

  return (
    <div className="app">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<Projects />} />
          <Route path="blog/*" element={<Blog />} />
          <Route path="contact" element={<Contact />} />
        </Route>

        {/* Private Admin Login */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminHome />} />
        </Route>

        <Route
          path="/admin/projects"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminProjects />} />
        </Route>

        <Route
          path="/admin/gallery"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminGallery />} />
        </Route>

        <Route
          path="/admin/services"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminServices />} />
        </Route>

        <Route
          path="/admin/enquiries"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminEnquiries />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
