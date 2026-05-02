import React from 'react';
import { MapPin, Phone } from 'lucide-react';

const FacebookIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <h3 className="footer-logo">
              <span className="logo-text">XJ3</span>
              <span className="logo-subtext">WELDING & FABRICATION</span>
            </h3>
            <p className="footer-desc">
              High-quality, reliable, and affordable welding and fabrication services based in Shepparton, Victoria.
            </p>
            <div className="social-links">
              <a href="https://www.facebook.com/profile.php?id=61555018233458" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FacebookIcon size={24} />
              </a>
            </div>
          </div>
          
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#services">Services</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#gallery">Past Work</a></li>
              <li><a href="#contact">Get a Quote</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact Info</h4>
            <ul>
              <li>
                <Phone size={18} />
                <a href="tel:0400000000">0400 000 000</a>
              </li>
              <li>
                <MapPin size={18} />
                <span>Shepparton, VIC 3630</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} XJ3 Welding & Fabrication Pty. Ltd. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
