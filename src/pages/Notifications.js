import React from 'react';

const Notifications = () => {
  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2>Notifications</h2>
      <p>You have no new notifications.</p>
      {/* In future, you can fetch from API and display real notifications */}
    </div>
  );
};

export default Notifications;