import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Menu } from 'lucide-react';

function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'active-link' : '';

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo flex-center" style={{ gap: '0.75rem', fontWeight: '800', fontSize: '1.75rem', color: 'var(--color-text-main)' }}>
          <Shield className="logo-icon text-primary" size={36} color="var(--color-primary)" />
          <span className="logo-text">CyberSafe</span>
        </Link>
        <div className="navbar-links desktop-only" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          <Link to="/dashboard" className={`nav-link ${isActive('/dashboard')}`}>Dashboard</Link>
          <Link to="/services" className={`nav-link ${isActive('/services')}`}>Services</Link>
          <Link to="/book" className={`nav-link ${isActive('/book')}`}>Book Demo</Link>
          <Link to="/reports" className={`nav-link ${isActive('/reports')}`}>Reports</Link>
        </div>
        <div className="navbar-actions desktop-only" style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/auth" className="btn btn-outline">Login</Link>
          <Link to="/auth" className="btn btn-primary">Sign Up</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
