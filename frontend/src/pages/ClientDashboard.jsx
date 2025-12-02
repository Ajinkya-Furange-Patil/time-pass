import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Upload, TrendingUp, LogOut, Menu, X, Download } from 'lucide-react';
import { mockServiceRequests, mockDocuments } from '../mock';

export const ClientDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('services');

  useEffect(() => {
    const userType = localStorage.getItem('userType');
    const userData = localStorage.getItem('user');
    
    if (userType !== 'client' || !userData) {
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
    { id: 'services', label: 'My Services', icon: FileText },
    { id: 'documents', label: 'Documents', icon: Upload },
    { id: 'progress', label: 'Progress Tracker', icon: TrendingUp }
  ];

  // Filter service requests for current client (mock - showing all for demo)
  const myServiceRequests = mockServiceRequests.filter(req => req.clientId === 1);
  const myDocuments = mockDocuments.filter(doc => doc.clientId === 1);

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
          <h2 className="heading-2" style={{ color: 'var(--brand-primary)' }}>Client Portal</h2>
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
          <h2 className="heading-3" style={{ color: 'var(--text-primary)' }}>Client Dashboard</h2>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ color: 'var(--brand-primary)' }}>
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div style={{ padding: '40px' }}>
          {/* My Services Tab */}
          {activeTab === 'services' && (
            <div>
              <h1 className="display-medium mb-8" style={{ color: 'var(--text-primary)' }}>
                My <span style={{ color: 'var(--brand-primary)' }}>Services</span>
              </h1>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="stat-card">
                  <FileText size={32} style={{ color: 'var(--brand-primary)', marginBottom: '12px' }} />
                  <h3 className="display-medium" style={{ color: 'var(--text-primary)' }}>
                    {myServiceRequests.length}
                  </h3>
                  <p className="body-medium" style={{ color: 'var(--text-muted)' }}>Active Services</p>
                </div>

                <div className="stat-card">
                  <TrendingUp size={32} style={{ color: 'var(--brand-primary)', marginBottom: '12px' }} />
                  <h3 className="display-medium" style={{ color: 'var(--text-primary)' }}>
                    {myServiceRequests.filter(r => r.status === 'Completed').length}
                  </h3>
                  <p className="body-medium" style={{ color: 'var(--text-muted)' }}>Completed</p>
                </div>

                <div className="stat-card">
                  <Upload size={32} style={{ color: 'var(--brand-primary)', marginBottom: '12px' }} />
                  <h3 className="display-medium" style={{ color: 'var(--text-primary)' }}>
                    {myDocuments.length}
                  </h3>
                  <p className="body-medium" style={{ color: 'var(--text-muted)' }}>Documents</p>
                </div>
              </div>

              <div className="space-y-4">
                {myServiceRequests.map((request) => (
                  <div
                    key={request.id}
                    style={{
                      padding: '24px',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-subtle)'
                    }}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="heading-2" style={{ color: 'var(--text-primary)' }}>{request.service}</h3>
                        <p className="body-small" style={{ color: 'var(--text-muted)' }}>
                          Assigned to: {request.assignedTo}
                        </p>
                      </div>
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
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="body-small" style={{ color: 'var(--text-muted)' }}>Request Date</p>
                        <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>{request.requestDate}</p>
                      </div>
                      <div>
                        <p className="body-small" style={{ color: 'var(--text-muted)' }}>Due Date</p>
                        <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>{request.dueDate}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Documents Tab */}
          {activeTab === 'documents' && (
            <div>
              <h1 className="display-medium mb-8" style={{ color: 'var(--text-primary)' }}>
                My <span style={{ color: 'var(--brand-primary)' }}>Documents</span>
              </h1>

              <div className="mb-8">
                <button className="btn-primary">
                  <Upload size={20} />
                  Upload New Document
                </button>
              </div>

              <div className="overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      <th className="p-4 text-left body-medium" style={{ color: 'var(--text-primary)' }}>File Name</th>
                      <th className="p-4 text-left body-medium" style={{ color: 'var(--text-primary)' }}>Type</th>
                      <th className="p-4 text-left body-medium" style={{ color: 'var(--text-primary)' }}>Upload Date</th>
                      <th className="p-4 text-left body-medium" style={{ color: 'var(--text-primary)' }}>Size</th>
                      <th className="p-4 text-left body-medium" style={{ color: 'var(--text-primary)' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myDocuments.map((doc) => (
                      <tr key={doc.id}>
                        <td className="p-4 body-small" style={{ color: 'var(--text-secondary)' }}>{doc.fileName}</td>
                        <td className="p-4 body-small" style={{ color: 'var(--text-secondary)' }}>{doc.type}</td>
                        <td className="p-4 body-small" style={{ color: 'var(--text-secondary)' }}>{doc.uploadDate}</td>
                        <td className="p-4 body-small" style={{ color: 'var(--text-secondary)' }}>{doc.size}</td>
                        <td className="p-4">
                          <button
                            className="flex items-center gap-2 body-small"
                            style={{
                              color: 'var(--brand-primary)',
                              background: 'transparent',
                              border: 'none',
                              cursor: 'pointer'
                            }}
                          >
                            <Download size={16} />
                            Download
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Progress Tracker Tab */}
          {activeTab === 'progress' && (
            <div>
              <h1 className="display-medium mb-8" style={{ color: 'var(--text-primary)' }}>
                Progress <span style={{ color: 'var(--brand-primary)' }}>Tracker</span>
              </h1>

              <div className="space-y-6">
                {myServiceRequests.map((request) => (
                  <div
                    key={request.id}
                    style={{
                      padding: '32px',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-subtle)'
                    }}
                  >
                    <h3 className="heading-2 mb-6" style={{ color: 'var(--text-primary)' }}>{request.service}</h3>
                    
                    {/* Progress Steps */}
                    <div className="space-y-4">
                      {[
                        { step: 'Received', status: 'completed' },
                        { step: 'Under Review', status: request.status === 'In Progress' || request.status === 'Completed' ? 'completed' : 'pending' },
                        { step: 'Processing', status: request.status === 'Completed' ? 'completed' : 'current' },
                        { step: 'Completed', status: request.status === 'Completed' ? 'completed' : 'pending' }
                      ].map((progress, idx) => (
                        <div key={idx} className="flex items-center gap-4">
                          <div
                            style={{
                              width: '40px',
                              height: '40px',
                              borderRadius: '50%',
                              background: progress.status === 'completed' ? 'var(--brand-primary)' : progress.status === 'current' ? 'var(--brand-hover)' : 'var(--bg-primary)',
                              border: `2px solid ${progress.status === 'completed' ? 'var(--brand-primary)' : progress.status === 'current' ? 'var(--brand-primary)' : 'var(--border-subtle)'}`,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                          >
                            {progress.status === 'completed' && (
                              <span style={{ color: '#000', fontWeight: 'bold' }}>✓</span>
                            )}
                          </div>
                          <div>
                            <p className="body-medium" style={{ color: progress.status === 'completed' ? 'var(--brand-primary)' : 'var(--text-secondary)' }}>
                              {progress.step}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
