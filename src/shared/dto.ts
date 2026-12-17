src/shared/dto.ts
export {
  // User DTOs
  UserCreate,
  UserUpdate,
  MeResponse,
  RegisterRequest,
  LoginRequest,
  MeValidation,
  RegisterValidation,
  LoginValidation,
} from './dto';

export {
  // Character DTOs
  CharacterCreate,
  CharacterUpdate,
  CharacterResponse,
  CharacterValidation,
} from './dto';

export {
  // Realm DTOs
  RealmCreate,
  RealmUpdate,
  RealmResponse,
  RealmValidation,
} from './dto';

export {
  // Character Stats DTOs
  CharacterStatsCreate,
  CharacterStatsUpdate,
  CharacterStatsResponse,
  CharacterStatsValidation,
} from './dto';

export {
  // Inventory Item DTOs
  InventoryItemCreate,
  InventoryItemUpdate,
  InventoryItemResponse,
  InventoryItemValidation,
} from './dto';

export {
  // Equipment DTOs
  EquipmentCreate,
  EquipmentUpdate,
  EquipmentResponse,
  EquipmentValidation,
} from './dto';

export {
  // Skill DTOs
  SkillCreate,
  SkillUpdate,
  SkillResponse,
  SkillValidation,
} from './dto';

export {
  // Character Skill DTOs
  CharacterSkillCreate,
  CharacterSkillUpdate,
  CharacterSkillResponse,
  CharacterSkillValidation,
} from './dto';

export {
  // Arena Match DTOs
  ArenaMatchCreate,
  ArenaMatchUpdate,
  ArenaMatchResponse,
  ArenaMatchValidation,
} from './dto';

export {
  // Arena Participant DTOs
  ArenaParticipantCreate,
  ArenaParticipantUpdate,
  ArenaParticipantResponse,
  ArenaParticipantValidation,
} from './dto';

export {
  // Participant DTOs
  ParticipantCreate,
  ParticipantUpdate,
  ParticipantResponse,
  ParticipantValidation,
} from './dto';

export {
  // Match Reward DTOs
  MatchRewardCreate,
  MatchRewardUpdate,
  MatchRewardResponse,
  MatchRewardValidation,
} from './dto';

export {
  // Match Reward Item DTOs
  MatchRewardItemCreate,
  MatchRewardItemUpdate,
  MatchRewardItemResponse,
  MatchRewardItemValidation,
} from './dto';

// --- Base DTO Types ---

export interface BaseDto {
  id?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type UserDto = BaseDto & {
  email: string;
  name?: string;
  passwordHash?: string;
};

export type UserCreate = UserDto;
export type UserUpdate = Partial<UserDto>;

export type MeResponse = UserDto;
export type MeValidation = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  email: string;
  password: string;
  name?: string;
};

export type RegisterValidation = {
  email: string;
  password: string;
  name?: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginValidation = {
  email: string;
  password: string;
};

// --- Character DTOs ---

export type CharacterDto = BaseDto & {
  name: string;
  level: number;
  characterLevel: CharacterLevel;
  realmLevel: RealmLevel;
  realmId?: string;
};

export type CharacterCreate = CharacterDto & {
  userId: string;
};

export type CharacterUpdate = Partial<CharacterDto>;
export type CharacterResponse = CharacterDto;

export type CharacterValidation = {
  name: string;
  level: number;
  characterLevel: CharacterLevel;
  realmLevel: RealmLevel;
  realmId?: string;
};

// --- Realm DTOs ---

export type RealmDto = BaseDto & {
  name: string;
  description?: string;
  level: RealmLevel;
  order: number;
};

export type RealmCreate = RealmDto;
export type RealmUpdate = Partial<RealmDto>;
export type RealmResponse = RealmDto;

export type RealmValidation = {
  name: string;
  level: RealmLevel;
  order: number;
};

// --- Character Stats DTOs ---

export type CharacterStatsDto = BaseDto & {
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  strength: number;
  agility: number;
  endurance: number;
  luck: number;
  cultivationLevel: number;
  cultivationPoints: number;
};

export type CharacterStatsCreate = CharacterStatsDto & {
  characterId: string;
};

export type CharacterStatsUpdate = Partial<CharacterStatsDto>;
export type CharacterStatsResponse = CharacterStatsDto;

export type CharacterStatsValidation = {
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  strength: number;
  agility: number;
  endurance: number;
  luck: number;
  cultivationLevel: number;
  cultivationPoints: number;
};

// --- Inventory Item DTOs ---

export type InventoryItemDto = BaseDto & {
  itemId: string;
  quantity: number;
  name: string;
  type: string;
  quantityMax?: number;
};

export type InventoryItemCreate = InventoryItemDto & {
  characterId: string;
};

export type InventoryItemUpdate = Partial<InventoryItemDto>;
export type InventoryItemResponse = InventoryItemDto;

export type InventoryItemValidation = {
  itemId: string;
  quantity: number;
  name: string;
  type: string;
  quantityMax?: number;
};

// --- Equipment DTOs ---

export type EquipmentDto = BaseDto & {
  itemId: string;
  name: string;
  slot: string;
  type: EquipmentType;
  characterId: string;
};

export type EquipmentCreate = EquipmentDto;
export type EquipmentUpdate = Partial<EquipmentDto>;
export type EquipmentResponse = EquipmentDto;

export type EquipmentValidation = {
  itemId: string;
  name: string;
  slot: string;
  type: EquipmentType;
  characterId: string;
};

// --- Skill DTOs ---

export type SkillDto = BaseDto & {
  name: string;
  description?: string;
  level: number;
  category: string;
  difficulty: number;
};

export type SkillCreate = SkillDto;
export type SkillUpdate = Partial<SkillDto>;
export type SkillResponse = SkillDto;

export type SkillValidation = {
  name: string;
  category: string;
  difficulty: number;
};

// --- Character Skill DTOs ---

export type CharacterSkillDto = BaseDto & {
  characterId: string;
  skillId: string;
  level: number;
  maxLevel: number;
  experience: number;
};

export type CharacterSkillCreate = CharacterSkillDto;
export type CharacterSkillUpdate = Partial<CharacterSkillDto>;
export type CharacterSkillResponse = CharacterSkillDto;

export type CharacterSkillValidation = {
  characterId: string;
  skillId: string;
  level: number;
  maxLevel: number;
  experience: number;
};

// --- Arena Match DTOs ---

export type ArenaMatchDto = BaseDto & {
  matchCode: string;
  arenaId: string;
  participant1Id: string;
  participant2Id: string;
  winnerId?: string;
  loserId?: string;
  matchResult: string;
};

export type ArenaMatchCreate = ArenaMatchDto;
export type ArenaMatchUpdate = Partial<ArenaMatchDto>;
export type ArenaMatchResponse = ArenaMatchDto;

export type ArenaMatchValidation = {
  matchCode: string;
  arenaId: string;
  participant1Id: string;
  participant2Id: string;
  matchResult: string;
};

// --- Arena Participant DTOs ---

export type ArenaParticipantDto = BaseDto & {
  matchId: string;
  participantId: string;
  characterId: string;
  score: number;
};

export type ArenaParticipantCreate = ArenaParticipantDto;
export type ArenaParticipantUpdate = Partial<ArenaParticipantDto>;
export type ArenaParticipantResponse = ArenaParticipantDto;

export type ArenaParticipantValidation = {
  matchId: string;
  participantId: string;
  characterId: string;
  score: number;
};

// --- Participant DTOs ---

export type ParticipantDto = BaseDto & {
  name: string;
  characterId: string;
  avatarUrl?: string;
};

export type ParticipantCreate = ParticipantDto;
export type ParticipantUpdate = Partial<ParticipantDto>;
export type ParticipantResponse = ParticipantDto;

export type ParticipantValidation = {
  name: string;
  characterId: string;
};

// --- Match Reward DTOs ---

export type MatchRewardDto = BaseDto & {
  matchId: string;
  participantId: string;
  rewardType: string;
  quantity: number;
};

export type MatchRewardCreate = MatchRewardDto;
export type MatchRewardUpdate = Partial<MatchRewardDto>;
export type MatchRewardResponse = MatchRewardDto;

export type MatchRewardValidation = {
  matchId: string;
  participantId: string;
  rewardType: string;
  quantity: number;
};

// --- Match Reward Item DTOs ---

export type MatchRewardItemDto = BaseDto & {
  matchRewardId: string;
  itemId: string;
  quantity: number;
};

export type MatchRewardItemCreate = MatchRewardItemDto;
export type MatchRewardItemUpdate = Partial<MatchRewardItemDto>;
export type MatchRewardItemResponse = MatchRewardItemDto;

export type MatchRewardItemValidation = {
  matchRewardId: string;
  itemId: string;
  quantity: number;
};

// --- Enums ---

export type CharacterLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'MASTER';
export type RealmLevel = 'LEVEL_1' | 'LEVEL_2' | 'LEVEL_3' | 'LEVEL_4' | 'LEVEL_5';
export type EquipmentType = 'WEAPON' | 'ARMOR' | 'ACCESSORY' | 'CONSUMABLE';