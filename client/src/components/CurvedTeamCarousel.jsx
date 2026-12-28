import { useEffect, useRef, useState } from 'react';

/**
 * 3D Concave Curved Panoramic Gallery Carousel (inspired by the reference video).
 * Continuously glides horizontally along a concave cylindrical arc, pauses on hover,
 * supports pointer drag, and selects a team member on click.
 */
export default function CurvedTeamCarousel({
  items = [],
  selectedId,
  onSelect,
  speed = 0.24,
}) {
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const progressRef = useRef(0);
  const hoveredRef = useRef(false);
  const draggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const lastXRef = useRef(0);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || items.length === 0) return;

    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let raf = 0;
    let last = performance.now();

    const modulo = (v, n) => ((v % n) + n) % n;

    const render = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!motion?.matches && !hoveredRef.current && !draggingRef.current) {
        progressRef.current += speed * dt;
      }

      const bounds = stage.getBoundingClientRect();
      const width = Math.max(bounds.width, 320);
      const count = items.length;
      const half = count / 2;

      // Responsive card step & concave curve parameters
      const cardW = Math.min(265, Math.max(175, width * 0.195));
      const gap = Math.max(22, cardW * 0.11);
      const step = cardW + gap;
      const curveRadius = Math.max(680, width * 0.72);

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        let offset = idx - progressRef.current;
        offset = modulo(offset + half, count) - half;

        const x = offset * step;
        // Concave cylinder: center recedes slightly, edges curve forward toward viewer & tilt inward
        const theta = Math.max(-1.05, Math.min(1.05, x / curveRadius));
        const z = (1 - Math.cos(theta)) * 220 - 60;
        const rotY = (-theta * 180) / Math.PI * 0.78;
        const scale = 0.92 + (1 - Math.cos(theta)) * 0.24;
        const fade = Math.max(0, 1 - Math.max(0, (Math.abs(x) - width * 0.44) / (cardW * 1.15)));

        el.style.width = `${cardW}px`;
        el.style.height = `${cardW}px`;
        el.style.transform = `translate3d(-50%, -50%, 0) translate3d(${x}px, 0, ${z}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = fade.toFixed(3);
        el.style.zIndex = String(Math.round((z + 300) * 10));
        el.style.pointerEvents = fade > 0.2 ? 'auto' : 'none';
      });

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [items, speed]);

  return (
    <div
      ref={stageRef}
      className="curved-carousel-stage"
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
        setHoveredIdx(null);
      }}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        draggingRef.current = true;
        dragMovedRef.current = false;
        lastXRef.current = e.clientX;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current) return;
        const dx = e.clientX - lastXRef.current;
        lastXRef.current = e.clientX;
        if (Math.abs(dx) > 2) dragMovedRef.current = true;
        progressRef.current -= dx / 240;
      }}
      onPointerUp={(e) => {
        if (!draggingRef.current) return;
        draggingRef.current = false;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      }}
      onPointerCancel={() => {
        draggingRef.current = false;
      }}
    >
      <div className="curved-carousel-track" role="list" aria-label="Q Events Team Curved Gallery">
        {items.map((person, idx) => {
          const isSelected = person.id === selectedId;
          const isHover = hoveredIdx === idx;
          return (
            <button
              key={person.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              type="button"
              role="listitem"
              aria-label={`${person.name} — ${person.role}`}
              className={`curved-carousel-card ${isSelected ? 'is-selected' : ''} ${isHover ? 'is-hovered' : ''}`}
              onMouseEnter={() => setHoveredIdx(idx)}
              onClick={() => {
                if (!dragMovedRef.current && onSelect) {
                  onSelect(person);
                }
              }}
            >
              <img
                src={person.image}
                alt={person.name}
                draggable={false}
                style={{
                  objectPosition: person.objectPosition || 'center top',
                }}
              />
              <div className="curved-card-caption">
                <span className="curved-card-name">{person.name}</span>
                <span className="curved-card-role">{person.role}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
