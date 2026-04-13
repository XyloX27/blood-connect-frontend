import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const MyRequests = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyRequests = async () => {
      try {
        const response = await api.get('/requests/my/requests');
        setRequests(response.data);
      } catch (err) {
        console.error('Failed to fetch my requests:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyRequests();
  }, []);

  if (loading) return <div>Loading your requests...</div>;

  return (
    <div className="page-transition">
      <h2 style={{ marginBottom: '24px', color: '#2c3e50' }}>My Blood Requests</h2>
      {requests.length === 0 ? (
        <div className="card">
          <p>You haven't created any blood requests yet.</p>
          <Link to="/requests/create" className="btn btn-primary" style={{ marginTop: '10px' }}>
            Create Your First Request
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {requests.map(req => (
            <div key={req.id} className="card" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>{req.patient_name}</h3>
                <span className={`badge-${req.urgency_level}`} style={{ padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem' }}>
                  {req.urgency_level}
                </span>
              </div>
              <p><strong>Blood Group:</strong> {req.blood_group_required} | <strong>Units:</strong> {req.units_needed}</p>
              <p><strong>Hospital:</strong> {req.hospital_name} ({req.district || req.division})</p>
              <p><strong>Status:</strong> {req.status} | <strong>Created:</strong> {new Date(req.created_at).toLocaleDateString()}</p>
              <div style={{ marginTop: '15px' }}>
                <Link to={`/requests/${req.id}`} className="btn btn-outline">View Details →</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyRequests;