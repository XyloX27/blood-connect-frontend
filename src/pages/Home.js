import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #fff5f5 0%, #ffe6e6 100%)' }}>
      {/* Hero Section */}
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '60px 20px',
        textAlign: 'center'
      }}>
        <h1 style={{ 
          fontSize: '3.5rem', 
          fontWeight: '700', 
          color: '#dc3545',
          marginBottom: '20px',
          lineHeight: '1.2'
        }}>
          Emergency Blood Donation Platform
        </h1>
        <p style={{ 
          fontSize: '1.3rem', 
          color: '#4a5568',
          maxWidth: '700px',
          margin: '0 auto 30px'
        }}>
          Connect donors and patients faster when every second matters.
        </p>
        <p style={{ 
          fontSize: '1.1rem', 
          color: '#666',
          maxWidth: '800px',
          margin: '0 auto 40px'
        }}>
          BloodConnect helps users create blood requests, find donors, track donations, 
          and manage donor registration with a simple dashboard.
        </p>

        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
          {!user ? (
            <>
              <Link to="/register" className="btn btn-primary" style={{ 
                padding: '14px 32px', 
                fontSize: '1.1rem',
                borderRadius: '50px'
              }}>
                Get Started
              </Link>
              <Link to="/login" className="btn btn-outline" style={{ 
                padding: '14px 32px', 
                fontSize: '1.1rem',
                borderRadius: '50px',
                background: 'white'
              }}>
                Login
              </Link>
            </>
          ) : (
            <Link to="/dashboard" className="btn btn-primary" style={{ 
              padding: '14px 32px', 
              fontSize: '1.1rem',
              borderRadius: '50px'
            }}>
              Go to Dashboard
            </Link>
          )}
        </div>
      </div>

      {/* Features Section */}
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '40px 20px 80px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '30px'
      }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🔍</div>
          <h3 style={{ marginBottom: '12px', color: '#dc3545' }}>Find Donors</h3>
          <p style={{ color: '#4a5568' }}>Search by blood group and location.</p>
        </div>

        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🩸</div>
          <h3 style={{ marginBottom: '12px', color: '#dc3545' }}>Donor Registration</h3>
          <p style={{ color: '#4a5568' }}>Collect BMI and chronic disease data.</p>
        </div>

        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📋</div>
          <h3 style={{ marginBottom: '12px', color: '#dc3545' }}>Create Requests</h3>
          <p style={{ color: '#4a5568' }}>Post urgent needs quickly.</p>
        </div>

        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>✅</div>
          <h3 style={{ marginBottom: '12px', color: '#dc3545' }}>Track Completion</h3>
          <p style={{ color: '#4a5568' }}>Requester confirms after donation.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;