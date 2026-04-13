import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const RegularUserDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    activeRequests: 0,
    availableDonors: 0,
    successfulDonations: 0,
    pendingConfirmations: 0
  });
  const [recentRequests, setRecentRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsRes, requestsRes] = await Promise.all([
          api.get('/dashboard/stats'),
          api.get('/requests?limit=6')
        ]);
        setStats(statsRes.data);
        setRecentRequests(requestsRes.data);
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const getUrgencyColor = (level) => {
    switch(level) {
      case 'critical': return '#dc3545';
      case 'high': return '#fd7e14';
      case 'medium': return '#ffc107';
      default: return '#28a745';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'open': return '#ffc107';
      case 'matched': return '#17a2b8';
      case 'in_progress': return '#007bff';
      case 'fulfilled': return '#28a745';
      default: return '#6c757d';
    }
  };

  if (loading) return <div style={{ padding: '24px' }}>Loading dashboard...</div>;

  return (
    <div className="page-transition">
      {/* Welcome */}
      <h2 style={{ marginBottom: '24px', color: '#2c3e50', fontWeight: '600' }}>
        Welcome, {user?.full_name}!
      </h2>

      {/* Stats Overview Cards */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
        gap: '20px', 
        marginBottom: '32px' 
      }}>
        <div className="card" style={{ padding: '20px', textAlign: 'center' }}>
          <h3 style={{ fontSize: '2rem', margin: 0, color: '#dc3545' }}>{stats.activeRequests}</h3>
          <p style={{ margin: '8px 0 0', color: '#666' }}>Active Requests</p>
        </div>
        <div className="card" style={{ padding: '20px', textAlign: 'center' }}>
          <h3 style={{ fontSize: '2rem', margin: 0, color: '#dc3545' }}>{stats.availableDonors}</h3>
          <p style={{ margin: '8px 0 0', color: '#666' }}>Available Donors</p>
        </div>
        <div className="card" style={{ padding: '20px', textAlign: 'center' }}>
          <h3 style={{ fontSize: '2rem', margin: 0, color: '#dc3545' }}>{stats.successfulDonations}</h3>
          <p style={{ margin: '8px 0 0', color: '#666' }}>Successful Donations</p>
        </div>
        <div className="card" style={{ padding: '20px', textAlign: 'center' }}>
          <h3 style={{ fontSize: '2rem', margin: 0, color: '#dc3545' }}>{stats.pendingConfirmations}</h3>
          <p style={{ margin: '8px 0 0', color: '#666' }}>Pending Confirmations</p>
        </div>
      </div>

      {/* Recent Blood Requests */}
      <h3 style={{ marginBottom: '20px', color: '#333', fontSize: '1.3rem' }}>
        Recent Blood Requests
      </h3>
      {recentRequests.length === 0 ? (
        <div className="card" style={{ padding: '20px', textAlign: 'center' }}>
          <p>No blood requests yet.</p>
          <Link to="/requests/create" className="btn btn-primary" style={{ marginTop: '10px' }}>
            Create a Request
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {recentRequests.map(req => (
            <div key={req.id} className="card" style={{ padding: '20px', transition: 'all 0.3s ease' }}>
              {/* Header with Request Type and ID */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontWeight: '600', color: '#dc3545', fontSize: '0.9rem', letterSpacing: '0.5px' }}>
                  BLOOD REQUEST
                </span>
                <span style={{ color: '#888', fontSize: '0.85rem' }}>
                  REQUEST ID #{req.id}
                </span>
              </div>

              {/* Patient Name and Hospital */}
              <div style={{ marginBottom: '16px' }}>
                <h4 style={{ margin: '0 0 4px', fontSize: '1.2rem', fontWeight: '600' }}>
                  {req.patient_name}
                </h4>
                <p style={{ margin: 0, color: '#666', fontSize: '0.95rem' }}>
                  {req.hospital_name}
                </p>
              </div>

              {/* Details Grid */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: '1fr 1fr', 
                gap: '12px', 
                marginBottom: '16px',
                borderTop: '1px solid #f0f0f0',
                borderBottom: '1px solid #f0f0f0',
                padding: '12px 0'
              }}>
                <div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: '#888' }}>BLOOD GROUP</p>
                  <p style={{ margin: '4px 0 0', fontSize: '1.1rem', fontWeight: '600', color: '#dc3545' }}>
                    {req.blood_group_required}
                  </p>
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: '#888' }}>UNITS NEEDED</p>
                  <p style={{ margin: '4px 0 0', fontSize: '1.1rem', fontWeight: '600' }}>
                    {req.units_needed}
                  </p>
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: '#888' }}>LOCATION</p>
                  <p style={{ margin: '4px 0 0', fontSize: '0.95rem' }}>
                    {req.area || req.district || 'N/A'}
                  </p>
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: '#888' }}>STATUS</p>
                  <span style={{ 
                    display: 'inline-block',
                    marginTop: '4px',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    background: getStatusColor(req.status),
                    color: 'white',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    textTransform: 'uppercase'
                  }}>
                    {req.status}
                  </span>
                </div>
              </div>

              {/* Urgency Badge and Action */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  padding: '4px 12px',
                  borderRadius: '20px',
                  background: getUrgencyColor(req.urgency_level),
                  color: 'white',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  textTransform: 'uppercase'
                }}>
                  {req.urgency_level}
                </span>
                <Link 
                  to={`/requests/${req.id}`}
                  style={{ 
                    color: '#dc3545', 
                    textDecoration: 'none', 
                    fontWeight: '500',
                    fontSize: '0.95rem'
                  }}
                >
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <div style={{ marginTop: '40px', textAlign: 'center', padding: '20px', borderTop: '1px solid #eee' }}>
        <p style={{ color: '#888', fontSize: '0.9rem' }}>
          🩸 BloodConnect — Connecting blood donors with those in need
        </p>
      </div>
    </div>
  );
};

export default RegularUserDashboard;
