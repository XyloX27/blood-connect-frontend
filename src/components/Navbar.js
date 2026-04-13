import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isRegularUser, isDonor, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Link to="/" style={{ fontSize: '1.8rem', fontWeight: '700', color: '#dc3545', textDecoration: 'none' }}>
        🩸 Blood Connect
      </Link>

      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
        <Link to="/" className="nav-link">Home</Link>
        
        {!user && (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="btn btn-primary">Register</Link>
          </>
        )}

        {user && (
          <>
            {/* Common links for all logged-in users */}
            <Link to="/dashboard" className="nav-link">Dashboard</Link>
            <Link to="/requests" className="nav-link">Blood Requests</Link>
            
            {/* Regular User links */}
            {isRegularUser && (
              <>
                <Link to="/donors" className="nav-link">Find Donors</Link>
                <Link to="/requests/create" className="nav-link">Request Blood</Link>
              </>
            )}

            {/* Donor links */}
            {isDonor && (
              <>
                <Link to="/donor/apply" className="nav-link">My Donor Profile</Link>
                <Link to="/requests/create" className="nav-link">Request Blood</Link>
              </>
            )}

            {/* Admin links */}
            {isAdmin && (
              <>
                <Link to="/admin/donors" className="nav-link">Admin Panel</Link>
                <Link to="/donors" className="nav-link">All Donors</Link>
                <Link to="/requests/create" className="nav-link">Create Request</Link>
              </>
            )}

            <span style={{ margin: '0 10px', fontWeight: '500' }}>
              👤 {user.full_name} <span style={{ color: '#dc3545' }}>({user.role})</span>
            </span>
            <button 
              onClick={handleLogout}
              className="btn btn-outline"
              style={{ padding: '6px 16px' }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;