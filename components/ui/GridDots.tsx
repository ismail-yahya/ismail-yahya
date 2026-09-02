'use client';
// 'use client' required because: uses requestAnimationFrame, canvas, and window APIs

import * as React from 'react';

const GRID_SIZE = 40;
const DOT_COUNT = 35;

type DotPhase = 'waiting' | 'fadein' | 'alive' | 'fadeout';

interface Dot {
  // Position & motion
  x: number;
  y: number;
  vx: number;
  vy: number;
  // Visuals
  size: number;
  maxOpacity: number;
  opacity: number;
  // Lifecycle
  phase: DotPhase;
  waitFrames: number; // frames to wait before appearing
  fadeInRate: number; // opacity increase per frame
  fadeOutRate: number; // opacity decrease per frame
  aliveFrames: number; // total frames to stay fully visible
  aliveTimer: number; // countdown while alive
}

function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function spawnDot(width: number, height: number, delay: number): Dot {
  // CSS uses background-position: center center, so grid lines are offset by
  // half the remainder — we must match that offset so dots sit ON the lines.
  const offsetX = (width % GRID_SIZE) / 2;
  const offsetY = (height % GRID_SIZE) / 2;

  const isHorizontal = Math.random() > 0.5;
  const speed = randomBetween(0.4, 1.8);
  const dir = Math.random() > 0.5 ? 1 : -1;

  let x: number;
  let y: number;
  let vx: number;
  let vy: number;

  if (isHorizontal) {
    // Pick a random horizontal grid line and snap y to it
    const rowCount = Math.ceil(height / GRID_SIZE);
    const row = offsetY + Math.floor(Math.random() * rowCount) * GRID_SIZE;
    x = Math.random() * width; // start anywhere along the line
    y = row; // locked to this grid line
    vx = speed * dir;
    vy = 0;
  } else {
    // Pick a random vertical grid line and snap x to it
    const colCount = Math.ceil(width / GRID_SIZE);
    const col = offsetX + Math.floor(Math.random() * colCount) * GRID_SIZE;
    x = col; // locked to this grid line
    y = Math.random() * height; // start anywhere along the line
    vx = 0;
    vy = speed * dir;
  }

  const maxOpacity = randomBetween(0.3, 0.75);
  const aliveFrames = Math.floor(randomBetween(120, 420)); // 2–7 seconds at 60fps

  return {
    x,
    y,
    vx,
    vy,
    size: randomBetween(1, 2.5),
    maxOpacity,
    opacity: 0,
    phase: delay > 0 ? 'waiting' : 'fadein',
    waitFrames: delay,
    fadeInRate: maxOpacity / randomBetween(30, 70),
    fadeOutRate: maxOpacity / randomBetween(25, 55),
    aliveFrames,
    aliveTimer: aliveFrames,
  };
}

function resetDot(dot: Dot, width: number, height: number): void {
  const fresh = spawnDot(width, height, Math.floor(randomBetween(30, 300)));
  Object.assign(dot, fresh);
}

export default function GridDots(): React.JSX.Element {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const dotsRef = React.useRef<Dot[]>([]);
  const rafRef = React.useRef<number>(0);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const resize = (): void => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Re-spawn all dots with staggered random delays
      dotsRef.current = Array.from({ length: DOT_COUNT }, (_, i) =>
        spawnDot(canvas.width, canvas.height, Math.floor(i * randomBetween(5, 25))),
      );
    };

    resize();
    window.addEventListener('resize', resize);

    const drawDot = (dot: Dot): void => {
      if (dot.opacity <= 0) return;

      const isDark = document.documentElement.classList.contains('dark');
      const accentRgb = isDark ? '88, 129, 87' : '58, 90, 64';

      ctx.save();
      ctx.globalAlpha = dot.opacity;

      // Soft outer glow halo
      const glowR = dot.size * 6;
      const grad = ctx.createRadialGradient(dot.x, dot.y, 0, dot.x, dot.y, glowR);
      grad.addColorStop(0, `rgba(${accentRgb}, 0.55)`);
      grad.addColorStop(0.45, `rgba(${accentRgb}, 0.12)`);
      grad.addColorStop(1, `rgba(${accentRgb}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, glowR, 0, Math.PI * 2);
      ctx.fill();

      // Bright core
      ctx.shadowColor = `rgba(${accentRgb}, 1)`;
      ctx.shadowBlur = 10;
      ctx.fillStyle = `rgba(${accentRgb}, 1)`;
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const tick = (): void => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (const dot of dotsRef.current) {
        // --- Lifecycle state machine ---
        switch (dot.phase) {
          case 'waiting':
            dot.waitFrames--;
            if (dot.waitFrames <= 0) dot.phase = 'fadein';
            break;

          case 'fadein':
            dot.opacity = Math.min(dot.opacity + dot.fadeInRate, dot.maxOpacity);
            // Move while fading in
            dot.x += dot.vx;
            dot.y += dot.vy;
            if (dot.opacity >= dot.maxOpacity) dot.phase = 'alive';
            break;

          case 'alive':
            dot.x += dot.vx;
            dot.y += dot.vy;
            dot.aliveTimer--;
            if (dot.aliveTimer <= 0) dot.phase = 'fadeout';
            break;

          case 'fadeout':
            dot.opacity = Math.max(dot.opacity - dot.fadeOutRate, 0);
            dot.x += dot.vx;
            dot.y += dot.vy;
            if (dot.opacity <= 0) {
              resetDot(dot, w, h);
              continue; // skip drawing this frame
            }
            break;
        }

        // Wrap around edges (only when moving)
        if (dot.vx !== 0) {
          if (dot.x > w + 10) dot.x = -10;
          else if (dot.x < -10) dot.x = w + 10;
        }
        if (dot.vy !== 0) {
          if (dot.y > h + 10) dot.y = -10;
          else if (dot.y < -10) dot.y = h + 10;
        }

        drawDot(dot);
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return (): void => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
