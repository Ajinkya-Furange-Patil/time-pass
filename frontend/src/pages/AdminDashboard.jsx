import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, FileText, TrendingUp, Clock, LogOut, Menu, X } from 'lucide-react';
import { mockAnalytics, mockClients, mockServiceRequests, mockInquiries } from '../mock';

export const AdminDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const userType = localStorage.getItem('userType');
    const userData = localStorage.getItem('user');
    
    if (userType !== 'admin' || !userData) {
      navigate('/login');
      return;
    }
    
    setUser(JSON.parse(userData));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('userType');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) return null;

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'services', label: 'Service Requests', icon: FileText },
    { id: 'inquiries', label: 'Inquiries', icon: Clock }
  ];

  return (
    <div className="App" style={{ minHeight: '100vh', display: 'flex' }}>
      {/* Sidebar */}
      <div
        className={`dashboard-sidebar ${sidebarOpen ? 'block' : 'hidden'} md:block`}
        style={{
          width: '280px',
          padding: '40px 20px',
          position: 'fixed',
          left: 0,
          top: 0,
          height: '100vh',
          zIndex: 40,
          background: 'var(--bg-secondary)',
          borderRight: '1px solid var(--border-subtle)'
        }}
      >
        <div className="mb-12">
          <h2 className="heading-2" style={{ color: 'var(--brand-primary)' }}>Admin Panel</h2>
          <p className="body-small mt-2" style={{ color: 'var(--text-muted)' }}>{user.email}</p>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className="w-full flex items-center gap-3 p-3 body-medium"
                style={{
                  background: activeTab === item.id ? 'var(--brand-hover)' : 'transparent',
                  color: activeTab === item.id ? 'var(--brand-primary)' : 'var(--text-secondary)',
                  border: activeTab === item.id ? '1px solid var(--brand-primary)' : '1px solid transparent',
                  borderRadius: '0px',
                  cursor: 'pointer'
                }}
              >
                <Icon size={20} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 p-3 body-medium mt-8"
          style={{
            background: 'transparent',
            color: 'var(--text-muted)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '0px',
            cursor: 'pointer'
          }}
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div style={{ marginLeft: '0', width: '100%' }} className="md:ml-[280px]">
        {/* Mobile Header */}
        <div
          className="md:hidden flex items-center justify-between p-4"
          style={{
            background: 'var(--bg-secondary)',
            borderBottom: '1px solid var(--border-subtle)'
          }}
        >
          <h2 className="heading-3" style={{ color: 'var(--text-primary)' }}>Admin Dashboard</h2>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ color: 'var(--brand-primary)' }}>
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div style={{ padding: '40px' }}>
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div>
              <h1 className="display-medium mb-8" style={{ color: 'var(--text-primary)' }}>
                Dashboard <span style={{ color: 'var(--brand-primary)' }}>Overview</span>
              </h1>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <div className="stat-card">
                  <Users size={32} style={{ color: 'var(--brand-primary)', marginBottom: '12px' }} />
                  <h3 className="display-medium" style={{ color: 'var(--text-primary)' }}>
                    {mockAnalytics.totalClients}
                  </h3>
                  <p className="body-medium" style={{ color: 'var(--text-muted)' }}>Total Clients</p>
                </div>

                <div className="stat-card">
                  <FileText size={32} style={{ color: 'var(--brand-primary)', marginBottom: '12px' }} />
                  <h3 className="display-medium" style={{ color: 'var(--text-primary)' }}>
                    {mockAnalytics.activeServices}
                  </h3>
                  <p className="body-medium" style={{ color: 'var(--text-muted)' }}>Active Services</p>
                </div>

                <div className="stat-card">
                  <TrendingUp size={32} style={{ color: 'var(--brand-primary)', marginBottom: '12px' }} />
                  <h3 className="display-medium" style={{ color: 'var(--text-primary)' }}>
                    {mockAnalytics.completedThisMonth}
                  </h3>
                  <p className="body-medium" style={{ color: 'var(--text-muted)' }}>Completed (Month)</p>
                </div>

                <div className="stat-card">
                  <Clock size={32} style={{ color: 'var(--brand-primary)', marginBottom: '12px' }} />
                  <h3 className="display-medium" style={{ color: 'var(--text-primary)' }}>
                    {mockAnalytics.pendingTasks}
                  </h3>
                  <p className="body-medium" style={{ color: 'var(--text-muted)' }}>Pending Tasks</p>
                </div>
              </div>

              {/* Revenue Card */}
              <div className="chart-container mb-12">
                <h3 className="heading-2 mb-4" style={{ color: 'var(--text-primary)' }}>Revenue Overview</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <p className="body-small mb-2" style={{ color: 'var(--text-muted)' }}>This Month</p>
                    <p className="heading-1" style={{ color: 'var(--brand-primary)' }}>
                      ₹{mockAnalytics.revenue.thisMonth.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="body-small mb-2" style={{ color: 'var(--text-muted)' }}>Last Month</p>
                    <p className="heading-1" style={{ color: 'var(--text-secondary)' }}>
                      ₹{mockAnalytics.revenue.lastMonth.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="body-small mb-2" style={{ color: 'var(--text-muted)' }}>Growth</p>
                    <p className="heading-1" style={{ color: 'var(--brand-primary)' }}>
                      +{mockAnalytics.revenue.growth}%
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Clients Tab */}
          {activeTab === 'clients' && (
            <div>
              <h1 className="display-medium mb-8" style={{ color: 'var(--text-primary)' }}>
                Client <span style={{ color: 'var(--brand-primary)' }}>Management</span>
              </h1>

              <div className="overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      <th className="p-4 text-left body-medium" style={{ color: 'var(--text-primary)' }}>Name</th>
                      <th className="p-4 text-left body-medium" style={{ color: 'var(--text-primary)' }}>Company</th>
                      <th className="p-4 text-left body-medium" style={{ color: 'var(--text-primary)' }}>Email</th>
                      <th className="p-4 text-left body-medium" style={{ color: 'var(--text-primary)' }}>Services</th>
                      <th className="p-4 text-left body-medium" style={{ color: 'var(--text-primary)' }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockClients.map((client) => (
                      <tr key={client.id}>
                        <td className="p-4 body-small" style={{ color: 'var(--text-secondary)' }}>{client.name}</td>
                        <td className="p-4 body-small" style={{ color: 'var(--text-secondary)' }}>{client.company}</td>
                        <td className="p-4 body-small" style={{ color: 'var(--text-secondary)' }}>{client.email}</td>
                        <td className="p-4 body-small" style={{ color: 'var(--text-secondary)' }}>{client.services.join(', ')}</td>
                        <td className="p-4">
                          <span
                            className="body-small px-3 py-1"
                            style={{
                              background: 'var(--brand-hover)',
                              color: 'var(--brand-primary)',
                              border: '1px solid var(--brand-primary)'
                            }}
                          >
                            {client.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Service Requests Tab */}
          {activeTab === 'services' && (
            <div>
              <h1 className="display-medium mb-8" style={{ color: 'var(--text-primary)' }}>
                Service <span style={{ color: 'var(--brand-primary)' }}>Requests</span>
              </h1>

              <div className="overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      <th className="p-4 text-left body-medium" style={{ color: 'var(--text-primary)' }}>Client</th>
                      <th className="p-4 text-left body-medium" style={{ color: 'var(--text-primary)' }}>Service</th>
                      <th className="p-4 text-left body-medium" style={{ color: 'var(--text-primary)' }}>Request Date</th>
                      <th className="p-4 text-left body-medium" style={{ color: 'var(--text-primary)' }}>Due Date</th>
                      <th className="p-4 text-left body-medium" style={{ color: 'var(--text-primary)' }}>Assigned To</th>
                      <th className="p-4 text-left body-medium" style={{ color: 'var(--text-primary)' }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockServiceRequests.map((request) => (
                      <tr key={request.id}>
                        <td className="p-4 body-small" style={{ color: 'var(--text-secondary)' }}>{request.clientName}</td>
                        <td className="p-4 body-small" style={{ color: 'var(--text-secondary)' }}>{request.service}</td>
                        <td className="p-4 body-small" style={{ color: 'var(--text-secondary)' }}>{request.requestDate}</td>
                        <td className="p-4 body-small" style={{ color: 'var(--text-secondary)' }}>{request.dueDate}</td>
                        <td className="p-4 body-small" style={{ color: 'var(--text-secondary)' }}>{request.assignedTo}</td>
                        <td className="p-4">
                          <span
                            className="body-small px-3 py-1"
                            style={{
                              background: request.status === 'Completed' ? 'rgba(0, 255, 100, 0.1)' : 'var(--brand-hover)',
                              color: request.status === 'Completed' ? '#00FF64' : 'var(--brand-primary)',
                              border: `1px solid ${request.status === 'Completed' ? '#00FF64' : 'var(--brand-primary)'}`
                            }}
                          >
                            {request.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Inquiries Tab */}
          {activeTab === 'inquiries' && (
            <div>
              <h1 className="display-medium mb-8" style={{ color: 'var(--text-primary)' }}>
                Contact <span style={{ color: 'var(--brand-primary)' }}>Inquiries</span>
              </h1>

              {mockInquiries.length === 0 ? (
                <div className="text-center py-12">
                  <Clock size={64} style={{ color: 'var(--text-muted)', margin: '0 auto 16px' }} />
                  <p className="body-large" style={{ color: 'var(--text-muted)' }}>No inquiries yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {mockInquiries.map((inquiry) => (
                    <div
                      key={inquiry.id}
                      style={{
                        padding: '24px',
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border-subtle)'
                      }}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="heading-3" style={{ color: 'var(--text-primary)' }}>{inquiry.name}</h3>
                          <p className="body-small" style={{ color: 'var(--text-muted)' }}>{inquiry.email} | {inquiry.phone}</p>
                        </div>
                        <span
                          className="body-small px-3 py-1"
                          style={{
                            background: 'var(--brand-hover)',
                            color: 'var(--brand-primary)',
                            border: '1px solid var(--brand-primary)'
                          }}
                        >
                          {inquiry.status}
                        </span>
                      </div>
                      <p className="body-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                        <strong>Service:</strong> {inquiry.service || 'Not specified'}
                      </p>
                      <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                        <strong>Message:</strong> {inquiry.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
