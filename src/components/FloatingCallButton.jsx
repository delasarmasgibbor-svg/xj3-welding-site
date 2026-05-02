import React, { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';
import './FloatingCallButton.css';

const FloatingCallButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling down 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <a 
      href="tel:0400000000" 
      className={`floating-call-btn ${isVisible ? 'visible' : ''}`}
      aria-label="Call Now"
    >
      <Phone size={24} />
    </a>
  );
};

export default FloatingCallButton;
