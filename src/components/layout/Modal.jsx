import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Modal = ({ isOpen, onClose, activeTab, setActiveTab }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState(''); // Dagdag state para sa password

  if (!isOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();

    // Condition 1: Admin Login
    if (email === 'admin@gmail.com' && password === 'admin123') {
      onClose();
      navigate('/admin'); 
    } 
    // Condition 2: User/Resident Login
    else if (email === 'user@gmail.com' && password === 'user123') {
      onClose();
      navigate('/user'); // Redirect sa UserDashboard.jsx
    } 
    // Condition 3: Mali ang credentials
    else {
      alert("Invalid credentials!\n\nTry:\nAdmin: admin@gmail.com / admin123\nUser: user@gmail.com / user123");
    }
  };

  return (
    <div className={`modal-overlay ${isOpen ? 'active' : ''}`} onClick={(e) => e.target.classList.contains('modal-overlay') && onClose()}>
      <div className="modal-card">
        <button className="modal-close" onClick={onClose}>&times;</button>
        
        <div className="auth-tabs">
          <button 
            className={`auth-tab ${activeTab === 'login' ? 'active' : ''}`} 
            onClick={() => setActiveTab('login')}
          >
            Login
          </button>
          <button 
            className={`auth-tab ${activeTab === 'register' ? 'active' : ''}`} 
            onClick={() => setActiveTab('register')}
          >
            Register
          </button>
        </div>

        {/* Login Form */}
        <form className={`auth-form ${activeTab === 'login' ? 'active' : ''}`} onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="name@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          
          <button type="submit" className="btn-primary w-full">Sign In</button>
          
          <div style={{ marginTop: '15px', fontSize: '11px', color: '#666', textAlign: 'center' }}>
            <p>Admin: <b>admin@gmail.com</b> (pass: admin123)</p>
            <p>User: <b>user@gmail.com</b> (pass: user123)</p>
          </div>
        </form>

        {/* Register Form */}
        <form className={`auth-form ${activeTab === 'register' ? 'active' : ''}`}>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="First Name" required />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input type="text" placeholder="Last Name" required />
            </div>
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="name@example.com" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Create a password" required />
          </div>
          <button type="submit" className="btn-primary w-full">Create Account</button>
        </form>
      </div>
    </div>
  );
};

export default Modal;