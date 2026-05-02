import React from 'react';
import { ShieldCheck, Clock, BadgeDollarSign, MapPin, Award } from 'lucide-react';
import './WhyChooseUs.css';

const reasons = [
  {
    icon: <ShieldCheck size={32} />,
    title: 'Licensed & Insured',
    description: 'Fully qualified welders and fabricators delivering safe, code-compliant workmanship on every job.'
  },
  {
    icon: <Clock size={32} />,
    title: 'Fast Response Times',
    description: 'We understand downtime costs money. Count on us to mobilise quickly when you need us most.'
  },
  {
    icon: <BadgeDollarSign size={32} />,
    title: 'Competitive Pricing',
    description: 'Honest, transparent quotes with no hidden fees. Quality work at fair prices.'
  },
  {
    icon: <MapPin size={32} />,
    title: 'Local & Trusted',
    description: 'Proudly serving Shepparton, the Goulburn Valley, and across regional Victoria.'
  },
  {
    icon: <Award size={32} />,
    title: 'Precision Quality',
    description: 'From pipe spools to structural steel, our fabrication is built to spec and built to last.'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="section section-dark">
      <div className="container">
        <h2 className="section-title">Why Choose XJ3</h2>
        <div className="why-choose-us-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="reason-item">
              <div className="reason-icon">{reason.icon}</div>
              <div className="reason-content">
                <h4>{reason.title}</h4>
                <p>{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
