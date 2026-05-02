import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <h1 className="animate-fade-in">Reliable Welding & Fabrication in Shepparton You Can Trust</h1>
        <p className="hero-subtitle animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Fast service, affordable pricing, and high-quality workmanship for residential and commercial projects.
        </p>
        <div className="hero-actions animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <a href="tel:0400000000" className="btn btn-primary">Call Now</a>
          <a href="#contact" className="btn btn-outline">Get Free Quote</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
