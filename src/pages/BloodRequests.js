import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const BloodRequests = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('all'); // 'all' or 'my'
  const [allRequests, setAllRequests] = useState([]);
  const [myRequests, setMyRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    blood_group: '',
    district: '',
    urgency: ''
  });

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
  const urgencyLevels = ['low', 'medium', 'high', 'critical'];

  // Fetch all open requests
  const fetchAllRequests = async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (filters.blood_group) params.append('blood_group', filters.blood_group);
      if (filters.district) params.append('district', filters.district);
      if (filters.urgency) params.append('urgency', filters.urgency);
      const response = await api.get(`/requests?${params.toString()}`);
      setAllRequests(response.data);
    } catch (err) {
      setError('Failed to load requests');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch user's own requests (if logged in)
  const fetchMyRequests = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const response = await api.get('/requests/my/requests');
      setMyRequests(response.data);
    } catch (err) {
      console.error('Failed to load my requests:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllRequests();
    if (user) fetchMyRequests();
  }, [filters, user]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const clearFilters = () => {
    setFilters({ blood_group: '', district: '', urgency: '' });
  };

  const getUrgencyColor = (level) => {
    switch(level) {
      case 'critical': return 'red';
      case 'high': return 'orange';
      case 'medium': return 'goldenrod';
      default: return 'green';
    }
  };

  const renderRequestCard = (request, showActions = false) => (
    <div key={request.id} style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '15px',
      marginBottom: '15px',
      backgroundColor: '#fafafa'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>
          {request.patient_name} 
          <span style={{ marginLeft: '10px', fontSize: '14px', color: '#666' }}>
            ({request.patient_age || 'N/A'} yrs, {request.patient_gender || 'N/A'})
          </span>
        </h3>
        <span style={{ 
          padding: '4px 8px', 
          borderRadius: '4px', 
          backgroundColor: getUrgencyColor(request.urgency_level),
          color: 'white',
          fontWeight: 'bold'
        }}>
          {request.urgency_level.toUpperCase()}
        </span>
      </div>
      <p><strong>Blood Group:</strong> {request.blood_group_required} | <strong>Units:</strong> {request.units_needed}</p>
      <p><strong>Hospital:</strong> {request.hospital_name} ({request.district || request.division || 'N/A'})</p>
      <p><strong>Needed by:</strong> {request.needed_by ? new Date(request.needed_by).toLocaleString() : 'Not specified'}</p>
      <p><strong>Status:</strong> {request.status} | <strong>Posted:</strong> {new Date(request.created_at).toLocaleDateString()}</p>
      <div style={{ marginTop: '10px' }}>
        <Link to={`/requests/${request.id}`}>
          <button style={{ padding: '8px 16px' }}>View Details</button>
        </Link>
        {showActions && request.status === 'open' && (
          <Link to={`/match/accept/${request.id}`} style={{ marginLeft: '10px' }}>
            <button style={{ padding: '8px 16px', backgroundColor: '#28a745', color: 'white', border: 'none' }}>
              Accept Request (Donor)
            </button>
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>Blood Requests</h1>
      
      {/* Tabs */}
      <div style={{ marginBottom: '20px', borderBottom: '1px solid #ddd' }}>
        <button 
          onClick={() => setActiveTab('all')}
          style={{ 
            padding: '10px 20px', 
            marginRight: '5px',
            border: 'none', 
            background: activeTab === 'all' ? '#007bff' : 'transparent',
            color: activeTab === 'all' ? 'white' : '#007bff',
            cursor: 'pointer',
            borderTopLeftRadius: '5px',
            borderTopRightRadius: '5px'
          }}
        >
          All Open Requests
        </button>
        {user && (
          <button 
            onClick={() => setActiveTab('my')}
            style={{ 
              padding: '10px 20px', 
              border: 'none', 
              background: activeTab === 'my' ? '#007bff' : 'transparent',
              color: activeTab === 'my' ? 'white' : '#007bff',
              cursor: 'pointer',
              borderTopLeftRadius: '5px',
              borderTopRightRadius: '5px'
            }}
          >
            My Requests
          </button>
        )}
      </div>

      {/* Filters for All Requests */}
      {activeTab === 'all' && (
        <div style={{ 
          padding: '15px', 
          backgroundColor: '#f0f0f0', 
          borderRadius: '8px', 
          marginBottom: '20px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
          alignItems: 'center'
        }}>
          <select
            name="blood_group"
            value={filters.blood_group}
            onChange={handleFilterChange}
            style={{ padding: '8px' }}
          >
            <option value="">All Blood Groups</option>
            {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
          </select>
          <input
            type="text"
            name="district"
            placeholder="District"
            value={filters.district}
            onChange={handleFilterChange}
            style={{ padding: '8px' }}
          />
          <select
            name="urgency"
            value={filters.urgency}
            onChange={handleFilterChange}
            style={{ padding: '8px' }}
          >
            <option value="">All Urgency</option>
            {urgencyLevels.map(level => (
              <option key={level} value={level}>{level.charAt(0).toUpperCase() + level.slice(1)}</option>
            ))}
          </select>
          <button onClick={clearFilters} style={{ padding: '8px 16px' }}>Clear Filters</button>
        </div>
      )}

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading ? (
        <p>Loading requests...</p>
      ) : (
        <>
          {activeTab === 'all' && (
            allRequests.length === 0 ? (
              <p>No open blood requests found.</p>
            ) : (
              allRequests.map(req => renderRequestCard(req, user?.role === 'donor' || user?.role === 'admin'))
            )
          )}
          {activeTab === 'my' && user && (
            myRequests.length === 0 ? (
              <p>You haven't created any blood requests yet.</p>
            ) : (
              myRequests.map(req => renderRequestCard(req, false))
            )
          )}
        </>
      )}
    </div>
  );
};

export default BloodRequests;