import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { companyInfo } from '../mock';

export const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header className="header-fixed" style={{ height: '80px', padding: '16px 7.6923%' }}>
      <div className="flex items-center justify-between h-full">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <h1 className="text-2xl font-bold" style={{ color: 'var(--brand-primary)' }}>
            {companyInfo.name}
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="body-medium"
              style={{ color: 'var(--text-muted)' }}
            >
              {link.name}
            </Link>
          ))}
          <button
            onClick={() => navigate('/login')}
            className="btn-primary"
            style={{ minHeight: '48px', padding: '12px 20px', fontSize: '16px' }}
          >
            Login
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{ color: 'var(--brand-primary)' }}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black border-t border-white/25 py-4">
          <nav className="flex flex-col gap-4 px-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="body-medium py-2"
                style={{ color: 'var(--text-muted)' }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={() => {
                navigate('/login');
                setIsMobileMenuOpen(false);
              }}
              className="btn-primary mt-2"
            >
              Login
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
