// Gu Worm catalog & persistent Loadout store (localStorage).
// Includes Classic Thanh Mao Sơn Gu Worms + Rank 7 Sword Path Immortal Gu
// (Phi Kiếm Cổ & Kiếm Lãng Cổ).

export type GuSkillId = 'moonblade' | 'flying_sword' | 'boar' | 'sword_wave' | 'jade';

export interface GuSkillDef {
  id: GuSkillId;
  name: string;
  shortName: string;
  rank: string;
  path: string;
  qiCost: number;
  cooldown: number;
  damage: number;
  armorPierce?: number; // 0..1 fraction of shield reduction bypassed
  description: string;
}

export const GU_CATALOG: Record<GuSkillId, GuSkillDef> = {
  moonblade: {
    id: 'moonblade',
    name: 'Nguyệt Quang Cổ',
    shortName: 'Nguyệt',
    rank: 'Nhất Chuyển',
    path: 'Nguyệt Đạo',
    qiCost: 14,
    cooldown: 0.65,
    damage: 14,
    description: 'Bắn lưỡi liềm ánh trăng tầm xa, tiêu hao thấp, hồi chiêu nhanh.',
  },
  flying_sword: {
    id: 'flying_sword',
    name: 'Phi Kiếm Cổ',
    shortName: 'Phi Kiếm',
    rank: 'Thất Chuyển',
    path: 'Kiếm Đạo',
    qiCost: 24,
    cooldown: 1.15,
    damage: 20,
    armorPierce: 0.6,
    description: 'Tiên Cổ của Bạc Thanh: phóng kiếm quang xé gió cực nhanh, xuyên 60% giáp Ngọc Bì.',
  },
  boar: {
    id: 'boar',
    name: 'Bạch Thỉ Cổ',
    shortName: 'Bạch Thỉ',
    rank: 'Nhất Chuyển',
    path: 'Lực Đạo',
    qiCost: 22,
    cooldown: 1.4,
    damage: 26,
    description: 'Cận chiến uy lực mạnh, gây sát thương lớn và đẩy lùi đối thủ.',
  },
  sword_wave: {
    id: 'sword_wave',
    name: 'Kiếm Lãng Cổ',
    shortName: 'Kiếm Lãng',
    rank: 'Thất Chuyển',
    path: 'Kiếm Đạo',
    qiCost: 30,
    cooldown: 2.2,
    damage: 24,
    description: 'Tạo từng lớp sóng kiếm khí cuồn cuộn càn quét diện rộng và hất tung mục tiêu.',
  },
  jade: {
    id: 'jade',
    name: 'Ngọc Bì Cổ',
    shortName: 'Ngọc Bì',
    rank: 'Nhị Chuyển',
    path: 'Phòng Ngự',
    qiCost: 26,
    cooldown: 4.5,
    damage: 0,
    description: 'Dựng giáp ngọc 2 giây, giảm 50% sát thương và miễn nhiễm đẩy lùi.',
  },
};

export const ALL_GU_IDS: GuSkillId[] = ['moonblade', 'flying_sword', 'boar', 'sword_wave', 'jade'];

export interface GuLoadout {
  slot1: GuSkillId; // [J] Primary right-thumb button
  slot2: GuSkillId; // [U] Upper-left fan button
  slot3: GuSkillId; // [I] Upper-right fan button
}

export const LOADOUT_PRESETS: Array<{ id: string; name: string; subtitle: string; loadout: GuLoadout }> = [
  {
    id: 'sword-immortal',
    name: 'Kiếm Đạo (Thất Chuyển)',
    subtitle: 'Phi Kiếm Cổ · Kiếm Lãng Cổ · Ngọc Bì Cổ',
    loadout: { slot1: 'flying_sword', slot2: 'sword_wave', slot3: 'jade' },
  },
  {
    id: 'thanh-mao',
    name: 'Thanh Mao Sơn',
    subtitle: 'Nguyệt Quang Cổ · Bạch Thỉ Cổ · Ngọc Bì Cổ',
    loadout: { slot1: 'moonblade', slot2: 'boar', slot3: 'jade' },
  },
];

export const DEFAULT_LOADOUT: GuLoadout = LOADOUT_PRESETS[0].loadout;

const LOADOUT_KEY = 'cm-loadout-v1';

function isGuId(v: unknown): v is GuSkillId {
  return typeof v === 'string' && v in GU_CATALOG;
}

export function loadGuLoadout(storage: Pick<Storage, 'getItem'>): GuLoadout {
  try {
    const raw = storage.getItem(LOADOUT_KEY);
    if (!raw) return DEFAULT_LOADOUT;
    const parsed = JSON.parse(raw) as Partial<GuLoadout>;
    return {
      slot1: isGuId(parsed.slot1) ? parsed.slot1 : DEFAULT_LOADOUT.slot1,
      slot2: isGuId(parsed.slot2) ? parsed.slot2 : DEFAULT_LOADOUT.slot2,
      slot3: isGuId(parsed.slot3) ? parsed.slot3 : DEFAULT_LOADOUT.slot3,
    };
  } catch {
    return DEFAULT_LOADOUT;
  }
}

export function saveGuLoadout(storage: Pick<Storage, 'setItem'>, loadout: GuLoadout): void {
  try {
    storage.setItem(LOADOUT_KEY, JSON.stringify(loadout));
  } catch {
    // Ignore storage quota / private mode failures
  }
}
