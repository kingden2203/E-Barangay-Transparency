import React from 'react';

const Footer = () => (
  <footer>
    <div className="footer-logo">
      <div className="footer-seal">
        {/* FIX: Nilagyan ng / sa dulo ng img tag */}
        <img 
          src="https://tse1.mm.bing.net/th/id/OIP.pOKQhe5CSufWomE_6WqBIAAAAA?pid=Api" 
          alt="Barangay Logo" 
        />
      </div>
      <div className="footer-contact">
        <p><strong>Address:</strong> Bamban, Masinloc, Zambales</p>
        <p><strong>Phone:</strong> (218) 987-5750</p>
        <p><strong>Email:</strong> brgyBamban@gmail.com</p>
      </div>
    </div>

    <div className="footer-hours">
      <strong>Operating Hours:</strong>
      <p>Mon → 2:00 AM - 5:00 PM</p>
    </div>

    <div className="footer-links">
      <a href="#">About Us</a>
      <a href="#">Contact Support</a>
    </div>
  </footer>
);

export default Footer;