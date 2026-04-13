import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const DonorDashboard = () => {
  const { user } = useAuth();
  const [donorProfile, setDonorProfile] = useState(null);
  const [openRequests, setOpenRequests] = useState([]);
  const [acceptedRequests, setAcceptedRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Get donor profile
        const profileRes = await api.get('/donor/profile');
        if (profileRes.data.has_profile) {
          setDonorProfile(profileRes.data.profile);
        }
        // Get open requests matching donor's blood group
        if (profileRes.data.has_profile) {
          const requestsRes = await api.get(`/requests?blood_group=${profileRes.data.profile.blood_group}&limit=5`);
          setOpenRequests(requestsRes.data);
        }
        // Get accepted requests
        const acceptedRes = await api.get('/match/my/accepted');
        setAcceptedRequests(acceptedRes.data.slice(0, 3));
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const toggleAvailability = async () => {
    try {
      const newStatus = !donorProfile.is_available;
      await api.put('/donor/availability', { is_available: newStatus });
      setDonorProfile({ ...donorProfile, is_available: newStatus });
    } catch (err) {
      alert('Failed to update availability');
    }
  };

  if (loading) return <div className="container">Loading dashboard...</div>;

  return (
    <div className="page-transition container">
      <div className="card" style={{ marginBottom: '30px' }}>
        <h2>Welcome, {user?.full_name}! 👋</h2>
        <p style={{ color: '#4a5568' }}>You are logged in as a <strong>Donor</strong>.</p>
        {donorProfile && (
          <div style={{ marginTop: '15px' }}>
            <p>Blood Group: <strong>{donorProfile.blood_group}</strong> | Status: 
              <span style={{ 
                marginLeft: '10px',
                padding: '4px 8px',
                borderRadius: '20px',
                backgroundColor: donorProfile.donor_status === 'approved' ? '#28a745' : '#ffc107',
                color: 'white'
              }}>
                {donorProfile.donor_status}
              </span>
            </p>
            <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span>Availability:</span>
              <button 
                className={`btn ${donorProfile.is_available ? 'btn-outline' : 'btn-primary'}`}
                onClick={toggleAvailability}
              >
                {donorProfile.is_available ? '🟢 Available' : '🔴 Unavailable'} (Click to toggle)
              </button>
            </div>
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        {/* Open Requests Matching Blood Group */}
        <div>
          <h3>🆘 Nearby Requests (Your Blood Group)</h3>
          {openRequests.length === 0 ? (
            <div className="card">No open requests matching your blood group.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {openRequests.map(req => (
                <div key={req.id} className="card" style={{ padding: '15px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <h4>{req.patient_name}</h4>
                    <span className={`badge-${req.urgency_level}`} style={{ padding: '4px 8px', borderRadius: '20px', fontSize: '0.8rem' }}>
                      {req.urgency_level}
                    </span>
                  </div>
                  <p>Hospital: {req.hospital_name}</p>
                  <p>Location: {req.district}</p>
                  <Link to={`/requests/${req.id}`} className="btn btn-primary" style={{ marginTop: '10px', display: 'inline-block' }}>
                    View & Accept
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Accepted Requests */}
        <div>
          <h3>🤝 Your Accepted Requests</h3>
          {acceptedRequests.length === 0 ? (
            <div className="card">You haven't accepted any requests yet.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {acceptedRequests.map(item => (
                <div key={item.match_id} className="card" style={{ padding: '15px' }}>
                  <h4>{item.patient_name}</h4>
                  <p>Blood Group: {item.blood_group_required}</p>
                  <p>Contact: {item.contact_name} - {item.contact_phone}</p>
                  <p>Status: {item.request_donor_status}</p>
                  <Link to={`/requests/${item.id}`}>View Details →</Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DonorDashboard;