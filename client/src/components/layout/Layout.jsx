import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = () => {
  const location = useLocation();
  const hideFooter = location.pathname === '/' || location.pathname === '/about' || location.pathname === '/services' || location.pathname === '/contact' || location.pathname.startsWith('/projects');

  return (
    <>
      <Navbar />
      <main className="site-main">
        <Outlet />
      </main>
      {!hideFooter && <Footer />}
    </>
  );
};

export default Layout;
