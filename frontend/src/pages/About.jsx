import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Target, Award, Users } from 'lucide-react';
import { companyInfo, teamMembers } from '../mock';

export const About = () => {
  return (
    <div className="App">
      <Header />
      
      {/* Hero Section */}
      <section style={{ marginTop: '80px', padding: '100px 7.6923%', background: 'var(--bg-primary)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="display-huge mb-6 fade-in" style={{ color: 'var(--text-primary)' }}>
            About <span style={{ color: 'var(--brand-primary)' }}>{companyInfo.name}</span>
          </h1>
          <p className="body-large fade-in" style={{ color: 'var(--text-secondary)', animationDelay: '0.2s' }}>
            {companyInfo.tagline}
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section style={{ padding: '100px 7.6923%', background: 'var(--bg-secondary)' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="fade-in" style={{ border: '1px solid var(--border-subtle)', padding: '40px' }}>
            <Target size={48} style={{ color: 'var(--brand-primary)', marginBottom: '20px' }} />
            <h2 className="heading-1 mb-4" style={{ color: 'var(--text-primary)' }}>Our Mission</h2>
            <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
              To provide world-class accounting, tax, and compliance services that empower businesses to focus on growth while we handle their financial complexities. We are committed to building long-term relationships based on trust, transparency, and exceptional service.
            </p>
          </div>
          <div className="fade-in" style={{ border: '1px solid var(--border-subtle)', padding: '40px', animationDelay: '0.2s' }}>
            <Award size={48} style={{ color: 'var(--brand-primary)', marginBottom: '20px' }} />
            <h2 className="heading-1 mb-4" style={{ color: 'var(--text-primary)' }}>Our Vision</h2>
            <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
              To become the most trusted name in financial and compliance services across India, recognized for our expertise, integrity, and commitment to client success. We envision a future where every business has access to professional financial guidance.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section style={{ padding: '100px 7.6923%', background: 'var(--bg-primary)' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="display-large mb-8 text-center fade-in" style={{ color: 'var(--text-primary)' }}>
            Our <span style={{ color: 'var(--brand-primary)' }}>Story</span>
          </h2>
          <div className="space-y-6">
            <p className="body-large fade-in" style={{ color: 'var(--text-secondary)' }}>
              {companyInfo.name} was founded with a simple yet powerful belief: that trust in business relationships must be earned through consistent, transparent, and ethical practices. What started as a small consulting firm has grown into a comprehensive financial services provider, serving over 45+ businesses across various industries.
            </p>
            <p className="body-large fade-in" style={{ color: 'var(--text-secondary)', animationDelay: '0.2s' }}>
              With over 15 years of combined experience in accounting, taxation, GST compliance, and company registration services, our team has helped countless businesses navigate the complex world of financial regulations. We pride ourselves on staying updated with the latest tax laws, compliance requirements, and industry best practices.
            </p>
            <p className="body-large fade-in" style={{ color: 'var(--text-secondary)', animationDelay: '0.4s' }}>
              Our approach is simple: we treat every client's business as if it were our own. Whether you're a startup looking to register your first company or an established enterprise needing comprehensive accounting solutions, we provide personalized services tailored to your unique needs.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section style={{ padding: '100px 7.6923%', background: 'var(--bg-secondary)' }}>
        <div className="text-center mb-16">
          <h2 className="display-large mb-6 fade-in" style={{ color: 'var(--text-primary)' }}>
            Meet Our <span style={{ color: 'var(--brand-primary)' }}>Team</span>
          </h2>
          <p className="body-large fade-in" style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
            Our team of qualified professionals brings decades of experience and expertise
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={member.id}
              className="fade-in"
              style={{
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-subtle)',
                padding: '40px',
                textAlign: 'center',
                animationDelay: `${index * 0.2}s`
              }}
            >
              <div
                style={{
                  width: '120px',
                  height: '120px',
                  margin: '0 auto 20px',
                  background: 'var(--brand-hover)',
                  border: '3px solid var(--brand-primary)',
                  borderRadius: '0px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Users size={60} style={{ color: 'var(--brand-primary)' }} />
              </div>
              <h3 className="heading-2 mb-2" style={{ color: 'var(--text-primary)' }}>
                {member.name}
              </h3>
              <p className="body-medium mb-3" style={{ color: 'var(--brand-primary)' }}>
                {member.role}
              </p>
              <p className="body-small mb-2" style={{ color: 'var(--text-secondary)' }}>
                Expertise: {member.expertise}
              </p>
              <p className="body-small" style={{ color: 'var(--text-muted)' }}>
                {member.experience} Experience
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Values Section */}
      <section style={{ padding: '100px 7.6923%', background: 'var(--bg-primary)' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="display-large mb-12 text-center fade-in" style={{ color: 'var(--text-primary)' }}>
            Our <span style={{ color: 'var(--brand-primary)' }}>Core Values</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Integrity',
                description: 'We uphold the highest standards of honesty and ethical conduct in all our dealings'
              },
              {
                title: 'Excellence',
                description: 'We strive for excellence in every service we provide, never compromising on quality'
              },
              {
                title: 'Client Focus',
                description: 'Our clients success is our success. We go the extra mile to ensure their satisfaction'
              },
              {
                title: 'Innovation',
                description: 'We continuously adapt and innovate to provide the most efficient and effective solutions'
              }
            ].map((value, index) => (
              <div
                key={index}
                className="fade-in"
                style={{
                  border: '1px solid var(--border-subtle)',
                  padding: '30px',
                  animationDelay: `${index * 0.2}s`
                }}
              >
                <h3 className="heading-2 mb-3" style={{ color: 'var(--brand-primary)' }}>
                  {value.title}
                </h3>
                <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
