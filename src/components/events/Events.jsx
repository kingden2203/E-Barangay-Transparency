import React from 'react';

const Events = () => (
  <section className="events-col">
    {/* style="margin-bottom: 20px;" -> style={{ marginBottom: '20px' }} */}
    
    <div className="info-card">
         <h2 className="section-title" style={{ marginBottom: '20px' }}>
        Events This Month
        </h2>
      <div className="event-item">
        <div className="event-date">
          <strong>18</strong>
          <span>Apr</span>
        </div>
        <div className="event-info">
          {/* style="font-size:15px;" -> style={{ fontSize: '15px' }} */}
          <h4 style={{ fontSize: '15px' }}>Community Clean-up Drive</h4>
          {/* Pinagsama ang fontSize at color sa isang object */}
          <p style={{ fontSize: '13px', color: '#6b7280' }}>
            8:00 AM • Barangay Plaza
          </p>
        </div>
      </div>

      <div className="event-item">
        <div className="event-date">
          <strong>25</strong>
          <span>Apr</span>
        </div>
        <div className="event-info">
          <h4 style={{ fontSize: '15px' }}>Town Hall Meeting</h4>
          <p style={{ fontSize: '13px', color: '#6b7280' }}>
            2:00 PM • Multi-purpose Hall
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default Events;