import React from 'react';

const Navbar = ({ onOpenAuth }) => {
  return (
    <nav>
      <a href="#" className="logo">
        <div className="logo-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        </div>
        <div className="logo-text">
          <strong>Barangay</strong>
          <span>Transparency</span>
        </div>
      </a>

      {/* FIX 1: Nilagyan ng / sa dulo at pinalitan ang class ng className */}
      <input type="checkbox" id="menu-toggle" className="menu-toggle" />
      
      <label htmlFor="menu-toggle" className="hamburger">
        <span></span>
        <span></span>
        <span></span>
      </label>

      <div className="nav-links">
        <a href="#" className="active">Home</a>
        <a href="#">Projects</a>
        <a href="#">Documents</a>
        <a href="#">Officials</a>
        <a href="#">Events</a>
        <div className="nav-auth-mobile">
          {/* Ginawang button para gumana yung onOpenAuth logic */}
          <button onClick={() => onOpenAuth('login')} className="btn-login">Login</button> 
          {' '} {/* O kaya ay &nbsp; */}
          <button onClick={() => onOpenAuth('register')} className="btn-register">Register</button>
        </div>
      </div>
    </nav> 
  );
};

export default Navbar;