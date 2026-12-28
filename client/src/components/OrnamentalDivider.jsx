import React from 'react';

export default function OrnamentalDivider({ light = false }) {
  return (
    <div className={`ornament-divider ${light ? 'light' : ''}`} aria-hidden="true">
      <span className="ornament-line" />
      <span className="ornament-diamond" />
      <span className="ornament-line" />
    </div>
  );
}
