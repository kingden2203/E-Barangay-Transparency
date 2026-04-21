import React from 'react';

function Services() {
  return (
    <section className="services-section">
      <h2 className="services-title">Key Services</h2>
      <div className="services-grid">

        {/* Project Tracking */}
        <div className="service-card">
          <div className="service-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <polyline points="3 9 21 9"/>
              <polyline points="9 21 9 9"/>
              <polyline points="7 16 10 13 13 16 17 12"/>
            </svg>
          </div>
          <h3>Project Tracking</h3>
          <p>Real-time updates on community infrastructure and social programs. Verified on the blockchain.</p>
          <a href="#" className="service-link">
            View Projects
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>
        </div>

        {/* Document Requests */}
        <div className="service-card">
          <div className="service-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <circle cx="12" cy="15" r="2"/>
              <path d="M9 18l1.5-1.5"/>
              <path d="M15 18l-1.5-1.5"/>
            </svg>
          </div>
          <h3>Document Requests</h3>
          <p>Apply for Barangay Clearance, certificates, and permits online. Fast and secure processing.</p>
          <a href="#" className="service-link">
            Request Document
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>
        </div>

        {/* Community Notices */}
        <div className="service-card">
          <div className="service-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/>
              <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>
            </svg>
          </div>
          <h3>Community Notices</h3>
          <p>Stay informed about official announcements, events, and health advisories.</p>
          <a href="#" className="service-link">
            Read Notices
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>
        </div>

      </div> {/* FIX: Sinara ang services-grid div */}
    </section>
  );
}

export default Services;