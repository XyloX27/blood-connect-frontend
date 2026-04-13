import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    pendingVerifications: 0,
    bloodProofReviews: 0,
    activeRequests: 0,
    completionApprovals: 0
  });
  const [pendingDonors, setPendingDonors] = useState([]);
  const [oversightRequests, setOversightRequests] = useState([]);
  const [bloodGroupStats, setBloodGroupStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setError(null);
      try {
        const [statsRes, donorsRes, requestsRes, bloodStatsRes] = await Promise.all([
          api.get('/admin/stats').catch(err => { console.error('Stats error:', err); return { data: {} }; }),
          api.get('/admin/donors/recent-pending').catch(err => { console.error('Donors error:', err); return { data: [] }; }),
          api.get('/admin/requests/oversight').catch(err => { console.error('Requests error:', err); return { data: [] }; }),
          api.get('/admin/blood-groups/stats').catch(err => { console.error('Blood stats error:', err); return { data: [] }; })
        ]);
        setStats(statsRes.data);
        setPendingDonors(donorsRes.data);
        setOversightRequests(requestsRes.data);
        setBloodGroupStats(bloodStatsRes.data);
      } catch (err) {
        console.error('Admin dashboard error:', err);
        setError('Failed to load dashboard data. Some features may be unavailable.');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const handleApprove = async (donorId) => {
    try {
      await api.put(`/admin/donors/${donorId}/approve`);
      const [donorsRes, statsRes] = await Promise.all([
        api.get('/admin/donors/recent-pending'),
        api.get('/admin/stats')
      ]);
      setPendingDonors(donorsRes.data);
      setStats(statsRes.data);
    } catch (err) {
      alert('Failed to approve donor');
    }
  };

  const handleReject = async (donorId) => {
    const reason = prompt('Enter rejection reason:');
    if (!reason) return;
    try {
      await api.put(`/admin/donors/${donorId}/reject`, { reason });
      const [donorsRes, statsRes] = await Promise.all([
        api.get('/admin/donors/recent-pending'),
        api.get('/admin/stats')
      ]);
      setPendingDonors(donorsRes.data);
      setStats(statsRes.data);
    } catch (err) {
      alert('Failed to reject donor');
    }
  };

  const handleReupload = (donorId) => {
    alert(`Request re-upload for donor ID ${donorId}`);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div style={{ textAlign: 'center' }}>
          <h2>Loading Admin Dashboard...</h2>
          <p>Please wait</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f7fa' }}>
      {/* Admin Sidebar */}
      <aside style={{
        width: '260px',
        background: '#1a1e2b',
        color: 'white',
        padding: '24px 0',
        position: 'fixed',
        height: '100vh',
        overflowY: 'auto'
      }}>
        <div style={{ padding: '0 20px 20px', borderBottom: '1px solid #2c3142' }}>
          <h2 style={{ color: '#dc3545', margin: 0 }}>🩸 BloodConnect</h2>
          <p style={{ fontSize: '0.8rem', opacity: 0.7, marginTop: '4px' }}>Administrator Panel</p>
        </div>
        <nav style={{ padding: '20px 0' }}>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li>
              <Link to="/admin/dashboard" style={{
                display: 'block',
                padding: '12px 20px',
                color: 'white',
                textDecoration: 'none',
                background: '#2c3142',
                borderLeft: '4px solid #dc3545'
              }}>
                📊 Admin Dashboard
              </Link>
            </li>
            <li>
              <Link to="/admin/donors" style={{
                display: 'block',
                padding: '12px 20px',
                color: '#a0a5b5',
                textDecoration: 'none'
              }}>
                ✅ Donor Verifications
              </Link>
            </li>
            <li>
              <Link to="/admin/blood-proofs" style={{
                display: 'block',
                padding: '12px 20px',
                color: '#a0a5b5',
                textDecoration: 'none'
              }}>
                🔬 Blood Group Reviews
              </Link>
            </li>
            <li>
              <Link to="/admin/requests" style={{
                display: 'block',
                padding: '12px 20px',
                color: '#a0a5b5',
                textDecoration: 'none'
              }}>
                📋 Blood Requests
              </Link>
            </li>
            <li>
              <Link to="/admin/completions" style={{
                display: 'block',
                padding: '12px 20px',
                color: '#a0a5b5',
                textDecoration: 'none'
              }}>
                ✔️ Completion Approvals
              </Link>
            </li>
            <li>
              <Link to="/admin/users" style={{
                display: 'block',
                padding: '12px 20px',
                color: '#a0a5b5',
                textDecoration: 'none'
              }}>
                👥 User Management
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, marginLeft: '260px', padding: '30px' }}>
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ color: '#1a1e2b' }}>Admin Dashboard</h2>
          <p style={{ color: '#666' }}>
            Manage donor verification, blood group proof uploads, request oversight, and manual completion approvals from one place.
          </p>
        </div>

        {error && (
          <div style={{ background: '#f8d7da', color: '#721c24', padding: '12px', borderRadius: '8px', marginBottom: '20px' }}>
            {error}
          </div>
        )}

        {/* Stats Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' }}>
          <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <h3 style={{ fontSize: '2rem', margin: 0, color: '#dc3545' }}>{stats.pendingVerifications || 0}</h3>
            <p style={{ margin: '8px 0 4px', fontWeight: '600' }}>Pending Verifications</p>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#888' }}>Donor requests waiting for admin review</p>
          </div>
          <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <h3 style={{ fontSize: '2rem', margin: 0, color: '#dc3545' }}>{stats.bloodProofReviews || 0}</h3>
            <p style={{ margin: '8px 0 4px', fontWeight: '600' }}>Blood Proof Reviews</p>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#888' }}>Uploads that need verification</p>
          </div>
          <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <h3 style={{ fontSize: '2rem', margin: 0, color: '#dc3545' }}>{stats.activeRequests || 0}</h3>
            <p style={{ margin: '8px 0 4px', fontWeight: '600' }}>Active Blood Requests</p>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#888' }}>Currently open or accepted requests</p>
          </div>
          <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <h3 style={{ fontSize: '2rem', margin: 0, color: '#dc3545' }}>{stats.completionApprovals || 0}</h3>
            <p style={{ margin: '8px 0 4px', fontWeight: '600' }}>Completion Approvals</p>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#888' }}>Waiting for final admin action</p>
          </div>
        </div>

        {/* Two Column Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '30px' }}>
          {/* Left Column */}
          <div>
            {/* Recent Donor Verification Queue */}
            <div style={{ background: 'white', borderRadius: '12px', padding: '20px', marginBottom: '30px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
              <h4 style={{ marginBottom: '16px' }}>Recent donor verification queue</h4>
              {pendingDonors.length === 0 ? (
                <p style={{ color: '#888' }}>No pending verifications.</p>
              ) : (
                pendingDonors.map(donor => (
                  <div key={donor.id} style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 0',
                    borderBottom: '1px solid #eee'
                  }}>
                    <div>
                      <p style={{ fontWeight: '600', margin: 0 }}>{donor.full_name}</p>
                      <p style={{ fontSize: '0.85rem', color: '#666', margin: '4px 0 0' }}>
                        {donor.area}, {donor.district}
                      </p>
                      <p style={{ fontSize: '0.8rem', color: '#888', margin: '4px 0 0' }}>
                        {donor.verification_status === 'pending' ? 'Pending review' : 'Proof needs upload'}
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => handleApprove(donor.id)}
                        style={{
                          padding: '6px 12px',
                          background: '#28a745',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '0.8rem'
                        }}
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReupload(donor.id)}
                        style={{
                          padding: '6px 12px',
                          background: '#ffc107',
                          color: '#333',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '0.8rem'
                        }}
                      >
                        Reupload
                      </button>
                      <button
                        onClick={() => handleReject(donor.id)}
                        style={{
                          padding: '6px 12px',
                          background: '#dc3545',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '0.8rem'
                        }}
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))
              )}
              <Link to="/admin/donors" style={{ display: 'block', marginTop: '16px', color: '#dc3545' }}>
                View all pending →
              </Link>
            </div>

            {/* Request Oversight */}
            <div style={{ background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
              <h4 style={{ marginBottom: '16px' }}>Request oversight</h4>
              {oversightRequests.length === 0 ? (
                <p style={{ color: '#888' }}>No active requests.</p>
              ) : (
                oversightRequests.map(req => (
                  <div key={req.id} style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 0',
                    borderBottom: '1px solid #eee'
                  }}>
                    <div>
                      <p style={{ fontWeight: '600', margin: 0 }}>{req.patient_name}</p>
                      <p style={{ fontSize: '0.85rem', color: '#666', margin: '4px 0 0' }}>
                        {req.hospital_name}
                      </p>
                      <p style={{ fontSize: '0.8rem', color: '#888', margin: '4px 0 0' }}>
                        {req.status === 'matched' ? 'Accepted by donor' : 'Awaiting requester confirmation'}
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <Link to={`/requests/${req.id}`} style={{
                        padding: '6px 12px',
                        background: '#6c757d',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        textDecoration: 'none',
                        fontSize: '0.8rem'
                      }}>
                        View details
                      </Link>
                      <button style={{
                        padding: '6px 12px',
                        background: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.8rem'
                      }}>
                        Mark completed
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right Column - Live Status */}
          <div>
            <div style={{ background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
              <h4 style={{ marginBottom: '16px' }}>Live status – Available Donors by Blood Group</h4>
              {bloodGroupStats.length === 0 ? (
                <p style={{ color: '#888' }}>No donor data available.</p>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
                  {bloodGroupStats.map(item => (
                    <div key={item.blood_group} style={{
                      textAlign: 'center',
                      padding: '12px',
                      background: '#f8f9fa',
                      borderRadius: '8px'
                    }}>
                      <p style={{ fontSize: '1.2rem', fontWeight: '700', margin: 0, color: '#dc3545' }}>
                        {item.blood_group}
                      </p>
                      <p style={{ fontSize: '1.5rem', margin: '4px 0 0' }}>{item.count}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;