import { useEffect, useRef } from 'react';

const PALETTE = [
  { main: '#BD2B6F', tip: '#F3B4D1', alpha: 0.84 }, // Tulip Magenta
  { main: '#F7E08F', tip: '#FFF7DA', alpha: 0.88 }, // Buttercup Yellow
  { main: '#B8D4F0', tip: '#E6F1FC', alpha: 0.82 }, // Sky Blue
  { main: '#B0B95A', tip: '#E2E7B8', alpha: 0.72 }, // Olive Sage Leaf
  { main: '#EFEFEF', tip: '#FFFFFF', alpha: 0.84 }, // Pearl Alabaster
  { main: '#8B2849', tip: '#D17896', alpha: 0.65 }, // Deep Burgundy
];

function createPetal(width, height, startFromTop = false, sizeMult = 1) {
  const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
  const depth = 0.55 + Math.random() * 0.85;
  return {
    x: Math.random() * width,
    y: startFromTop ? -20 - Math.random() * height * 0.45 : Math.random() * height,
    size: (9 + Math.random() * 12) * depth * sizeMult,
    speedY: (0.65 + Math.random() * 1.05) * depth,
    speedX: 0.25 + (Math.random() - 0.3) * 0.55,
    swayAmp: 0.55 + Math.random() * 1.15,
    swayFreq: 0.01 + Math.random() * 0.015,
    phase: Math.random() * Math.PI * 2,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.036,
    tiltPhase: Math.random() * Math.PI * 2,
    tiltSpeed: 0.024 + Math.random() * 0.032,
    variant: Math.floor(Math.random() * 2),
    color,
    opacity: Math.min(0.96, (color.alpha + 0.14) * (0.7 + 0.3 * depth)),
  };
}

function drawPetal(ctx, p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.angle);
  const tilt = 0.42 + 0.58 * Math.abs(Math.cos(p.tiltPhase));
  ctx.scale(1, tilt);
  ctx.globalAlpha = p.opacity;

  const s = p.size;
  const grad = ctx.createRadialGradient(0, -s * 0.15, s * 0.08, 0, 0, s * 1.1);
  grad.addColorStop(0, p.color.tip);
  grad.addColorStop(1, p.color.main);
  ctx.fillStyle = grad;

  ctx.beginPath();
  if (p.variant === 0) {
    // Soft cupped rose petal
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.95, -s * 0.65, s * 0.85, s * 0.55, 0, s * 0.9);
    ctx.bezierCurveTo(-s * 0.85, s * 0.55, -s * 0.95, -s * 0.65, 0, -s);
  } else {
    // Graceful lily / sakura petal with gentle cleft
    ctx.moveTo(0, s * 0.95);
    ctx.bezierCurveTo(-s * 0.9, s * 0.35, -s * 0.85, -s * 0.65, -s * 0.18, -s * 0.92);
    ctx.quadraticCurveTo(0, -s * 0.68, s * 0.18, -s * 0.92);
    ctx.bezierCurveTo(s * 0.85, -s * 0.65, s * 0.9, s * 0.35, 0, s * 0.95);
  }
  ctx.closePath();
  ctx.fill();

  // Subtle delicate vein highlight
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)';
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.65);
  ctx.quadraticCurveTo(s * 0.08, 0, 0, -s * 0.55);
  ctx.stroke();

  ctx.restore();
}

export default function PetalShower({ count = 42, delayMs = 650, sizeMultiplier = 1 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;

    let width = 0;
    let height = 0;
    let petals = [];
    let raf = 0;
    let visible = true;
    const startTime = performance.now() + delayMs;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (petals.length === 0 && width > 0) {
        petals = Array.from({ length: count }, () => createPetal(width, height, true, sizeMultiplier));
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas.parentElement);

    const intersection = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
    });
    intersection.observe(canvas);

    resize();

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden || now < startTime || !width || !height) return;

      const fade = Math.min(1, (now - startTime) / 900);
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.globalAlpha = fade;

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.phase += p.swayFreq;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.phase) * p.swayAmp;
        p.angle += p.spin;
        p.tiltPhase += p.tiltSpeed;

        if (p.y > height + 28 || p.x < -40 || p.x > width + 40) {
          petals[i] = createPetal(width, height, true, sizeMultiplier);
          petals[i].y = -18 - Math.random() * 40;
        }
        drawPetal(ctx, p);
      }

      ctx.restore();
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      intersection.disconnect();
    };
  }, [count, delayMs, sizeMultiplier]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}
