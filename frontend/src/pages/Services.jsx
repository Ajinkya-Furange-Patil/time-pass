import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ServiceCard } from '../components/ServiceCard';
import { services } from '../mock';

export const Services = () => {
  return (
    <div className="App">
      <Header />
      
      {/* Hero Section */}
      <section style={{ marginTop: '80px', padding: '100px 7.6923%', background: 'var(--bg-primary)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="display-huge mb-6 fade-in" style={{ color: 'var(--text-primary)' }}>
            Our <span style={{ color: 'var(--brand-primary)' }}>Services</span>
          </h1>
          <p className="body-large fade-in" style={{ color: 'var(--text-secondary)', animationDelay: '0.2s' }}>
            Comprehensive financial, tax, and compliance solutions tailored to your business needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section style={{ padding: '60px 7.6923% 100px', background: 'var(--bg-primary)' }} className="grid-overlay">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={service.id} style={{ animationDelay: `${index * 0.1}s` }}>
              <ServiceCard service={service} />
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '100px 7.6923%', background: 'var(--bg-secondary)' }}>
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="display-large mb-6" style={{ color: 'var(--text-primary)' }}>
            Need a Custom <span style={{ color: 'var(--brand-primary)' }}>Solution?</span>
          </h2>
          <p className="body-large mb-8" style={{ color: 'var(--text-secondary)' }}>
            Can't find exactly what you're looking for? We offer customized solutions tailored to your specific business requirements.
          </p>
          <button
            className="btn-primary"
            onClick={() => window.location.href = '/contact'}
          >
            Contact Us
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};
