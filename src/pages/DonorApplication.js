import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const DonorApplication = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    // Basic Information
    nid_number: '',
    blood_group: '',
    height_cm: '',
    weight_kg: '',
    bmi: '',
    donation_frequency: '',
    
    // Health Screening - Yes/No questions
    has_chronic_disease: '',
    chronic_disease_details: '',
    has_asthma: '',
    has_dizziness: '',
    recent_surgery: '',
    surgery_details: '',
    on_medication: '',
    medication_details: '',
    serious_allergy: '',
    recently_sick: '',
    smokes: '',
    consumes_alcohol: '',
    donated_last_3_months: '',
    positive_blood_disease: '',
    additional_health_notes: '',
    
    // Verification
    nid_front_image: null,
    nid_back_image: null
  });

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
  const donationFrequencies = ['First time', 'Every 3 months', 'Every 6 months', 'Once a year', 'Rarely'];
  const yesNoOptions = ['', 'Yes', 'No'];

  // Auto-calculate BMI when height or weight changes
  useEffect(() => {
    if (formData.height_cm && formData.weight_kg) {
      const heightInMeters = parseFloat(formData.height_cm) / 100;
      const weight = parseFloat(formData.weight_kg);
      if (heightInMeters > 0 && weight > 0) {
        const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);
        setFormData(prev => ({ ...prev, bmi }));
      }
    }
  }, [formData.height_cm, formData.weight_kg]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData({ ...formData, [name]: files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Convert boolean-like fields to actual booleans for backend
      const submitData = {
        blood_group: formData.blood_group,
        weight_kg: parseFloat(formData.weight_kg),
        height_cm: formData.height_cm ? parseFloat(formData.height_cm) : null,
        has_chronic_disease: formData.has_chronic_disease === 'Yes',
        chronic_disease_details: formData.chronic_disease_details,
        last_donation_date: null, // Can be derived from donation_frequency if needed
        availability_radius_km: 10,
        nid_number: formData.nid_number,
        nid_front_image_url: formData.nid_front_image?.name || '',
        nid_back_image_url: formData.nid_back_image?.name || '',
        submitted_blood_group: formData.blood_group,
        // Additional health data could be stored in health_declarations table
      };

      await api.post('/donor/profile', submitData);
      
      // Also submit health declaration
      await api.post('/donor/health-declaration', {
        is_currently_healthy: !(formData.recently_sick === 'Yes' || formData.has_chronic_disease === 'Yes'),
        has_chronic_disease: formData.has_chronic_disease === 'Yes',
        disease_details: formData.chronic_disease_details,
        is_on_medication: formData.on_medication === 'Yes',
        medication_details: formData.medication_details,
        recent_surgery: formData.recent_surgery === 'Yes',
        recent_surgery_details: formData.surgery_details,
        recent_infection: formData.recently_sick === 'Yes',
        recent_tattoo_or_piercing: false,
        eligible_based_on_form: true
      });

      setSuccess('Your donor application has been submitted successfully! Awaiting admin approval.');
      setTimeout(() => navigate('/dashboard'), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  // If user already has donor role
  if (user?.role === 'donor' || user?.role === 'admin') {
    return (
      <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px' }}>
        <div className="card">
          <h2>Donor Application</h2>
          <p style={{ color: 'green' }}>You are already registered as a donor!</p>
          <button onClick={() => navigate('/dashboard')} className="btn btn-primary">
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-transition" style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <h2 style={{ color: '#dc3545', fontSize: '1.8rem', marginBottom: '4px' }}>BloodConnect</h2>
        <p style={{ color: '#666', fontSize: '1rem' }}>Blood donation management</p>
      </div>

      {/* Main Title */}
      <h3 style={{ fontSize: '1.6rem', marginBottom: '8px', color: '#2c3e50' }}>Donor Registration</h3>
      <p style={{ color: '#666', marginBottom: '32px' }}>Apply to become a verified donor.</p>

      {error && <p style={{ color: '#dc3545', marginBottom: '16px' }}>{error}</p>}
      {success && <p style={{ color: '#28a745', marginBottom: '16px' }}>{success}</p>}

      <form onSubmit={handleSubmit}>
        {/* Two Column Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          
          {/* Left Column - Basic Information */}
          <div className="card" style={{ padding: '24px' }}>
            <h4 style={{ marginBottom: '20px', color: '#dc3545', fontSize: '1.2rem' }}>Basic Information</h4>
            
            <div className="form-group">
              <label>National ID Number</label>
              <input
                name="nid_number"
                value={formData.nid_number}
                onChange={handleChange}
                placeholder="Enter your NID number"
                required
              />
            </div>

            <div className="form-group">
              <label>Blood Group *</label>
              <select name="blood_group" value={formData.blood_group} onChange={handleChange} required>
                <option value="">Select Blood Group</option>
                {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label>Height (cm)</label>
              <input
                type="number"
                step="0.1"
                name="height_cm"
                value={formData.height_cm}
                onChange={handleChange}
                placeholder="e.g., 175"
              />
            </div>

            <div className="form-group">
              <label>Weight (kg) *</label>
              <input
                type="number"
                step="0.1"
                name="weight_kg"
                value={formData.weight_kg}
                onChange={handleChange}
                placeholder="e.g., 70"
                required
              />
            </div>

            <div className="form-group">
              <label>Calculated BMI</label>
              <input
                type="text"
                name="bmi"
                value={formData.bmi || ''}
                readOnly
                style={{ background: '#f5f5f5' }}
                placeholder="Auto-calculated"
              />
            </div>

            <div className="form-group">
              <label>How often do you donate?</label>
              <select name="donation_frequency" value={formData.donation_frequency} onChange={handleChange}>
                <option value="">Select frequency</option>
                {donationFrequencies.map(freq => <option key={freq} value={freq}>{freq}</option>)}
              </select>
            </div>
          </div>

          {/* Right Column - Health Screening */}
          <div className="card" style={{ padding: '24px' }}>
            <h4 style={{ marginBottom: '20px', color: '#dc3545', fontSize: '1.2rem' }}>Health Screening</h4>
            
            {/* Do you have any chronic disease? */}
            <div className="form-group">
              <label>Do you have any chronic disease?</label>
              <select name="has_chronic_disease" value={formData.has_chronic_disease} onChange={handleChange}>
                {yesNoOptions.map(opt => <option key={opt} value={opt}>{opt || 'Select'}</option>)}
              </select>
            </div>
            {formData.has_chronic_disease === 'Yes' && (
              <div className="form-group">
                <label>If yes, mention chronic disease</label>
                <input
                  name="chronic_disease_details"
                  value={formData.chronic_disease_details}
                  onChange={handleChange}
                  placeholder="Specify chronic condition"
                />
              </div>
            )}

            {/* Do you have asthma? */}
            <div className="form-group">
              <label>Do you have asthma?</label>
              <select name="has_asthma" value={formData.has_asthma} onChange={handleChange}>
                {yesNoOptions.map(opt => <option key={opt} value={opt}>{opt || 'Select'}</option>)}
              </select>
            </div>

            {/* Do you often feel dizziness or fainting? */}
            <div className="form-group">
              <label>Do you often feel dizziness or fainting?</label>
              <select name="has_dizziness" value={formData.has_dizziness} onChange={handleChange}>
                {yesNoOptions.map(opt => <option key={opt} value={opt}>{opt || 'Select'}</option>)}
              </select>
            </div>

            {/* Have you had any recent surgery? */}
            <div className="form-group">
              <label>Have you had any recent surgery?</label>
              <select name="recent_surgery" value={formData.recent_surgery} onChange={handleChange}>
                {yesNoOptions.map(opt => <option key={opt} value={opt}>{opt || 'Select'}</option>)}
              </select>
            </div>
            {formData.recent_surgery === 'Yes' && (
              <div className="form-group">
                <label>If yes, mention surgery details</label>
                <input
                  name="surgery_details"
                  value={formData.surgery_details}
                  onChange={handleChange}
                  placeholder="Type of surgery and date"
                />
              </div>
            )}

            {/* Are you currently taking any medication? */}
            <div className="form-group">
              <label>Are you currently taking any medication?</label>
              <select name="on_medication" value={formData.on_medication} onChange={handleChange}>
                {yesNoOptions.map(opt => <option key={opt} value={opt}>{opt || 'Select'}</option>)}
              </select>
            </div>
            {formData.on_medication === 'Yes' && (
              <div className="form-group">
                <label>If yes, list medications</label>
                <input
                  name="medication_details"
                  value={formData.medication_details}
                  onChange={handleChange}
                  placeholder="List your medications"
                />
              </div>
            )}

            {/* Have you had any serious allergy? */}
            <div className="form-group">
              <label>Have you had any serious allergy?</label>
              <select name="serious_allergy" value={formData.serious_allergy} onChange={handleChange}>
                {yesNoOptions.map(opt => <option key={opt} value={opt}>{opt || 'Select'}</option>)}
              </select>
            </div>

            {/* Have you been sick recently? */}
            <div className="form-group">
              <label>Have you been sick recently?</label>
              <select name="recently_sick" value={formData.recently_sick} onChange={handleChange}>
                {yesNoOptions.map(opt => <option key={opt} value={opt}>{opt || 'Select'}</option>)}
              </select>
            </div>

            {/* Do you smoke? */}
            <div className="form-group">
              <label>Do you smoke?</label>
              <select name="smokes" value={formData.smokes} onChange={handleChange}>
                {yesNoOptions.map(opt => <option key={opt} value={opt}>{opt || 'Select'}</option>)}
              </select>
            </div>

            {/* Do you consume alcohol? */}
            <div className="form-group">
              <label>Do you consume alcohol?</label>
              <select name="consumes_alcohol" value={formData.consumes_alcohol} onChange={handleChange}>
                {yesNoOptions.map(opt => <option key={opt} value={opt}>{opt || 'Select'}</option>)}
              </select>
            </div>

            {/* Have you donated blood in the last 3 months? */}
            <div className="form-group">
              <label>Have you donated blood in the last 3 months?</label>
              <select name="donated_last_3_months" value={formData.donated_last_3_months} onChange={handleChange}>
                {yesNoOptions.map(opt => <option key={opt} value={opt}>{opt || 'Select'}</option>)}
              </select>
            </div>

            {/* Have you tested positive for hepatitis or other blood-borne disease? */}
            <div className="form-group">
              <label>Have you tested positive for hepatitis or other blood-borne disease?</label>
              <select name="positive_blood_disease" value={formData.positive_blood_disease} onChange={handleChange}>
                {yesNoOptions.map(opt => <option key={opt} value={opt}>{opt || 'Select'}</option>)}
              </select>
            </div>

            {/* Additional health notes */}
            <div className="form-group">
              <label>Additional health notes</label>
              <textarea
                name="additional_health_notes"
                value={formData.additional_health_notes}
                onChange={handleChange}
                rows="3"
                placeholder="Any other health information..."
              />
            </div>
          </div>
        </div>

        {/* Verification Section - Full Width */}
        <div className="card" style={{ marginTop: '30px', padding: '24px' }}>
          <h4 style={{ marginBottom: '20px', color: '#dc3545', fontSize: '1.2rem' }}>Verification</h4>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="form-group">
              <label>NID Front Image</label>
              <input
                type="file"
                name="nid_front_image"
                onChange={handleFileChange}
                accept="image/*"
                style={{ padding: '8px' }}
              />
            </div>
            <div className="form-group">
              <label>NID Back Image</label>
              <input
                type="file"
                name="nid_back_image"
                onChange={handleFileChange}
                accept="image/*"
                style={{ padding: '8px' }}
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div style={{ marginTop: '30px', textAlign: 'center' }}>
          <button 
            type="submit" 
            className="btn btn-primary" 
            disabled={loading}
            style={{ padding: '14px 40px', fontSize: '1.1rem' }}
          >
            {loading ? 'Submitting...' : 'Submit Donor Application'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DonorApplication;