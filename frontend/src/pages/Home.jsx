import React, { Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import Spline from '@splinetool/react-spline';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ServiceCard } from '../components/ServiceCard';
import { TestimonialCard } from '../components/TestimonialCard';
import { WhyChooseCard } from '../components/WhyChooseCard';
import { companyInfo, services, testimonials, whyChooseUs } from '../mock';

export const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="App">
      <Header />
      
      {/* Hero Section with Spline */}
      <section style={{ marginTop: '80px', minHeight: '700px', padding: '0 7.6923%' }}>
        <div className="flex flex-col lg:flex-row items-center gap-12 py-20">
          {/* Left Side - Content */}
          <div className="flex-1 slide-in-left">
            <h1 className="display-huge mb-6" style={{ color: 'var(--text-primary)' }}>
              Your Trusted Partner in
              <span style={{ color: 'var(--brand-primary)' }}> Financial Excellence</span>
            </h1>
            <p className="body-large mb-8" style={{ color: 'var(--text-secondary)' }}>
              {companyInfo.tagline}. We provide comprehensive accounting, tax, GST, and company registration services to help your business thrive.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                className="btn-primary"
                onClick={() => navigate('/contact')}
              >
                Get Started <ArrowRight size={20} />
              </button>
              <button
                className="btn-secondary"
                onClick={() => navigate('/services')}
              >
                Our Services
              </button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12">
              <div>
                <h3 className="display-medium" style={{ color: 'var(--brand-primary)' }}>45+</h3>
                <p className="body-medium" style={{ color: 'var(--text-muted)' }}>Active Clients</p>
              </div>
              <div>
                <h3 className="display-medium" style={{ color: 'var(--brand-primary)' }}>15+</h3>
                <p className="body-medium" style={{ color: 'var(--text-muted)' }}>Years Experience</p>
              </div>
              <div>
                <h3 className="display-medium" style={{ color: 'var(--brand-primary)' }}>100%</h3>
                <p className="body-medium" style={{ color: 'var(--text-muted)' }}>Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Right Side - Spline 3D */}
          <div className="flex-1 flex items-center justify-center">
            <div className="hero-spline-container">
              <Suspense fallback={
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 mx-auto" style={{ borderColor: 'var(--brand-primary)' }}></div>
                    <p className="body-medium mt-4" style={{ color: 'var(--text-muted)' }}>Loading 3D...</p>
                  </div>
                </div>
              }>
                <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section style={{ padding: '100px 7.6923%', background: 'var(--bg-primary)' }} className="grid-overlay">
        <div className="text-center mb-16">
          <h2 className="display-large mb-6" style={{ color: 'var(--text-primary)' }}>
            Our <span style={{ color: 'var(--brand-primary)' }}>Services</span>
          </h2>
          <p className="body-large" style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
            Comprehensive solutions for all your business compliance and financial needs
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
        <div className="text-center mt-12">
          <button
            className="btn-primary"
            onClick={() => navigate('/services')}
          >
            View All Services <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section style={{ padding: '100px 7.6923%', background: 'var(--bg-secondary)' }}>
        <div className="text-center mb-16">
          <h2 className="display-large mb-6" style={{ color: 'var(--text-primary)' }}>
            Why Choose <span style={{ color: 'var(--brand-primary)' }}>Us</span>
          </h2>
          <p className="body-large" style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
            We go beyond numbers to deliver value and peace of mind
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyChooseUs.map((item) => (
            <WhyChooseCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section style={{ padding: '100px 7.6923%', background: 'var(--bg-primary)' }}>
        <div className="text-center mb-16">
          <h2 className="display-large mb-6" style={{ color: 'var(--text-primary)' }}>
            What Our <span style={{ color: 'var(--brand-primary)' }}>Clients Say</span>
          </h2>
          <p className="body-large" style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
            Don't just take our word for it - hear from our satisfied clients
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '100px 7.6923%', background: 'var(--bg-secondary)' }}>
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="display-large mb-6" style={{ color: 'var(--text-primary)' }}>
            Ready to Get <span style={{ color: 'var(--brand-primary)' }}>Started?</span>
          </h2>
          <p className="body-large mb-8" style={{ color: 'var(--text-secondary)' }}>
            Contact us today for a free consultation and let us help you achieve your business goals
          </p>
          <button
            className="btn-primary"
            onClick={() => navigate('/contact')}
          >
            Contact Us Now <ArrowRight size={20} />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};
