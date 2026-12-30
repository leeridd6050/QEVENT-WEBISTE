import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import CircularCarousel from './CircularCarousel';
import PetalShower from './PetalShower';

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
  const navigate = useNavigate();

  const carouselItems = useMemo(
    () =>
      items.map((item, idx) => ({
        src: item.src,
        alt: item.label || `Celebration ${idx + 1}`,
        title: item.label || 'Celebration',
        subtitle: 'Q Events & Weddings',
        to: item.to || '/our-work',
      })),
    [items]
  );

  return (
    <section className="card-fan-section" style={{ position: 'relative', overflow: 'hidden' }}>
      <PetalShower count={26} delayMs={100} sizeMultiplier={1.12} zIndex={0} />

      <div className="container card-fan-grid" style={{ position: 'relative', zIndex: 1 }}>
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

        {/* Center-Right: 3D Circular Carousel with Petals Flowing Through the Ring */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '490px',
            overflow: 'hidden',
          }}
        >
          <PetalShower count={32} delayMs={80} sizeMultiplier={1.14} zIndex={1} />
          <div style={{ position: 'relative', zIndex: 2, width: '100%', height: '100%' }}>
            <CircularCarousel
              items={carouselItems}
              preset="cylinder"
              intro="rise"
              cardWidth={195}
              aspectRatio={0.86}
              gap={22}
              speed={14}
              fadeColor="#F7DCE6"
              depthFade={0.42}
              innerShade={0.68}
              cornerRadius={14}
              captions={true}
              pauseOnHover={true}
              onItemClick={(item) => navigate(item.to || '/our-work')}
            />
          </div>
          <PetalShower count={20} delayMs={200} sizeMultiplier={1.26} zIndex={3} />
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
