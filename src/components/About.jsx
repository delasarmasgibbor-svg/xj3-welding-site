import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <h2 className="section-title left">About XJ3 Welding & Fabrication</h2>
            <p className="mb-2">
              Based in Shepparton, Victoria, XJ3 Welding & Fabrication Pty. Ltd. is a locally owned and operated business specialising in industrial pipe welding, custom fabrication, and fire protection systems.
            </p>
            <p className="mb-3">
              With hands-on experience across processing plants, commercial facilities, and industrial sites throughout the Goulburn Valley, we take pride in delivering precision work that meets the highest standards. From pipe spool fabrication in our workshop to on-site shutdown support, every job gets the same commitment to quality, safety, and reliability.
            </p>
            <div className="about-stats">
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Local Business</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Emergency Support</span>
              </div>
            </div>
          </div>
          <div className="about-image-wrapper">
            <img src="/xj3-4.jpg" alt="XJ3 industrial piping project" className="about-image" />
            <div className="experience-badge">
              <span className="years">Premium</span>
              <span className="text">Quality Work</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
