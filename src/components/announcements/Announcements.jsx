import React from 'react';

function Announcements() {
  return (
    <section className="announcements-col">
      {/* Trap 1: margin-bottom: 20px -> marginBottom: '20px' */}

      <div className="info-card">
        <h2 className="section-title" style={{ marginBottom: '20px' }}>
        Announcements
      </h2>
        <div className="announcement-item">
          <h4>Vaccination Drive Schedule</h4>
          <p>Free flu shots for seniors starting Monday at the Health Center.</p>
        </div>

        {/* Trap 2: border-left-color: #f59e0b -> borderLeftColor: '#f59e0b' */}
        <div className="announcement-item" style={{ borderLeftColor: '#f59e0b' }}>
          <h4>Water Service Advisory</h4>
          <p>Expect low water pressure on April 15 due to pipe maintenance.</p>
        </div>
      </div>
    </section>
  );
}

export default Announcements;