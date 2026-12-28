import React from 'react';

/**
 * Delicate botanical line-art corner flourish (pure SVG vector, no generated raster images).
 * Harmonizes Powder Sky Blue (#B8D4F0), Soft Lavender (#AD9AE0), Blush Petal (#EC9B9F),
 * Warm Apricot (#F4AB6A), and Dusty Berry (#9A4969).
 */
export default function FloralAccent({
  position = 'top-left',
  size = 190,
  opacity = 0.55,
  light = false,
  className = '',
}) {
  const strokeMain = light ? 'rgba(247, 224, 143, 0.58)' : '#8B2849';
  const petalSky = light ? 'rgba(184, 212, 240, 0.45)' : '#B8D4F0';
  const petalLilac = light ? 'rgba(176, 185, 90, 0.42)' : '#B0B95A';
  const petalBlush = light ? 'rgba(189, 43, 111, 0.4)' : '#E896B8';
  const centerGlow = '#F7E08F';

  const posStyle = {
    'top-left': { top: 0, left: 0, transform: 'rotate(0deg)' },
    'top-right': { top: 0, right: 0, transform: 'scaleX(-1)' },
    'bottom-left': { bottom: 0, left: 0, transform: 'scaleY(-1)' },
    'bottom-right': { bottom: 0, right: 0, transform: 'scale(-1, -1)' },
  }[position] || { top: 0, left: 0 };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        opacity,
        zIndex: 0,
        ...posStyle,
      }}
    >
      {/* Graceful stem curve */}
      <path
        d="M-8 12 C 36 24, 72 52, 108 106 C 124 130, 146 154, 178 168"
        stroke={strokeMain}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M18 -6 C 28 38, 42 78, 72 128"
        stroke={strokeMain}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.4"
      />

      {/* Leaves tinted in powder sky blue & soft lavender */}
      <path
        d="M34 30 C 18 46, 16 66, 32 76 C 46 60, 48 42, 34 30 Z"
        fill={petalSky}
        fillOpacity="0.48"
        stroke={strokeMain}
        strokeWidth="0.9"
      />
      <path
        d="M74 62 C 92 50, 114 54, 118 72 C 100 84, 80 78, 74 62 Z"
        fill={petalLilac}
        fillOpacity="0.42"
        stroke={strokeMain}
        strokeWidth="0.9"
      />
      <path
        d="M54 98 C 34 102, 26 122, 38 136 C 56 128, 64 112, 54 98 Z"
        fill={petalSky}
        fillOpacity="0.42"
        stroke={strokeMain}
        strokeWidth="0.9"
      />
      <path
        d="M126 126 C 142 114, 164 116, 170 132 C 154 146, 134 142, 126 126 Z"
        fill={petalBlush}
        fillOpacity="0.35"
        stroke={strokeMain}
        strokeWidth="0.85"
      />

      {/* Main blossom (blush + lavender + warm apricot center) */}
      <g transform="translate(56, 46)">
        <ellipse cx="0" cy="-14" rx="8" ry="13" fill={petalBlush} fillOpacity="0.55" stroke={strokeMain} strokeWidth="0.85" />
        <ellipse cx="13" cy="-4" rx="8" ry="13" transform="rotate(72 13 -4)" fill={petalSky} fillOpacity="0.5" stroke={strokeMain} strokeWidth="0.85" />
        <ellipse cx="8" cy="11" rx="8" ry="13" transform="rotate(144 8 11)" fill={petalLilac} fillOpacity="0.5" stroke={strokeMain} strokeWidth="0.85" />
        <ellipse cx="-8" cy="11" rx="8" ry="13" transform="rotate(216 -8 11)" fill={petalBlush} fillOpacity="0.5" stroke={strokeMain} strokeWidth="0.85" />
        <ellipse cx="-13" cy="-4" rx="8" ry="13" transform="rotate(288 -13 -4)" fill={petalLilac} fillOpacity="0.48" stroke={strokeMain} strokeWidth="0.85" />
        <circle cx="0" cy="0" r="4.5" fill={centerGlow} fillOpacity="0.9" />
      </g>

      {/* Secondary sky-blue & lavender bud */}
      <g transform="translate(108, 108) scale(0.72)">
        <ellipse cx="0" cy="-12" rx="7" ry="11" fill={petalSky} fillOpacity="0.6" stroke={strokeMain} strokeWidth="0.9" />
        <ellipse cx="11" cy="-3" rx="7" ry="11" transform="rotate(72 11 -3)" fill={petalBlush} fillOpacity="0.5" stroke={strokeMain} strokeWidth="0.9" />
        <ellipse cx="7" cy="10" rx="7" ry="11" transform="rotate(144 7 10)" fill={petalLilac} fillOpacity="0.55" stroke={strokeMain} strokeWidth="0.9" />
        <ellipse cx="-7" cy="10" rx="7" ry="11" transform="rotate(216 -7 10)" fill={petalSky} fillOpacity="0.55" stroke={strokeMain} strokeWidth="0.9" />
        <ellipse cx="-11" cy="-3" rx="7" ry="11" transform="rotate(288 -11 -3)" fill={petalBlush} fillOpacity="0.45" stroke={strokeMain} strokeWidth="0.9" />
        <circle cx="0" cy="0" r="4" fill={centerGlow} fillOpacity="0.85" />
      </g>

      {/* Tiny drifting petal buds */}
      <circle cx="146" cy="76" r="3" fill={petalSky} fillOpacity="0.7" />
      <circle cx="158" cy="88" r="2" fill={petalBlush} fillOpacity="0.7" />
      <circle cx="88" cy="156" r="2.5" fill={petalLilac} fillOpacity="0.65" />
    </svg>
  );
}
