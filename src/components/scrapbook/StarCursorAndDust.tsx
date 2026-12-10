import React, { useEffect, useRef } from 'react';

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  rotation: number;
  vr: number;
}

const DUST_COLORS = ['#FFE853', '#FFF8E8', '#F05FA8', '#A9D5F5', '#FF7A45', '#DCE5B5'];

/**
 * Lightweight fairy-dust sparkle trail following fine-pointer mouse movement.
 * Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 */
export const StarCursorAndDust: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !finePointer) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let particles: SparkleParticle[] = [];
    let rafId = 0;
    let lastSpawn = 0;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastSpawn < 18) return;
      lastSpawn = now;

      const count = 2;
      for (let i = 0; i < count; i++) {
        if (particles.length > 75) particles.shift();
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 0.9,
          vy: Math.random() * 0.8 + 0.25,
          size: Math.random() * 4.5 + 3,
          alpha: 0.95,
          decay: Math.random() * 0.022 + 0.018,
          color: DUST_COLORS[Math.floor(Math.random() * DUST_COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.08,
        });
      }
    };

    const drawFourPointStar = (
      context: CanvasRenderingContext2D,
      x: number,
      y: number,
      r: number,
      rot: number
    ) => {
      context.save();
      context.translate(x, y);
      context.rotate(rot);
      context.beginPath();
      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        const outerX = Math.cos(angle) * r;
        const outerY = Math.sin(angle) * r;
        const innerAngle = angle + Math.PI / 4;
        const innerX = Math.cos(innerAngle) * (r * 0.32);
        const innerY = Math.sin(innerAngle) * (r * 0.32);
        if (i === 0) context.moveTo(outerX, outerY);
        else context.lineTo(outerX, outerY);
        context.lineTo(innerX, innerY);
      }
      context.closePath();
      context.fill();
      context.restore();
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      particles = particles.filter((p) => p.alpha > 0.02);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vr;
        p.alpha -= p.decay;

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        drawFourPointStar(ctx, p.x, p.y, p.size, p.rotation);
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
};
