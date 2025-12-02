import React from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';

export const ServiceCard = ({ service }) => {
  const navigate = useNavigate();
  const IconComponent = Icons[service.icon];

  return (
    <div
      className="service-card fade-in"
      onClick={() => navigate(`/services/${service.slug}`)}
      style={{
        cursor: 'pointer',
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-subtle)',
        padding: '40px'
      }}
    >
      <div className="flex flex-col gap-4">
        {IconComponent && (
          <IconComponent size={48} style={{ color: 'var(--brand-primary)' }} />
        )}
        <h3 className="heading-2" style={{ color: 'var(--text-primary)' }}>
          {service.title}
        </h3>
        <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
          {service.shortDesc}
        </p>
        <button
          className="btn-secondary mt-4"
          style={{ width: 'fit-content', minHeight: '48px', padding: '12px 20px' }}
        >
          Learn More
        </button>
      </div>
    </div>
  );
};
