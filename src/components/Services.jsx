import React from 'react';
import { Wrench, Building2, Flame, Cog } from 'lucide-react';
import './Services.css';

const services = [
  {
    icon: <Wrench size={40} />,
    title: 'Pipe Fabrication & Welding',
    description: 'Precision pipe spool fabrication, stainless steel and carbon steel welding for industrial, commercial, and residential applications.'
  },
  {
    icon: <Building2 size={40} />,
    title: 'Structural & Mechanical',
    description: 'Structural steelwork, mechanical installations, and heavy-duty fabrication for commercial and industrial sites.'
  },
  {
    icon: <Flame size={40} />,
    title: 'Fire Protection Systems',
    description: 'Installation and maintenance of fire hydrant systems, sprinkler pipework, and fire protection infrastructure.'
  },
  {
    icon: <Cog size={40} />,
    title: 'Plant Maintenance & Shutdowns',
    description: 'On-site welding, maintenance, and shutdown support for processing plants, dairies, and industrial facilities.'
  }
];

const Services = () => {
  return (
    <section id="services" className="section bg-light">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <div className="grid grid-4 services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
