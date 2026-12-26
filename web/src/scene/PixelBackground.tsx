// Multi-layer 2D Pixel Art Canvas background for Cổ Chân Nhân — Aetherion Realm.
// 100% pure code-rendered pixel art (ordered Bayer dithering, parallax mountains &
// pine trees, moonlit Quang Âm Hà reflection, organic swaying cỏ lau & grass,
// Cổ Nguyệt Phương Nguyên + Ngũ Chỉ Quyền Tâm Kiếm, and interactive 7-part Xuân Thu Thiền).
import { useEffect, useRef } from 'react';
import { drawCicada } from './cicadaSprite';
import type { SettingsState } from '../settings/store';

type GraphicsQuality = SettingsState['graphicsQuality'];

interface PixelBackgroundProps {
  graphicsQuality: GraphicsQuality;
  reducedMotion: boolean;
  onCicadaTeleport?: () => void;
}

// 4x4 Bayer ordered dithering matrix (values 0..15)
const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

// Deterministic pseudo-random helper so pixel scenery never flickers on resize
function hash(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

interface Star {
  rx: number; // 0..1
  ry: number; // 0..0.62
  size: 1 | 2;
  cross: boolean;
  color: string;
  speed: number;
  phase: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  jade: boolean;
}

interface Cloud {
  x: number;
  y: number;
  w: number;
  h: number;
  speed: number;
  layer: 0 | 1;
}

interface Reed {
  rx: number; // 0..1
  height: number;
  tall: boolean;
  phase: number;
  speed: number;
  lean: number;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: 1 | 2;
}

interface TimeRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
  contract: boolean;
}

type CicadaPhase = 'hovering' | 'charging' | 'vanishing' | 'hidden' | 'appearing';

const CICADA_SPOTS = [
  { rx: 0.14, ry: 0.28 },
  { rx: 0.85, ry: 0.30 },
  { rx: 0.83, ry: 0.56 },
  { rx: 0.16, ry: 0.58 },
  { rx: 0.20, ry: 0.19 },
  { rx: 0.76, ry: 0.22 },
];

// Draw a crisp stepped pixel pine tree (cây tùng) anchored at bottom-center (x, y)
function drawPixelPine(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  color: string,
  highlight?: string
) {
  const px = Math.round(x);
  const py = Math.round(y);
  const s = Math.max(1, Math.round(scale));

  ctx.fillStyle = color;
  // Trunk
  ctx.fillRect(px - s, py - 5 * s, 2 * s, 5 * s);
  // Tiered irregular pine boughs
  const tiers = [
    { dy: -16, w: 3 },
    { dy: -14, w: 6 },
    { dy: -11, w: 9 },
    { dy: -8, w: 11 },
    { dy: -5, w: 8 },
  ];
  for (const t of tiers) {
    ctx.fillRect(px - Math.floor((t.w * s) / 2), py + t.dy * s, t.w * s, 2 * s);
  }
  if (highlight) {
    ctx.fillStyle = highlight;
    ctx.fillRect(px + s, py - 14 * s, 2 * s, s);
    ctx.fillRect(px + 2 * s, py - 11 * s, 2 * s, s);
    ctx.fillRect(px + 2 * s, py - 8 * s, 3 * s, s);
  }
}

// Draw stepped pixel circle (midpoint/pixel-grid fill)
function fillPixelCircle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color: string
) {
  ctx.fillStyle = color;
  const r2 = r * r;
  for (let dy = -r; dy <= r; dy++) {
    for (let dx = -r; dx <= r; dx++) {
      if (dx * dx + dy * dy <= r2) {
        ctx.fillRect(cx + dx, cy + dy, 1, 1);
      }
    }
  }
}

// Draw stepped pixel circle outline
function strokePixelCircle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color: string
) {
  ctx.fillStyle = color;
  const steps = Math.max(16, Math.round(r * 6));
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    ctx.fillRect(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), 1, 1);
  }
}

// Build pre-rendered Bayer-dithered night sky buffer
function createSkyBuffer(w: number, h: number): HTMLCanvasElement {
  const buf = document.createElement('canvas');
  buf.width = w;
  buf.height = h;
  const ctx = buf.getContext('2d');
  if (!ctx) return buf;

  const bands = [
    '#070b14', // zenith cosmos
    '#0b1322', // upper indigo
    '#101d30', // mid indigo-teal
    '#15293c', // xianxia teal
    '#1b3646', // misty jade horizon
    '#23434f', // low moonlit mist
  ];

  const skyH = Math.ceil(h * 0.8);
  for (let y = 0; y < skyH; y++) {
    const t = (y / skyH) * (bands.length - 1);
    const idx = Math.min(bands.length - 2, Math.floor(t));
    const frac = t - idx;
    for (let x = 0; x < w; x++) {
      const threshold = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
      ctx.fillStyle = frac > threshold ? bands[idx + 1] : bands[idx];
      ctx.fillRect(x, y, 1, 1);
    }
  }
  ctx.fillStyle = '#08101a';
  ctx.fillRect(0, skyH, w, h - skyH);
  return buf;
}

export default function PixelBackground({
  graphicsQuality,
  reducedMotion,
  onCicadaTeleport,
}: PixelBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const qualityRef = useRef<GraphicsQuality>(graphicsQuality);
  const reducedRef = useRef<boolean>(reducedMotion);
  const teleportCbRef = useRef<(() => void) | undefined>(onCicadaTeleport);

  useEffect(() => {
    qualityRef.current = graphicsQuality;
  }, [graphicsQuality]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    teleportCbRef.current = onCicadaTeleport;
  }, [onCicadaTeleport]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let vw = 440;
    let vh = 248;
    let skyBuf = createSkyBuffer(vw, vh);

    // Smooth parallax pointer (-1..1)
    let targetPx = 0;
    let targetPy = 0;
    let parX = 0;
    let parY = 0;

    // Static procedural stars (84 stars)
    const stars: Star[] = Array.from({ length: 84 }, (_, i) => {
      const rx = hash(i * 1.7 + 3);
      const ry = hash(i * 2.3 + 9) * 0.62;
      const size: 1 | 2 = i % 9 === 0 ? 2 : 1;
      const cross = i % 13 === 0;
      const color = i % 5 === 0 ? '#e8d5a3' : i % 7 === 0 ? '#a5d2b8' : '#f2ecdd';
      return { rx, ry, size, cross, color, speed: 0.7 + hash(i) * 1.1, phase: hash(i * 4.1) * Math.PI * 2 };
    });

    // Organic clustered reeds & grass (never evenly spaced!)
    const reeds: Reed[] = [];
    for (let i = 0; i < 64; i++) {
      // Cluster denser on left (0..0.32) and right (0.68..1.0), lighter in center
      let rx = hash(i * 5.3 + 1);
      if (i < 24) rx = rx * 0.34;
      else if (i < 48) rx = 0.66 + rx * 0.34;
      const tall = i % 4 === 0;
      reeds.push({
        rx,
        height: tall ? 18 + Math.floor(hash(i * 7.1) * 14) : 7 + Math.floor(hash(i * 3.7) * 9),
        tall,
        phase: hash(i * 2.9) * Math.PI * 2,
        speed: tall ? 0.75 + hash(i) * 0.45 : 1.0 + hash(i) * 0.45,
        lean: (hash(i * 8.3) - 0.5) * 3,
      });
    }

    let clouds: Cloud[] = [];
    let fireflies: Firefly[] = [];
    const shootingStars: ShootingStar[] = [];
    const particles: BurstParticle[] = [];
    const timeRings: TimeRing[] = [];

    // Xuân Thu Thiền state
    const cicada = {
      spotIndex: 0,
      x: 70,
      y: 70,
      phase: 'hovering' as CicadaPhase,
      timer: 0,
      afterimageAlpha: 0,
      afterimageX: 70,
      afterimageY: 70,
    };

    function spawnBurst(x: number, y: number, count: number, outward: boolean) {
      const colors = ['#a5d2b8', '#5fa79a', '#e8d5a3', '#d8ba6a', '#d98272'];
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + hash(i + x) * 0.4;
        const speed = 14 + hash(i * 3 + y) * 32;
        particles.push({
          x: outward ? x : x + Math.cos(angle) * 18,
          y: outward ? y : y + Math.sin(angle) * 18,
          vx: (outward ? 1 : -1) * Math.cos(angle) * speed,
          vy: (outward ? 1 : -1) * Math.sin(angle) * speed,
          life: 0,
          maxLife: 0.45 + hash(i * 5) * 0.35,
          color: colors[i % colors.length],
          size: i % 3 === 0 ? 2 : 1,
        });
      }
    }

    function triggerCicadaTeleport() {
      if (cicada.phase === 'hovering') {
        cicada.phase = 'charging';
        cicada.timer = 0;
        timeRings.push({
          x: cicada.x,
          y: cicada.y,
          radius: 22,
          maxRadius: 24,
          life: 0,
          maxLife: 0.55,
          contract: true,
        });
        teleportCbRef.current?.();
      }
    }

    function initDynamicEntities() {
      clouds = [
        { x: vw * 0.1, y: vh * 0.14, w: 62, h: 9, speed: 1.5, layer: 0 },
        { x: vw * 0.55, y: vh * 0.2, w: 78, h: 11, speed: 1.2, layer: 0 },
        { x: vw * 0.82, y: vh * 0.12, w: 54, h: 8, speed: 1.8, layer: 0 },
        { x: vw * 0.25, y: vh * 0.58, w: 96, h: 8, speed: 2.3, layer: 1 },
        { x: vw * 0.7, y: vh * 0.63, w: 110, h: 9, speed: 2.0, layer: 1 },
      ];

      fireflies = Array.from({ length: 44 }, (_, i) => ({
        x: hash(i * 4.7) * vw,
        y: vh * (0.45 + hash(i * 9.1) * 0.52),
        vx: (hash(i * 3.1) - 0.5) * 3.5,
        vy: -(1.8 + hash(i * 6.3) * 3.2),
        phase: hash(i * 11.3) * Math.PI * 2,
        jade: i % 2 === 0,
      }));

      const spot = CICADA_SPOTS[cicada.spotIndex];
      cicada.x = vw * spot.rx;
      cicada.y = vh * spot.ry;
    }

    function resize() {
      const winW = window.innerWidth;
      const winH = window.innerHeight;
      const targetScale = winW < 640 ? 2.1 : 3;
      vw = Math.max(180, Math.min(480, Math.round(winW / targetScale)));
      vh = Math.max(140, Math.round(vw * (winH / Math.max(1, winW))));
      if (canvas) {
        canvas.width = vw;
        canvas.height = vh;
      }
      skyBuf = createSkyBuffer(vw, vh);
      initDynamicEntities();
    }

    resize();
    window.addEventListener('resize', resize);

    function onPointerMove(e: PointerEvent) {
      targetPx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      targetPy = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    }

    function onPointerDown(e: PointerEvent) {
      if (reducedRef.current) return;
      const rect = canvas!.getBoundingClientRect();
      const cx = ((e.clientX - rect.left) / rect.width) * vw;
      const cy = ((e.clientY - rect.top) / rect.height) * vh;
      const dx = cx - cicada.x;
      const dy = cy - cicada.y;
      if (dx * dx + dy * dy <= 34 * 34) {
        triggerCicadaTeleport();
      }
    }

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerdown', onPointerDown);

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let nextShootTime = 2.5;

    function drawMountainRidge(
      baseY: number,
      amp: number,
      seed: number,
      offsetX: number,
      color: string,
      rimColor?: string,
      withPines = false
    ) {
      if (!ctx) return;
      ctx.fillStyle = color;
      const step = 4;
      for (let x = -step; x <= vw + step; x += step) {
        const wx = x + offsetX;
        const h1 = Math.sin(wx * 0.018 + seed) * amp;
        const h2 = Math.sin(wx * 0.047 + seed * 2.1) * (amp * 0.45);
        const h3 = Math.cos(wx * 0.11 + seed * 0.7) * (amp * 0.18);
        const y = Math.round(baseY - Math.abs(h1 + h2) - h3);
        ctx.fillRect(x, y, step, vh - y);
        if (rimColor) {
          ctx.fillStyle = rimColor;
          ctx.fillRect(x, y, step, 1);
          ctx.fillStyle = color;
        }
        if (withPines && Math.abs(Math.round(wx)) % 28 < step && y < vh * 0.76) {
          drawPixelPine(ctx, x + 2, y + 2, 1, color);
          ctx.fillStyle = color;
        }
      }
    }

    function render(now: number) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const isReduced = reducedRef.current || motionQuery.matches;
      const quality = qualityRef.current;

      if (!isReduced) {
        elapsed += dt;
        parX += (targetPx - parX) * Math.min(1, dt * 2.2);
        parY += (targetPy - parY) * Math.min(1, dt * 2.2);
      } else {
        parX = 0;
        parY = 0;
      }

      if (!ctx) return;
      ctx.imageSmoothingEnabled = false;

      // 1. Dithered Night Sky
      ctx.drawImage(skyBuf, 0, 0);

      // 2. Twinkling Pixel Stars
      const starCount = quality === 'low' ? 40 : quality === 'medium' ? 62 : stars.length;
      for (let i = 0; i < starCount; i++) {
        const s = stars[i];
        const sx = Math.round(s.rx * vw - parX * 0.8);
        const sy = Math.round(s.ry * vh - parY * 0.6);
        const tw = isReduced ? 0.65 : 0.42 + 0.58 * (0.5 + 0.5 * Math.sin(elapsed * s.speed + s.phase));
        ctx.globalAlpha = tw;
        ctx.fillStyle = s.color;
        ctx.fillRect(sx, sy, s.size, s.size);
        if (s.cross && tw > 0.72) {
          ctx.globalAlpha = tw * 0.5;
          ctx.fillRect(sx - 1, sy, s.size + 2, 1);
          ctx.fillRect(sx, sy - 1, 1, s.size + 2);
        }
      }
      ctx.globalAlpha = 1;

      // 2b. Shooting Stars / Kiếm Quang
      if (!isReduced) {
        nextShootTime -= dt;
        if (nextShootTime <= 0) {
          nextShootTime = quality === 'high' ? 6.5 + Math.random() * 5.5 : 10 + Math.random() * 7;
          shootingStars.push({
            x: vw * (0.05 + Math.random() * 0.65),
            y: vh * (0.04 + Math.random() * 0.2),
            vx: 95 + Math.random() * 30,
            vy: 30 + Math.random() * 14,
            life: 0,
            maxLife: 0.9,
          });
        }
      }
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.life += dt;
        st.x += st.vx * dt;
        st.y += st.vy * dt;
        if (st.life >= st.maxLife) {
          shootingStars.splice(i, 1);
          continue;
        }
        const a = Math.sin((st.life / st.maxLife) * Math.PI);
        for (let t = 0; t < 12; t++) {
          ctx.globalAlpha = a * (1 - t / 12) * 0.82;
          ctx.fillStyle = t < 2 ? '#f2ecdd' : t < 6 ? '#e8d5a3' : '#5fa79a';
          ctx.fillRect(Math.round(st.x - t * 2.2), Math.round(st.y - t * 0.7), 2, 1);
        }
      }
      ctx.globalAlpha = 1;

      // 3. Detailed Pixel Moon + Stepped Halo + Diagonal Moonlight Rays
      const moonX = Math.round(vw * 0.80 - parX * 1.4);
      const moonY = Math.round(vh * 0.17 - parY * 1.0);
      const moonR = vw < 260 ? 11 : 16;
      const moonPulse = isReduced ? 1 : 0.95 + 0.05 * Math.sin(elapsed * 0.75);

      // Diagonal moonlight god rays (medium & high)
      if (quality !== 'low') {
        ctx.save();
        ctx.globalAlpha = 0.045 * moonPulse;
        ctx.fillStyle = '#e8d5a3';
        for (let r = 0; r < 3; r++) {
          ctx.beginPath();
          const ox = moonX - 10 + r * 14;
          ctx.moveTo(ox, moonY + moonR);
          ctx.lineTo(ox + 12, moonY + moonR);
          ctx.lineTo(ox - 55, vh * 0.85);
          ctx.lineTo(ox - 78, vh * 0.85);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // Stepped pixel moon halos
      ctx.globalAlpha = 0.06 * moonPulse;
      fillPixelCircle(ctx, moonX, moonY, moonR + 14, '#a5d2b8');
      ctx.globalAlpha = 0.11 * moonPulse;
      fillPixelCircle(ctx, moonX, moonY, moonR + 7, '#e8d5a3');
      ctx.globalAlpha = 0.22 * moonPulse;
      fillPixelCircle(ctx, moonX, moonY, moonR + 3, '#f2ecdd');
      ctx.globalAlpha = 1;

      // Moon disc + shaded limb + pixel craters
      fillPixelCircle(ctx, moonX, moonY, moonR, '#ede7d2');
      ctx.globalAlpha = 0.2;
      fillPixelCircle(ctx, moonX - 3, moonY + 2, Math.max(2, Math.floor(moonR * 0.32)), '#9aa8a4');
      fillPixelCircle(ctx, moonX + 4, moonY - 4, Math.max(2, Math.floor(moonR * 0.22)), '#9aa8a4');
      fillPixelCircle(ctx, moonX + 2, moonY + 5, Math.max(1, Math.floor(moonR * 0.18)), '#8b9998');
      ctx.globalAlpha = 1;

      // 4. High Pixel Clouds
      for (const c of clouds) {
        if (c.layer !== 0) continue;
        if (!isReduced) {
          c.x += c.speed * dt;
          if (c.x - c.w > vw + 20) c.x = -c.w - 10;
        }
        const cx = Math.round(c.x - parX * 2.2);
        const cy = Math.round(c.y - parY * 1.0);
        ctx.fillStyle = 'rgba(26, 48, 62, 0.55)';
        ctx.fillRect(cx, cy, c.w, c.h);
        ctx.fillRect(cx + 8, cy - 3, c.w - 18, 3);
        ctx.fillRect(cx - 6, cy + 4, c.w + 10, 4);
        // Moonlit silver-jade top rim
        ctx.fillStyle = 'rgba(165, 210, 184, 0.16)';
        ctx.fillRect(cx + 8, cy - 3, c.w - 18, 1);
      }

      // 5. Parallax Mountain Ridges (Thanh Mao Sơn)
      const horizonY = Math.round(vh * 0.76);
      drawMountainRidge(horizonY - 26, 26, 1.4, parX * 2.2, '#112232', 'rgba(165,210,184,0.12)', false);
      drawMountainRidge(horizonY - 12, 22, 4.2, parX * 3.8, '#0c1824', 'rgba(110,156,129,0.12)', true);

      // Low mountain mist layer (clouds layer 1)
      if (quality !== 'low') {
        for (const c of clouds) {
          if (c.layer !== 1) continue;
          if (!isReduced) {
            c.x += c.speed * dt;
            if (c.x - c.w > vw + 20) c.x = -c.w - 10;
          }
          const cx = Math.round(c.x - parX * 4.2);
          const cy = Math.round(horizonY - 14 + (c.y % 10));
          ctx.fillStyle = 'rgba(110, 156, 129, 0.08)';
          ctx.fillRect(cx, cy, c.w, 6);
          ctx.fillRect(cx + 12, cy - 2, c.w - 24, 2);
        }
      }

      // 6. Quang Âm Trường Hà — Shimmering Moonlit Water Band
      const waterTop = horizonY;
      const waterH = Math.max(22, vh - waterTop - 16);
      ctx.fillStyle = '#0a1622';
      ctx.fillRect(0, waterTop, vw, waterH);
      // Horizontal pixel shimmer lines under moon
      for (let wy = 0; wy < waterH; wy += 2) {
        const depth = wy / Math.max(1, waterH);
        const wave = Math.sin(elapsed * 1.15 + wy * 0.55) * (1.4 + depth * 2.8);
        const rw = Math.max(6, Math.round(moonR * 1.4 * (1 - depth * 0.45) + Math.sin(elapsed * 1.4 + wy) * 1.6));
        ctx.fillStyle = wy % 4 === 0 ? 'rgba(232, 213, 163, 0.24)' : 'rgba(143, 184, 160, 0.16)';
        ctx.fillRect(Math.round(moonX - rw / 2 + wave), waterTop + wy, rw, 1);
      }

      // 7. Mid-Near Cliffs + Ancient Pines + Cổ Nguyệt Phương Nguyên
      // Left pine cliff
      const leftCliffX = Math.round(-parX * 5.2);
      ctx.fillStyle = '#09111a';
      ctx.fillRect(leftCliffX, horizonY - 12, Math.round(vw * 0.18), 32);
      ctx.fillRect(leftCliffX, horizonY - 20, Math.round(vw * 0.11), 12);
      drawPixelPine(ctx, leftCliffX + Math.round(vw * 0.06), horizonY - 18, 2, '#0b1520', '#2b4d47');
      drawPixelPine(ctx, leftCliffX + Math.round(vw * 0.13), horizonY - 10, 1, '#0b1520', '#2b4d47');

      // Right cliff + Pine + Cổ Nguyệt Phương Nguyên + Ngũ Chỉ Quyền Tâm Kiếm
      const cliffRightW = Math.round(vw * 0.22);
      const cliffX = Math.round(vw - cliffRightW - parX * 5.2);
      const cliffY = horizonY - 16;
      ctx.fillStyle = '#081018';
      ctx.fillRect(cliffX, cliffY, cliffRightW + 16, 36);
      ctx.fillRect(cliffX + 12, cliffY - 8, cliffRightW + 4, 10);
      // Moonlit cliff top rim
      ctx.fillStyle = 'rgba(165, 210, 184, 0.22)';
      ctx.fillRect(cliffX + 12, cliffY - 8, cliffRightW, 1);

      // Ancient pine tree behind Fang Yuan
      drawPixelPine(ctx, cliffX + cliffRightW - 14, cliffY - 7, 2, '#0a141e', '#2d524c');

      // Cổ Nguyệt Phương Nguyên standing on cliff edge (x = cliffX + 20, y = cliffY - 8)
      const fyX = cliffX + 22;
      const fyY = cliffY - 8;
      const cloakWave = isReduced ? 0 : Math.round(Math.sin(elapsed * 1.8) * 0.9);
      // Dark robes & hair
      ctx.fillStyle = '#121b28';
      ctx.fillRect(fyX, fyY - 14, 4, 4); // head
      ctx.fillRect(fyX - 1, fyY - 10, 6, 10); // torso & robe
      // Fluttering cloak hem in the wind
      ctx.fillRect(fyX - 3 + cloakWave, fyY - 5, 3, 5);
      ctx.fillRect(fyX - 4 + cloakWave, fyY - 2, 2, 2);
      // Hair ribbon fluttering
      ctx.fillStyle = '#1a2738';
      ctx.fillRect(fyX - 2 + cloakWave, fyY - 12, 2, 1);
      // Moonlit jade rim-light on right shoulder/head
      ctx.fillStyle = '#a5d2b8';
      ctx.globalAlpha = 0.6;
      ctx.fillRect(fyX + 3, fyY - 14, 1, 4);
      ctx.fillRect(fyX + 4, fyY - 10, 1, 8);
      // Extended hand & Ngũ Chỉ Quyền Tâm Kiếm (sword-chi pillars)
      ctx.globalAlpha = 0.58 + (isReduced ? 0 : 0.16 * Math.sin(elapsed * 2.0));
      ctx.fillStyle = '#5fa79a';
      ctx.fillRect(fyX - 5, fyY - 20, 1, 13);
      ctx.fillStyle = '#e8d5a3';
      ctx.fillRect(fyX - 7, fyY - 24, 1, 15);
      ctx.globalAlpha = 1;

      // 8. Organic Foreground Bank, Rocks & Swaying Pixel Reeds (Cỏ Lau)
      const groundY = vh - 12;
      ctx.fillStyle = '#060a0f';
      ctx.fillRect(0, groundY, vw, 14);
      // Uneven pixel rocks along foreground bank
      ctx.fillStyle = '#0c151d';
      ctx.fillRect(Math.round(vw * 0.08 - parX * 7.2), groundY - 3, 18, 4);
      ctx.fillRect(Math.round(vw * 0.84 - parX * 7.2), groundY - 4, 24, 5);
      ctx.fillStyle = '#1a2d33';
      ctx.fillRect(Math.round(vw * 0.08 - parX * 7.2), groundY - 3, 14, 1);
      ctx.fillRect(Math.round(vw * 0.84 - parX * 7.2), groundY - 4, 18, 1);

      // Swaying pixel grass tufts & tall cỏ lau reeds
      for (const r of reeds) {
        const bx = Math.round(r.rx * vw - parX * 7.2);
        const sway = isReduced ? r.lean * 0.5 : Math.sin(elapsed * r.speed + r.phase) * (r.tall ? 1.8 : 0.9) + r.lean;
        const steps = r.height;
        for (let s = 0; s < steps; s++) {
          const prog = s / steps;
          const sx = Math.round(bx + sway * prog * prog);
          const sy = groundY - s;
          ctx.fillStyle = r.tall
            ? prog > 0.72
              ? '#5fa79a'
              : prog > 0.35
                ? '#2d4d44'
                : '#162824'
            : prog > 0.55
              ? '#2a4a41'
              : '#142420';
          ctx.fillRect(sx, sy, 1, 1);
        }
        // Soft pale pixel plume at tip of tall cỏ lau
        if (r.tall) {
          const tipX = Math.round(bx + sway);
          const tipY = groundY - steps;
          ctx.fillStyle = 'rgba(232, 232, 200, 0.62)';
          ctx.fillRect(tipX - 1, tipY - 3, 2, 4);
          ctx.fillStyle = 'rgba(216, 186, 106, 0.38)';
          ctx.fillRect(tipX + 1, tipY - 2, 1, 3);
        }
      }

      // 9. Glowing Pixel Fireflies (Đom Đóm Chân Nguyên)
      const fireflyCount = quality === 'low' ? 14 : quality === 'medium' ? 28 : fireflies.length;
      for (let i = 0; i < fireflyCount; i++) {
        const f = fireflies[i];
        if (!isReduced) {
          f.x += (f.vx + Math.sin(elapsed * 0.8 + f.phase) * 3.2) * dt;
          f.y += f.vy * dt;
          if (f.y < vh * 0.15) {
            f.y = vh - 6;
            f.x = hash(elapsed + i) * vw;
          }
          if (f.x < -4) f.x = vw + 2;
          if (f.x > vw + 4) f.x = -2;
        }
        const fx = Math.round(f.x - parX * 6);
        const fy = Math.round(f.y - parY * 3);
        const glow = isReduced ? 0.65 : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(elapsed * 1.6 + f.phase));
        // Stepped pixel glow halo
        ctx.globalAlpha = glow * 0.22;
        ctx.fillStyle = f.jade ? '#5fa79a' : '#d8ba6a';
        ctx.fillRect(fx - 1, fy - 1, 3, 3);
        ctx.globalAlpha = glow;
        ctx.fillStyle = f.jade ? '#a5d2b8' : '#e8d5a3';
        ctx.fillRect(fx, fy, 1, 1);
      }
      ctx.globalAlpha = 1;

      // 10. Articulated Xuân Thu Thiền + Time Ripple Teleport State Machine
      if (!isReduced) {
        cicada.timer += dt;
        if (cicada.phase === 'hovering') {
          if (cicada.timer >= 4.4) {
            cicada.phase = 'charging';
            cicada.timer = 0;
            timeRings.push({
              x: cicada.x,
              y: cicada.y,
              radius: 22,
              maxRadius: 24,
              life: 0,
              maxLife: 0.6,
              contract: true,
            });
          } else if (Math.random() < dt * 7) {
            // Subtle time-dust trail while hovering
            particles.push({
              x: cicada.x + (Math.random() - 0.5) * 14,
              y: cicada.y + 8 + Math.random() * 6,
              vx: (Math.random() - 0.5) * 6,
              vy: 8 + Math.random() * 8,
              life: 0,
              maxLife: 0.7,
              color: Math.random() > 0.5 ? '#a5d2b8' : '#d8ba6a',
              size: 1,
            });
          }
        } else if (cicada.phase === 'charging' && cicada.timer >= 0.6) {
          cicada.phase = 'vanishing';
          cicada.timer = 0;
          cicada.afterimageX = cicada.x;
          cicada.afterimageY = cicada.y;
          cicada.afterimageAlpha = 0.65;
          spawnBurst(cicada.x, cicada.y, 20, true);
          timeRings.push({
            x: cicada.x,
            y: cicada.y,
            radius: 4,
            maxRadius: 26,
            life: 0,
            maxLife: 0.45,
            contract: false,
          });
        } else if (cicada.phase === 'vanishing' && cicada.timer >= 0.3) {
          cicada.phase = 'hidden';
          cicada.timer = 0;
        } else if (cicada.phase === 'hidden' && cicada.timer >= 0.35) {
          cicada.spotIndex = (cicada.spotIndex + 1) % CICADA_SPOTS.length;
          const nextSpot = CICADA_SPOTS[cicada.spotIndex];
          cicada.x = vw * nextSpot.rx;
          cicada.y = vh * nextSpot.ry;
          cicada.phase = 'appearing';
          cicada.timer = 0;
          spawnBurst(cicada.x, cicada.y, 18, true);
          timeRings.push({
            x: cicada.x,
            y: cicada.y,
            radius: 3,
            maxRadius: 24,
            life: 0,
            maxLife: 0.5,
            contract: false,
          });
        } else if (cicada.phase === 'appearing' && cicada.timer >= 0.5) {
          cicada.phase = 'hovering';
          cicada.timer = 0;
        }
      }

      // Draw Time Ripple rings (with 8 pixel clock ticks)
      for (let i = timeRings.length - 1; i >= 0; i--) {
        const ring = timeRings[i];
        ring.life += dt;
        if (ring.life >= ring.maxLife) {
          timeRings.splice(i, 1);
          continue;
        }
        const p = ring.life / ring.maxLife;
        const r = ring.contract ? ring.maxRadius * (1 - p * 0.8) : 3 + p * ring.maxRadius;
        const a = (1 - p) * 0.85;
        ctx.globalAlpha = a;
        strokePixelCircle(ctx, Math.round(ring.x), Math.round(ring.y), Math.round(r), '#a5d2b8');
        if (r > 6) {
          strokePixelCircle(ctx, Math.round(ring.x), Math.round(ring.y), Math.round(r - 3), '#d8ba6a');
        }
        // 8 clock-hand ticks on the Time Ring
        ctx.fillStyle = '#e8d5a3';
        for (let k = 0; k < 8; k++) {
          const ang = (k / 8) * Math.PI * 2 + elapsed * 1.6;
          ctx.fillRect(
            Math.round(ring.x + Math.cos(ang) * r),
            Math.round(ring.y + Math.sin(ang) * r),
            2,
            2
          );
        }
      }
      ctx.globalAlpha = 1;

      // Draw Burst & Time-Dust Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.life += dt;
        if (pt.life >= pt.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vx *= 0.94;
        pt.vy *= 0.94;
        ctx.globalAlpha = 1 - pt.life / pt.maxLife;
        ctx.fillStyle = pt.color;
        ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
      }
      ctx.globalAlpha = 1;

      // Draw Cicada Afterimage if fading
      if (cicada.afterimageAlpha > 0.02) {
        drawCicada(ctx, {
          x: cicada.afterimageX,
          y: cicada.afterimageY,
          time: elapsed,
          scale: vw < 260 ? 0.72 : 0.92,
          alpha: cicada.afterimageAlpha,
          flapSpeed: 0.4,
        });
        cicada.afterimageAlpha = Math.max(0, cicada.afterimageAlpha - dt * 1.9);
      }

      // Draw Active Xuân Thu Thiền
      if (cicada.phase !== 'hidden') {
        const baseScale = vw < 260 ? 0.72 : 0.94;
        const bobX = isReduced ? 0 : Math.sin(elapsed * 1.3) * 5;
        const bobY = isReduced ? 0 : Math.cos(elapsed * 1.8) * 3.5;
        let scale = baseScale;
        let alpha = 0.96;
        let flapSpeed = 1;

        if (cicada.phase === 'charging') {
          flapSpeed = 2.6;
          scale = baseScale * (1 + Math.sin(cicada.timer * 24) * 0.04);
        } else if (cicada.phase === 'vanishing') {
          const p = Math.min(1, cicada.timer / 0.3);
          scale = baseScale * (1 - p * 0.65);
          alpha = 1 - p;
          flapSpeed = 3;
        } else if (cicada.phase === 'appearing') {
          const p = Math.min(1, cicada.timer / 0.5);
          scale = baseScale * (0.4 + p * 0.6);
          alpha = p;
          flapSpeed = 2;
        }

        drawCicada(ctx, {
          x: cicada.x + bobX - parX * 10,
          y: cicada.y + bobY - parY * 6,
          time: isReduced ? 0 : elapsed,
          scale,
          alpha,
          flapSpeed,
          tilt: isReduced ? 0 : Math.sin(elapsed * 1.3) * 0.08,
        });
      }

      rafId = requestAnimationFrame(render);
    }

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return <canvas ref={canvasRef} className="pixel-bg-canvas" aria-hidden="true" />;
}
