import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const AdminDonors = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('pending'); // 'pending' or 'all'
  const [pendingDonors, setPendingDonors] = useState([]);
  const [allDonors, setAllDonors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [rejectReason, setRejectReason] = useState({});
  const [actionLoading, setActionLoading] = useState({});
  const [filterStatus, setFilterStatus] = useState('');
  const [filterBloodGroup, setFilterBloodGroup] = useState('');

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

  // Redirect if not admin
  useEffect(() => {
    if (user && user.role !== 'admin') {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  // Fetch pending donors
  const fetchPendingDonors = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/admin/donors/pending');
      setPendingDonors(response.data);
    } catch (err) {
      setError('Failed to load pending donors');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch all donors with filters
  const fetchAllDonors = async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (filterStatus) params.append('status', filterStatus);
      if (filterBloodGroup) params.append('blood_group', filterBloodGroup);
      const response = await api.get(`/admin/donors?${params.toString()}`);
      setAllDonors(response.data);
    } catch (err) {
      setError('Failed to load donors');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchPendingDonors();
      fetchAllDonors();
    }
  }, [user]);

  useEffect(() => {
    if (activeTab === 'all') fetchAllDonors();
  }, [filterStatus, filterBloodGroup]);

  const handleApprove = async (donorId) => {
    setActionLoading({ ...actionLoading, [donorId]: 'approve' });
    try {
      await api.put(`/admin/donors/${donorId}/approve`);
      // Refresh lists
      fetchPendingDonors();
      fetchAllDonors();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to approve donor');
    } finally {
      setActionLoading({ ...actionLoading, [donorId]: null });
    }
  };

  const handleReject = async (donorId) => {
    const reason = rejectReason[donorId];
    if (!reason) {
      alert('Please provide a rejection reason');
      return;
    }
    setActionLoading({ ...actionLoading, [donorId]: 'reject' });
    try {
      await api.put(`/admin/donors/${donorId}/reject`, { reason });
      // Clear reason and refresh
      setRejectReason({ ...rejectReason, [donorId]: '' });
      fetchPendingDonors();
      fetchAllDonors();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to reject donor');
    } finally {
      setActionLoading({ ...actionLoading, [donorId]: null });
    }
  };

  const handleReasonChange = (donorId, value) => {
    setRejectReason({ ...rejectReason, [donorId]: value });
  };

  if (!user || user.role !== 'admin') {
    return <div style={{ padding: '20px' }}>Access Denied. Admin only.</div>;
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Admin Panel - Manage Donors</h1>

      {/* Tabs */}
      <div style={{ marginBottom: '20px', borderBottom: '1px solid #ddd' }}>
        <button
          onClick={() => setActiveTab('pending')}
          style={{
            padding: '10px 20px',
            marginRight: '5px',
            border: 'none',
            background: activeTab === 'pending' ? '#007bff' : 'transparent',
            color: activeTab === 'pending' ? 'white' : '#007bff',
            cursor: 'pointer',
            borderTopLeftRadius: '5px',
            borderTopRightRadius: '5px'
          }}
        >
          Pending Approval ({pendingDonors.length})
        </button>
        <button
          onClick={() => setActiveTab('all')}
          style={{
            padding: '10px 20px',
            border: 'none',
            background: activeTab === 'all' ? '#007bff' : 'transparent',
            color: activeTab === 'all' ? 'white' : '#007bff',
            cursor: 'pointer',
            borderTopLeftRadius: '5px',
            borderTopRightRadius: '5px'
          }}
        >
          All Donors
        </button>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          {/* Pending Donors Tab */}
          {activeTab === 'pending' && (
            <>
              {pendingDonors.length === 0 ? (
                <p>No pending donor applications.</p>
              ) : (
                <div>
                  {pendingDonors.map(donor => (
                    <div key={donor.id} style={{
                      border: '1px solid #ddd',
                      borderRadius: '8px',
                      padding: '15px',
                      marginBottom: '20px',
                      backgroundColor: '#fafafa'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <h3>{donor.full_name}</h3>
                        <span style={{
                          padding: '4px 8px',
                          borderRadius: '4px',
                          backgroundColor: '#ffc107',
                          fontWeight: 'bold'
                        }}>PENDING</span>
                      </div>
                      <p><strong>Email:</strong> {donor.email} | <strong>Phone:</strong> {donor.phone}</p>
                      <p><strong>Location:</strong> {donor.district}, {donor.division}</p>
                      <p><strong>Blood Group:</strong> {donor.blood_group} | <strong>Weight:</strong> {donor.weight_kg} kg</p>
                      <p><strong>Chronic Disease:</strong> {donor.has_chronic_disease ? `Yes - ${donor.chronic_disease_details || ''}` : 'No'}</p>
                      <p><strong>Last Donation:</strong> {donor.last_donation_date || 'Never'}</p>
                      <p><strong>Applied on:</strong> {new Date(donor.created_at).toLocaleString()}</p>
                      {donor.nid_number && <p><strong>NID:</strong> {donor.nid_number}</p>}
                      
                      <div style={{ marginTop: '15px' }}>
                        <button
                          onClick={() => handleApprove(donor.id)}
                          disabled={actionLoading[donor.id] === 'approve'}
                          style={{
                            padding: '8px 16px',
                            backgroundColor: '#28a745',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            marginRight: '10px',
                            cursor: 'pointer'
                          }}
                        >
                          {actionLoading[donor.id] === 'approve' ? 'Approving...' : 'Approve'}
                        </button>
                        <div style={{ marginTop: '10px' }}>
                          <input
                            type="text"
                            placeholder="Rejection reason"
                            value={rejectReason[donor.id] || ''}
                            onChange={(e) => handleReasonChange(donor.id, e.target.value)}
                            style={{ padding: '8px', width: '300px', marginRight: '10px' }}
                          />
                          <button
                            onClick={() => handleReject(donor.id)}
                            disabled={actionLoading[donor.id] === 'reject'}
                            style={{
                              padding: '8px 16px',
                              backgroundColor: '#dc3545',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer'
                            }}
                          >
                            {actionLoading[donor.id] === 'reject' ? 'Rejecting...' : 'Reject'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* All Donors Tab */}
          {activeTab === 'all' && (
            <>
              <div style={{ 
                padding: '15px', 
                backgroundColor: '#f0f0f0', 
                borderRadius: '8px', 
                marginBottom: '20px',
                display: 'flex',
                gap: '10px',
                alignItems: 'center'
              }}>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  style={{ padding: '8px' }}
                >
                  <option value="">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                  <option value="suspended">Suspended</option>
                </select>
                <select
                  value={filterBloodGroup}
                  onChange={(e) => setFilterBloodGroup(e.target.value)}
                  style={{ padding: '8px' }}
                >
                  <option value="">All Blood Groups</option>
                  {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                </select>
                <button onClick={() => { setFilterStatus(''); setFilterBloodGroup(''); }}>Clear</button>
              </div>

              {allDonors.length === 0 ? (
                <p>No donors found.</p>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#007bff', color: 'white' }}>
                      <th style={{ padding: '10px', textAlign: 'left' }}>Name</th>
                      <th style={{ padding: '10px', textAlign: 'left' }}>Blood Group</th>
                      <th style={{ padding: '10px', textAlign: 'left' }}>Location</th>
                      <th style={{ padding: '10px', textAlign: 'left' }}>Status</th>
                      <th style={{ padding: '10px', textAlign: 'left' }}>Applied</th>
                      <th style={{ padding: '10px', textAlign: 'left' }}>Available</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allDonors.map(donor => (
                      <tr key={donor.id} style={{ borderBottom: '1px solid #ddd' }}>
                        <td style={{ padding: '10px' }}>{donor.full_name}</td>
                        <td style={{ padding: '10px' }}>{donor.blood_group}</td>
                        <td style={{ padding: '10px' }}>{donor.district}, {donor.division}</td>
                        <td style={{ padding: '10px' }}>
                          <span style={{
                            padding: '4px 8px',
                            borderRadius: '4px',
                            backgroundColor: 
                              donor.donor_status === 'approved' ? '#28a745' :
                              donor.donor_status === 'pending' ? '#ffc107' :
                              donor.donor_status === 'rejected' ? '#dc3545' : '#6c757d',
                            color: 'white'
                          }}>
                            {donor.donor_status}
                          </span>
                        </td>
                        <td style={{ padding: '10px' }}>{new Date(donor.created_at).toLocaleDateString()}</td>
                        <td style={{ padding: '10px' }}>{donor.is_available ? '✅ Yes' : '❌ No'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
};

export default AdminDonors;