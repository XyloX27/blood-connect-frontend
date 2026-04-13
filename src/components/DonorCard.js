import React from 'react';

const DonorCard = ({ donor, onContact, compact = false }) => {
  const lastDonationText = donor.last_donation_date 
    ? new Date(donor.last_donation_date).toLocaleDateString() 
    : 'Never donated';

  if (compact) {
    return (
      <div className="card" style={{ padding: '15px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h4 style={{ margin: 0 }}>{donor.full_name}</h4>
            <p style={{ margin: '4px 0 0', color: '#666' }}>{donor.blood_group} • {donor.district}</p>
            <p style={{ fontSize: '0.9rem', color: '#888' }}>Last donation: {lastDonationText}</p>
          </div>
          {onContact && (
            <button className="btn btn-outline" style={{ padding: '6px 12px' }} onClick={onContact}>
              Contact
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="card" style={{ padding: '20px', transition: 'all 0.3s ease' }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
        <div style={{ 
          width: '50px', 
          height: '50px', 
          borderRadius: '50%', 
          backgroundColor: '#dc3545', 
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.5rem',
          marginRight: '15px'
        }}>
          🩸
        </div>
        <div>
          <h3 style={{ margin: 0 }}>{donor.full_name}</h3>
          <p style={{ margin: '4px 0 0', color: '#666' }}>{donor.blood_group}</p>
        </div>
      </div>
      <div style={{ marginBottom: '15px' }}>
        <p><strong>📍 Location:</strong> {donor.area || 'N/A'}, {donor.district}</p>
        <p><strong>🕒 Last Donation:</strong> {lastDonationText}</p>
      </div>
      {onContact && (
        <button className="btn btn-primary" style={{ width: '100%' }} onClick={onContact}>
          Contact Donor
        </button>
      )}
    </div>
  );
};

export default DonorCard;