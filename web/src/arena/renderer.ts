// 8-Layer Parallax 2D Pixel Art Renderer for Expanded Sinh Tử Đài (760px world / 480x270 camera).
// Ground raised to y=202 so mobile controls rest cleanly over the stone cliff foundation.
// Debug overlay moved to y=48 (below top HP bars).
import type { ArenaState, BotMode, Fighter } from './types';

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

let cachedSky: HTMLCanvasElement | null = null;

function getArenaSkyBuffer(w: number, h: number): HTMLCanvasElement {
  if (cachedSky && cachedSky.width === w && cachedSky.height === h) return cachedSky;
  const buf = document.createElement('canvas');
  buf.width = w;
  buf.height = h;
  const ctx = buf.getContext('2d');
  if (!ctx) return buf;

  const bands = ['#060a12', '#0b1424', '#112136', '#172f42', '#1f3e4b'];
  const skyH = Math.ceil(h * 0.78);
  for (let y = 0; y < skyH; y++) {
    const t = (y / skyH) * (bands.length - 1);
    const idx = Math.min(bands.length - 2, Math.floor(t));
    const frac = t - idx;
    for (let x = 0; x < w; x++) {
      const th = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
      ctx.fillStyle = frac > th ? bands[idx + 1] : bands[idx];
      ctx.fillRect(x, y, 1, 1);
    }
  }
  ctx.fillStyle = '#080e16';
  ctx.fillRect(0, skyH, w, h - skyH);
  cachedSky = buf;
  return buf;
}

function drawPixelCircle(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string) {
  ctx.fillStyle = color;
  const r2 = r * r;
  for (let dy = -r; dy <= r; dy++) {
    for (let dx = -r; dx <= r; dx++) {
      if (dx * dx + dy * dy <= r2) ctx.fillRect(cx + dx, cy + dy, 1, 1);
    }
  }
}

function drawPixelPine(ctx: CanvasRenderingContext2D, x: number, y: number, color: string) {
  const px = Math.round(x);
  const py = Math.round(y);
  ctx.fillStyle = color;
  ctx.fillRect(px - 1, py - 4, 2, 4);
  ctx.fillRect(px - 2, py - 12, 4, 2);
  ctx.fillRect(px - 4, py - 10, 8, 2);
  ctx.fillRect(px - 5, py - 7, 10, 2);
  ctx.fillRect(px - 4, py - 5, 8, 2);
}

function drawPixelPagoda(ctx: CanvasRenderingContext2D, x: number, baseY: number) {
  const px = Math.round(x);
  ctx.fillStyle = '#0e1b29';
  ctx.fillRect(px - 7, baseY - 12, 14, 12);
  ctx.fillRect(px - 10, baseY - 14, 20, 2);
  ctx.fillRect(px - 5, baseY - 22, 10, 8);
  ctx.fillRect(px - 8, baseY - 24, 16, 2);
  ctx.fillRect(px - 3, baseY - 30, 6, 6);
  ctx.fillRect(px - 6, baseY - 32, 12, 2);
  ctx.fillRect(px - 1, baseY - 37, 2, 5);
  ctx.fillStyle = 'rgba(232, 213, 163, 0.58)';
  ctx.fillRect(px - 1, baseY - 19, 2, 2);
  ctx.fillRect(px - 1, baseY - 9, 2, 2);
}

function drawStoneArchway(ctx: CanvasRenderingContext2D, cx: number, groundY: number, time: number) {
  const x = Math.round(cx);
  // Left & Right grand archway columns
  ctx.fillStyle = '#101a26';
  ctx.fillRect(x - 54, groundY - 92, 12, 92);
  ctx.fillRect(x + 42, groundY - 92, 12, 92);
  // Crossbeam & curved xianxia eaves
  ctx.fillStyle = '#152333';
  ctx.fillRect(x - 66, groundY - 98, 132, 8);
  ctx.fillRect(x - 74, groundY - 102, 148, 4);
  ctx.fillRect(x - 58, groundY - 106, 116, 4);
  // Gold trim & central plaque
  ctx.fillStyle = 'rgba(201, 169, 98, 0.35)';
  ctx.fillRect(x - 74, groundY - 102, 148, 1);
  ctx.fillStyle = '#1d2d3e';
  ctx.fillRect(x - 16, groundY - 95, 32, 12);
  ctx.fillStyle = `rgba(216, 186, 106, ${(0.35 + 0.15 * Math.sin(time * 2)).toFixed(2)})`;
  ctx.fillRect(x - 10, groundY - 90, 20, 2);
}

function drawWarBanner(ctx: CanvasRenderingContext2D, x: number, groundY: number, time: number) {
  const bx = Math.round(x);
  const wave = Math.round(Math.sin(time * 2.8 + bx * 0.1) * 1.6);
  // Pole
  ctx.fillStyle = '#2a394a';
  ctx.fillRect(bx, groundY - 64, 2, 64);
  ctx.fillStyle = '#c9a962';
  ctx.fillRect(bx - 1, groundY - 66, 4, 2);
  // Fluttering crimson-gold cloth banner
  ctx.fillStyle = '#752b26';
  ctx.fillRect(bx + 2, groundY - 60, 12, 10);
  ctx.fillRect(bx + 2 + wave, groundY - 50, 11, 10);
  ctx.fillRect(bx + 3 + wave, groundY - 40, 8, 7);
  ctx.fillStyle = 'rgba(201, 169, 98, 0.55)';
  ctx.fillRect(bx + 6, groundY - 56, 4, 4);
}

function drawStonePillar(ctx: CanvasRenderingContext2D, x: number, groundY: number, h: number, time: number) {
  const px = Math.round(x);
  const topY = groundY - h;
  ctx.fillStyle = '#14202d';
  ctx.fillRect(px, topY, 16, h);
  ctx.fillStyle = '#263a4d';
  ctx.fillRect(px, topY, 2, h);
  ctx.fillStyle = '#0c131c';
  ctx.fillRect(px + 13, topY, 3, h);
  ctx.fillStyle = '#1d2d3d';
  ctx.fillRect(px - 3, topY - 4, 22, 5);
  ctx.fillRect(px - 2, groundY - 6, 20, 6);
  ctx.fillStyle = 'rgba(201, 169, 98, 0.42)';
  ctx.fillRect(px - 3, topY - 4, 22, 1);

  const runeAlpha = 0.25 + 0.2 * Math.sin(time * 2.2 + x);
  ctx.fillStyle = `rgba(110, 156, 129, ${runeAlpha.toFixed(2)})`;
  ctx.fillRect(px + 6, topY + 14, 4, 2);
  ctx.fillRect(px + 7, topY + 18, 2, 10);
  ctx.fillRect(px + 5, topY + 30, 6, 2);

  // Swaying cinnabar lantern
  const sway = Math.round(Math.sin(time * 1.5 + x * 0.1) * 1.2);
  const lx = px + 18 + sway;
  const ly = topY + 10;
  ctx.fillStyle = '#39424e';
  ctx.fillRect(px + 15, topY + 4, 6, 1);
  ctx.fillRect(px + 19, topY + 5, 1, 5);
  ctx.fillStyle = 'rgba(216, 186, 106, 0.16)';
  ctx.fillRect(lx - 5, ly - 4, 14, 16);
  ctx.fillStyle = '#9c3f33';
  ctx.fillRect(lx - 1, ly, 6, 8);
  ctx.fillStyle = '#e8d5a3';
  ctx.fillRect(lx + 1, ly + 2, 2, 4);
  ctx.fillStyle = '#c9a962';
  ctx.fillRect(lx - 1, ly - 1, 6, 1);
  ctx.fillRect(lx - 1, ly + 8, 6, 1);
}

function drawFireBrazier(ctx: CanvasRenderingContext2D, x: number, groundY: number, time: number) {
  const bx = Math.round(x);
  ctx.fillStyle = '#1b2633';
  ctx.fillRect(bx - 5, groundY - 10, 10, 5);
  ctx.fillRect(bx - 6, groundY - 12, 12, 2);
  ctx.fillStyle = '#0e151f';
  ctx.fillRect(bx - 4, groundY - 5, 2, 5);
  ctx.fillRect(bx + 2, groundY - 5, 2, 5);
  ctx.fillStyle = '#c9a962';
  ctx.fillRect(bx - 5, groundY - 11, 10, 1);

  const flick = Math.sin(time * 10 + bx) * 1.5;
  ctx.fillStyle = 'rgba(216, 155, 72, 0.12)';
  ctx.fillRect(bx - 12, groundY - 26, 24, 18);
  ctx.fillStyle = '#c05345';
  ctx.fillRect(bx - 4, groundY - 16, 8, 4);
  ctx.fillStyle = '#d89b48';
  ctx.fillRect(bx - 3, groundY - 19 - Math.round(flick * 0.5), 6, 5);
  ctx.fillStyle = '#f2ecdd';
  ctx.fillRect(bx - 1 + Math.round(flick * 0.4), groundY - 21 - Math.round(flick * 0.6), 2, 4);
}

function drawFighter(ctx: CanvasRenderingContext2D, f: Fighter, time: number, showDebug: boolean) {
  const rx = Math.round(f.x);
  const ry = Math.round(f.y);

  ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
  ctx.fillRect(rx + 2, ry + f.h - 1, f.w - 4, 3);

  const trailDir = -f.facing;
  const wave = Math.round(Math.sin(time * 8 + (f.id === 'player' ? 0 : 2)) * 1.4);
  ctx.fillStyle = f.visorColor;
  ctx.fillRect(rx + (trailDir > 0 ? f.w : -4), ry + 5 + wave, 4, 2);
  ctx.fillRect(rx + (trailDir > 0 ? f.w + 3 : -7), ry + 6 - wave, 3, 2);

  const flash = f.hitFlashTimer > 0;
  ctx.fillStyle = '#080c13';
  ctx.fillRect(rx - 1, ry - 1, f.w + 2, f.h + 2);
  ctx.fillStyle = flash ? '#f2ecdd' : f.color;
  ctx.fillRect(rx, ry, f.w, f.h);

  if (!flash) {
    ctx.fillStyle = 'rgba(255,255,255,0.24)';
    ctx.fillRect(rx, ry, f.w, 2);
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillRect(rx, ry + f.h - 5, f.w, 5);
    ctx.fillStyle = '#0f1620';
    ctx.fillRect(rx, ry + 15, f.w, 2);
  }

  ctx.fillStyle = f.visorColor;
  const visorX = f.facing > 0 ? rx + f.w - 6 : rx + 1;
  ctx.fillRect(visorX, ry + 5, 5, 3);

  if (f.shieldTimer > 0) {
    const pulse = 0.55 + 0.35 * Math.sin(time * 11);
    ctx.save();
    ctx.globalAlpha = pulse;
    ctx.strokeStyle = '#a5d2b8';
    ctx.lineWidth = 1;
    ctx.strokeRect(rx - 4.5, ry - 4.5, f.w + 9, f.h + 9);
    ctx.fillStyle = 'rgba(95, 167, 154, 0.24)';
    ctx.fillRect(rx - 4, ry - 4, f.w + 8, f.h + 8);
    ctx.fillStyle = '#e8d5a3';
    ctx.fillRect(rx - 5, ry - 5, 2, 2);
    ctx.fillRect(rx + f.w + 3, ry - 5, 2, 2);
    ctx.fillRect(rx - 5, ry + f.h + 3, 2, 2);
    ctx.fillRect(rx + f.w + 3, ry + f.h + 3, 2, 2);
    ctx.restore();
  }

  const barW = 22;
  const barX = rx + Math.floor((f.w - barW) / 2);
  const barY = ry - 8;
  ctx.fillStyle = '#090e16';
  ctx.fillRect(barX - 1, barY - 1, barW + 2, 4);
  ctx.fillStyle = f.id === 'player' ? '#5fa79a' : '#c05345';
  ctx.fillRect(barX, barY, Math.round((f.hp / f.maxHp) * barW), 2);

  if (showDebug) {
    ctx.strokeStyle = f.id === 'player' ? '#55ff99' : '#ff5566';
    ctx.lineWidth = 1;
    ctx.strokeRect(rx + 0.5, ry + 0.5, f.w - 1, f.h - 1);
  }
}

export function renderArena(
  ctx: CanvasRenderingContext2D,
  state: ArenaState,
  opts: { showDebug: boolean; fps: number; botMode: BotMode }
): void {
  const { viewportWidth: vw, width: worldW, height: h, groundY, time, cameraX } = state;
  ctx.imageSmoothingEnabled = false;

  const shakeX = state.screenShake > 0 ? Math.round((Math.random() - 0.5) * state.screenShake * 2) : 0;
  const shakeY = state.screenShake > 0 ? Math.round((Math.random() - 0.5) * state.screenShake * 2) : 0;

  ctx.save();
  ctx.translate(shakeX, shakeY);

  // Layer 0: Bayer-Dithered Night Sky + 68 Twinkling Pixel Stars
  ctx.drawImage(getArenaSkyBuffer(vw, h), 0, 0);

  for (let i = 0; i < 68; i++) {
    const sx = Math.round((((i * 67 + 19) % vw) - cameraX * 0.04 + vw) % vw);
    const sy = ((i * 29 + 7) % 126) + 4;
    const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * (0.8 + (i % 4) * 0.3) + i));
    ctx.globalAlpha = tw;
    ctx.fillStyle = i % 5 === 0 ? '#e8d5a3' : i % 7 === 0 ? '#a5d2b8' : '#f2ecdd';
    const sz = i % 10 === 0 ? 2 : 1;
    ctx.fillRect(sx, sy, sz, sz);
    if (i % 14 === 0 && tw > 0.72) {
      ctx.globalAlpha = tw * 0.45;
      ctx.fillRect(sx - 1, sy, sz + 2, 1);
      ctx.fillRect(sx, sy - 1, 1, sz + 2);
    }
  }
  ctx.globalAlpha = 1;

  // Layer 1 (0.06x): Detailed Pixel Moon + Diagonal God Rays
  const moonX = Math.round(vw * 0.52 - (cameraX - 140) * 0.06);
  const moonY = 42;
  ctx.save();
  ctx.globalAlpha = 0.045;
  ctx.fillStyle = '#e8d5a3';
  for (let r = -1; r <= 1; r++) {
    ctx.beginPath();
    ctx.moveTo(moonX + r * 14 - 8, moonY + 14);
    ctx.lineTo(moonX + r * 14 + 8, moonY + 14);
    ctx.lineTo(moonX + r * 68 + 24, groundY);
    ctx.lineTo(moonX + r * 68 - 24, groundY);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  ctx.globalAlpha = 0.08;
  drawPixelCircle(ctx, moonX, moonY, 24, '#a5d2b8');
  ctx.globalAlpha = 0.16;
  drawPixelCircle(ctx, moonX, moonY, 17, '#e8d5a3');
  ctx.globalAlpha = 1;
  drawPixelCircle(ctx, moonX, moonY, 13, '#ede7d2');
  ctx.globalAlpha = 0.22;
  drawPixelCircle(ctx, moonX - 4, moonY - 2, 4, '#9aa8a4');
  drawPixelCircle(ctx, moonX + 4, moonY + 3, 3, '#9aa8a4');
  ctx.globalAlpha = 1;

  // Layer 2 (0.12x): High Drifting Pixel Clouds
  for (let c = 0; c < 3; c++) {
    const cx = Math.round(((c * 190 + time * (2.5 + c * 0.7) - cameraX * 0.12) % (vw + 120)) - 60);
    const cy = 22 + c * 18;
    ctx.fillStyle = 'rgba(24, 45, 58, 0.55)';
    ctx.fillRect(cx, cy, 62, 8);
    ctx.fillRect(cx + 10, cy - 3, 40, 3);
    ctx.fillStyle = 'rgba(165, 210, 184, 0.14)';
    ctx.fillRect(cx + 10, cy - 3, 40, 1);
  }

  // Layer 3 (0.20x): Far Thanh Mao Sơn Ridge + Distant Pagoda + Waterfall
  const drawRidge = (baseY: number, amp: number, seed: number, par: number, col: string, rim?: string, pines = false) => {
    ctx.fillStyle = col;
    for (let x = 0; x < vw; x += 6) {
      const wx = x + cameraX * par;
      const y = Math.round(
        baseY - Math.abs(Math.sin(wx * 0.015 + seed) * amp + Math.sin(wx * 0.039 + seed) * (amp * 0.4))
      );
      ctx.fillRect(x, y, 6, groundY - y);
      if (rim) {
        ctx.fillStyle = rim;
        ctx.fillRect(x, y, 6, 1);
        ctx.fillStyle = col;
      }
      if (pines && Math.abs(Math.round(wx)) % 30 < 6) {
        drawPixelPine(ctx, x + 2, y + 2, col);
        ctx.fillStyle = col;
      }
    }
  };
  drawRidge(groundY - 48, 34, 1.2, 0.2, '#102030', 'rgba(165, 210, 184, 0.12)');
  drawPixelPagoda(ctx, 430 - cameraX * 0.24, groundY - 56);
  // Shimmering distant waterfall on left mountain
  const wfX = Math.round(136 - cameraX * 0.22);
  ctx.fillStyle = 'rgba(165, 210, 184, 0.18)';
  ctx.fillRect(wfX, groundY - 62, 4, 48);
  ctx.fillStyle = 'rgba(242, 236, 221, 0.35)';
  ctx.fillRect(wfX + 1, groundY - 62 + Math.round((time * 24) % 40), 2, 6);

  // Layer 4 (0.36x): Mid Mountain Ridge with Pixel Pine Forests
  drawRidge(groundY - 26, 22, 3.8, 0.36, '#0b1622', 'rgba(110, 156, 129, 0.10)', true);

  // Layer 5 (0.55x): Floating Spirit Monoliths & Rolling Sea of Jade Clouds
  const rockSpots = [95, 310, 560];
  for (let i = 0; i < rockSpots.length; i++) {
    const rx = Math.round(rockSpots[i] - cameraX * 0.55);
    const ry = Math.round(groundY - 76 - i * 8 + Math.sin(time * 1.4 + i * 2) * 3);
    ctx.fillStyle = '#0e1925';
    ctx.fillRect(rx, ry, 14, 18);
    ctx.fillRect(rx + 3, ry + 18, 8, 5);
    ctx.fillStyle = 'rgba(110, 156, 129, 0.32)';
    ctx.fillRect(rx + 2, ry, 10, 1);
  }

  const mistOff = (time * 6) % (vw + 160);
  ctx.fillStyle = 'rgba(110, 156, 129, 0.08)';
  ctx.fillRect(Math.round(mistOff - 160), groundY - 28, 160, 9);
  ctx.fillRect(Math.round(((mistOff + 250) % (vw + 160)) - 160), groundY - 14, 180, 8);

  // Layer 6 (0.78x): Grand Sinh Tử Đài Archway, Stone Pillars & War Banners
  const bgShift = Math.round(-cameraX * 0.78);
  drawStoneArchway(ctx, 345 + bgShift, groundY, time);
  for (const px of [45, 195, 485, 625]) {
    drawStonePillar(ctx, px + bgShift, groundY, 122, time);
  }
  for (const bx of [130, 540]) {
    drawWarBanner(ctx, bx + bgShift, groundY, time);
  }

  // =========================================================================
  // Layer 7 (1.0x World Space): Floor, 4 Braziers, 3 Platforms, Fighters & VFX
  // =========================================================================
  ctx.save();
  ctx.translate(-Math.round(cameraX), 0);

  // 4 Flickering Stone Fire Braziers across 760px deck
  for (const fx of [80, 260, 500, 680]) {
    drawFireBrazier(ctx, fx, groundY, time);
  }

  // Raised Carved Stone Deck (groundY=202..270: deep stone cliff foundation for mobile HUD!)
  ctx.fillStyle = '#111822';
  ctx.fillRect(0, groundY, worldW, h - groundY);
  ctx.fillStyle = '#253546';
  ctx.fillRect(0, groundY, worldW, 3);
  ctx.fillStyle = 'rgba(201, 169, 98, 0.5)';
  ctx.fillRect(0, groundY, worldW, 1);

  // Glowing Jade Formation Rune Strip in Arena Center
  const runeGlow = 0.25 + 0.16 * Math.sin(time * 2.4);
  ctx.fillStyle = `rgba(110, 156, 129, ${runeGlow.toFixed(2)})`;
  ctx.fillRect(worldW / 2 - 64, groundY + 1, 128, 2);

  // Subterranean carved stone brick layers (y=206..270)
  ctx.fillStyle = '#0b1018';
  for (let row = 0; row < 4; row++) {
    const ry = groundY + 8 + row * 16;
    ctx.fillRect(0, ry, worldW, 2);
    const offset = (row % 2) * 18;
    for (let tx = offset; tx < worldW; tx += 36) {
      ctx.fillRect(tx, ry, 2, 16);
    }
  }
  // Subtle dark moss/jade cracks in stone foundation
  ctx.fillStyle = 'rgba(70, 105, 90, 0.18)';
  for (let mx = 24; mx < worldW; mx += 72) {
    ctx.fillRect(mx, groundY + 10, 12, 3);
    ctx.fillRect(mx + 22, groundY + 26, 8, 2);
  }

  // 3 Floating Rune Stone Platforms
  for (const p of state.platforms) {
    ctx.fillStyle = '#090e15';
    ctx.fillRect(p.x - 1, p.y - 1, p.w + 2, p.h + 2);
    ctx.fillStyle = '#1b2836';
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.fillStyle = '#c9a962';
    ctx.fillRect(p.x, p.y, p.w, 1);
    ctx.fillStyle = '#2c4154';
    ctx.fillRect(p.x + 2, p.y + 1, p.w - 4, 2);
    ctx.fillStyle = `rgba(95, 167, 154, ${(0.35 + 0.2 * Math.sin(time * 3 + p.x)).toFixed(2)})`;
    ctx.fillRect(p.x + 8, p.y + p.h, p.w - 16, 2);
  }

  // Dash Afterimages
  for (const a of state.afterimages) {
    ctx.globalAlpha = Math.max(0, a.alpha);
    ctx.fillStyle = a.color;
    ctx.fillRect(Math.round(a.x), Math.round(a.y), a.w, a.h);
  }
  ctx.globalAlpha = 1;

  // Fighters
  drawFighter(ctx, state.bot, time, opts.showDebug);
  drawFighter(ctx, state.player, time, opts.showDebug);

  // Melee Slashes (Bạch Thỉ Cổ)
  for (const s of state.slashes) {
    const alpha = 1 - s.life / s.maxLife;
    ctx.globalAlpha = alpha * 0.9;
    const sx = Math.round(s.x);
    const sy = Math.round(s.y);
    ctx.fillStyle = '#d89b48';
    ctx.fillRect(sx, sy + 2, s.w, 4);
    ctx.fillRect(sx + (s.facing > 0 ? 4 : 0), sy + 9, s.w - 4, 7);
    ctx.fillStyle = '#f2ecdd';
    ctx.fillRect(sx + (s.facing > 0 ? s.w - 7 : 0), sy + 1, 7, s.h - 2);
    if (opts.showDebug) {
      ctx.strokeStyle = '#ffdd55';
      ctx.strokeRect(sx + 0.5, sy + 0.5, s.w - 1, s.h - 1);
    }
  }
  ctx.globalAlpha = 1;

  // Projectiles (Nguyệt Quang Cổ · Phi Kiếm Cổ · Kiếm Lãng Cổ)
  for (const p of state.projectiles) {
    const px = Math.round(p.x);
    const py = Math.round(p.y);
    const dir = Math.sign(p.vx);

    if (p.kind === 'flying_sword') {
      // Phi Kiếm Cổ (Thất chuyển): razor-sharp cyan-white-gold sword beam tearing air
      ctx.fillStyle = 'rgba(126, 240, 232, 0.25)';
      ctx.fillRect(px - dir * 18, py, p.w + 18, p.h);
      ctx.fillStyle = '#5fe0d0';
      ctx.fillRect(px, py + 1, p.w, 4);
      ctx.fillStyle = '#f2ecdd';
      ctx.fillRect(px + (dir > 0 ? 4 : 0), py + 2, p.w - 4, 2);
      // Golden sword hilt / crossguard spark
      ctx.fillStyle = '#e8d5a3';
      ctx.fillRect(dir > 0 ? px + 2 : px + p.w - 4, py, 2, 6);
    } else if (p.kind === 'sword_wave') {
      // Kiếm Lãng Cổ (Thất chuyển): surging 3-crest tidal wave of sword-qi
      const bob = Math.round(Math.sin(time * 20) * 1.5);
      ctx.fillStyle = 'rgba(95, 224, 208, 0.22)';
      ctx.fillRect(px - 2, py - 2, p.w + 4, p.h + 4);
      // 3 surging pixel crests
      ctx.fillStyle = '#2d8a8a';
      ctx.fillRect(px, py + 10, p.w, p.h - 10);
      ctx.fillStyle = '#5fe0d0';
      ctx.fillRect(px + 2, py + 5 + bob, 10, p.h - 5 - bob);
      ctx.fillRect(px + 11, py + 2 - bob, 10, p.h - 2 + bob);
      ctx.fillRect(px + 20, py + 6 + bob, 10, p.h - 6 - bob);
      // White-gold foam sword tips
      ctx.fillStyle = '#f2ecdd';
      ctx.fillRect(px + 4, py + 4 + bob, 4, 2);
      ctx.fillRect(px + 13, py + 1 - bob, 6, 3);
      ctx.fillRect(px + 22, py + 5 + bob, 4, 2);
      ctx.fillStyle = '#e8d5a3';
      ctx.fillRect(px + 14, py + 6, 4, 12);
    } else {
      // Nguyệt Quang Cổ: crescent pixel moonblade
      ctx.fillStyle = 'rgba(165, 210, 184, 0.24)';
      ctx.fillRect(px - dir * 8, py + 1, 12, 8);
      ctx.fillStyle = p.color;
      ctx.fillRect(px + (dir > 0 ? 4 : 2), py, 6, 2);
      ctx.fillRect(px + (dir > 0 ? 7 : 0), py + 2, 5, 6);
      ctx.fillRect(px + (dir > 0 ? 4 : 2), py + 8, 6, 2);
      ctx.fillStyle = '#f2ecdd';
      ctx.fillRect(px + (dir > 0 ? 9 : 1), py + 3, 2, 4);
    }

    if (opts.showDebug) {
      ctx.strokeStyle = '#ffdd55';
      ctx.strokeRect(px + 0.5, py + 0.5, p.w - 1, p.h - 1);
    }
  }

  // Hit & jump particles
  for (const pt of state.particles) {
    ctx.globalAlpha = Math.max(0, 1 - pt.life / pt.maxLife);
    ctx.fillStyle = pt.color;
    ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
  }
  ctx.globalAlpha = 1;

  // Floating Damage Popups
  ctx.font = 'bold 8px monospace';
  ctx.textAlign = 'center';
  for (const pop of state.popups) {
    ctx.globalAlpha = Math.max(0, 1 - pop.life / pop.maxLife);
    ctx.fillStyle = '#090d14';
    ctx.fillText(pop.text, Math.round(pop.x) + 1, Math.round(pop.y) + 1);
    ctx.fillStyle = pop.color;
    ctx.fillText(pop.text, Math.round(pop.x), Math.round(pop.y));
  }
  ctx.globalAlpha = 1;

  ctx.restore(); // end world space

  // Layer 8 (1.16x Foreground): Drifting Foreground Embers & Silhouetted Cliff Corners
  for (let e = 0; e < 14; e++) {
    const ex = Math.round(((e * 53 + time * (7 + (e % 3) * 2) - cameraX * 1.16) % vw + vw) % vw);
    const ey = Math.round(h - 10 - ((e * 31 + time * (9 + (e % 4) * 3)) % 120));
    ctx.globalAlpha = 0.28 + 0.32 * Math.sin(time * 2.4 + e);
    ctx.fillStyle = e % 2 === 0 ? '#a5d2b8' : '#e8d5a3';
    ctx.fillRect(ex, ey, 2, 2);
  }
  ctx.globalAlpha = 1;

  // Debug HUD Overlay — positioned cleanly at y=48 (below top HP bars!)
  if (opts.showDebug) {
    ctx.fillStyle = 'rgba(8, 12, 18, 0.82)';
    ctx.fillRect(6, 48, 192, 44);
    ctx.strokeStyle = 'rgba(201, 169, 98, 0.55)';
    ctx.strokeRect(6.5, 48.5, 191, 43);
    ctx.font = '7px monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#a5d2b8';
    const p = state.player;
    ctx.fillText(`FPS:${opts.fps} CAM:${Math.round(cameraX)} BOT:${opts.botMode.toUpperCase()}`, 10, 58);
    ctx.fillStyle = '#e8d5a3';
    ctx.fillText(`P1 x:${Math.round(p.x)} y:${Math.round(p.y)} vx:${Math.round(p.vx)} vy:${Math.round(p.vy)}`, 10, 69);
    ctx.fillStyle = '#f2ecdd';
    ctx.fillText(
      `ST: ${p.grounded ? 'GND' : 'AIR'} ${p.dashTimer > 0 ? 'DASH' : ''} ${p.shieldTimer > 0 ? 'SHLD' : ''}`,
      10,
      80
    );
  }

  ctx.restore();
}
