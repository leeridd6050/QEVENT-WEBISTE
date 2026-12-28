import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * Hero bottom curved photo arc that sweeps & scales smoothly on scroll
 * (inspired by the screen-recording reference while keeping ParticleRays, PetalShower & TextPressure intact).
 */
export function HeroScrollRibbon({ photos = [], scrollProgress = 0 }) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (motion?.matches) return;
    let raf = 0;
    const start = performance.now();
    const loop = (now) => {
      setTick((now - start) / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (!photos.length) return null;

  const base = photos.slice(0, 9);
  const loopWidth = base.length * 124; // card width (112) + gap (12)
  const autoOffset = (tick * 28) % loopWidth;
  const display = [...base, ...base];
  const centerIdx = (display.length - 1) / 2;

  const t = Math.min(1, Math.max(0, scrollProgress));
  const scale = 1 + t * 1.1;
  const shiftX = -t * 150 - autoOffset;
  const shiftY = t * 40;
  const opacity = t > 0.85 ? Math.max(0, 1 - (t - 0.85) / 0.15) : 1;

  return (
    <div
      className="hero-scroll-ribbon"
      style={{
        transform: `translate3d(${shiftX}px, ${shiftY}px, 0) scale(${scale})`,
        opacity,
      }}
      aria-hidden="true"
    >
      {display.map((photo, idx) => {
        const offset = idx - centerIdx;
        const arcY = Math.min(46, Math.pow(Math.abs(offset), 1.35) * 4.5);
        const rot = Math.max(-18, Math.min(18, offset * 2.8));
        return (
          <div
            key={`${photo.id || 'p'}-${idx}`}
            className="hero-ribbon-card"
            style={{
              transform: `translateY(${arcY}px) rotate(${rot}deg)`,
              zIndex: display.length - Math.abs(Math.round(offset)),
            }}
          >
            <img src={photo.src} alt="" loading="eager" />
          </div>
        );
      })}
    </div>
  );
}

/**
 * Section 2: 3D Perspective Stacked Card Fan with interactive & scroll-linked card pull-out.
 */
export function CardFanSection({ items = [] }) {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(2);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    if (!items.length) return;
    let raf = 0;

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const progress = Math.min(1, Math.max(0, (vh * 0.75 - rect.top) / (rect.height * 0.75)));
        const idx = Math.min(items.length - 1, Math.floor(progress * items.length));
        setActiveIndex(idx);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items.length]);

  const currentIdx = hoveredIndex !== null ? hoveredIndex : activeIndex;
  const activeItem = items[currentIdx] || items[0];

  const leftDeck = items.slice(0, Math.ceil(items.length / 2));
  const rightDeck = items.slice(Math.ceil(items.length / 2));

  return (
    <section ref={sectionRef} className="card-fan-section">
      <div className="container card-fan-grid">
        {/* Left Editorial Copy */}
        <div className="card-fan-copy">
          <h2 className="card-fan-heading">
            Designing immersive weddings and celebrations across India and around the world{' '}
            <span className="italic-accent">since 2006.</span>
          </h2>
          <p className="card-fan-sub">
            Thoughtfully curated with artistry, emotion, and exceptional hospitality.
          </p>
          <div style={{ marginTop: '1.75rem' }}>
            <Link to="/our-work" className="btn btn-primary btn-sm">
              Explore Our Work <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Center-Right: Dual 3D Angled Decks + Pulled-Out Spotlight Card */}
        <div className="card-fan-stage">
          <div className="card-fan-deck left-deck">
            {leftDeck.map((item, i) => {
              const isSelected = currentIdx === i;
              return (
                <button
                  key={item.id || i}
                  type="button"
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => setActiveIndex(i)}
                  className={`fan-card ${isSelected ? 'is-active' : ''}`}
                  style={{
                    zIndex: isSelected ? 30 : 10 + i,
                    transform: isSelected
                      ? 'translate3d(42px, -18px, 60px) rotateY(-8deg) scale(1.08)'
                      : `translate3d(${i * 14}px, ${-i * 6}px, ${i * 12}px) rotateY(-42deg)`,
                  }}
                  aria-label={`Preview ${item.label}`}
                >
                  <img src={item.src} alt={item.label} />
                </button>
              );
            })}
          </div>

          {/* Pulled-Out Center Spotlight Card */}
          {activeItem && (
            <Link to={activeItem.to || '/our-work'} className="fan-spotlight-card">
              <img src={activeItem.src} alt={activeItem.label} />
              <span className="fan-spotlight-tag">{activeItem.label}</span>
            </Link>
          )}

          <div className="card-fan-deck right-deck">
            {rightDeck.map((item, i) => {
              const globalIdx = leftDeck.length + i;
              const isSelected = currentIdx === globalIdx;
              return (
                <button
                  key={item.id || globalIdx}
                  type="button"
                  onMouseEnter={() => setHoveredIndex(globalIdx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => setActiveIndex(globalIdx)}
                  className={`fan-card ${isSelected ? 'is-active' : ''}`}
                  style={{
                    zIndex: isSelected ? 30 : 10 + (rightDeck.length - i),
                    transform: isSelected
                      ? 'translate3d(-42px, -18px, 60px) rotateY(8deg) scale(1.08)'
                      : `translate3d(${-i * 14}px, ${i * 6}px, ${-i * 12}px) rotateY(42deg)`,
                  }}
                  aria-label={`Preview ${item.label}`}
                >
                  <img src={item.src} alt={item.label} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Edge Minimal Category Index */}
        <div className="card-fan-index" aria-label="Celebration categories">
          {[
            { label: 'Weddings', to: '/our-work?section=weddings' },
            { label: 'Events', to: '/our-work?section=envents' },
            { label: 'Birthdays', to: '/our-work?section=birthday' },
          ].map((cat) => (
            <Link key={cat.label} to={cat.to} className="fan-index-link">
              {cat.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
