import React from 'react';
import HeroIllustration from './HeroIllustration';

const Hero = () => (
  <section className="hero">
    <div className="hero-content">
      <h1>Your Barangay, Powered<br/>by Transparency.</h1>
      <p>Secure, efficient, and open governance. Track projects, request documents, and engage with your local officials—all on the blockchain.</p>
      <div className="hero-btns">
        <a href="#" className="btn-primary">Explore Projects</a>
        <a href="#" className="btn-outline">Request Document</a>
      </div>
    </div>
    <HeroIllustration />
  </section>
);

export default Hero;