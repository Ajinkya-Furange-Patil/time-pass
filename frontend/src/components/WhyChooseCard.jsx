import React from 'react';
import * as Icons from 'lucide-react';

export const WhyChooseCard = ({ item }) => {
  const IconComponent = Icons[item.icon];

  return (
    <div
      className="fade-in"
      style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-subtle)',
        padding: '40px'
      }}
    >
      <div className="flex flex-col items-center text-center gap-4">
        {IconComponent && (
          <div
            style={{
              width: '80px',
              height: '80px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'var(--brand-hover)',
              border: '2px solid var(--brand-primary)'
            }}
          >
            <IconComponent size={40} style={{ color: 'var(--brand-primary)' }} />
          </div>
        )}
        <h3 className="heading-2" style={{ color: 'var(--text-primary)' }}>
          {item.title}
        </h3>
        <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
          {item.description}
        </p>
      </div>
    </div>
  );
};
