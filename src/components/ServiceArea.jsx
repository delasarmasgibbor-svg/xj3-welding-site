import React from 'react';
import './ServiceArea.css';

const ServiceArea = () => {
  return (
    <section className="section bg-light">
      <div className="container">
        <div className="service-area-content text-center">
          <h2 className="section-title">Proudly Serving The Goulburn Valley</h2>
          <p className="service-area-desc">
            XJ3 Welding & Fabrication is based in Shepparton and provides mobile and workshop services across the region.
          </p>
          <div className="areas-list">
            <span className="area-tag">Shepparton</span>
            <span className="area-tag">Mooroopna</span>
            <span className="area-tag">Tatura</span>
            <span className="area-tag">Kyabram</span>
            <span className="area-tag">Numurkah</span>
            <span className="area-tag">Surrounding Areas</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceArea;
