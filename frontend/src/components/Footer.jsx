import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { companyInfo } from '../mock';

export const Footer = () => {
  return (
    <footer className="footer" style={{ padding: '60px 7.6923%' }}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Company Info */}
        <div className="col-span-1 md:col-span-2">
          <h3 className="heading-2 mb-4" style={{ color: 'var(--brand-primary)' }}>
            {companyInfo.name}
          </h3>
          <p className="body-medium mb-6" style={{ color: 'var(--text-secondary)' }}>
            {companyInfo.tagline}
          </p>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Mail size={20} style={{ color: 'var(--brand-primary)' }} />
              <a href={`mailto:${companyInfo.email}`} className="body-small" style={{ color: 'var(--text-secondary)' }}>
                {companyInfo.email}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={20} style={{ color: 'var(--brand-primary)' }} />
              <div className="flex flex-col">
                {companyInfo.phones.map((phone, index) => (
                  <a key={index} href={`tel:${phone}`} className="body-small" style={{ color: 'var(--text-secondary)' }}>
                    {phone}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin size={20} style={{ color: 'var(--brand-primary)', marginTop: '2px' }} />
              <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                {companyInfo.address}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="heading-3 mb-4" style={{ color: 'var(--text-primary)' }}>Quick Links</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="body-small" style={{ color: 'var(--text-muted)' }}>Home</Link></li>
            <li><Link to="/about" className="body-small" style={{ color: 'var(--text-muted)' }}>About Us</Link></li>
            <li><Link to="/services" className="body-small" style={{ color: 'var(--text-muted)' }}>Services</Link></li>
            <li><Link to="/contact" className="body-small" style={{ color: 'var(--text-muted)' }}>Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="heading-3 mb-4" style={{ color: 'var(--text-primary)' }}>Services</h4>
          <ul className="space-y-2">
            <li><Link to="/services/accounting-bookkeeping" className="body-small" style={{ color: 'var(--text-muted)' }}>Accounting</Link></li>
            <li><Link to="/services/tax-compliance" className="body-small" style={{ color: 'var(--text-muted)' }}>Tax Services</Link></li>
            <li><Link to="/services/company-registration" className="body-small" style={{ color: 'var(--text-muted)' }}>Registration</Link></li>
            <li><Link to="/services/gst-services" className="body-small" style={{ color: 'var(--text-muted)' }}>GST Services</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t mt-12 pt-8" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="body-small" style={{ color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
          </p>
          <p className="body-small" style={{ color: 'var(--text-muted)' }}>
            {companyInfo.footerText}
          </p>
        </div>
      </div>
    </footer>
  );
};
