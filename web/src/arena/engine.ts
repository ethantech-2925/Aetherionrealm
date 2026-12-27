// Pure simulation engine for Sinh Tử Đài 2D Pixel PvP Arena.
// Movement controller is decoupled via PerspectiveMode so 'top-down' can be plugged in cleanly.
import {
  ARENA_GROUND_Y,
  ARENA_HEIGHT,
  ARENA_VIEW_WIDTH,
  ARENA_WIDTH,
  SKILL_CONFIG,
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

function createFighter(id: FighterId, name: string, x: number, facing: 1 | -1): Fighter {
  return {
    id,
    name,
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
    cooldowns: { dash: 0, moonblade: 0, boar: 0, jade: 0 },
    prevJump: false,
  };
}

export function createArenaState(): ArenaState {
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
    player: createFighter('player', 'Cổ Sư', 240, 1),
    bot: createFighter('bot', 'Địch Thủ', 504, -1),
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
    f.cooldowns = { dash: 0, moonblade: 0, boar: 0, jade: 0 };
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
  events: ArenaEvents
): void {
  // Invincible while dashing (i-frames)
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
  const finalDmg = Math.max(1, Math.round(shielded ? rawDamage * SKILL_CONFIG.jade.reduction : rawDamage));
  target.hp = Math.max(0, target.hp - finalDmg);
  target.hitFlashTimer = 0.14;

  if (!shielded) {
    target.vx = kbX;
    if (kbY !== 0) {
      target.vy = kbY;
      target.grounded = false;
    }
  }

  state.screenShake = Math.max(state.screenShake, shielded ? 2.5 : 5);
  state.hitStop = shielded ? 0.025 : 0.045;
  events.hit = true;

  spawnHitSparks(state, target.x + target.w / 2, target.y + target.h / 2, shielded ? '#a5d2b8' : '#e8d5a3', 12);

  state.popups.push({
    x: target.x + target.w / 2,
    y: target.y - 4,
    vy: -34,
    text: shielded ? `-${finalDmg} (GIÁP)` : `-${finalDmg}`,
    color: shielded ? '#a5d2b8' : '#f2796e',
    life: 0,
    maxLife: 0.7,
  });

  if (target.hp <= 0 && !state.winner) {
    state.winner = target.id === 'player' ? 'bot' : 'player';
  }
}

// Side-scroller movement controller (clean seam to add stepMovementTopDown later)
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
    f.vx = f.dashDir * SKILL_CONFIG.dash.speed;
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

    // Jump edge-trigger (supports drop-through on platforms via down + jump)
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

  // Arena horizontal bounds
  const margin = 12;
  if (f.x < margin) {
    f.x = margin;
    f.vx = 0;
  } else if (f.x + f.w > arenaW - margin) {
    f.x = arenaW - margin - f.w;
    f.vx = 0;
  }

  // Ground & one-way platform collisions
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

function handleSkills(
  state: ArenaState,
  actor: Fighter,
  target: Fighter,
  input: InputState,
  events: ArenaEvents
): void {
  // 1. Dash [Shift/K]
  if (
    input.dash &&
    actor.cooldowns.dash <= 0 &&
    actor.dashTimer <= 0 &&
    actor.qi >= SKILL_CONFIG.dash.qiCost
  ) {
    actor.qi -= SKILL_CONFIG.dash.qiCost;
    actor.cooldowns.dash = SKILL_CONFIG.dash.cooldown;
    actor.dashTimer = SKILL_CONFIG.dash.duration;
    actor.dashDir = input.left ? -1 : input.right ? 1 : actor.facing;
    actor.facing = actor.dashDir;
    events.dash = true;
  }

  // 2. Ngọc Bì Cổ [I] — Jade Shield
  if (input.jade && actor.cooldowns.jade <= 0 && actor.qi >= SKILL_CONFIG.jade.qiCost) {
    actor.qi -= SKILL_CONFIG.jade.qiCost;
    actor.cooldowns.jade = SKILL_CONFIG.jade.cooldown;
    actor.shieldTimer = SKILL_CONFIG.jade.duration;
    events.shield = true;
    spawnHitSparks(state, actor.x + actor.w / 2, actor.y + actor.h / 2, '#64a99d', 8);
  }

  // 3. Nguyệt Quang Cổ [J] — Moonblade Projectile
  if (input.moonblade && actor.cooldowns.moonblade <= 0 && actor.qi >= SKILL_CONFIG.moonblade.qiCost) {
    actor.qi -= SKILL_CONFIG.moonblade.qiCost;
    actor.cooldowns.moonblade = SKILL_CONFIG.moonblade.cooldown;
    actor.attackAnimTimer = 0.14;
    events.slash = true;
    const dir = actor.facing;
    state.projectiles.push({
      id: state.nextProjId++,
      owner: actor.id,
      x: dir > 0 ? actor.x + actor.w : actor.x - 12,
      y: actor.y + 7,
      vx: dir * SKILL_CONFIG.moonblade.speed,
      vy: 0,
      w: 12,
      h: 10,
      damage: SKILL_CONFIG.moonblade.damage,
      life: 1.8,
      color: actor.id === 'player' ? '#a5d2b8' : '#f29e74',
    });
  }

  // 4. Bạch Thỉ Cổ [U] — Boar Strength Melee Smash
  if (input.boar && actor.cooldowns.boar <= 0 && actor.qi >= SKILL_CONFIG.boar.qiCost) {
    actor.qi -= SKILL_CONFIG.boar.qiCost;
    actor.cooldowns.boar = SKILL_CONFIG.boar.cooldown;
    actor.attackAnimTimer = 0.18;
    events.slash = true;
    const dir = actor.facing;
    const hitW = SKILL_CONFIG.boar.range;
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
      applyDamage(
        state,
        target,
        SKILL_CONFIG.boar.damage,
        dir * SKILL_CONFIG.boar.knockbackX,
        SKILL_CONFIG.boar.knockbackY,
        events
      );
    }
  }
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

  // =========================================================================
  // SKIBIDI MODE (0ms TACTICAL INPUT-READ):
  // Frame-0 threat prediction, anti-shield discipline, cooldown punish combos,
  // platform high-ground control, and corner-escape cross-ups.
  // =========================================================================
  if (botMode === 'skibidi') {
    const canDash = bot.cooldowns.dash <= 0 && bot.qi >= SKILL_CONFIG.dash.qiCost;
    const canJade = bot.cooldowns.jade <= 0 && bot.qi >= SKILL_CONFIG.jade.qiCost;
    const canBoar = bot.cooldowns.boar <= 0 && bot.qi >= SKILL_CONFIG.boar.qiCost;
    const canMoon = bot.cooldowns.moonblade <= 0 && bot.qi >= SKILL_CONFIG.moonblade.qiCost;

    // 1. Frame-0 counter to player's Bạch Thỉ Cổ melee strike
    if (playerInput.boar && dist < 58 && Math.abs(dy) < 32) {
      if (canJade && bot.shieldTimer <= 0) {
        out.jade = true;
      } else if (canDash) {
        // Cross-up dash behind player if near corner, else back-dash
        const cornered = bot.x < 56 || bot.x > state.width - 72;
        out.dash = true;
        out.right = cornered ? facePlayer > 0 : facePlayer < 0;
        out.left = cornered ? facePlayer < 0 : facePlayer > 0;
        return out;
      } else if (bot.jumpsLeft > 0) {
        out.jump = true;
      }
    }

    // 2. Frame-0 trajectory prediction for incoming Nguyệt Quang Cổ projectiles
    const incomingProj = projectiles.find((p) => {
      if (p.owner !== 'player') return false;
      const movingToward = Math.sign(p.vx) === Math.sign(bot.x + bot.w / 2 - p.x);
      if (!movingToward) return false;
      const distX = Math.abs(bot.x + bot.w / 2 - p.x);
      const tti = distX / Math.max(1, Math.abs(p.vx));
      const sameHeight = Math.abs(p.y + p.h / 2 - (bot.y + bot.h / 2)) < 24;
      return tti < 0.42 && sameHeight;
    });

    if (
      (playerInput.moonblade && dist < 175 && Math.abs(dy) < 28 && player.cooldowns.moonblade <= 0) ||
      incomingProj
    ) {
      const projDist = incomingProj ? Math.abs(bot.x - incomingProj.x) : dist;
      // Optimal counter: i-frame dash THROUGH projectile to punish if within strike distance
      if (canDash && projDist < 95 && dist < 155 && player.shieldTimer <= 0.15) {
        out.dash = true;
        out.right = facePlayer > 0;
        out.left = facePlayer < 0;
        return out;
      }
      // Otherwise jump cleanly over the moonblade
      if (bot.jumpsLeft > 0) {
        out.jump = true;
        out.right = facePlayer > 0;
        out.left = facePlayer < 0;
        // Fire counter moonblade while airborne if aligned
        if (canMoon && Math.abs(dy) < 34) {
          bot.facing = facePlayer;
          out.moonblade = true;
        }
        return out;
      }
      // Last resort if out of jumps & dash: frame-0 Jade Shield parry right before impact
      if (canJade && bot.shieldTimer <= 0 && projDist < 42) {
        out.jade = true;
      }
    }

    // 3. Corner escape: never get trapped in arena edges
    const trappedLeft = bot.x < 44 && dx > 0 && dist < 95;
    const trappedRight = bot.x > state.width - 60 && dx < 0 && dist < 95;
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

    // 4. Anti-Shield discipline: don't waste Bạch Thỉ Cổ into player's Ngọc Bì Cổ!
    if (player.shieldTimer > 0.25) {
      // Maintain safe kiting distance and regen Qi until shield drops
      if (dist < 105) {
        out.left = dx > 0;
        out.right = dx < 0;
        if (bot.grounded && dist < 65 && bot.jumpsLeft > 0) out.jump = true;
      }
      // Light poke only if Qi is nearly full
      if (bot.qi > 82 && canMoon && Math.abs(dy) < 24) {
        bot.facing = facePlayer;
        out.moonblade = true;
      }
      return out;
    }

    // 5. Platform & High-Ground ambush control
    const botOnPlatform = bot.grounded && bot.y + bot.h < state.groundY - 10;
    const playerBelow = dy > 36;
    const playerAbove = dy < -34;

    if (botOnPlatform && playerBelow && dist < 72 && canBoar) {
      // Drop-through ambush from floating platform!
      out.down = true;
      out.jump = true;
      return out;
    }
    if (playerAbove && bot.grounded && dist < 130) {
      out.jump = true;
    }

    // 6. Cooldown Punish & Rushdown Combos
    const playerVulnerable = player.cooldowns.dash > 0.25 || player.cooldowns.jade > 0.5 || player.qi < 14;

    // Close-range lethal strike (Bạch Thỉ Cổ)
    if (dist <= 40 && Math.abs(dy) < 26 && canBoar) {
      bot.facing = facePlayer;
      out.boar = true;
      return out;
    }

    // Dash-in punish when player is vulnerable and Bạch Thỉ is ready
    if (playerVulnerable && canDash && canBoar && bot.qi >= 34 && dist > 54 && dist < 135 && Math.abs(dy) < 24) {
      out.dash = true;
      out.right = facePlayer > 0;
      out.left = facePlayer < 0;
      return out;
    }

    // Mid-range pressure / juggle follow-up with Nguyệt Quang Cổ
    if (dist > 44 && dist < 270 && Math.abs(dy) < 24 && canMoon && (bot.qi >= 28 || player.hp <= 16)) {
      bot.facing = facePlayer;
      out.moonblade = true;
    }

    // Smart spacing: stay near optimal strike range (30..50 if Boar ready, else 90..120)
    const idealDist = canBoar ? 32 : 92;
    if (dist > idealDist + 10) {
      out.right = dx > 0;
      out.left = dx < 0;
    } else if (dist < idealDist - 14 && !canBoar) {
      out.left = dx > 0;
      out.right = dx < 0;
    }

    return out;
  }

  // =========================================================================
  // STANDARD BOT AI: Natural, readable spacing and periodic attacks
  // =========================================================================
  if (dist > 115) {
    out.right = dx > 0;
    out.left = dx < 0;
  } else if (dist < 42) {
    // Occasional back-off
    if (Math.sin(state.time * 1.7) > 0.35) {
      out.left = dx > 0;
      out.right = dx < 0;
    }
  }

  if (dy < -44 && bot.grounded && Math.sin(state.time * 2.5) > 0.4) {
    out.jump = true;
  }

  // Attack cadence
  if (dist <= 40 && Math.abs(dy) < 26 && bot.cooldowns.boar <= 0 && Math.sin(state.time * 4) > 0.2) {
    bot.facing = facePlayer;
    out.boar = true;
  } else if (
    dist > 60 &&
    dist < 240 &&
    Math.abs(dy) < 30 &&
    bot.cooldowns.moonblade <= 0 &&
    Math.sin(state.time * 2.2) > 0.6
  ) {
    bot.facing = facePlayer;
    out.moonblade = true;
  }

  // Defensive shield when below 55% HP
  if (bot.hp < 55 && dist < 95 && bot.cooldowns.jade <= 0 && bot.qi >= SKILL_CONFIG.jade.qiCost) {
    out.jade = true;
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

  // Hit-stop freeze frame for juicy impact feel
  if (state.hitStop > 0) {
    state.hitStop = Math.max(0, state.hitStop - dt);
    return events;
  }

  const botInput = computeBotInput(state, playerInput, botMode);

  // Tick timers & Qi regen
  for (const f of [state.player, state.bot]) {
    f.cooldowns.dash = Math.max(0, f.cooldowns.dash - dt);
    f.cooldowns.moonblade = Math.max(0, f.cooldowns.moonblade - dt);
    f.cooldowns.boar = Math.max(0, f.cooldowns.boar - dt);
    f.cooldowns.jade = Math.max(0, f.cooldowns.jade - dt);
    f.shieldTimer = Math.max(0, f.shieldTimer - dt);
    f.hitFlashTimer = Math.max(0, f.hitFlashTimer - dt);
    f.attackAnimTimer = Math.max(0, f.attackAnimTimer - dt);
    if (!state.winner) {
      f.qi = Math.min(f.maxQi, f.qi + QI_REGEN_PER_SEC * dt);
    }
  }

  if (!state.winner) {
    // Handle skills first so 0ms Skibidi can react on exact same frame
    handleSkills(state, state.player, state.bot, playerInput, events);
    handleSkills(state, state.bot, state.player, botInput, events);

    // Movement
    stepMovementSideScroller(state.player, playerInput, dt, state.platforms, state.width, state.groundY, state);
    stepMovementSideScroller(state.bot, botInput, dt, state.platforms, state.width, state.groundY, state);
  }

  // Smooth horizontal camera follow (60% player, 40% bot, clamped to world bounds)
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

    if (p.life <= 0 || p.x < -20 || p.x > state.width + 20) {
      state.projectiles.splice(i, 1);
      continue;
    }

    const target = p.owner === 'player' ? state.bot : state.player;
    if (rectsOverlap(p.x, p.y, p.w, p.h, target.x, target.y, target.w, target.h)) {
      applyDamage(state, target, p.damage, Math.sign(p.vx) * 95, -55, events);
      state.projectiles.splice(i, 1);
    }
  }

  // Update slashes
  for (let i = state.slashes.length - 1; i >= 0; i--) {
    state.slashes[i].life += dt;
    if (state.slashes[i].life >= state.slashes[i].maxLife) state.slashes.splice(i, 1);
  }

  // Update afterimages
  for (let i = state.afterimages.length - 1; i >= 0; i--) {
    state.afterimages[i].alpha -= dt * 3.8;
    if (state.afterimages[i].alpha <= 0.02) state.afterimages.splice(i, 1);
  }

  // Update particles
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const pt = state.particles[i];
    pt.life += dt;
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.vy += 180 * dt;
    if (pt.life >= pt.maxLife) state.particles.splice(i, 1);
  }

  // Update damage popups
  for (let i = state.popups.length - 1; i >= 0; i--) {
    const pop = state.popups[i];
    pop.life += dt;
    pop.y += pop.vy * dt;
    if (pop.life >= pop.maxLife) state.popups.splice(i, 1);
  }

  return events;
}
