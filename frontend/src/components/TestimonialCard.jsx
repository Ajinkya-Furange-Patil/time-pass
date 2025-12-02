import React from 'react';
import { Star } from 'lucide-react';

export const TestimonialCard = ({ testimonial }) => {
  return (
    <div
      className="fade-in"
      style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-subtle)',
        padding: '40px'
      }}
    >
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} size={20} fill="var(--brand-primary)" style={{ color: 'var(--brand-primary)' }} />
        ))}
      </div>
      <p className="body-large mb-6" style={{ color: 'var(--text-secondary)' }}>
        "{testimonial.text}"
      </p>
      <div>
        <p className="heading-3" style={{ color: 'var(--text-primary)' }}>
          {testimonial.name}
        </p>
        <p className="body-small" style={{ color: 'var(--text-muted)' }}>
          {testimonial.company}
        </p>
      </div>
    </div>
  );
};
