import React from 'react';

export default function OrnamentalDivider({ light = false }) {
  const lineGrad = light ? 'rgba(247, 224, 143, 0.5)' : '#B8D4F0';
  const stroke = light ? '#F7E08F' : '#8B2849';
  const petalLeft = light ? 'rgba(184, 212, 240, 0.65)' : '#B8D4F0';
  const petalRight = light ? 'rgba(189, 43, 111, 0.65)' : '#BD2B6F';
  const dot = '#F7E08F';

  return (
    <div className={`ornament-divider ${light ? 'light' : ''}`} aria-hidden="true">
      <span
        className="ornament-line"
        style={{ background: `linear-gradient(90deg, transparent, ${lineGrad}, ${stroke})` }}
      />
      <svg width="46" height="22" viewBox="0 0 46 22" fill="none">
        <path
          d="M23 11 C 16 4, 8 4, 4 11 C 8 18, 16 18, 23 11 Z"
          fill={petalLeft}
          fillOpacity="0.6"
          stroke={stroke}
          strokeWidth="0.9"
        />
        <path
          d="M23 11 C 30 4, 38 4, 42 11 C 38 18, 30 18, 23 11 Z"
          fill={petalRight}
          fillOpacity="0.6"
          stroke={stroke}
          strokeWidth="0.9"
        />
        <path
          d="M23 3 C 19 8, 19 14, 23 19 C 27 14, 27 8, 23 3 Z"
          fill={light ? '#AD9AE0' : '#AD9AE0'}
          fillOpacity="0.55"
          stroke={stroke}
          strokeWidth="0.9"
        />
        <circle cx="23" cy="11" r="2.6" fill={dot} />
      </svg>
      <span
        className="ornament-line"
        style={{ background: `linear-gradient(90deg, ${stroke}, ${lineGrad}, transparent)` }}
      />
    </div>
  );
}
