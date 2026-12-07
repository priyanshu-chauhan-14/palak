import React, { useEffect, useRef, useState } from 'react';

const PALETTES = [
  ['#ff2e63', '#ff7eb3', '#fff0f5'], // Rose & Pink
  ['#ffd700', '#ffb703', '#fff8d6'], // Royal Gold
  ['#a855f7', '#ec4899', '#fdf4ff'], // Violet & Magenta
  ['#38bdf8', '#818cf8', '#f0f9ff'], // Electric Sky & Indigo
  ['#fb923c', '#f43f5e', '#fef08a'], // Sunset Amber & Crimson
  ['#34d399', '#fbbf24', '#ecfdf5'], // Emerald & Gold
];

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

// Pre-render soft glowing particle sprites once so the animation loop never calls shadowBlur
function createGlowSprite(color, size = 32) {
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  const half = size / 2;
  const grad = octx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.28, color);
  grad.addColorStop(0.65, `${color}66`);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  octx.fillStyle = grad;
  octx.fillRect(0, 0, size, size);
  return off;
}

function createFlashSprite(color, size = 128) {
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  const half = size / 2;
  const grad = octx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, 'rgba(255,255,255,0.95)');
  grad.addColorStop(0.35, `${color}88`);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  octx.fillStyle = grad;
  octx.fillRect(0, 0, size, size);
  return off;
}

export default function SkyshotsFireworks({ active, runKey, onComplete }) {
  const canvasRef = useRef(null);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    if (!active) {
      setFadingOut(false);
      return;
    }

    setFadingOut(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // Keep backing store at 1x logical pixels for locked 60fps across high-DPI screens
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Pre-build sprite cache once per run
    const spriteCache = new Map();
    const flashCache = new Map();
    const getSprite = (color) => {
      let s = spriteCache.get(color);
      if (!s) {
        s = createGlowSprite(color, 32);
        spriteCache.set(color, s);
      }
      return s;
    };
    const getFlash = (color) => {
      let f = flashCache.get(color);
      if (!f) {
        f = createFlashSprite(color, 128);
        flashCache.set(color, f);
      }
      return f;
    };

    PALETTES.forEach((pal) => {
      pal.forEach((c) => getSprite(c));
      getFlash(pal[0]);
    });
    const tailSprite = getSprite('#fde68a');

    const rockets = [];
    const particles = [];
    const flashes = [];
    const timers = [];

    const createBurst = (x, y, style, palette) => {
      flashes.push({
        x,
        y,
        size: style === 'willow' ? 170 : 135,
        alpha: 0.75,
        sprite: getFlash(palette[0]),
      });

      if (style === 'heart') {
        const count = 48;
        const scale = Math.min(width, height) * 0.011;
        for (let i = 0; i < count; i++) {
          const t = (i / count) * Math.PI * 2;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t)
          );
          const speedFactor = randomBetween(0.32, 0.37) * scale * 0.16;
          const color = i % 3 === 0 ? palette[2] : palette[0];
          particles.push({
            x,
            y,
            px: x,
            py: y,
            p2x: x,
            p2y: y,
            vx: hx * speedFactor,
            vy: hy * speedFactor,
            drag: 0.96,
            gravity: 0.035,
            alpha: 1,
            decay: randomBetween(0.013, 0.018),
            color,
            sprite: getSprite(color),
            size: randomBetween(9, 13),
            lineWidth: 2.2,
            twinkle: true,
          });
        }
        return;
      }

      if (style === 'doubleRing') {
        const outerCount = 44;
        const innerCount = 24;
        for (let i = 0; i < outerCount; i++) {
          const angle = (i / outerCount) * Math.PI * 2 + randomBetween(-0.03, 0.03);
          const speed = randomBetween(5.2, 6.4);
          particles.push({
            x,
            y,
            px: x,
            py: y,
            p2x: x,
            p2y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            drag: 0.965,
            gravity: 0.055,
            alpha: 1,
            decay: randomBetween(0.014, 0.02),
            color: palette[0],
            sprite: getSprite(palette[0]),
            size: randomBetween(9, 13),
            lineWidth: 2.2,
            twinkle: false,
          });
        }
        for (let i = 0; i < innerCount; i++) {
          const angle = (i / innerCount) * Math.PI * 2;
          const speed = randomBetween(2.5, 3.3);
          particles.push({
            x,
            y,
            px: x,
            py: y,
            p2x: x,
            p2y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            drag: 0.96,
            gravity: 0.045,
            alpha: 1,
            decay: randomBetween(0.016, 0.022),
            color: palette[2],
            sprite: getSprite(palette[2]),
            size: randomBetween(7, 10),
            lineWidth: 1.8,
            twinkle: true,
          });
        }
        return;
      }

      const isWillow = style === 'willow';
      const count = isWillow ? 54 : 50;
      for (let i = 0; i < count; i++) {
        const angle = randomBetween(0, Math.PI * 2);
        const speed = isWillow
          ? randomBetween(1.8, 6.2)
          : randomBetween(2.2, 7.2);
        const color =
          i % 5 === 0 ? palette[2] : i % 2 === 0 ? palette[0] : palette[1];
        particles.push({
          x,
          y,
          px: x,
          py: y,
          p2x: x,
          p2y: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          drag: isWillow ? 0.972 : 0.962,
          gravity: isWillow ? 0.075 : 0.055,
          alpha: 1,
          decay: isWillow ? randomBetween(0.01, 0.015) : randomBetween(0.014, 0.022),
          color,
          sprite: getSprite(color),
          size: isWillow ? randomBetween(8, 11) : randomBetween(9, 13),
          lineWidth: isWillow ? 1.8 : 2.1,
          twinkle: isWillow || i % 2 === 0,
        });
      }
    };

    const launchSkyshot = ({
      startXRatio,
      targetXRatio,
      targetYRatio,
      style = 'chrysanthemum',
      paletteIndex,
    }) => {
      const startX = width * startXRatio;
      const startY = height + 10;
      const targetX = width * targetXRatio;
      const targetY = height * targetYRatio;
      const palette =
        PALETTES[paletteIndex ?? Math.floor(Math.random() * PALETTES.length)];

      const gravity = 0.14;
      const dy = startY - targetY;
      const vy = -Math.sqrt(2 * gravity * dy);
      const flightFrames = Math.abs(vy / gravity);
      const vx = (targetX - startX) / flightFrames;

      rockets.push({
        x: startX,
        y: startY,
        vx,
        vy,
        gravity,
        targetY,
        style,
        palette,
        headSprite: getSprite(palette[0]),
        trail: [],
      });
    };

    const schedule = [
      { delay: 40, startXRatio: 0.28, targetXRatio: 0.24, targetYRatio: 0.28, style: 'chrysanthemum', paletteIndex: 0 },
      { delay: 110, startXRatio: 0.5, targetXRatio: 0.5, targetYRatio: 0.22, style: 'heart', paletteIndex: 0 },
      { delay: 180, startXRatio: 0.72, targetXRatio: 0.76, targetYRatio: 0.28, style: 'doubleRing', paletteIndex: 1 },

      { delay: 600, startXRatio: 0.38, targetXRatio: 0.35, targetYRatio: 0.34, style: 'willow', paletteIndex: 1 },
      { delay: 950, startXRatio: 0.64, targetXRatio: 0.68, targetYRatio: 0.2, style: 'chrysanthemum', paletteIndex: 2 },
      { delay: 1350, startXRatio: 0.22, targetXRatio: 0.18, targetYRatio: 0.24, style: 'doubleRing', paletteIndex: 3 },
      { delay: 1700, startXRatio: 0.55, targetXRatio: 0.52, targetYRatio: 0.3, style: 'chrysanthemum', paletteIndex: 4 },
      { delay: 2150, startXRatio: 0.78, targetXRatio: 0.82, targetYRatio: 0.25, style: 'willow', paletteIndex: 5 },
      { delay: 2550, startXRatio: 0.42, targetXRatio: 0.4, targetYRatio: 0.18, style: 'heart', paletteIndex: 2 },
      { delay: 3000, startXRatio: 0.6, targetXRatio: 0.63, targetYRatio: 0.32, style: 'doubleRing', paletteIndex: 0 },

      { delay: 3650, startXRatio: 0.25, targetXRatio: 0.22, targetYRatio: 0.24, style: 'doubleRing', paletteIndex: 3 },
      { delay: 3730, startXRatio: 0.5, targetXRatio: 0.5, targetYRatio: 0.2, style: 'heart', paletteIndex: 0 },
      { delay: 3810, startXRatio: 0.75, targetXRatio: 0.78, targetYRatio: 0.24, style: 'willow', paletteIndex: 1 },
    ];

    schedule.forEach((item) => {
      timers.push(setTimeout(() => launchSkyshot(item), item.delay));
    });

    timers.push(setTimeout(() => setFadingOut(true), 5400));

    let launchesDone = false;
    timers.push(
      setTimeout(() => {
        launchesDone = true;
      }, 4000)
    );

    let rafId = 0;
    let lastTime = performance.now();

    const render = (now) => {
      // Normalize physics step to 60Hz so speed stays identical across 60Hz/120Hz/144Hz monitors
      const dt = Math.min((now - lastTime) / 16.667, 2.2);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = 'round';

      // Draw flashes
      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        ctx.globalAlpha = Math.max(0, f.alpha);
        const half = f.size * 0.5;
        ctx.drawImage(f.sprite, f.x - half, f.y - half, f.size, f.size);
        f.alpha -= 0.048 * dt;
        f.size += 2.6 * dt;
        if (f.alpha <= 0) flashes.splice(i, 1);
      }

      // Update & draw ascending skyshot rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 10) r.trail.shift();

        r.x += r.vx * dt;
        r.y += r.vy * dt + 0.5 * r.gravity * dt * dt;
        r.vy += r.gravity * dt;

        if (Math.random() > 0.45) {
          particles.push({
            x: r.x + randomBetween(-1.5, 1.5),
            y: r.y + randomBetween(0, 3),
            px: r.x,
            py: r.y,
            p2x: r.x,
            p2y: r.y,
            vx: randomBetween(-0.4, 0.4),
            vy: randomBetween(0.5, 1.5),
            drag: 0.94,
            gravity: 0.04,
            alpha: 0.85,
            decay: 0.055,
            color: '#fde68a',
            sprite: tailSprite,
            size: 6,
            lineWidth: 1.2,
            twinkle: false,
          });
        }

        const tLen = r.trail.length;
        if (tLen > 1) {
          for (let t = 1; t < tLen; t++) {
            const prev = r.trail[t - 1];
            const curr = r.trail[t];
            const progress = t / tLen;
            ctx.globalAlpha = progress * 0.85;
            ctx.strokeStyle = '#fde047';
            ctx.lineWidth = progress * 2.8;
            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(curr.x, curr.y);
            ctx.stroke();
          }
        }

        ctx.globalAlpha = 1;
        ctx.drawImage(r.headSprite, r.x - 8, r.y - 8, 16, 16);

        if (r.vy >= -0.6 || r.y <= r.targetY) {
          createBurst(r.x, r.y, r.style, r.palette);
          rockets.splice(i, 1);
        }
      }

      // Update & draw explosion sparks
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.p2x = p.px;
        p.p2y = p.py;
        p.px = p.x;
        p.py = p.y;

        const dragFactor = Math.pow(p.drag, dt);
        p.vx *= dragFactor;
        p.vy *= dragFactor;
        p.vy += p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.alpha -= p.decay * dt;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const flicker = p.twinkle && Math.random() < 0.22 ? 0.4 : 1;
        const effectiveAlpha = p.alpha * flicker;

        ctx.globalAlpha = effectiveAlpha * 0.72;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.lineWidth;
        ctx.beginPath();
        ctx.moveTo(p.p2x, p.p2y);
        ctx.lineTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        ctx.globalAlpha = effectiveAlpha;
        const half = p.size * 0.5;
        ctx.drawImage(p.sprite, p.x - half, p.y - half, p.size, p.size);
      }

      ctx.globalAlpha = 1;

      if (
        launchesDone &&
        rockets.length === 0 &&
        particles.length === 0 &&
        flashes.length === 0
      ) {
        onComplete?.();
        return;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      timers.forEach(clearTimeout);
      window.removeEventListener('resize', resize);
    };
  }, [active, runKey, onComplete]);

  if (!active) return null;

  return (
    <div
      className={`fixed inset-0 z-[9998] pointer-events-none transition-opacity duration-700 will-change-opacity ${
        fadingOut ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ transform: 'translateZ(0)' }}
      aria-hidden="true"
    >
      {/* Subtle twilight veil so skyshot sparks and rocket trails shine vividly */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-rose-950/35 to-transparent" />
      <canvas ref={canvasRef} className="block w-full h-full relative" />
    </div>
  );
}
