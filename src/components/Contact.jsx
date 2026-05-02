import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const FacebookIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your inquiry. We will get back to you shortly!');
    setFormData({ name: '', phone: '', service: '', message: '' });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <h2 className="section-title left">Get A Free Quote</h2>
            <p className="contact-desc">
              Ready to start your next project? Contact us today for a free, no-obligation quote. We aim to respond to all inquiries within 24 hours.
            </p>
            
            <div className="contact-methods">
              <div className="contact-method">
                <div className="method-icon"><Phone size={24} /></div>
                <div className="method-details">
                  <h4>Call Us</h4>
                  <a href="tel:0400000000">0400 000 000</a>
                </div>
              </div>
              
              <div className="contact-method">
                <div className="method-icon"><MapPin size={24} /></div>
                <div className="method-details">
                  <h4>Service Area</h4>
                  <span>Shepparton, VIC & Surrounds</span>
                </div>
              </div>

              <div className="contact-method">
                <div className="method-icon"><FacebookIcon size={24} /></div>
                <div className="method-details">
                  <h4>Message Us</h4>
                  <a href="https://www.facebook.com/profile.php?id=61555018233458" target="_blank" rel="noopener noreferrer">
                    XJ3 Welding & Fabrication
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Your Name" />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required placeholder="Your Phone Number" />
              </div>
              <div className="form-group">
                <label htmlFor="service">Service Needed</label>
                <select id="service" name="service" value={formData.service} onChange={handleChange} required>
                  <option value="" disabled>Select a Service</option>
                  <option value="pipe-fabrication">Pipe Fabrication & Welding</option>
                  <option value="structural">Structural & Mechanical</option>
                  <option value="fire-protection">Fire Protection Systems</option>
                  <option value="plant-maintenance">Plant Maintenance & Shutdowns</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} required placeholder="Tell us about your project..." rows="4"></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-100">Request Quote</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
