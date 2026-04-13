import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showAdminDropdown, setShowAdminDropdown] = useState(false);
  const [selectedAdmin, setSelectedAdmin] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  // List of admin emails (can be fetched from API later)
  const adminEmails = [
    'tasin.bd77@gmail.com',
    'admin2@bloodconnect.com',
    'admin3@bloodconnect.com'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleAdminLoginClick = () => {
    setShowAdminDropdown(!showAdminDropdown);
  };

  const handleAdminSelect = (adminEmail) => {
    setSelectedAdmin(adminEmail);
    setEmail(adminEmail);
    setShowAdminDropdown(false);
    // Password remains empty - user must type it
    setPassword('');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #fff5f5 0%, #ffe6e6 100%)',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '450px',
        width: '100%',
        background: 'white',
        borderRadius: '20px',
        boxShadow: '0 20px 40px rgba(220, 53, 69, 0.1)',
        padding: '40px',
        position: 'relative'
      }}>
        <h1 style={{
          fontSize: '2rem',
          fontWeight: '700',
          color: '#dc3545',
          marginBottom: '8px',
          textAlign: 'center'
        }}>
          Login
        </h1>
        <p style={{
          textAlign: 'center',
          color: '#666',
          marginBottom: '30px',
          fontSize: '0.95rem'
        }}>
          Welcome back to BloodConnect.
        </p>

        {error && (
          <p style={{
            color: '#dc3545',
            marginBottom: '16px',
            textAlign: 'center',
            fontSize: '0.9rem'
          }}>
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              marginBottom: '6px',
              fontWeight: '500',
              color: '#333',
              fontSize: '0.9rem'
            }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
              style={{
                width: '100%',
                padding: '14px 16px',
                border: '1px solid #e1e8ed',
                borderRadius: '12px',
                fontSize: '1rem',
                transition: 'all 0.3s ease',
                background: '#fafafa'
              }}
            />
          </div>

          <div style={{ marginBottom: '28px' }}>
            <label style={{
              display: 'block',
              marginBottom: '6px',
              fontWeight: '500',
              color: '#333',
              fontSize: '0.9rem'
            }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
              style={{
                width: '100%',
                padding: '14px 16px',
                border: '1px solid #e1e8ed',
                borderRadius: '12px',
                fontSize: '1rem',
                transition: 'all 0.3s ease',
                background: '#fafafa'
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px',
              background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '50px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 12px rgba(220, 53, 69, 0.3)',
              marginBottom: '12px'
            }}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

          <div style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={handleAdminLoginClick}
              style={{
                width: '100%',
                padding: '14px',
                background: 'white',
                color: '#dc3545',
                border: '1px solid #dc3545',
                borderRadius: '50px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              Login as Administrator
            </button>

            {showAdminDropdown && (
              <div style={{
                position: 'absolute',
                top: '100%',
                left: '0',
                right: '0',
                background: 'white',
                borderRadius: '12px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                marginTop: '8px',
                zIndex: 1000,
                overflow: 'hidden',
                border: '1px solid #eee'
              }}>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {adminEmails.map((adminEmail) => (
                    <li key={adminEmail}>
                      <button
                        type="button"
                        onClick={() => handleAdminSelect(adminEmail)}
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          textAlign: 'left',
                          background: selectedAdmin === adminEmail ? '#fce8e8' : 'white',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: '0.95rem',
                          color: '#333',
                          borderBottom: '1px solid #f0f0f0',
                          transition: 'background 0.2s'
                        }}
                        onMouseEnter={(e) => e.target.style.background = '#fef2f2'}
                        onMouseLeave={(e) => e.target.style.background = selectedAdmin === adminEmail ? '#fce8e8' : 'white'}
                      >
                        {adminEmail}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </form>

        <p style={{
          textAlign: 'center',
          marginTop: '24px',
          color: '#666',
          fontSize: '0.95rem'
        }}>
          Don't have an account?{' '}
          <Link to="/register" style={{
            color: '#dc3545',
            textDecoration: 'none',
            fontWeight: '600'
          }}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;