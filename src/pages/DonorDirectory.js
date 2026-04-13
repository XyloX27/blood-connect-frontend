import React, { useState, useEffect } from 'react';
import api from '../services/api';
import DonorCard from '../components/DonorCard';

const DonorDirectory = () => {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    blood_group: '',
    district: '',
    area: ''
  });
  const [showContactModal, setShowContactModal] = useState(false);
  const [selectedDonor, setSelectedDonor] = useState(null);
  const [contactForm, setContactForm] = useState({
    patient_name: '',
    patient_age: '',
    patient_gender: '',
    blood_group_required: '',
    units_needed: 1,
    hospital_name: '',
    contact_name: '',
    contact_phone: '',
    reason: '',
    urgency_level: 'medium'
  });
  const [contactLoading, setContactLoading] = useState(false);

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

  const fetchDonors = async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (filters.blood_group) params.append('blood_group', filters.blood_group);
      if (filters.district) params.append('district', filters.district);
      if (filters.area) params.append('area', filters.area);
      const response = await api.get(`/donor/eligible?${params.toString()}`);
      setDonors(response.data);
    } catch (err) {
      setError('Failed to load donors');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonors();
  }, [filters]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const clearFilters = () => {
    setFilters({ blood_group: '', district: '', area: '' });
  };

  const handleContactClick = (donor) => {
    setSelectedDonor(donor);
    // Pre-fill form with donor's blood group
    setContactForm({
      ...contactForm,
      blood_group_required: donor.blood_group,
      patient_name: '',
      patient_age: '',
      patient_gender: '',
      units_needed: 1,
      hospital_name: '',
      contact_name: '',
      contact_phone: '',
      reason: '',
      urgency_level: 'medium'
    });
    setShowContactModal(true);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactLoading(true);
    try {
      await api.post(`/donor/${selectedDonor.donor_id}/contact`, contactForm);
      alert('Contact request sent successfully!');
      setShowContactModal(false);
      setSelectedDonor(null);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to send request');
    } finally {
      setContactLoading(false);
    }
  };

  return (
    <div className="page-transition container">
      <h1 style={{ marginBottom: '24px', color: '#2c3e50' }}>Find Blood Donors</h1>

      {/* Filters */}
      <div className="card" style={{ marginBottom: '30px', padding: '20px' }}>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div style={{ minWidth: '150px' }}>
            <label>Blood Group</label>
            <select name="blood_group" value={filters.blood_group} onChange={handleFilterChange}>
              <option value="">All</option>
              {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
            </select>
          </div>
          <div style={{ minWidth: '150px' }}>
            <label>District</label>
            <input name="district" placeholder="e.g., Dhaka" value={filters.district} onChange={handleFilterChange} />
          </div>
          <div style={{ minWidth: '150px' }}>
            <label>Area</label>
            <input name="area" placeholder="e.g., Dhanmondi" value={filters.area} onChange={handleFilterChange} />
          </div>
          <button className="btn btn-outline" onClick={clearFilters}>Clear</button>
        </div>
      </div>

      {error && <p className="error">{error}</p>}
      {loading ? (
        <div style={{ textAlign: 'center' }}>Loading donors...</div>
      ) : donors.length === 0 ? (
        <div className="card" style={{ textAlign: 'center' }}>No eligible donors found.</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {donors.map(donor => (
            <DonorCard key={donor.donor_id} donor={donor} onContact={() => handleContactClick(donor)} />
          ))}
        </div>
      )}

      {/* Contact Modal */}
      {showContactModal && selectedDonor && (
        <div className="modal-overlay" onClick={() => setShowContactModal(false)}>
          <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
            <h2>Contact {selectedDonor.full_name}</h2>
            <p>Blood Group: {selectedDonor.blood_group} | Location: {selectedDonor.area}, {selectedDonor.district}</p>
            <form onSubmit={handleContactSubmit}>
              <div className="form-group">
                <label>Patient Name *</label>
                <input required value={contactForm.patient_name} onChange={(e) => setContactForm({...contactForm, patient_name: e.target.value})} />
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <div style={{ flex: 1 }}>
                  <label>Age</label>
                  <input type="number" value={contactForm.patient_age} onChange={(e) => setContactForm({...contactForm, patient_age: e.target.value})} />
                </div>
                <div style={{ flex: 1 }}>
                  <label>Gender</label>
                  <select value={contactForm.patient_gender} onChange={(e) => setContactForm({...contactForm, patient_gender: e.target.value})}>
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Blood Group Required *</label>
                <select required value={contactForm.blood_group_required} onChange={(e) => setContactForm({...contactForm, blood_group_required: e.target.value})}>
                  {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Units Needed *</label>
                <input type="number" min="1" required value={contactForm.units_needed} onChange={(e) => setContactForm({...contactForm, units_needed: parseInt(e.target.value)})} />
              </div>
              <div className="form-group">
                <label>Hospital Name *</label>
                <input required value={contactForm.hospital_name} onChange={(e) => setContactForm({...contactForm, hospital_name: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Contact Person *</label>
                <input required value={contactForm.contact_name} onChange={(e) => setContactForm({...contactForm, contact_name: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Contact Phone *</label>
                <input required value={contactForm.contact_phone} onChange={(e) => setContactForm({...contactForm, contact_phone: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Reason (optional)</label>
                <textarea rows="2" value={contactForm.reason} onChange={(e) => setContactForm({...contactForm, reason: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Urgency</label>
                <select value={contactForm.urgency_level} onChange={(e) => setContactForm({...contactForm, urgency_level: e.target.value})}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <button type="submit" className="btn btn-primary" disabled={contactLoading}>
                  {contactLoading ? 'Sending...' : 'Send Request'}
                </button>
                <button type="button" className="btn btn-outline" onClick={() => setShowContactModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DonorDirectory;