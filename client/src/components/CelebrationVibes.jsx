import { useEffect, useRef } from 'react';

const PALETTE = ['#BD2B6F', '#F7E08F', '#B8D4F0', '#B0B95A', '#8B2849'];

function rand(min, max) {
  return min + Math.random() * (max - min);
}

const WEDDING_PETAL_COLORS = ['#8B2849', '#8B2849', '#9E2D53', '#BD2B6F', '#8B2849'];

function createWeddingItem(w, h, fromEdge = false) {
  const kind = Math.random() < 0.72 ? 'petal' : Math.random() < 0.75 ? 'diya' : 'rings';
  const color =
    kind === 'petal'
      ? WEDDING_PETAL_COLORS[Math.floor(Math.random() * WEDDING_PETAL_COLORS.length)]
      : '#F7E08F';
  return {
    kind,
    color,
    x: rand(0, w),
    y: fromEdge ? (kind === 'diya' ? h + rand(10, 80) : rand(-60, -10)) : rand(0, h),
    size: kind === 'rings' ? rand(13, 19) : kind === 'diya' ? rand(4, 9) : rand(9, 16),
    vx: rand(-0.35, 0.45),
    vy: kind === 'diya' ? rand(-0.65, -0.28) : rand(0.45, 1.05),
    angle: rand(0, Math.PI * 2),
    spin: rand(-0.025, 0.025),
    phase: rand(0, Math.PI * 2),
    alpha: kind === 'petal' ? rand(0.68, 0.94) : rand(0.55, 0.9),
  };
}

function createEventItem(w, h, fromEdge = false) {
  const r = Math.random();
  const kind = r < 0.45 ? 'bubble' : r < 0.78 ? 'star' : 'note';
  const color =
    kind === 'bubble'
      ? Math.random() < 0.6
        ? '#F7E08F'
        : '#B8D4F0'
      : PALETTE[Math.floor(Math.random() * PALETTE.length)];
  return {
    kind,
    color,
    x: rand(0, w),
    y: fromEdge ? h + rand(10, 80) : rand(0, h),
    size: kind === 'bubble' ? rand(5, 14) : kind === 'star' ? rand(6, 13) : rand(12, 18),
    vx: rand(-0.3, 0.3),
    vy: rand(-0.95, -0.35),
    angle: rand(-0.3, 0.3),
    spin: rand(-0.015, 0.015),
    phase: rand(0, Math.PI * 2),
    alpha: rand(0.5, 0.88),
  };
}

function createBirthdayItem(w, h, fromEdge = false) {
  const r = Math.random();
  const kind = r < 0.36 ? 'balloon' : r < 0.76 ? 'confetti' : 'sparkle';
  const balloonColors = ['#B8D4F0', '#F7E08F', '#BD2B6F', '#B0B95A'];
  const color =
    kind === 'balloon'
      ? balloonColors[Math.floor(Math.random() * balloonColors.length)]
      : PALETTE[Math.floor(Math.random() * PALETTE.length)];
  return {
    kind,
    color,
    x: rand(0, w),
    y: fromEdge ? (kind === 'balloon' ? h + rand(20, 100) : rand(-50, -10)) : rand(0, h),
    size: kind === 'balloon' ? rand(14, 24) : kind === 'confetti' ? rand(7, 13) : rand(6, 12),
    vx: rand(-0.4, 0.4),
    vy: kind === 'balloon' ? rand(-1.05, -0.45) : rand(0.5, 1.15),
    angle: rand(0, Math.PI * 2),
    spin: kind === 'balloon' ? rand(-0.008, 0.008) : rand(-0.05, 0.05),
    phase: rand(0, Math.PI * 2),
    alpha: rand(0.62, 0.92),
  };
}

function drawItem(ctx, p, t) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.globalAlpha = p.alpha;

  if (p.kind === 'petal') {
    ctx.rotate(p.angle);
    const s = p.size;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.9, -s * 0.6, s * 0.8, s * 0.55, 0, s * 0.9);
    ctx.bezierCurveTo(-s * 0.8, s * 0.55, -s * 0.9, -s * 0.6, 0, -s);
    ctx.fill();
  } else if (p.kind === 'diya') {
    const pulse = 0.78 + 0.22 * Math.sin(t * 0.005 + p.phase);
    const r = p.size * pulse;
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2.4);
    grad.addColorStop(0, '#FFF8D6');
    grad.addColorStop(0.45, '#F7E08F');
    grad.addColorStop(1, 'rgba(247, 224, 143, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, r * 2.4, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.kind === 'rings') {
    ctx.rotate(p.angle * 0.35);
    const r = p.size * 0.52;
    ctx.strokeStyle = '#8B2849';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-r * 0.48, 0, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#BD2B6F';
    ctx.beginPath();
    ctx.arc(r * 0.48, 0, r, 0, Math.PI * 2);
    ctx.stroke();
    // tiny diamond glint
    ctx.fillStyle = '#F7E08F';
    ctx.beginPath();
    ctx.arc(r * 0.48, -r, 2.4, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.kind === 'bubble') {
    ctx.strokeStyle = p.color;
    ctx.lineWidth = 1.6;
    ctx.fillStyle = 'rgba(247, 224, 143, 0.22)';
    ctx.beginPath();
    ctx.arc(0, 0, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.beginPath();
    ctx.arc(-p.size * 0.32, -p.size * 0.32, p.size * 0.22, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.kind === 'star' || p.kind === 'sparkle') {
    ctx.rotate(p.angle);
    const s = p.size * (0.8 + 0.25 * Math.sin(t * 0.004 + p.phase));
    ctx.fillStyle = p.color;
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.lineTo(Math.cos(a) * s, Math.sin(a) * s);
      ctx.lineTo(Math.cos(a + Math.PI / 4) * s * 0.28, Math.sin(a + Math.PI / 4) * s * 0.28);
    }
    ctx.closePath();
    ctx.fill();
  } else if (p.kind === 'note') {
    ctx.rotate(Math.sin(t * 0.002 + p.phase) * 0.18);
    const s = p.size;
    ctx.fillStyle = '#8B2849';
    ctx.strokeStyle = '#8B2849';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(-s * 0.22, s * 0.32, s * 0.24, s * 0.17, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, s * 0.28);
    ctx.lineTo(0, -s * 0.48);
    ctx.quadraticCurveTo(s * 0.45, -s * 0.38, s * 0.38, -s * 0.1);
    ctx.stroke();
  } else if (p.kind === 'balloon') {
    ctx.rotate(Math.sin(t * 0.002 + p.phase) * 0.12);
    const rx = p.size * 0.72;
    const ry = p.size * 0.92;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    // Balloon highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.38)';
    ctx.beginPath();
    ctx.ellipse(-rx * 0.32, -ry * 0.32, rx * 0.18, ry * 0.28, -0.4, 0, Math.PI * 2);
    ctx.fill();
    // Knot & curling string
    ctx.strokeStyle = 'rgba(139, 40, 73, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, ry);
    ctx.quadraticCurveTo(rx * 0.35, ry + 12, -rx * 0.2, ry + 24);
    ctx.quadraticCurveTo(-rx * 0.45, ry + 34, rx * 0.1, ry + 44);
    ctx.stroke();
  } else if (p.kind === 'confetti') {
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;
    const w = p.size * 0.95;
    const h = p.size * 0.42;
    ctx.beginPath();
    ctx.roundRect(-w / 2, -h / 2, w, h, 2);
    ctx.fill();
  }

  ctx.restore();
}

export default function CelebrationVibes({ variant = 'weddings', count = 38, zIndex = 1 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const factory =
      variant === 'envents'
        ? createEventItem
        : variant === 'birthday'
        ? createBirthdayItem
        : createWeddingItem;

    let width = 0;
    let height = 0;
    let items = [];
    let raf = 0;
    let visible = true;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (items.length === 0) {
        items = Array.from({ length: count }, () => factory(width, height, false));
      }
    };

    syncSize();
    const observer = new ResizeObserver(syncSize);
    observer.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    intersection.observe(canvas);

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden || !width || !height) return;

      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < items.length; i++) {
        const p = items[i];
        if (!reducedMotion) {
          p.x += p.vx + Math.sin(now * 0.0014 + p.phase) * 0.35;
          p.y += p.vy;
          p.angle += p.spin;
        }
        drawItem(ctx, p, now);

        const outBottom = p.vy > 0 && p.y > height + 50;
        const outTop = p.vy < 0 && p.y < -70;
        if (outBottom || outTop || p.x < -70 || p.x > width + 70) {
          items[i] = factory(width, height, true);
        }
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      intersection.disconnect();
    };
  }, [variant, count]);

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
        zIndex,
      }}
    />
  );
}
