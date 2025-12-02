import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { companyInfo, mockInquiries } from '../mock';
import { toast } from 'sonner';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock submission - store in local array
    setTimeout(() => {
      mockInquiries.push({
        id: mockInquiries.length + 1,
        ...formData,
        submittedAt: new Date().toISOString(),
        status: 'New'
      });

      toast.success('Thank you! Your inquiry has been submitted successfully. We will contact you soon.');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: ''
      });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="App">
      <Header />
      
      {/* Hero Section */}
      <section style={{ marginTop: '80px', padding: '100px 7.6923%', background: 'var(--bg-primary)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="display-huge mb-6 fade-in" style={{ color: 'var(--text-primary)' }}>
            Get In <span style={{ color: 'var(--brand-primary)' }}>Touch</span>
          </h1>
          <p className="body-large fade-in" style={{ color: 'var(--text-secondary)', animationDelay: '0.2s' }}>
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section style={{ padding: '60px 7.6923% 100px', background: 'var(--bg-primary)' }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="fade-in">
            <h2 className="display-medium mb-8" style={{ color: 'var(--text-primary)' }}>
              Contact <span style={{ color: 'var(--brand-primary)' }}>Information</span>
            </h2>
            <div className="space-y-8">
              <div
                style={{
                  padding: '30px',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-secondary)'
                }}
              >
                <div className="flex items-start gap-4">
                  <Mail size={32} style={{ color: 'var(--brand-primary)', flexShrink: 0 }} />
                  <div>
                    <h3 className="heading-3 mb-2" style={{ color: 'var(--text-primary)' }}>Email</h3>
                    <a
                      href={`mailto:${companyInfo.email}`}
                      className="body-medium"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {companyInfo.email}
                    </a>
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: '30px',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-secondary)'
                }}
              >
                <div className="flex items-start gap-4">
                  <Phone size={32} style={{ color: 'var(--brand-primary)', flexShrink: 0 }} />
                  <div>
                    <h3 className="heading-3 mb-2" style={{ color: 'var(--text-primary)' }}>Phone</h3>
                    <div className="space-y-1">
                      {companyInfo.phones.map((phone, index) => (
                        <a
                          key={index}
                          href={`tel:${phone}`}
                          className="body-medium block"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          +91 {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: '30px',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-secondary)'
                }}
              >
                <div className="flex items-start gap-4">
                  <MapPin size={32} style={{ color: 'var(--brand-primary)', flexShrink: 0 }} />
                  <div>
                    <h3 className="heading-3 mb-2" style={{ color: 'var(--text-primary)' }}>Address</h3>
                    <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                      {companyInfo.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="fade-in" style={{ animationDelay: '0.2s' }}>
            <div
              style={{
                padding: '40px',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-secondary)'
              }}
            >
              <h2 className="heading-1 mb-6" style={{ color: 'var(--text-primary)' }}>Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="body-medium block mb-2" style={{ color: 'var(--text-primary)' }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full p-3 body-medium"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="body-medium block mb-2" style={{ color: 'var(--text-primary)' }}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full p-3 body-medium"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="body-medium block mb-2" style={{ color: 'var(--text-primary)' }}>
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full p-3 body-medium"
                    placeholder="9876543210"
                  />
                </div>

                <div>
                  <label className="body-medium block mb-2" style={{ color: 'var(--text-primary)' }}>
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full p-3 body-medium"
                    placeholder="Your Company Pvt Ltd"
                  />
                </div>

                <div>
                  <label className="body-medium block mb-2" style={{ color: 'var(--text-primary)' }}>
                    Service Required
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full p-3 body-medium"
                  >
                    <option value="">Select a service</option>
                    <option value="Accounting & Bookkeeping">Accounting & Bookkeeping</option>
                    <option value="Tax & Compliance">Tax & Compliance</option>
                    <option value="Company Registration">Company Registration</option>
                    <option value="GST Services">GST Services</option>
                    <option value="Licensing">Licensing & Registrations</option>
                    <option value="Audit">Audit Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="body-medium block mb-2" style={{ color: 'var(--text-primary)' }}>
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full p-3 body-medium"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full"
                >
                  {isSubmitting ? 'Sending...' : (
                    <>
                      Send Message <Send size={20} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
