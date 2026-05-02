import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import './Gallery.css';

const galleryItems = [
  { src: '/xj3-1.jpg', alt: 'On-site pipe welding', label: 'Pipe Welding' },
  { src: '/xj3-2.jpg', alt: 'Industrial pipe fabrication', label: 'Pipe Fabrication' },
  { src: '/xj3-3.jpg', alt: 'Welding and fabrication work', label: 'Custom Fabrication' },
  { src: '/xj3-4.jpg', alt: 'Industrial piping project', label: 'Industrial Piping' },
  { src: '/xj3-5.jpg', alt: 'Insulated piping and pump installation', label: 'Pump Installation' },
  { src: '/xj3-6.jpg', alt: 'Pipe spool fabrication', label: 'Spool Fabrication' },
  { src: '/xj3-7.jpg', alt: 'Stainless steel welding', label: 'Stainless Steel' },
  { src: '/xj3-8.jpg', alt: 'Workshop fabrication', label: 'Workshop Work' },
  { src: '/xj3-9.jpg', alt: 'On-site industrial welding', label: 'On-Site Welding' },
  { src: '/xj3-10.jpg', alt: 'Pump and piping assembly', label: 'Pump Assembly' },
  { src: '/xj3-11.jpg', alt: 'Precision welding project', label: 'Precision Welding' },
  { src: '/xj3-12.jpg', alt: 'Fire system installation', label: 'Fire Systems' },
  { src: '/xj3-13.jpg', alt: 'Pipe alignment and fitting', label: 'Pipe Fitting' },
  { src: '/xj3-14.jpg', alt: 'Stainless flanges and bends', label: 'Custom Flanges' },
  { src: '/xj3-15.jpg', alt: 'Fire hydrant valve installation', label: 'Fire Protection' },
  { src: '/xj3-16.jpg', alt: 'Completed piping work', label: 'Completed Work' },
  { src: '/xj3-17.jpg', alt: 'On-site plant maintenance', label: 'Plant Maintenance' },
  { src: '/xj3-18.jpg', alt: 'Workshop pipe spool assembly', label: 'Spool Assembly' },
  { src: '/xj3-19.jpg', alt: 'Workshop fabrication project', label: 'Fabrication' },
];

const Gallery = () => {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section id="gallery" className="section bg-light">
      <div className="container">
        <h2 className="section-title">Our Past Work</h2>
        <p className="gallery-subtitle text-center">
          Real projects. Real results. Browse some of our recent welding and fabrication work across the Goulburn Valley.
        </p>
        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <div key={index} className="gallery-item" onClick={() => setLightbox(index)}>
              <img src={item.src} alt={item.alt} loading="lazy" />
              <div className="gallery-overlay">
                <span>{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" onClick={() => setLightbox(null)}>
            <X size={32} />
          </button>
          <button className="lightbox-prev" onClick={(e) => { e.stopPropagation(); setLightbox(lightbox > 0 ? lightbox - 1 : galleryItems.length - 1); }}>
            <ChevronLeft size={36} />
          </button>
          <img src={galleryItems[lightbox].src} alt={galleryItems[lightbox].alt} onClick={(e) => e.stopPropagation()} />
          <button className="lightbox-next" onClick={(e) => { e.stopPropagation(); setLightbox(lightbox < galleryItems.length - 1 ? lightbox + 1 : 0); }}>
            <ChevronRight size={36} />
          </button>
          <div className="lightbox-count">
            {lightbox + 1} / {galleryItems.length}
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
