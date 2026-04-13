import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const CreateBloodRequest = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    patient_name: '',
    patient_age: '',
    patient_gender: '',
    blood_group_required: '',
    units_needed: 1,
    hospital_name: '',
    hospital_address: '',
    division: '',
    district: '',
    upazila: '',
    area: '',
    latitude: '',
    longitude: '',
    contact_name: '',
    contact_phone: '',
    reason: '',
    urgency_level: 'medium',
    needed_by: ''
  });

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
  const urgencyLevels = ['low', 'medium', 'high', 'critical'];
  const divisions = ['Dhaka', 'Chattogram', 'Rajshahi', 'Khulna', 'Barishal', 'Sylhet', 'Rangpur', 'Mymensingh'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await api.post('/requests', formData);
      setSuccess('Blood request created successfully! Redirecting...');
      setTimeout(() => navigate('/requests'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '700px', margin: '30px auto', padding: '20px' }}>
      <h2>Create Blood Request</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}

      <form onSubmit={handleSubmit}>
        <h3>Patient Information</h3>
        <div style={{ marginBottom: '15px' }}>
          <label>Patient Name *</label>
          <input
            type="text"
            name="patient_name"
            value={formData.patient_name}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '15px' }}>
          <div style={{ flex: 1, marginBottom: '15px' }}>
            <label>Age</label>
            <input
              type="number"
              name="patient_age"
              value={formData.patient_age}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', marginTop: '5px' }}
            />
          </div>
          <div style={{ flex: 1, marginBottom: '15px' }}>
            <label>Gender</label>
            <select
              name="patient_gender"
              value={formData.patient_gender}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', marginTop: '5px' }}
            >
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <h3>Blood Requirement</h3>
        <div style={{ display: 'flex', gap: '15px' }}>
          <div style={{ flex: 1, marginBottom: '15px' }}>
            <label>Blood Group *</label>
            <select
              name="blood_group_required"
              value={formData.blood_group_required}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '8px', marginTop: '5px' }}
            >
              <option value="">Select</option>
              {bloodGroups.map(bg => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>
          </div>
          <div style={{ flex: 1, marginBottom: '15px' }}>
            <label>Units Needed *</label>
            <input
              type="number"
              name="units_needed"
              value={formData.units_needed}
              onChange={handleChange}
              min="1"
              required
              style={{ width: '100%', padding: '8px', marginTop: '5px' }}
            />
          </div>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Urgency Level</label>
          <select
            name="urgency_level"
            value={formData.urgency_level}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          >
            {urgencyLevels.map(level => (
              <option key={level} value={level}>{level.charAt(0).toUpperCase() + level.slice(1)}</option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Needed By (Date & Time)</label>
          <input
            type="datetime-local"
            name="needed_by"
            value={formData.needed_by}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <h3>Hospital Information</h3>
        <div style={{ marginBottom: '15px' }}>
          <label>Hospital Name *</label>
          <input
            type="text"
            name="hospital_name"
            value={formData.hospital_name}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Hospital Address</label>
          <input
            type="text"
            name="hospital_address"
            value={formData.hospital_address}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '15px' }}>
          <div style={{ flex: 1, marginBottom: '15px' }}>
            <label>Division</label>
            <select
              name="division"
              value={formData.division}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', marginTop: '5px' }}
            >
              <option value="">Select Division</option>
              {divisions.map(div => (
                <option key={div} value={div}>{div}</option>
              ))}
            </select>
          </div>
          <div style={{ flex: 1, marginBottom: '15px' }}>
            <label>District</label>
            <input
              type="text"
              name="district"
              value={formData.district}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', marginTop: '5px' }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '15px' }}>
          <div style={{ flex: 1, marginBottom: '15px' }}>
            <label>Upazila</label>
            <input
              type="text"
              name="upazila"
              value={formData.upazila}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', marginTop: '5px' }}
            />
          </div>
          <div style={{ flex: 1, marginBottom: '15px' }}>
            <label>Area</label>
            <input
              type="text"
              name="area"
              value={formData.area}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', marginTop: '5px' }}
            />
          </div>
        </div>

        <h3>Contact Information</h3>
        <div style={{ marginBottom: '15px' }}>
          <label>Contact Person Name *</label>
          <input
            type="text"
            name="contact_name"
            value={formData.contact_name}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Contact Phone *</label>
          <input
            type="tel"
            name="contact_phone"
            value={formData.contact_phone}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Reason for Request (optional)</label>
          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            rows="3"
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          style={{ padding: '12px 24px', fontSize: '16px', cursor: 'pointer' }}
        >
          {loading ? 'Creating...' : 'Create Request'}
        </button>
        <button 
          type="button" 
          onClick={() => navigate('/dashboard')}
          style={{ marginLeft: '10px', padding: '12px 24px', fontSize: '16px' }}
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default CreateBloodRequest;