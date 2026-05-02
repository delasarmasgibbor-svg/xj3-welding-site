import React from 'react';
import { Star } from 'lucide-react';
import './Testimonials.css';

const reviews = [
  {
    name: 'Mark T.',
    location: 'Shepparton',
    text: 'XJ3 handled all the pipework for our facility upgrade. The welds were flawless, delivered on time, and the team were absolute professionals from start to finish.'
  },
  {
    name: 'Sarah J.',
    location: 'Mooroopna',
    text: 'Called them for an emergency repair on our fire hydrant system. They were on site within hours and had everything sorted same day. Can\'t recommend them enough.'
  },
  {
    name: 'David W.',
    location: 'Tatura',
    text: 'We use XJ3 for all our plant shutdown welding work. Reliable, fast, and the quality of their fabrication is second to none. A proper local crew you can count on.'
  }
];

const Testimonials = () => {
  return (
    <section className="section section-primary">
      <div className="container">
        <h2 className="section-title">What Our Clients Say</h2>
        <div className="testimonials-grid">
          {reviews.map((review, index) => (
            <div key={index} className="testimonial-card">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="#F39C12" color="#F39C12" />
                ))}
              </div>
              <p className="review-text">"{review.text}"</p>
              <div className="reviewer">
                <span className="reviewer-name">{review.name}</span>
                <span className="reviewer-location">{review.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
