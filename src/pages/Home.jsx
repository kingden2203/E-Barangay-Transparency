import React, { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/hero/Hero';
import LedgerBar from '../components/common/LedgerBar';
import Services from '../components/services/Services';
import Projects from '../components/projects/Projects';
import Events from '../components/events/Events';
import Announcements from '../components/announcements/Announcements';
import Footer from '../components/layout/Footer';
import Modal from '../components/layout/Modal';
import Decorative from '../components/common/Decorative';

const Home = () => {
  const [isAuthOpen, setAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState('login');

  const openAuth = (tab) => {
    setAuthTab(tab);
    setAuthOpen(true);
  };

  return (
    <div className="page">
      <Decorative />
      <Navbar onOpenAuth={openAuth} />
      <Hero />
      <LedgerBar />
      <Services />
      <Projects />
      <div className="content-columns">
        <Events />
        <Announcements />
      </div>
      <Footer />
      <Modal 
        isOpen={isAuthOpen} 
        onClose={() => setAuthOpen(false)} 
        activeTab={authTab}
        setActiveTab={setAuthTab}
      />
    </div>
  );
};

export default Home;