// Multi-layer 2D Pixel Art Renderer for Sinh Tử Đài (480x270 crisp pixel buffer).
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

  const bands = ['#070b14', '#0c1524', '#122134', '#183042', '#203e4b'];
  const skyH = Math.ceil(h * 0.86);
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

function drawStonePillar(ctx: CanvasRenderingContext2D, x: number, groundY: number, h: number, time: number) {
  const px = Math.round(x);
  const topY = groundY - h;
  // Pillar shaft
  ctx.fillStyle = '#15202d';
  ctx.fillRect(px, topY, 16, h);
  // Highlight edge
  ctx.fillStyle = '#243647';
  ctx.fillRect(px, topY, 2, h);
  ctx.fillStyle = '#0d141d';
  ctx.fillRect(px + 13, topY, 3, h);
  // Top cap
  ctx.fillStyle = '#1e2e3e';
  ctx.fillRect(px - 3, topY - 4, 22, 5);
  ctx.fillStyle = 'rgba(201, 169, 98, 0.35)';
  ctx.fillRect(px - 3, topY - 4, 22, 1);
  // Engraved jade rune ticks
  ctx.fillStyle = 'rgba(110, 156, 129, 0.35)';
  ctx.fillRect(px + 6, topY + 12, 4, 2);
  ctx.fillRect(px + 7, topY + 16, 2, 8);
  ctx.fillRect(px + 5, topY + 26, 6, 2);

  // Swaying cinnabar lantern hanging from side bracket
  const sway = Math.round(Math.sin(time * 1.9 + x * 0.1) * 1.5);
  const lx = px + 18 + sway;
  const ly = topY + 10;
  ctx.fillStyle = '#39424e';
  ctx.fillRect(px + 15, topY + 4, 6, 1);
  ctx.fillRect(px + 19, topY + 5, 1, 5);
  // Lantern glow halo
  ctx.fillStyle = 'rgba(216, 186, 106, 0.14)';
  ctx.fillRect(lx - 4, ly - 3, 12, 14);
  // Lantern body
  ctx.fillStyle = '#9c3f33';
  ctx.fillRect(lx - 1, ly, 6, 8);
  ctx.fillStyle = '#e8d5a3';
  ctx.fillRect(lx + 1, ly + 2, 2, 4);
  ctx.fillStyle = '#c9a962';
  ctx.fillRect(lx - 1, ly - 1, 6, 1);
  ctx.fillRect(lx - 1, ly + 8, 6, 1);
}

function drawFighter(ctx: CanvasRenderingContext2D, f: Fighter, time: number, showDebug: boolean) {
  const rx = Math.round(f.x);
  const ry = Math.round(f.y);

  // Ground shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
  ctx.fillRect(rx + 2, ry + f.h - 1, f.w - 4, 3);

  // Colored rectangle placeholder body (crisp pixel outline + inner shade)
  const flash = f.hitFlashTimer > 0;
  ctx.fillStyle = '#090d14';
  ctx.fillRect(rx - 1, ry - 1, f.w + 2, f.h + 2);
  ctx.fillStyle = flash ? '#f2ecdd' : f.color;
  ctx.fillRect(rx, ry, f.w, f.h);

  // Subtle top highlight & bottom shade for 2D pixel depth
  if (!flash) {
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(rx, ry, f.w, 2);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(rx, ry + f.h - 4, f.w, 4);
  }

  // Headband / facing visor so direction is unmistakable
  ctx.fillStyle = f.visorColor;
  const visorX = f.facing > 0 ? rx + f.w - 6 : rx + 1;
  ctx.fillRect(visorX, ry + 5, 5, 3);

  // Ngọc Bì Cổ (Jade Shield) aura
  if (f.shieldTimer > 0) {
    const pulse = 0.55 + 0.35 * Math.sin(time * 12);
    ctx.save();
    ctx.globalAlpha = pulse;
    ctx.strokeStyle = '#a5d2b8';
    ctx.lineWidth = 1;
    ctx.strokeRect(rx - 3.5, ry - 3.5, f.w + 7, f.h + 7);
    ctx.fillStyle = 'rgba(95, 167, 154, 0.22)';
    ctx.fillRect(rx - 3, ry - 3, f.w + 6, f.h + 6);
    ctx.restore();
  }

  // Overhead mini HP bar
  const barW = 22;
  const barX = rx + Math.floor((f.w - barW) / 2);
  const barY = ry - 8;
  ctx.fillStyle = '#0b1018';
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
  const { width: w, height: h, groundY, time } = state;
  ctx.imageSmoothingEnabled = false;

  // Camera subtle parallax based on player X + screen shake
  const camNorm = (state.player.x / w - 0.5) * 2;
  const shakeX = state.screenShake > 0 ? Math.round((Math.random() - 0.5) * state.screenShake * 2) : 0;
  const shakeY = state.screenShake > 0 ? Math.round((Math.random() - 0.5) * state.screenShake * 2) : 0;

  ctx.save();
  ctx.translate(shakeX, shakeY);

  // Layer 1: Dithered Night Sky
  ctx.drawImage(getArenaSkyBuffer(w, h), 0, 0);

  // Stars
  for (let i = 0; i < 48; i++) {
    const sx = Math.round(((i * 67 + 19) % (w - 10)) + 5 - camNorm * 1.5);
    const sy = ((i * 29 + 7) % 130) + 4;
    const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * (0.9 + (i % 4) * 0.35) + i));
    ctx.globalAlpha = tw;
    ctx.fillStyle = i % 5 === 0 ? '#e8d5a3' : '#f2ecdd';
    ctx.fillRect(sx, sy, i % 9 === 0 ? 2 : 1, i % 9 === 0 ? 2 : 1);
  }
  ctx.globalAlpha = 1;

  // Detailed Moon
  const moonX = Math.round(w * 0.5 - camNorm * 3);
  const moonY = 52;
  ctx.fillStyle = 'rgba(232, 213, 163, 0.08)';
  ctx.fillRect(moonX - 24, moonY - 24, 48, 48);
  ctx.fillStyle = 'rgba(242, 236, 221, 0.16)';
  ctx.fillRect(moonX - 18, moonY - 18, 36, 36);
  ctx.fillStyle = '#ede7d2';
  ctx.fillRect(moonX - 13, moonY - 13, 26, 26);
  ctx.fillStyle = 'rgba(154, 168, 164, 0.28)';
  ctx.fillRect(moonX - 6, moonY - 4, 6, 5);
  ctx.fillRect(moonX + 3, moonY + 2, 5, 4);

  // Layer 2: Far & Mid-Far Thanh Mao Sơn Mountain Ridges
  const drawRidge = (baseY: number, amp: number, seed: number, par: number, col: string) => {
    ctx.fillStyle = col;
    for (let x = 0; x < w; x += 6) {
      const wx = x + camNorm * par;
      const y = Math.round(
        baseY - Math.abs(Math.sin(wx * 0.017 + seed) * amp + Math.sin(wx * 0.043 + seed) * (amp * 0.4))
      );
      ctx.fillRect(x, y, 6, groundY - y);
    }
  };
  drawRidge(groundY - 42, 34, 1.2, 5, '#102030');
  drawRidge(groundY - 22, 26, 3.8, 9, '#0b1622');

  // Layer 3: Ancient Sinh Tử Đài Stone Pillars & Swaying Lanterns
  drawStonePillar(ctx, 28 - camNorm * 12, groundY, 128, time);
  drawStonePillar(ctx, w - 44 - camNorm * 12, groundY, 128, time);
  drawStonePillar(ctx, w * 0.5 - 8 - camNorm * 8, groundY, 94, time);

  // Low drifting jade mist
  const mistOffset = (time * 8) % (w + 120);
  ctx.fillStyle = 'rgba(110, 156, 129, 0.08)';
  ctx.fillRect(Math.round(mistOffset - 120), groundY - 26, 130, 8);
  ctx.fillRect(Math.round(((mistOffset + 220) % (w + 120)) - 120), groundY - 14, 150, 7);

  // Layer 4: Main Stone Arena Floor + 2 Floating Stone Platforms
  ctx.fillStyle = '#121a24';
  ctx.fillRect(0, groundY, w, h - groundY);
  ctx.fillStyle = '#253445';
  ctx.fillRect(0, groundY, w, 3);
  ctx.fillStyle = 'rgba(201, 169, 98, 0.4)';
  ctx.fillRect(0, groundY, w, 1);
  // Carved floor stone tiles
  ctx.fillStyle = '#0c121a';
  for (let tx = 0; tx < w; tx += 32) {
    ctx.fillRect(tx, groundY + 3, 2, h - groundY);
  }

  // Floating stone platforms
  for (const p of state.platforms) {
    ctx.fillStyle = '#090e15';
    ctx.fillRect(p.x - 1, p.y - 1, p.w + 2, p.h + 2);
    ctx.fillStyle = '#1b2836';
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.fillStyle = '#c9a962';
    ctx.fillRect(p.x, p.y, p.w, 1);
    // Glowing jade underside
    ctx.fillStyle = 'rgba(95, 167, 154, 0.45)';
    ctx.fillRect(p.x + 8, p.y + p.h, p.w - 16, 2);
  }

  // Layer 5: Dash Afterimages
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
    ctx.globalAlpha = alpha * 0.85;
    ctx.fillStyle = '#e8d5a3';
    const sx = Math.round(s.x);
    const sy = Math.round(s.y);
    ctx.fillRect(sx, sy + 4, s.w, 4);
    ctx.fillRect(sx + (s.facing > 0 ? 6 : 0), sy + 10, s.w - 6, 6);
    ctx.fillStyle = '#f2ecdd';
    ctx.fillRect(sx + (s.facing > 0 ? s.w - 8 : 0), sy + 2, 8, s.h - 4);
    if (opts.showDebug) {
      ctx.strokeStyle = '#ffdd55';
      ctx.strokeRect(sx + 0.5, sy + 0.5, s.w - 1, s.h - 1);
    }
  }
  ctx.globalAlpha = 1;

  // Projectiles (Nguyệt Quang Cổ — crescent pixel moonblade)
  for (const p of state.projectiles) {
    const px = Math.round(p.x);
    const py = Math.round(p.y);
    const dir = Math.sign(p.vx);
    ctx.fillStyle = 'rgba(165, 210, 184, 0.25)';
    ctx.fillRect(px - dir * 6, py + 2, 10, 6);
    ctx.fillStyle = p.color;
    ctx.fillRect(px + (dir > 0 ? 4 : 2), py, 6, 2);
    ctx.fillRect(px + (dir > 0 ? 7 : 0), py + 2, 5, 6);
    ctx.fillRect(px + (dir > 0 ? 4 : 2), py + 8, 6, 2);
    ctx.fillStyle = '#f2ecdd';
    ctx.fillRect(px + (dir > 0 ? 9 : 1), py + 3, 2, 4);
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

  // Layer 6: Debug HUD Overlay inside Canvas
  if (opts.showDebug) {
    ctx.fillStyle = 'rgba(8, 12, 18, 0.78)';
    ctx.fillRect(6, 6, 178, 44);
    ctx.strokeStyle = 'rgba(201, 169, 98, 0.5)';
    ctx.strokeRect(6.5, 6.5, 177, 43);
    ctx.font = '7px monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#a5d2b8';
    const p = state.player;
    ctx.fillText(
      `FPS:${opts.fps} MODE:${state.perspective} BOT:${opts.botMode.toUpperCase()}`,
      10,
      16
    );
    ctx.fillStyle = '#e8d5a3';
    ctx.fillText(
      `P1 x:${Math.round(p.x)} y:${Math.round(p.y)} vx:${Math.round(p.vx)} vy:${Math.round(p.vy)}`,
      10,
      27
    );
    ctx.fillStyle = '#f2ecdd';
    ctx.fillText(
      `ST: ${p.grounded ? 'GND' : 'AIR'} ${p.dashTimer > 0 ? 'DASH' : ''} ${p.shieldTimer > 0 ? 'SHLD' : ''}`,
      10,
      38
    );
  }

  ctx.restore();
}
