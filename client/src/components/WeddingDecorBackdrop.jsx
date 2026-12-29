import React from 'react';

const TASSEL_STRINGS = [
  { x: 68, len: 5, delay: '0s', dur: '4.2s', kind: 'marigold' },
  { x: 132, len: 6, delay: '-1.1s', dur: '4.8s', kind: 'triangle' },
  { x: 205, len: 4, delay: '-0.6s', dur: '3.9s', kind: 'marigold' },
  { x: 290, len: 6, delay: '-2.0s', dur: '5.1s', kind: 'triangle' },
  { x: 380, len: 5, delay: '-0.9s', dur: '4.4s', kind: 'marigold' },
  { x: 485, len: 4, delay: '-1.7s', dur: '4.6s', kind: 'triangle' },
  { x: 600, len: 5, delay: '-0.4s', dur: '4.1s', kind: 'marigold' },
  { x: 715, len: 4, delay: '-2.3s', dur: '4.9s', kind: 'triangle' },
  { x: 820, len: 5, delay: '-1.3s', dur: '4.3s', kind: 'marigold' },
  { x: 910, len: 6, delay: '-0.8s', dur: '5.0s', kind: 'triangle' },
  { x: 995, len: 4, delay: '-1.9s', dur: '4.0s', kind: 'marigold' },
  { x: 1068, len: 6, delay: '-0.3s', dur: '4.7s', kind: 'triangle' },
  { x: 1132, len: 5, delay: '-1.5s', dur: '4.2s', kind: 'marigold' },
];

function JharokhaArch({ side = 'left' }) {
  const isRight = side === 'right';
  return (
    <svg
      viewBox="0 0 240 360"
      fill="none"
      className={`wedding-jharokha wedding-jharokha--${side}`}
      aria-hidden="true"
      style={{
        position: 'absolute',
        bottom: 18,
        [isRight ? 'right' : 'left']: 'clamp(8px, 2.2vw, 36px)',
        width: 'clamp(145px, 16vw, 225px)',
        height: 'auto',
        pointerEvents: 'none',
        zIndex: 1,
        opacity: 0.72,
      }}
    >
      {/* Outer scalloped palace arch */}
      <path
        d="M36 330 V156 C36 122 54 102 68 92 C64 76 76 62 92 60 C96 42 110 34 120 24 C130 34 144 42 148 60 C164 62 176 76 172 92 C186 102 204 122 204 156 V330"
        stroke="#8B2849"
        strokeWidth="2"
        fill="rgba(247, 224, 143, 0.14)"
      />
      {/* Inner cusped arch */}
      <path
        d="M54 320 V162 C54 134 70 116 84 108 C84 94 94 84 106 82 C110 70 116 64 120 58 C124 64 130 70 134 82 C146 84 156 94 156 108 C170 116 186 134 186 162 V320"
        stroke="#BD2B6F"
        strokeWidth="1.4"
        fill="none"
      />
      {/* Lotus finial crown */}
      <path
        d="M120 8 C113 18 113 26 120 32 C127 26 127 18 120 8 Z"
        fill="#8B2849"
      />
      <path
        d="M120 28 C108 24 102 15 106 11 C112 13 117 20 120 28 Z"
        fill="#BD2B6F"
      />
      <path
        d="M120 28 C132 24 138 15 134 11 C128 13 123 20 120 28 Z"
        fill="#BD2B6F"
      />
      {/* Botanical side leaves */}
      <path d="M98 30 Q84 28 76 18" stroke="#B0B95A" strokeWidth="1.6" />
      <path d="M142 30 Q156 28 164 18" stroke="#B0B95A" strokeWidth="1.6" />
      <circle cx="74" cy="17" r="3" fill="#B0B95A" />
      <circle cx="166" cy="17" r="3" fill="#B0B95A" />

      {/* Swinging Temple Bells */}
      <g className="wedding-bell wedding-bell--1" style={{ transformOrigin: '86px 108px' }}>
        <line x1="86" y1="108" x2="86" y2="152" stroke="#8B2849" strokeWidth="1.3" />
        <path d="M77 152 Q86 144 95 152 L98 164 H74 Z" fill="#F7E08F" stroke="#8B2849" strokeWidth="1.2" />
        <circle cx="86" cy="167" r="2.6" fill="#BD2B6F" />
      </g>
      <g className="wedding-bell wedding-bell--2" style={{ transformOrigin: '120px 62px' }}>
        <line x1="120" y1="62" x2="120" y2="128" stroke="#8B2849" strokeWidth="1.5" />
        <path d="M108 128 Q120 118 132 128 L136 144 H104 Z" fill="#F7E08F" stroke="#8B2849" strokeWidth="1.3" />
        <circle cx="120" cy="148" r="3.2" fill="#8B2849" />
      </g>
      <g className="wedding-bell wedding-bell--3" style={{ transformOrigin: '154px 108px' }}>
        <line x1="154" y1="108" x2="154" y2="152" stroke="#8B2849" strokeWidth="1.3" />
        <path d="M145 152 Q154 144 163 152 L166 164 H142 Z" fill="#F7E08F" stroke="#8B2849" strokeWidth="1.2" />
        <circle cx="154" cy="167" r="2.6" fill="#BD2B6F" />
      </g>

      {/* Pillar bases & floral plinth */}
      <rect x="26" y="324" width="38" height="10" rx="3" fill="#8B2849" opacity="0.7" />
      <rect x="176" y="324" width="38" height="10" rx="3" fill="#8B2849" opacity="0.7" />
      <line x1="20" y1="336" x2="220" y2="336" stroke="#8B2849" strokeWidth="1.8" />
    </svg>
  );
}

export default function WeddingDecorBackdrop({ showArches = true }) {
  return (
    <div
      className="wedding-decor-backdrop"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    >
      {/* Subtle rotating Mandala watermark */}
      <svg
        viewBox="0 0 300 300"
        className="wedding-mandala-spin"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 'min(540px, 78vw)',
          height: 'auto',
          opacity: 0.08,
          pointerEvents: 'none',
        }}
      >
        <g stroke="#8B2849" strokeWidth="1.1" fill="none" transform="translate(150,150)">
          <circle r="36" />
          <circle r="68" strokeDasharray="4 4" />
          <circle r="102" />
          <circle r="134" strokeDasharray="6 5" />
          {Array.from({ length: 16 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 22.5})`}>
              <path d="M0 -36 Q14 -68 0 -102 Q-14 -68 0 -36 Z" />
              <path d="M0 -102 Q10 -120 0 -136 Q-10 -120 0 -102 Z" fill="#BD2B6F" opacity="0.4" />
            </g>
          ))}
        </g>
      </svg>

      {/* Top Draped Petal Canopy & Swaying Garlands */}
      <svg
        viewBox="0 0 1200 230"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: 'clamp(115px, 16vw, 195px)',
          pointerEvents: 'none',
        }}
      >
        <defs>
          <linearGradient id="canopyBurgundy" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8B2849" stopOpacity="0.82" />
            <stop offset="50%" stopColor="#BD2B6F" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#F7E08F" stopOpacity="0.58" />
          </linearGradient>
          <linearGradient id="canopyButtercup" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F7E08F" stopOpacity="0.72" />
            <stop offset="50%" stopColor="#F7DCE6" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#BD2B6F" stopOpacity="0.65" />
          </linearGradient>
        </defs>

        {/* Draped fabric swags */}
        <path d="M0 0 Q190 95 410 18 Q600 98 790 18 Q1010 95 1200 0 Z" fill="url(#canopyBurgundy)" />
        <path d="M0 0 Q150 68 330 10 Q600 78 870 10 Q1050 68 1200 0 Z" fill="url(#canopyButtercup)" />
        <path
          d="M0 2 Q190 96 410 20 Q600 100 790 20 Q1010 96 1200 2"
          stroke="#8B2849"
          strokeWidth="2"
          fill="none"
          opacity="0.75"
        />

        {/* Swaying marigold & petal tassel strings */}
        {TASSEL_STRINGS.map((s, idx) => (
          <g
            key={idx}
            className="wedding-garland-sway"
            style={{
              transformOrigin: `${s.x}px 36px`,
              animationDuration: s.dur,
              animationDelay: s.delay,
            }}
          >
            <line x1={s.x} y1="36" x2={s.x} y2={48 + s.len * 22} stroke="#8B2849" strokeWidth="1.2" opacity="0.65" />
            {Array.from({ length: s.len }).map((_, j) => {
              const cy = 54 + j * 22;
              if (s.kind === 'marigold') {
                const fill = j % 2 === 0 ? '#F7E08F' : '#8B2849';
                return <circle key={j} cx={s.x} cy={cy} r={j === s.len - 1 ? 6 : 5} fill={fill} />;
              }
              const fill = j % 3 === 0 ? '#8B2849' : j % 3 === 1 ? '#BD2B6F' : '#F7E08F';
              return (
                <polygon
                  key={j}
                  points={`${s.x},${cy - 7} ${s.x - 6},${cy + 5} ${s.x + 6},${cy + 5}`}
                  fill={fill}
                  opacity="0.88"
                />
              );
            })}
          </g>
        ))}
      </svg>

      {showArches && (
        <>
          <JharokhaArch side="left" />
          <JharokhaArch side="right" />
        </>
      )}
    </div>
  );
}
