import React from 'react';

export default function AnimatedSectionTitle({ subtitle, line1, line2 }) {
  return (
    <div className="section-header-animated">
      {subtitle && <span className="section-subtitle">{subtitle}</span>}
      <h2 className="section-main-title-animated">
        <span className="line-1">
          {line1}
        </span>
        <span className="line-2">
          {line2}
        </span>
      </h2>
    </div>
  );
}
