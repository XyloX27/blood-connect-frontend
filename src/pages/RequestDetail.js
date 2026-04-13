import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const RequestDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const response = await api.get(`/requests/${id}`);
        setRequest(response.data);
      } catch (err) {
        setError('Failed to load request details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRequest();
  }, [id]);

  const handleAcceptRequest = async () => {
    setActionLoading(true);
    try {
      await api.post(`/match/accept/${id}`);
      alert('Request accepted successfully!');
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to accept request');
    } finally {
      setActionLoading(false);
    }
  };

  const handleMarkDonationDone = async () => {
    // Implementation depends on your workflow – placeholder for now
    alert('Mark donation done - to be implemented');
  };

  const handleConfirmReceived = async () => {
    // Implementation depends on your workflow – placeholder for now
    alert('Confirm donation received - to be implemented');
  };

  if (loading) return <div style={{ padding: '30px' }}>Loading request details...</div>;
  if (error) return <div style={{ padding: '30px', color: '#dc3545' }}>{error}</div>;
  if (!request) return <div style={{ padding: '30px' }}>Request not found</div>;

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

  const isDonor = user?.role === 'donor' || user?.role === 'admin';
  const isRequester = user?.id === request.requester_user_id;
  const canAccept = isDonor && request.status === 'open' && !isRequester;

  return (
    <div className="page-transition" style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ color: '#dc3545', fontSize: '1.8rem', marginBottom: '4px' }}>BloodConnect</h2>
        <p style={{ color: '#666', fontSize: '0.9rem' }}>Request Details</p>
        <p style={{ color: '#888', fontSize: '0.85rem', marginTop: '4px' }}>
          Full request information and donation status tracking.
        </p>
      </div>

      {/* Main Card */}
      <div className="card" style={{ padding: '30px', marginBottom: '24px' }}>
        {/* Patient Name */}
        <h3 style={{ fontSize: '1.8rem', fontWeight: '600', marginBottom: '24px', color: '#2c3e50' }}>
          {request.patient_name}
        </h3>

        {/* Details Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(2, 1fr)', 
          gap: '16px 30px',
          marginBottom: '24px'
        }}>
          <div>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#888' }}>Blood Group</p>
            <p style={{ margin: '4px 0 0', fontSize: '1.3rem', fontWeight: '600', color: '#dc3545' }}>
              {request.blood_group_required}
            </p>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#888' }}>Units</p>
            <p style={{ margin: '4px 0 0', fontSize: '1.3rem', fontWeight: '600' }}>
              {request.units_needed}
            </p>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#888' }}>Hospital</p>
            <p style={{ margin: '4px 0 0', fontSize: '1.1rem' }}>
              {request.hospital_name}
            </p>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#888' }}>Location</p>
            <p style={{ margin: '4px 0 0', fontSize: '1.1rem' }}>
              {request.area || request.district || 'N/A'}, {request.district || ''}
            </p>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#888' }}>Urgency</p>
            <span style={{ 
              display: 'inline-block',
              marginTop: '4px',
              padding: '4px 12px',
              borderRadius: '20px',
              background: getUrgencyColor(request.urgency_level),
              color: 'white',
              fontSize: '0.9rem',
              fontWeight: '600',
              textTransform: 'uppercase'
            }}>
              {request.urgency_level}
            </span>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#888' }}>Date Needed</p>
            <p style={{ margin: '4px 0 0', fontSize: '1.1rem' }}>
              {request.needed_by ? new Date(request.needed_by).toLocaleDateString() : 'Not specified'}
            </p>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#888' }}>Requester</p>
            <p style={{ margin: '4px 0 0', fontSize: '1.1rem' }}>
              {request.requester_name}
            </p>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#888' }}>Status</p>
            <span style={{ 
              display: 'inline-block',
              marginTop: '4px',
              padding: '4px 12px',
              borderRadius: '20px',
              background: getStatusColor(request.status),
              color: 'white',
              fontSize: '0.9rem',
              fontWeight: '600',
              textTransform: 'uppercase'
            }}>
              {request.status}
            </span>
          </div>
        </div>

        {/* Notes */}
        <div style={{ 
          borderTop: '1px solid #eee', 
          paddingTop: '20px',
          marginTop: '10px'
        }}>
          <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: '500', color: '#555' }}>Notes</p>
          <p style={{ margin: '8px 0 0', color: '#666', fontStyle: 'italic' }}>
            {request.reason || 'No additional notes provided.'}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="card" style={{ padding: '24px' }}>
        <h4 style={{ marginBottom: '20px', color: '#333' }}>Actions</h4>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {canAccept && (
            <button
              onClick={handleAcceptRequest}
              disabled={actionLoading}
              className="btn btn-primary"
              style={{ padding: '12px 24px' }}
            >
              {actionLoading ? 'Processing...' : 'Accept Request'}
            </button>
          )}
          
          {isDonor && request.status === 'matched' && (
            <button
              onClick={handleMarkDonationDone}
              className="btn btn-secondary"
              style={{ padding: '12px 24px' }}
            >
              Mark Donation Done
            </button>
          )}
          
          {isRequester && request.status === 'in_progress' && (
            <button
              onClick={handleConfirmReceived}
              className="btn btn-primary"
              style={{ padding: '12px 24px' }}
            >
              Confirm Donation Received
            </button>
          )}
          
          {!canAccept && !isDonor && !isRequester && (
            <p style={{ color: '#888' }}>No actions available for this request.</p>
          )}
        </div>
      </div>

      {/* Back Link */}
      <div style={{ marginTop: '20px' }}>
        <Link to="/requests" style={{ color: '#dc3545', textDecoration: 'none' }}>
          ← Back to Requests
        </Link>
      </div>
    </div>
  );
};

export default RequestDetail;
