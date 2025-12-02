import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User } from 'lucide-react';
import { companyInfo } from '../mock';

export const Login = () => {
  const [loginType, setLoginType] = useState(null);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Mock login - store login type in localStorage
    if (loginType === 'admin') {
      localStorage.setItem('userType', 'admin');
      localStorage.setItem('user', JSON.stringify({ name: 'Admin User', email: 'admin@givgroup.com' }));
      navigate('/admin-dashboard');
    } else if (loginType === 'client') {
      localStorage.setItem('userType', 'client');
      localStorage.setItem('user', JSON.stringify({ name: 'Client User', email: 'client@example.com' }));
      navigate('/client-dashboard');
    }
  };

  if (!loginType) {
    return (
      <div
        className="App"
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 20px'
        }}
      >
        <div className="max-w-2xl w-full">
          <div className="text-center mb-12">
            <h1 className="display-large mb-4" style={{ color: 'var(--brand-primary)' }}>
              {companyInfo.name}
            </h1>
            <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
              Choose your login type
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Admin Login */}
            <div
              onClick={() => setLoginType('admin')}
              className="fade-in service-card"
              style={{
                padding: '60px 40px',
                textAlign: 'center',
                cursor: 'pointer',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <Lock size={64} style={{ color: 'var(--brand-primary)', margin: '0 auto 24px' }} />
              <h2 className="heading-1 mb-3" style={{ color: 'var(--text-primary)' }}>Admin Login</h2>
              <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                Access admin dashboard to manage clients, services, and analytics
              </p>
            </div>

            {/* Client Login */}
            <div
              onClick={() => setLoginType('client')}
              className="fade-in service-card"
              style={{
                padding: '60px 40px',
                textAlign: 'center',
                cursor: 'pointer',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                animationDelay: '0.2s'
              }}
            >
              <User size={64} style={{ color: 'var(--brand-primary)', margin: '0 auto 24px' }} />
              <h2 className="heading-1 mb-3" style={{ color: 'var(--text-primary)' }}>Client Login</h2>
              <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                Access your client dashboard to track services and documents
              </p>
            </div>
          </div>

          <div className="text-center mt-8">
            <button
              className="btn-secondary"
              onClick={() => navigate('/')}
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="App"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px'
      }}
    >
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="display-large mb-4" style={{ color: 'var(--brand-primary)' }}>
            {loginType === 'admin' ? 'Admin' : 'Client'} Login
          </h1>
          <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
            Enter your credentials to continue
          </p>
        </div>

        <div
          className="fade-in"
          style={{
            padding: '40px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="body-medium block mb-2" style={{ color: 'var(--text-primary)' }}>
                Email / Username
              </label>
              <input
                type="text"
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                required
                className="w-full p-3 body-medium"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="body-medium block mb-2" style={{ color: 'var(--text-primary)' }}>
                Password
              </label>
              <input
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                required
                className="w-full p-3 body-medium"
                placeholder="Enter your password"
              />
            </div>

            <button type="submit" className="btn-primary w-full">
              Login
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              className="body-small"
              style={{ color: 'var(--brand-primary)', background: 'none', border: 'none', cursor: 'pointer' }}
              onClick={() => setLoginType(null)}
            >
              ← Back to login type selection
            </button>
          </div>
        </div>

        <div className="text-center mt-6">
          <p className="body-small" style={{ color: 'var(--text-muted)' }}>
            For demo purposes, any credentials will work
          </p>
        </div>
      </div>
    </div>
  );
};
