// Core types & data-driven balance config for Sinh Tử Đài 2D Pixel PvP Arena.
// PerspectiveMode is decoupled from combat so 'top-down' can be added without rewriting skills.

export type PerspectiveMode = 'side-scroller' | 'top-down';

export type BotMode = 'dummy' | 'ai' | 'skibidi';

export type FighterId = 'player' | 'bot';

export interface InputState {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  jump: boolean;
  dash: boolean;
  moonblade: boolean; // [J] Nguyệt Quang Cổ
  boar: boolean; // [U] Bạch Thỉ Cổ
  jade: boolean; // [I] Ngọc Bì Cổ
}

export interface Cooldowns {
  dash: number;
  moonblade: number;
  boar: number;
  jade: number;
}

export interface Afterimage {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  alpha: number;
}

export interface Fighter {
  id: FighterId;
  name: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  facing: 1 | -1;
  grounded: boolean;
  jumpsLeft: number;
  dropTimer: number;
  hp: number;
  maxHp: number;
  qi: number;
  maxQi: number;
  color: string;
  visorColor: string;
  dashTimer: number;
  dashDir: 1 | -1;
  shieldTimer: number;
  hitFlashTimer: number;
  attackAnimTimer: number;
  cooldowns: Cooldowns;
  prevJump: boolean;
}

export interface Projectile {
  id: number;
  owner: FighterId;
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  damage: number;
  life: number;
  color: string;
}

export interface MeleeSlash {
  owner: FighterId;
  x: number;
  y: number;
  w: number;
  h: number;
  facing: 1 | -1;
  life: number;
  maxLife: number;
}

export interface ArenaParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: 1 | 2;
}

export interface DamagePopup {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

export interface Platform {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface ArenaEvents {
  slash: boolean;
  hit: boolean;
  dash: boolean;
  shield: boolean;
}

export interface ArenaState {
  perspective: PerspectiveMode;
  width: number; // total world width (760px)
  viewportWidth: number; // visible pixel camera width (480px)
  height: number;
  groundY: number;
  cameraX: number;
  platforms: Platform[];
  player: Fighter;
  bot: Fighter;
  projectiles: Projectile[];
  slashes: MeleeSlash[];
  afterimages: Afterimage[];
  particles: ArenaParticle[];
  popups: DamagePopup[];
  time: number;
  screenShake: number;
  hitStop: number;
  winner: FighterId | null;
  nextProjId: number;
}

// PLACEHOLDER balance numbers for prototype testing
export const SKILL_CONFIG = {
  moonblade: {
    label: 'Nguyệt Quang',
    keyHint: 'J',
    qiCost: 14,
    cooldown: 0.65,
    damage: 14,
    speed: 280,
  },
  boar: {
    label: 'Bạch Thỉ',
    keyHint: 'U',
    qiCost: 22,
    cooldown: 1.4,
    damage: 26,
    knockbackX: 210,
    knockbackY: -120,
    range: 34,
  },
  jade: {
    label: 'Ngọc Bì',
    keyHint: 'I',
    qiCost: 26,
    cooldown: 4.5,
    duration: 2.0,
    reduction: 0.5,
  },
  dash: {
    label: 'Lướt',
    keyHint: 'Shift',
    qiCost: 10,
    cooldown: 1.0,
    duration: 0.16,
    speed: 330,
  },
} as const;

export const ARENA_VIEW_WIDTH = 480;
export const ARENA_WIDTH = 760;
export const ARENA_HEIGHT = 270;
export const ARENA_GROUND_Y = 202;

export function createEmptyInput(): InputState {
  return {
    left: false,
    right: false,
    up: false,
    down: false,
    jump: false,
    dash: false,
    moonblade: false,
    boar: false,
    jade: false,
  };
}
