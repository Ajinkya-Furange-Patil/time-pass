import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { services } from '../mock';
import * as Icons from 'lucide-react';

export const ServiceDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const service = services.find(s => s.slug === slug);

  if (!service) {
    return (
      <div className="App">
        <Header />
        <div style={{ marginTop: '80px', padding: '100px 7.6923%', textAlign: 'center' }}>
          <h1 className="display-large" style={{ color: 'var(--text-primary)' }}>Service Not Found</h1>
          <button className="btn-primary mt-8" onClick={() => navigate('/services')}>
            View All Services
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const IconComponent = Icons[service.icon];

  return (
    <div className="App">
      <Header />
      
      {/* Hero Section */}
      <section style={{ marginTop: '80px', padding: '100px 7.6923%', background: 'var(--bg-primary)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-6 mb-8 fade-in">
            {IconComponent && (
              <div
                style={{
                  width: '100px',
                  height: '100px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--brand-hover)',
                  border: '3px solid var(--brand-primary)'
                }}
              >
                <IconComponent size={60} style={{ color: 'var(--brand-primary)' }} />
              </div>
            )}
            <div>
              <h1 className="display-large" style={{ color: 'var(--text-primary)' }}>
                {service.title}
              </h1>
              <p className="body-large mt-2" style={{ color: 'var(--brand-primary)' }}>
                {service.shortDesc}
              </p>
            </div>
          </div>
          <p className="body-large fade-in" style={{ color: 'var(--text-secondary)', animationDelay: '0.2s' }}>
            {service.description}
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '100px 7.6923%', background: 'var(--bg-secondary)' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="display-medium mb-12" style={{ color: 'var(--text-primary)' }}>
            What's <span style={{ color: 'var(--brand-primary)' }}>Included</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.features.map((feature, index) => (
              <div
                key={index}
                className="fade-in"
                style={{
                  display: 'flex',
                  alignItems: 'start',
                  gap: '16px',
                  padding: '20px',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-primary)',
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <CheckCircle size={24} style={{ color: 'var(--brand-primary)', flexShrink: 0, marginTop: '2px' }} />
                <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section style={{ padding: '100px 7.6923%', background: 'var(--bg-primary)' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="display-medium mb-12" style={{ color: 'var(--text-primary)' }}>
            How It <span style={{ color: 'var(--brand-primary)' }}>Works</span>
          </h2>
          <div className="space-y-6">
            {[
              {
                step: '01',
                title: 'Initial Consultation',
                description: 'We discuss your requirements and understand your business needs'
              },
              {
                step: '02',
                title: 'Documentation',
                description: 'We collect all necessary documents and information from you'
              },
              {
                step: '03',
                title: 'Processing',
                description: 'Our team processes your request with full compliance and accuracy'
              },
              {
                step: '04',
                title: 'Delivery & Support',
                description: 'We deliver the completed service and provide ongoing support'
              }
            ].map((process, index) => (
              <div
                key={index}
                className="fade-in"
                style={{
                  display: 'flex',
                  gap: '24px',
                  padding: '30px',
                  border: '1px solid var(--border-subtle)',
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div
                  style={{
                    fontSize: '48px',
                    fontWeight: '700',
                    color: 'var(--brand-primary)',
                    opacity: '0.5',
                    flexShrink: 0
                  }}
                >
                  {process.step}
                </div>
                <div>
                  <h3 className="heading-2 mb-2" style={{ color: 'var(--text-primary)' }}>
                    {process.title}
                  </h3>
                  <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                    {process.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '100px 7.6923%', background: 'var(--bg-secondary)' }}>
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="display-large mb-6" style={{ color: 'var(--text-primary)' }}>
            Ready to Get <span style={{ color: 'var(--brand-primary)' }}>Started?</span>
          </h2>
          <p className="body-large mb-8" style={{ color: 'var(--text-secondary)' }}>
            Contact us today to discuss your requirements and get a free consultation
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              className="btn-primary"
              onClick={() => navigate('/contact')}
            >
              Get a Quote <ArrowRight size={20} />
            </button>
            <button
              className="btn-secondary"
              onClick={() => navigate('/services')}
            >
              View All Services
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
