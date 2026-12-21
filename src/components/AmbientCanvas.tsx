import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  alpha: number;
  rotation: number;
  rotSpeed: number;
  kind: 'shamseh' | 'seed' | 'snow' | 'ember';
  depth: number;
  phase: number;
}

function drawEightPointStar(
  ctx: CanvasRenderingContext2D,
  radius: number,
  strokeStyle: string,
  lineWidth: number
): void {
  const half = radius * 0.68;
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;

  ctx.strokeRect(-half, -half, half * 2, half * 2);
  ctx.save();
  ctx.rotate(Math.PI / 4);
  ctx.strokeRect(-half, -half, half * 2, half * 2);
  ctx.restore();

  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.24, 0, Math.PI * 2);
  ctx.stroke();
}

function drawPomegranateSeed(
  ctx: CanvasRenderingContext2D,
  size: number,
  alpha: number
): void {
  // Translucent ruby teardrop aril
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.bezierCurveTo(size * 0.85, -size * 0.2, size * 0.82, size * 0.75, 0, size);
  ctx.bezierCurveTo(-size * 0.82, size * 0.75, -size * 0.85, -size * 0.2, 0, -size);
  ctx.closePath();

  ctx.fillStyle = `rgba(225, 29, 72, ${alpha})`;
  ctx.fill();
  ctx.strokeStyle = `rgba(245, 208, 138, ${alpha * 0.48})`;
  ctx.lineWidth = 0.65;
  ctx.stroke();

  // Delicate inner specular highlight
  ctx.beginPath();
  ctx.ellipse(-size * 0.22, -size * 0.12, size * 0.14, size * 0.34, -0.35, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(255, 240, 242, ${alpha * 0.55})`;
  ctx.fill();
}

function drawSnowCrystal(
  ctx: CanvasRenderingContext2D,
  size: number,
  alpha: number
): void {
  ctx.strokeStyle = `rgba(255, 248, 240, ${alpha})`;
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  for (let i = 0; i < 3; i += 1) {
    const a = (i * Math.PI) / 3;
    const dx = Math.cos(a) * size;
    const dy = Math.sin(a) * size;
    ctx.moveTo(-dx, -dy);
    ctx.lineTo(dx, dy);
  }
  ctx.stroke();
}

/**
 * Animated Persian ambient canvas featuring rotating faint golden Shamseh stars,
 * drifting faceted ruby pomegranate seeds, crisp winter snow crystals, and warm embers.
 */
export const AmbientCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let pointerX = 0;
    let pointerY = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const isMobile = width < 640;
    const particles: Particle[] = [];

    // 1. Faint rotating golden Shamseh geometric motifs
    const shamsehCount = isMobile ? 3 : 6;
    for (let i = 0; i < shamsehCount; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: isMobile ? 26 + Math.random() * 18 : 34 + Math.random() * 34,
        vx: (Math.random() - 0.5) * 0.08,
        vy: -(0.04 + Math.random() * 0.07),
        alpha: 0.08 + Math.random() * 0.08,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() > 0.5 ? 1 : -1) * (0.00018 + Math.random() * 0.00018),
        kind: 'shamseh',
        depth: 0.25 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // 2. Ruby pomegranate seeds (teardrop arils)
    const seedCount = isMobile ? 10 : 18;
    for (let i = 0; i < seedCount; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 3.6 + Math.random() * 3.8,
        vx: (Math.random() - 0.5) * 0.14,
        vy: 0.16 + Math.random() * 0.24,
        alpha: 0.26 + Math.random() * 0.32,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.007,
        kind: 'seed',
        depth: 0.55 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // 3. Delicate winter snowflakes
    const snowCount = isMobile ? 9 : 16;
    for (let i = 0; i < snowCount; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 2.8 + Math.random() * 3.4,
        vx: (Math.random() - 0.5) * 0.18,
        vy: 0.2 + Math.random() * 0.26,
        alpha: 0.14 + Math.random() * 0.22,
        rotation: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.004,
        kind: 'snow',
        depth: 0.4 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // 4. Warm golden embers rising slowly
    const emberCount = isMobile ? 10 : 18;
    for (let i = 0; i < emberCount; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 1.2 + Math.random() * 2,
        vx: (Math.random() - 0.5) * 0.1,
        vy: -(0.14 + Math.random() * 0.24),
        alpha: 0.24 + Math.random() * 0.4,
        rotation: 0,
        rotSpeed: 0,
        kind: 'ember',
        depth: 0.6 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const onPointerMove = (e: PointerEvent) => {
      targetPointerX = (e.clientX / width - 0.5) * 26;
      targetPointerY = (e.clientY / height - 0.5) * 18;
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      pointerX += (targetPointerX - pointerX) * 0.04;
      pointerY += (targetPointerY - pointerY) * 0.04;

      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx + Math.sin(time * 0.00048 + p.phase) * 0.09;
          p.y += p.vy;
          p.rotation += p.rotSpeed;

          const pad = p.size + 28;
          if (p.y < -pad) {
            p.y = height + pad;
            p.x = Math.random() * width;
          } else if (p.y > height + pad) {
            p.y = -pad;
            p.x = Math.random() * width;
          }
          if (p.x < -pad) {
            p.x = width + pad;
          } else if (p.x > width + pad) {
            p.x = -pad;
          }
        }

        const drawX = p.x + pointerX * p.depth;
        const drawY = p.y + pointerY * p.depth;
        const pulse = reducedMotion ? 1 : 0.82 + Math.sin(time * 0.0012 + p.phase) * 0.18;

        ctx.save();
        ctx.translate(drawX, drawY);
        if (p.rotation !== 0) {
          ctx.rotate(p.rotation);
        }

        if (p.kind === 'shamseh') {
          drawEightPointStar(ctx, p.size, `rgba(245, 208, 138, ${p.alpha * pulse})`, 0.9);
        } else if (p.kind === 'seed') {
          drawPomegranateSeed(ctx, p.size, p.alpha * pulse);
        } else if (p.kind === 'snow') {
          drawSnowCrystal(ctx, p.size, p.alpha * pulse);
        } else {
          ctx.fillStyle = `rgba(245, 208, 138, ${p.alpha * pulse})`;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      if (!reducedMotion) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    drawFrame(0);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="ambient-canvas"
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
};
