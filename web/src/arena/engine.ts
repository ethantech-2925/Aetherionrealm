// Pure simulation engine for Sinh Tử Đài 2D Pixel PvP Arena.
// Supports dynamic 3-slot GuLoadout (Nguyệt Quang, Phi Kiếm, Bạch Thỉ, Kiếm Lãng, Ngọc Bì)
// and 3 Bot modes (Bù nhìn / Bot AI / Skibidi 0ms Tactical Input-Read).
import { DEFAULT_LOADOUT, GU_CATALOG, type GuLoadout, type GuSkillId } from './guCatalog';
import {
  ARENA_GROUND_Y,
  ARENA_HEIGHT,
  ARENA_VIEW_WIDTH,
  ARENA_WIDTH,
  DASH_CONFIG,
  JADE_SHIELD_DURATION,
  JADE_SHIELD_REDUCTION,
  createEmptyInput,
  type ArenaEvents,
  type ArenaState,
  type BotMode,
  type Fighter,
  type FighterId,
  type InputState,
  type Platform,
} from './types';

const GRAVITY = 680;
const MOVE_SPEED = 132;
const JUMP_VEL = -255;
const QI_REGEN_PER_SEC = 10;

function createFighter(
  id: FighterId,
  name: string,
  x: number,
  facing: 1 | -1,
  loadout: GuLoadout
): Fighter {
  return {
    id,
    name,
    loadout,
    x,
    y: ARENA_GROUND_Y - 26,
    vx: 0,
    vy: 0,
    w: 16,
    h: 26,
    facing,
    grounded: true,
    jumpsLeft: 2,
    dropTimer: 0,
    hp: 100,
    maxHp: 100,
    qi: 100,
    maxQi: 100,
    color: id === 'player' ? '#4f9c8c' : '#b8463e',
    visorColor: id === 'player' ? '#e8d5a3' : '#f2c17d',
    dashTimer: 0,
    dashDir: facing,
    shieldTimer: 0,
    hitFlashTimer: 0,
    attackAnimTimer: 0,
    cooldowns: { dash: 0, slot1: 0, slot2: 0, slot3: 0 },
    prevJump: false,
  };
}

export function createArenaState(playerLoadout: GuLoadout = DEFAULT_LOADOUT): ArenaState {
  const botLoadout: GuLoadout = { slot1: 'moonblade', slot2: 'boar', slot3: 'jade' };
  return {
    perspective: 'side-scroller',
    width: ARENA_WIDTH,
    viewportWidth: ARENA_VIEW_WIDTH,
    height: ARENA_HEIGHT,
    groundY: ARENA_GROUND_Y,
    cameraX: (ARENA_WIDTH - ARENA_VIEW_WIDTH) / 2,
    platforms: [
      { x: 104, y: 148, w: 100, h: 8 },
      { x: 330, y: 118, w: 100, h: 8 },
      { x: 556, y: 148, w: 100, h: 8 },
    ],
    player: createFighter('player', 'Cổ Sư', 240, 1, playerLoadout),
    bot: createFighter('bot', 'Địch Thủ', 504, -1, botLoadout),
    projectiles: [],
    slashes: [],
    afterimages: [],
    particles: [],
    popups: [],
    time: 0,
    screenShake: 0,
    hitStop: 0,
    winner: null,
    nextProjId: 1,
  };
}

export function refillFighters(state: ArenaState): void {
  for (const f of [state.player, state.bot]) {
    f.hp = f.maxHp;
    f.qi = f.maxQi;
    f.cooldowns = { dash: 0, slot1: 0, slot2: 0, slot3: 0 };
  }
  state.winner = null;
}

function rectsOverlap(
  ax: number,
  ay: number,
  aw: number,
  ah: number,
  bx: number,
  by: number,
  bw: number,
  bh: number
): boolean {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}

function spawnHitSparks(state: ArenaState, x: number, y: number, color: string, count = 10): void {
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
    const spd = 40 + Math.random() * 95;
    state.particles.push({
      x,
      y,
      vx: Math.cos(angle) * spd,
      vy: Math.sin(angle) * spd - 20,
      life: 0,
      maxLife: 0.25 + Math.random() * 0.22,
      color,
      size: i % 2 === 0 ? 2 : 1,
    });
  }
}

function applyDamage(
  state: ArenaState,
  target: Fighter,
  rawDamage: number,
  kbX: number,
  kbY: number,
  events: ArenaEvents,
  armorPierce = 0
): void {
  if (target.dashTimer > 0) {
    state.popups.push({
      x: target.x + target.w / 2,
      y: target.y - 4,
      vy: -28,
      text: 'NÉ',
      color: '#a5d2b8',
      life: 0,
      maxLife: 0.55,
    });
    return;
  }

  const shielded = target.shieldTimer > 0;
  // Armor pierce bypasses a fraction of Ngọc Bì Cổ's 50% reduction (e.g. Phi Kiếm Cổ pierces 60%)
  const effectiveMultiplier = shielded
    ? JADE_SHIELD_REDUCTION + (1 - JADE_SHIELD_REDUCTION) * armorPierce
    : 1;
  const finalDmg = Math.max(1, Math.round(rawDamage * effectiveMultiplier));
  target.hp = Math.max(0, target.hp - finalDmg);
  target.hitFlashTimer = 0.14;

  if (!shielded || armorPierce >= 0.5) {
    target.vx = shielded ? kbX * 0.45 : kbX;
    if (kbY !== 0) {
      target.vy = shielded ? kbY * 0.45 : kbY;
      target.grounded = false;
    }
  }

  state.screenShake = Math.max(state.screenShake, shielded && armorPierce === 0 ? 2.5 : 5.5);
  state.hitStop = shielded && armorPierce === 0 ? 0.025 : 0.045;
  events.hit = true;

  spawnHitSparks(
    state,
    target.x + target.w / 2,
    target.y + target.h / 2,
    armorPierce > 0 ? '#7ef0e8' : shielded ? '#a5d2b8' : '#e8d5a3',
    12
  );

  const label =
    shielded && armorPierce > 0
      ? `-${finalDmg} (XUYÊN)`
      : shielded
        ? `-${finalDmg} (GIÁP)`
        : `-${finalDmg}`;

  state.popups.push({
    x: target.x + target.w / 2,
    y: target.y - 4,
    vy: -34,
    text: label,
    color: armorPierce > 0 ? '#7ef0e8' : shielded ? '#a5d2b8' : '#f2796e',
    life: 0,
    maxLife: 0.72,
  });

  if (target.hp <= 0 && !state.winner) {
    state.winner = target.id === 'player' ? 'bot' : 'player';
  }
}

function stepMovementSideScroller(
  f: Fighter,
  input: InputState,
  dt: number,
  platforms: Platform[],
  arenaW: number,
  groundY: number,
  state: ArenaState
): void {
  const prevBottom = f.y + f.h;
  if (f.dropTimer > 0) f.dropTimer = Math.max(0, f.dropTimer - dt);

  if (f.dashTimer > 0) {
    f.dashTimer = Math.max(0, f.dashTimer - dt);
    f.vx = f.dashDir * DASH_CONFIG.speed;
    f.vy = 0;
    state.afterimages.push({
      x: f.x,
      y: f.y,
      w: f.w,
      h: f.h,
      color: f.color,
      alpha: 0.55,
    });
  } else {
    const moveDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    if (moveDir !== 0) {
      f.facing = moveDir > 0 ? 1 : -1;
      f.vx += (moveDir * MOVE_SPEED - f.vx) * Math.min(1, dt * 16);
    } else {
      f.vx *= Math.pow(0.001, dt);
      if (Math.abs(f.vx) < 2) f.vx = 0;
    }

    const jumpJustPressed = input.jump && !f.prevJump;
    if (jumpJustPressed) {
      if (input.down && f.grounded && f.y + f.h < groundY - 2) {
        f.dropTimer = 0.22;
        f.grounded = false;
        f.y += 2;
      } else if (f.jumpsLeft > 0) {
        f.vy = JUMP_VEL;
        f.grounded = false;
        f.jumpsLeft -= 1;
        spawnHitSparks(state, f.x + f.w / 2, f.y + f.h, '#8fb8a0', 5);
      }
    }

    f.vy += GRAVITY * dt;
  }

  f.prevJump = input.jump;
  f.x += f.vx * dt;
  f.y += f.vy * dt;

  const margin = 12;
  if (f.x < margin) {
    f.x = margin;
    f.vx = 0;
  } else if (f.x + f.w > arenaW - margin) {
    f.x = arenaW - margin - f.w;
    f.vx = 0;
  }

  f.grounded = false;
  if (f.vy >= 0 && f.dropTimer <= 0) {
    for (const p of platforms) {
      const withinX = f.x + f.w > p.x + 2 && f.x < p.x + p.w - 2;
      if (withinX && prevBottom <= p.y + 4 && f.y + f.h >= p.y) {
        f.y = p.y - f.h;
        f.vy = 0;
        f.grounded = true;
        f.jumpsLeft = 2;
        break;
      }
    }
  }

  if (f.y + f.h >= groundY) {
    f.y = groundY - f.h;
    f.vy = 0;
    f.grounded = true;
    f.jumpsLeft = 2;
  }
}

function executeGuSkill(
  state: ArenaState,
  actor: Fighter,
  target: Fighter,
  skillId: GuSkillId,
  slotKey: 'slot1' | 'slot2' | 'slot3',
  events: ArenaEvents
): void {
  const def = GU_CATALOG[skillId];
  if (actor.cooldowns[slotKey] > 0 || actor.qi < def.qiCost) return;

  actor.qi -= def.qiCost;
  actor.cooldowns[slotKey] = def.cooldown;
  const dir = actor.facing;

  if (skillId === 'jade') {
    actor.shieldTimer = JADE_SHIELD_DURATION;
    events.shield = true;
    spawnHitSparks(state, actor.x + actor.w / 2, actor.y + actor.h / 2, '#64a99d', 8);
    return;
  }

  if (skillId === 'moonblade') {
    actor.attackAnimTimer = 0.14;
    events.slash = true;
    state.projectiles.push({
      id: state.nextProjId++,
      kind: 'moonblade',
      owner: actor.id,
      x: dir > 0 ? actor.x + actor.w : actor.x - 12,
      y: actor.y + 7,
      vx: dir * 280,
      vy: 0,
      w: 12,
      h: 10,
      damage: def.damage,
      armorPierce: 0,
      kbX: dir * 95,
      kbY: -55,
      life: 2.1,
      color: actor.id === 'player' ? '#a5d2b8' : '#f29e74',
    });
    return;
  }

  if (skillId === 'flying_sword') {
    // Phi Kiếm Cổ (Thất chuyển): ultra-fast piercing sword-beam tearing across the arena
    actor.attackAnimTimer = 0.14;
    events.slash = true;
    state.screenShake = Math.max(state.screenShake, 2.2);
    spawnHitSparks(state, dir > 0 ? actor.x + actor.w : actor.x, actor.y + 10, '#7ef0e8', 6);
    state.projectiles.push({
      id: state.nextProjId++,
      kind: 'flying_sword',
      owner: actor.id,
      x: dir > 0 ? actor.x + actor.w : actor.x - 24,
      y: actor.y + 9,
      vx: dir * 520,
      vy: 0,
      w: 24,
      h: 6,
      damage: def.damage,
      armorPierce: def.armorPierce ?? 0.6,
      kbX: dir * 135,
      kbY: -40,
      life: 1.5,
      color: '#7ef0e8',
    });
    return;
  }

  if (skillId === 'sword_wave') {
    // Kiếm Lãng Cổ (Thất chuyển): wide surging 3-crest sword-qi tidal wave sweeping & launching
    actor.attackAnimTimer = 0.2;
    events.slash = true;
    state.screenShake = Math.max(state.screenShake, 3.5);
    state.projectiles.push({
      id: state.nextProjId++,
      kind: 'sword_wave',
      owner: actor.id,
      x: dir > 0 ? actor.x + actor.w - 2 : actor.x - 30,
      y: actor.y + actor.h - 24,
      vx: dir * 225,
      vy: 0,
      w: 32,
      h: 24,
      damage: def.damage,
      armorPierce: 0.2,
      kbX: dir * 170,
      kbY: -175,
      life: 2.0,
      color: '#5fe0d0',
    });
    return;
  }

  if (skillId === 'boar') {
    actor.attackAnimTimer = 0.18;
    events.slash = true;
    const hitW = 34;
    const hitH = 26;
    const hitX = dir > 0 ? actor.x + actor.w - 2 : actor.x - hitW + 2;
    const hitY = actor.y;

    state.slashes.push({
      owner: actor.id,
      x: hitX,
      y: hitY,
      w: hitW,
      h: hitH,
      facing: dir,
      life: 0,
      maxLife: 0.16,
    });

    if (rectsOverlap(hitX, hitY, hitW, hitH, target.x, target.y, target.w, target.h)) {
      applyDamage(state, target, def.damage, dir * 210, -120, events, 0);
    }
  }
}

function handleSkills(
  state: ArenaState,
  actor: Fighter,
  target: Fighter,
  input: InputState,
  events: ArenaEvents
): void {
  if (
    input.dash &&
    actor.cooldowns.dash <= 0 &&
    actor.dashTimer <= 0 &&
    actor.qi >= DASH_CONFIG.qiCost
  ) {
    actor.qi -= DASH_CONFIG.qiCost;
    actor.cooldowns.dash = DASH_CONFIG.cooldown;
    actor.dashTimer = DASH_CONFIG.duration;
    actor.dashDir = input.left ? -1 : input.right ? 1 : actor.facing;
    actor.facing = actor.dashDir;
    events.dash = true;
  }

  if (input.slot3) executeGuSkill(state, actor, target, actor.loadout.slot3, 'slot3', events);
  if (input.slot1) executeGuSkill(state, actor, target, actor.loadout.slot1, 'slot1', events);
  if (input.slot2) executeGuSkill(state, actor, target, actor.loadout.slot2, 'slot2', events);
}

export function computeBotInput(
  state: ArenaState,
  playerInput: InputState,
  botMode: BotMode
): InputState {
  const out = createEmptyInput();
  if (botMode === 'dummy' || state.winner) return out;

  const { bot, player, projectiles } = state;
  const dx = player.x - bot.x;
  const dy = player.y - bot.y;
  const dist = Math.abs(dx);
  const facePlayer: 1 | -1 = dx >= 0 ? 1 : -1;

  // Bot uses classic slot1=moonblade, slot2=boar, slot3=jade
  const canDash = bot.cooldowns.dash <= 0 && bot.qi >= DASH_CONFIG.qiCost;
  const canMoon = bot.cooldowns.slot1 <= 0 && bot.qi >= GU_CATALOG[bot.loadout.slot1].qiCost;
  const canBoar = bot.cooldowns.slot2 <= 0 && bot.qi >= GU_CATALOG[bot.loadout.slot2].qiCost;
  const canJade = bot.cooldowns.slot3 <= 0 && bot.qi >= GU_CATALOG[bot.loadout.slot3].qiCost;

  // =========================================================================
  // SKIBIDI MODE (0ms TACTICAL INPUT-READ — also counters Phi Kiếm & Kiếm Lãng!)
  // =========================================================================
  if (botMode === 'skibidi') {
    const playerPressedMelee =
      (playerInput.slot1 && player.loadout.slot1 === 'boar') ||
      (playerInput.slot2 && player.loadout.slot2 === 'boar') ||
      (playerInput.slot3 && player.loadout.slot3 === 'boar');

    if (playerPressedMelee && dist < 58 && Math.abs(dy) < 32) {
      if (canJade && bot.shieldTimer <= 0) {
        out.slot3 = true;
      } else if (canDash) {
        const cornered = bot.x < 56 || bot.x > state.width - 72;
        out.dash = true;
        out.right = cornered ? facePlayer > 0 : facePlayer < 0;
        out.left = cornered ? facePlayer < 0 : facePlayer > 0;
        return out;
      } else if (bot.jumpsLeft > 0) {
        out.jump = true;
      }
    }

    // 0ms prediction for incoming projectiles (Nguyệt Quang, Phi Kiếm, Kiếm Lãng)
    const incomingProj = projectiles.find((p) => {
      if (p.owner !== 'player') return false;
      const movingToward = Math.sign(p.vx) === Math.sign(bot.x + bot.w / 2 - p.x);
      if (!movingToward) return false;
      const distX = Math.abs(bot.x + bot.w / 2 - p.x);
      const tti = distX / Math.max(1, Math.abs(p.vx));
      const sameHeight = Math.abs(p.y + p.h / 2 - (bot.y + bot.h / 2)) < (p.kind === 'sword_wave' ? 32 : 24);
      return tti < 0.45 && sameHeight;
    });

    const playerFiredRanged =
      (playerInput.slot1 && player.loadout.slot1 !== 'boar' && player.loadout.slot1 !== 'jade') ||
      (playerInput.slot2 && player.loadout.slot2 !== 'boar' && player.loadout.slot2 !== 'jade');

    if ((playerFiredRanged && dist < 240 && Math.abs(dy) < 30) || incomingProj) {
      const isSwordWave = incomingProj?.kind === 'sword_wave';
      const isPierce = incomingProj?.kind === 'flying_sword';
      const projDist = incomingProj ? Math.abs(bot.x - incomingProj.x) : dist;

      // Against Kiếm Lãng (tall ground wave): prioritize double-jump over it!
      if (isSwordWave && bot.jumpsLeft > 0) {
        out.jump = true;
        out.right = facePlayer > 0;
        out.left = facePlayer < 0;
        return out;
      }

      if (canDash && projDist < 115 && dist < 175 && player.shieldTimer <= 0.15) {
        out.dash = true;
        out.right = facePlayer > 0;
        out.left = facePlayer < 0;
        return out;
      }

      if (bot.jumpsLeft > 0) {
        out.jump = true;
        out.right = facePlayer > 0;
        out.left = facePlayer < 0;
        if (canMoon && Math.abs(dy) < 34) {
          bot.facing = facePlayer;
          out.slot1 = true;
        }
        return out;
      }

      // Only use Jade Shield if not a piercing Phi Kiếm (or desperate)
      if (canJade && bot.shieldTimer <= 0 && (!isPierce || bot.hp < 30) && projDist < 48) {
        out.slot3 = true;
      }
    }

    // Corner escape
    const trappedLeft = bot.x < 48 && dx > 0 && dist < 95;
    const trappedRight = bot.x > state.width - 64 && dx < 0 && dist < 95;
    if (trappedLeft || trappedRight) {
      if (canDash) {
        out.dash = true;
        out.right = trappedLeft;
        out.left = trappedRight;
        return out;
      }
      if (bot.jumpsLeft > 0) {
        out.jump = true;
        out.right = trappedLeft;
        out.left = trappedRight;
      }
    }

    // Anti-shield discipline
    if (player.shieldTimer > 0.25) {
      if (dist < 105) {
        out.left = dx > 0;
        out.right = dx < 0;
        if (bot.grounded && dist < 65 && bot.jumpsLeft > 0) out.jump = true;
      }
      if (bot.qi > 82 && canMoon && Math.abs(dy) < 24) {
        bot.facing = facePlayer;
        out.slot1 = true;
      }
      return out;
    }

    // Platform control
    const botOnPlatform = bot.grounded && bot.y + bot.h < state.groundY - 10;
    if (botOnPlatform && dy > 36 && dist < 72 && canBoar) {
      out.down = true;
      out.jump = true;
      return out;
    }
    if (dy < -34 && bot.grounded && dist < 130) {
      out.jump = true;
    }

    // Punish & combos
    const playerVulnerable = player.cooldowns.dash > 0.25 || player.qi < 14;
    if (dist <= 40 && Math.abs(dy) < 26 && canBoar) {
      bot.facing = facePlayer;
      out.slot2 = true;
      return out;
    }
    if (playerVulnerable && canDash && canBoar && bot.qi >= 34 && dist > 54 && dist < 145 && Math.abs(dy) < 24) {
      out.dash = true;
      out.right = facePlayer > 0;
      out.left = facePlayer < 0;
      return out;
    }
    if (dist > 44 && dist < 300 && Math.abs(dy) < 24 && canMoon && (bot.qi >= 28 || player.hp <= 16)) {
      bot.facing = facePlayer;
      out.slot1 = true;
    }

    const idealDist = canBoar ? 32 : 95;
    if (dist > idealDist + 10) {
      out.right = dx > 0;
      out.left = dx < 0;
    } else if (dist < idealDist - 14 && !canBoar) {
      out.left = dx > 0;
      out.right = dx < 0;
    }
    return out;
  }

  // Standard Bot AI
  if (dist > 115) {
    out.right = dx > 0;
    out.left = dx < 0;
  } else if (dist < 42 && Math.sin(state.time * 1.7) > 0.35) {
    out.left = dx > 0;
    out.right = dx < 0;
  }
  if (dy < -44 && bot.grounded && Math.sin(state.time * 2.5) > 0.4) {
    out.jump = true;
  }
  if (dist <= 40 && Math.abs(dy) < 26 && canBoar && Math.sin(state.time * 4) > 0.2) {
    bot.facing = facePlayer;
    out.slot2 = true;
  } else if (dist > 60 && dist < 260 && Math.abs(dy) < 30 && canMoon && Math.sin(state.time * 2.2) > 0.6) {
    bot.facing = facePlayer;
    out.slot1 = true;
  }
  if (bot.hp < 55 && dist < 95 && canJade) {
    out.slot3 = true;
  }
  return out;
}

export function stepArena(
  state: ArenaState,
  playerInput: InputState,
  botMode: BotMode,
  rawDt: number
): ArenaEvents {
  const events: ArenaEvents = { slash: false, hit: false, dash: false, shield: false };
  const dt = Math.min(0.04, rawDt);
  state.time += dt;

  if (state.screenShake > 0) {
    state.screenShake = Math.max(0, state.screenShake - dt * 22);
  }
  if (state.hitStop > 0) {
    state.hitStop = Math.max(0, state.hitStop - dt);
    return events;
  }

  const botInput = computeBotInput(state, playerInput, botMode);

  for (const f of [state.player, state.bot]) {
    f.cooldowns.dash = Math.max(0, f.cooldowns.dash - dt);
    f.cooldowns.slot1 = Math.max(0, f.cooldowns.slot1 - dt);
    f.cooldowns.slot2 = Math.max(0, f.cooldowns.slot2 - dt);
    f.cooldowns.slot3 = Math.max(0, f.cooldowns.slot3 - dt);
    f.shieldTimer = Math.max(0, f.shieldTimer - dt);
    f.hitFlashTimer = Math.max(0, f.hitFlashTimer - dt);
    f.attackAnimTimer = Math.max(0, f.attackAnimTimer - dt);
    if (!state.winner) {
      f.qi = Math.min(f.maxQi, f.qi + QI_REGEN_PER_SEC * dt);
    }
  }

  if (!state.winner) {
    handleSkills(state, state.player, state.bot, playerInput, events);
    handleSkills(state, state.bot, state.player, botInput, events);

    stepMovementSideScroller(state.player, playerInput, dt, state.platforms, state.width, state.groundY, state);
    stepMovementSideScroller(state.bot, botInput, dt, state.platforms, state.width, state.groundY, state);
  }

  const focusX = state.player.x * 0.6 + state.bot.x * 0.4 + 8;
  const maxCamX = Math.max(0, state.width - state.viewportWidth);
  const targetCamX = Math.max(0, Math.min(maxCamX, focusX - state.viewportWidth / 2));
  state.cameraX += (targetCamX - state.cameraX) * Math.min(1, dt * 6);

  // Update projectiles & check hits
  for (let i = state.projectiles.length - 1; i >= 0; i--) {
    const p = state.projectiles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt;

    // Emit crisp trail particles for Rank 7 Sword Path Gu!
    if (p.kind === 'flying_sword' && Math.random() < 0.7) {
      state.particles.push({
        x: p.x + (p.vx > 0 ? 0 : p.w),
        y: p.y + 3,
        vx: -Math.sign(p.vx) * 20,
        vy: (Math.random() - 0.5) * 18,
        life: 0,
        maxLife: 0.18,
        color: '#7ef0e8',
        size: 1,
      });
    } else if (p.kind === 'sword_wave' && Math.random() < 0.55) {
      state.particles.push({
        x: p.x + Math.random() * p.w,
        y: p.y + p.h - 2,
        vx: -Math.sign(p.vx) * 25,
        vy: -30 - Math.random() * 35,
        life: 0,
        maxLife: 0.24,
        color: Math.random() > 0.4 ? '#5fe0d0' : '#e8d5a3',
        size: 2,
      });
    }

    if (p.life <= 0 || p.x < -40 || p.x > state.width + 40) {
      state.projectiles.splice(i, 1);
      continue;
    }

    const target = p.owner === 'player' ? state.bot : state.player;
    if (rectsOverlap(p.x, p.y, p.w, p.h, target.x, target.y, target.w, target.h)) {
      applyDamage(state, target, p.damage, p.kbX, p.kbY, events, p.armorPierce);
      state.projectiles.splice(i, 1);
    }
  }

  for (let i = state.slashes.length - 1; i >= 0; i--) {
    state.slashes[i].life += dt;
    if (state.slashes[i].life >= state.slashes[i].maxLife) state.slashes.splice(i, 1);
  }

  for (let i = state.afterimages.length - 1; i >= 0; i--) {
    state.afterimages[i].alpha -= dt * 3.8;
    if (state.afterimages[i].alpha <= 0.02) state.afterimages.splice(i, 1);
  }

  for (let i = state.particles.length - 1; i >= 0; i--) {
    const pt = state.particles[i];
    pt.life += dt;
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.vy += 180 * dt;
    if (pt.life >= pt.maxLife) state.particles.splice(i, 1);
  }

  for (let i = state.popups.length - 1; i >= 0; i--) {
    const pop = state.popups[i];
    pop.life += dt;
    pop.y += pop.vy * dt;
    if (pop.life >= pop.maxLife) state.popups.splice(i, 1);
  }

  return events;
}
