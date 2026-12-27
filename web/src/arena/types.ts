// Core types & balance config for Sinh Tử Đài 2D Pixel PvP Arena.
// Supports dynamic 3-slot GuLoadout (including Rank 7 Phi Kiếm Cổ & Kiếm Lãng Cổ).
import type { GuLoadout } from './guCatalog';

export type PerspectiveMode = 'side-scroller' | 'top-down';

export type BotMode = 'dummy' | 'ai' | 'skibidi';

export type FighterId = 'player' | 'bot';

export type ProjectileKind = 'moonblade' | 'flying_sword' | 'sword_wave';

export interface InputState {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  jump: boolean;
  dash: boolean;
  slot1: boolean; // [J] Primary Gu slot
  slot2: boolean; // [U] Secondary Gu slot
  slot3: boolean; // [I] Third Gu slot
}

export interface Cooldowns {
  dash: number;
  slot1: number;
  slot2: number;
  slot3: number;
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
  loadout: GuLoadout;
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
  kind: ProjectileKind;
  owner: FighterId;
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  damage: number;
  armorPierce: number;
  kbX: number;
  kbY: number;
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

export const DASH_CONFIG = {
  label: 'Lướt',
  keyHint: 'Shift',
  qiCost: 10,
  cooldown: 1.0,
  duration: 0.16,
  speed: 330,
} as const;

export const JADE_SHIELD_DURATION = 2.0;
export const JADE_SHIELD_REDUCTION = 0.5;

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
    slot1: false,
    slot2: false,
    slot3: false,
  };
}
