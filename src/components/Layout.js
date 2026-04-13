import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children }) => {
  const { user, logout, isDonor } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileMenuRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Overlay for mobile when sidebar open */}
      {sidebarOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.3)',
            zIndex: 998,
          }}
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar – hidden by default, slides in when open */}
      <aside
        style={{
          width: '280px',
          background: 'white',
          boxShadow: '2px 0 12px rgba(0,0,0,0.05)',
          padding: '24px 0',
          position: 'fixed',
          top: 0,
          left: sidebarOpen ? '0' : '-280px',
          height: '100vh',
          overflowY: 'auto',
          transition: 'left 0.3s ease',
          zIndex: 999,
        }}
      >
        {/* Logo */}
        <div style={{ padding: '0 24px 20px', borderBottom: '1px solid #f0f0f0' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '700', color: '#dc3545', margin: 0 }}>
            🩸 BloodConnect
          </h2>
          <p style={{ fontSize: '0.85rem', color: '#888', margin: '4px 0 0' }}>
            Blood donation management
          </p>
        </div>

        {/* Navigation */}
        <nav style={{ padding: '20px 0' }}>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li>
              <Link
                to="/dashboard"
                onClick={closeSidebar}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 24px',
                  textDecoration: 'none',
                  color: isActive('/dashboard') ? '#dc3545' : '#333',
                  background: isActive('/dashboard') ? '#fff0f0' : 'transparent',
                  fontWeight: isActive('/dashboard') ? '600' : '400',
                  borderLeft: isActive('/dashboard') ? '4px solid #dc3545' : '4px solid transparent',
                }}
              >
                <span style={{ fontSize: '1.2rem' }}>📊</span> Dashboard
              </Link>
            </li>
            <li>
              <Link
                to="/donors"
                onClick={closeSidebar}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 24px',
                  textDecoration: 'none',
                  color: isActive('/donors') ? '#dc3545' : '#333',
                  background: isActive('/donors') ? '#fff0f0' : 'transparent',
                  fontWeight: isActive('/donors') ? '600' : '400',
                  borderLeft: isActive('/donors') ? '4px solid #dc3545' : '4px solid transparent',
                }}
              >
                <span style={{ fontSize: '1.2rem' }}>🔍</span> Find Donors
              </Link>
            </li>
            {isDonor && (
              <li>
                <Link
                  to="/requests"
                  onClick={closeSidebar}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 24px',
                    textDecoration: 'none',
                    color: isActive('/requests') ? '#dc3545' : '#333',
                    background: isActive('/requests') ? '#fff0f0' : 'transparent',
                    fontWeight: isActive('/requests') ? '600' : '400',
                    borderLeft: isActive('/requests') ? '4px solid #dc3545' : '4px solid transparent',
                  }}
                >
                  <span style={{ fontSize: '1.2rem' }}>📋</span> Blood Requests
                </Link>
              </li>
            )}
            <li>
              <Link
                to="/requests/create"
                onClick={closeSidebar}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 24px',
                  textDecoration: 'none',
                  color: isActive('/requests/create') ? '#dc3545' : '#333',
                  background: isActive('/requests/create') ? '#fff0f0' : 'transparent',
                  fontWeight: isActive('/requests/create') ? '600' : '400',
                  borderLeft: isActive('/requests/create') ? '4px solid #dc3545' : '4px solid transparent',
                }}
              >
                <span style={{ fontSize: '1.2rem' }}>➕</span> Create Request
              </Link>
            </li>
            <li>
              <Link
                to="/my-requests"
                onClick={closeSidebar}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 24px',
                  textDecoration: 'none',
                  color: isActive('/my-requests') ? '#dc3545' : '#333',
                  background: isActive('/my-requests') ? '#fff0f0' : 'transparent',
                  fontWeight: isActive('/my-requests') ? '600' : '400',
                  borderLeft: isActive('/my-requests') ? '4px solid #dc3545' : '4px solid transparent',
                }}
              >
                <span style={{ fontSize: '1.2rem' }}>📝</span> My Requests
              </Link>
            </li>
            <li>
              <Link
                to="/profile"
                onClick={closeSidebar}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 24px',
                  textDecoration: 'none',
                  color: isActive('/profile') ? '#dc3545' : '#333',
                  background: isActive('/profile') ? '#fff0f0' : 'transparent',
                  fontWeight: isActive('/profile') ? '600' : '400',
                  borderLeft: isActive('/profile') ? '4px solid #dc3545' : '4px solid transparent',
                }}
              >
                <span style={{ fontSize: '1.2rem' }}>👤</span> Profile
              </Link>
            </li>
          </ul>

          {/* Separator */}
          <div style={{ margin: '16px 24px', borderBottom: '1px solid #eee' }} />

          {/* Become a Donor (only if not already donor) */}
          {!isDonor && (
            <Link
              to="/donor/apply"
              onClick={closeSidebar}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 24px',
                textDecoration: 'none',
                color: '#dc3545',
                fontWeight: '600',
                background: '#fff0f0',
                margin: '0 16px',
                borderRadius: '8px',
              }}
            >
              <span style={{ fontSize: '1.2rem' }}>🩸</span> Become a Donor
            </Link>
          )}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main style={{ flex: 1, marginLeft: '0', background: '#fafafa', minHeight: '100vh', width: '100%' }}>
        {/* Fixed Header */}
        <header
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            background: 'white',
            padding: '12px 30px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
            borderBottom: '1px solid #eee',
            zIndex: 997,
            height: '70px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {/* Hamburger Button */}
            <button
              onClick={toggleSidebar}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '1.8rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                padding: '5px',
              }}
            >
              ☰
            </button>
            {/* Logo */}
            <span style={{ fontSize: '1.5rem', fontWeight: '700', color: '#dc3545' }}>
              🩸 BloodConnect
            </span>
          </div>

          {/* Profile Icon + Dropdown */}
          <div style={{ position: 'relative' }} ref={profileMenuRef}>
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 12px',
                borderRadius: '30px',
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: '#dc3545',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '1.2rem',
                }}
              >
                {user?.full_name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <span>▼</span>
            </button>
            {showProfileMenu && (
              <div
                style={{
                  position: 'absolute',
                  top: '55px',
                  right: '0',
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                  minWidth: '180px',
                  zIndex: 1000,
                  overflow: 'hidden',
                }}
              >
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  <li>
                    <button
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        textAlign: 'left',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        borderBottom: '1px solid #eee',
                      }}
                      onClick={() => { setShowProfileMenu(false); navigate('/profile'); }}
                    >
                      👤 Profile
                    </button>
                  </li>
                  <li>
                    <button
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        textAlign: 'left',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        borderBottom: '1px solid #eee',
                      }}
                      onClick={() => { setShowProfileMenu(false); navigate('/settings'); }}
                    >
                      ⚙️ Settings
                    </button>
                  </li>
                  <li>
                    <button
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        textAlign: 'left',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        color: '#dc3545',
                      }}
                      onClick={handleLogout}
                    >
                      🚪 Logout
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </header>

        {/* Page Content – add padding-top to avoid being hidden under fixed header */}
        <div style={{ paddingTop: '70px', padding: '70px 24px 24px 24px' }}>
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;