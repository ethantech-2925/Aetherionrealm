// Cấu hình gameplay và dữ liệu tĩnh cho TIÊN ĐẠO: HUYỀN SƠN KÝ
// Mọi giá trị cân bằng là giả định ban đầu, có thể chỉnh tại đây.

export const SAVE_KEY = 'tien-dao-save-v1';
export const SAVE_VERSION = 1;

export const COLORS = {
  bg: 0x07171f,
  fog: 0x07171f,
  groundDark: '#15342f',
  groundLight: '#2e5a48',
  groundDirt: '#6c6145',
  stone: '#52696c',
  stoneDark: '#30464d',
  wood: '#4a2f22',
  woodDark: '#2c1c16',
  roof: '#1f4f58',
  roofEdge: '#2e7f86',
  gold: 0xf5c86b,
  goldCss: '#f5c86b',
  cyan: 0x64e3d0,
  cyanCss: '#64e3d0',
  purple: 0x8c5ad6,
  purpleCss: '#b58cff',
  red: 0xff5364,
  redCss: '#ff5364',
  green: 0x92f0a4,
  greenCss: '#92f0a4',
  herb: 0x7ff0b0,
  water: 0x2f9ab8,
  moonlight: 0xc4e4ff,
  warm: 0xffd489,
};

export const PLAYER_CONFIG = {
  baseHp: 120,
  baseMp: 60,
  baseAtk: 22,
  hpPerLevel: 12,
  mpPerLevel: 5,
  atkPerLevel: 3,
  xpPerLevel: 40,
  moveSpeed: 7.2,
  sprintMult: 1.42,
  radius: 0.55,
  attackRange: 3.45,
  attackHalfArc: 1.05,
  attackCooldown: 0.42,
  attackAnim: 0.30,
  skillCost: 15,
  skillCooldown: 1.8,
  skillDamageMult: 1.8,
  skillSpeed: 21,
  skillLife: 0.72,
  skillRadius: 0.9,
  invulnTime: 0.55,
  mpRegen: 4.5,
  herbHeal: 28,
  herbRespawn: 20,
  waveHealPercent: 0.25,
};

export const REALMS = [
  { id: 'luyen-khi', name: 'Luyện Khí', threshold: 0, mult: 1.0, color: 0x8ce8d5, colorCss: '#8ce8d5', title: 'Luyện Khí sơ nhập' },
  { id: 'truc-co', name: 'Trúc Cơ', threshold: 120, mult: 1.25, color: 0x7fcdff, colorCss: '#7fcdff', title: 'Trúc Cơ kỳ' },
  { id: 'kim-dan', name: 'Kim Đan', threshold: 300, mult: 1.55, color: 0xf5c86b, colorCss: '#f5c86b', title: 'Kim Đan chân nhân' },
  { id: 'nguyen-anh', name: 'Nguyên Anh', threshold: 600, mult: 1.9, color: 0xffa16b, colorCss: '#ffa16b', title: 'Nguyên Anh đại tu' },
  { id: 'hoa-than', name: 'Hóa Thần', threshold: 950, mult: 2.35, color: 0xff7e9a, colorCss: '#ff7e9a', title: 'Hóa Thần chí tôn' },
];

export const ENEMY_TYPES = {
  wolf: {
    id: 'wolf', name: 'Yêu Lang', hp: 68, damage: 8, speed: 3.4, xp: 26, gems: 3,
    radius: 0.75, scale: 0.95, attackRange: 1.75, attackCooldown: 1.15, barHeight: 2.3,
  },
  shade: {
    id: 'shade', name: 'Hắc Ảnh', hp: 122, damage: 12, speed: 2.65, xp: 38, gems: 5,
    radius: 0.85, scale: 1.0, attackRange: 1.95, attackCooldown: 1.35, barHeight: 2.75,
  },
  boss: {
    id: 'boss', name: 'Hắc Sơn Yêu Vương', hp: 1900, damage: 24, speed: 2.25, xp: 280, gems: 40,
    radius: 1.65, scale: 2.15, attackRange: 3.0, attackCooldown: 1.8, barHeight: 4.9, isBoss: true,
  },
};

export const WAVES = [
  { name: 'Sóng 1', subtitle: 'Yêu Lang xuất hiện', spawns: [{ type: 'wolf', count: 4 }] },
  { name: 'Sóng 2', subtitle: 'Bầy sói đói', spawns: [{ type: 'wolf', count: 6 }] },
  { name: 'Sóng 3', subtitle: 'Hắc Ảnh thức tỉnh', spawns: [{ type: 'shade', count: 6 }] },
  { name: 'Sóng 4', subtitle: 'Màn đêm bao trùm', spawns: [{ type: 'shade', count: 5 }, { type: 'wolf', count: 3 }] },
  { name: 'Sóng 5', subtitle: 'Hắc Sơn Yêu Vương giáng thế', spawns: [{ type: 'boss', count: 1 }, { type: 'shade', count: 3 }] },
];

export const WORLD_CONFIG = {
  radius: 24,
  walkRadius: 23,
  spawnMinRadius: 12,
  spawnMaxRadius: 19.5,
  groundSize: 64,
  shrine: { x: 0, z: -11.5, radius: 4.25 },
  pond: { x: 9.4, z: 4.6, radius: 3.35 },
};

export const CAMERA_CONFIG = {
  viewSize: 17,
  distance: 22,
  height: 23,
  lookHeight: 0.7,
  minZoom: 0.72,
  maxZoom: 1.45,
  rotateSpeed: 1.35,
  focusDamp: 7,
};

export const BOT_NAMES = ['Thanh Phong', 'Huyền Vũ', 'Bạch Tuyết', 'Xích Hà', 'Kim Lân'];
