import { useEffect, useRef, useState } from 'react';

const TILE_COLORS = ['#EFEFEF', '#B0B95A', '#F7E08F', '#B8D4F0', '#8B2849', '#BD2B6F'];

/**
 * Scroll-driven checkered mosaic transition band inspired by the reference video.
 */
export default function PixelDivider({ topBg = '#EFEFEF', bottomBg = '#2A3119' }) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.75)));
        setProgress(p);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const cols = 18;
  const rows = 3;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{
        position: 'relative',
        background: `linear-gradient(180deg, ${topBg} 0%, ${bottomBg} 100%)`,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          width: '100%',
        }}
      >
        {Array.from({ length: cols * rows }).map((_, idx) => {
          const r = Math.floor(idx / cols);
          const c = idx % cols;
          const threshold = ((c * 7 + r * 11) % 19) / 19;
          const active = progress > threshold * 0.85;
          const colorIdx = (c + r * 3) % TILE_COLORS.length;
          const bg =
            r === 0
              ? active
                ? TILE_COLORS[colorIdx]
                : topBg
              : r === 2
                ? active
                  ? bottomBg
                  : TILE_COLORS[(colorIdx + 2) % TILE_COLORS.length]
                : active
                  ? TILE_COLORS[(colorIdx + 1) % TILE_COLORS.length]
                  : bottomBg;

          return (
            <span
              key={idx}
              style={{
                display: 'block',
                aspectRatio: '1 / 1',
                background: bg,
                opacity: active ? 0.92 : 0.45,
                transition: 'background-color 0.35s ease, opacity 0.35s ease',
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
