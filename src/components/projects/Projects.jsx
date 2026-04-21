import React from 'react';

const Projects = () => (
  <section className="projects-section">
    <div className="section-header">
      <h2 className="section-title">Community Projects</h2>
      <a href="#" className="service-link">View Ledger</a>
    </div>

    {/* Maari mong gamitin ang ProjectCard component o i-hardcode muna gaya nito */}
    <div className="project-card">
      <div className="project-img">
        <span className="project-status">In Progress</span>
        {/* FIX 1: Nilagyan ng / sa dulo */}
        <img 
          src="https://tse2.mm.bing.net/th/id/OIP.YKRxg5udXN5eyu3xRDU85wAAAA?pid=Api&P=0&h=180" 
          alt="Blueprint" 
        />
      </div>
      <div className="project-details">
        <h3>Multi-Purpose Covered Court Phase II</h3>
        <div className="project-info-grid">
          <div className="info-group"><span>Start Date</span><p>Feb 15, 2026</p></div>
          <div className="info-group"><span>Target End</span><p>Oct 20, 2026</p></div>
          <div className="info-group"><span>Project Engineer</span><p>Engr. Juan Dela Cruz</p></div>
          <div className="info-group"><span>Contractor</span><p>BuildRight Solutions Inc.</p></div>
          <div className="info-group"><span>Total Budget</span><p>₱4,250,000.00</p></div>
        </div>
      </div>
    </div>
  </section>
);

export default Projects;