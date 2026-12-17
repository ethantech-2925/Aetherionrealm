src/shared/validation.ts
import { z } from 'zod';

export const UserValidation = z.object({
  email: z.string().email().min(1, 'Email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().optional().min(1, 'Name is required if provided'),
});

export const MeValidation = z.object({
  email: z.string().email(),
  password: z.string(),
});

export const RegisterValidation = z.object({
  email: z.string().email().min(1, 'Email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().optional().min(1, 'Name is required'),
});

export const LoginValidation = z.object({
  email: z.string().email(),
  password: z.string(),
});

// Character Validation
export const CharacterValidation = z.object({
  name: z.string().min(2, 'Character name must be at least 2 characters'),
  level: z.number().int().positive().min(1, 'Level must be positive'),
  characterLevel: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'MASTER']),
  realmLevel: z.enum(['LEVEL_1', 'LEVEL_2', 'LEVEL_3', 'LEVEL_4', 'LEVEL_5']),
  realmId: z.string().optional(),
});

// Realm Validation
export const RealmValidation = z.object({
  name: z.string().min(2, 'Realm name must be at least 2 characters'),
  description: z.string().optional(),
  level: z.enum(['LEVEL_1', 'LEVEL_2', 'LEVEL_3', 'LEVEL_4', 'LEVEL_5']),
  order: z.number().int().positive().min(1),
});

// Character Stats Validation
export const CharacterStatsValidation = z.object({
  hp: z.number().int().positive().min(1, 'HP must be positive'),
  maxHp: z.number().int().positive(),
  mp: z.number().int().positive().min(1, 'MP must be positive'),
  maxMp: z.number().int().positive(),
  strength: z.number().int().positive().min(1, 'Strength must be at least 1'),
  agility: z.number().int().positive().min(1, 'Agility must be at least 1'),
  endurance: z.number().int().positive().min(1, 'Endurance must be at least 1'),
  luck: z.number().int().positive().min(1, 'Luck must be at least 1'),
  cultivationLevel: z.number().int().positive().min(1),
  cultivationPoints: z.number().int().nonnegative(),
});

// Inventory Item Validation
export const InventoryItemValidation = z.object({
  itemId: z.string().min(1, 'Item ID is required'),
  quantity: z.number().int().positive().min(1, 'Quantity must be at least 1'),
  name: z.string().min(1, 'Item name is required'),
  type: z.string().min(1, 'Item type is required'),
  quantityMax: z.number().int().optional().min(1),
});

// Equipment Validation
export const EquipmentValidation = z.object({
  itemId: z.string().min(1, 'Equipment ID is required'),
  name: z.string().min(1, 'Equipment name is required'),
  slot: z.string().min(1, 'Equipment slot is required'),
  type: z.enum(['WEAPON', 'ARMOR', 'ACCESSORY', 'CONSUMABLE']),
  characterId: z.string().min(1, 'Character ID is required'),
});

// Skill Validation
export const SkillValidation = z.object({
  name: z.string().min(2, 'Skill name must be at least 2 characters'),
  description: z.string().optional(),
  level: z.number().int().positive().min(1),
  category: z.string().min(1, 'Category is required'),
  difficulty: z.number().int().positive().min(1),
});

// Character Skill Validation
export const CharacterSkillValidation = z.object({
  characterId: z.string().min(1, 'Character ID is required'),
  skillId: z.string().min(1, 'Skill ID is required'),
  level: z.number().int().positive().min(1),
  maxLevel: z.number().int().positive().min(1),
  experience: z.number().int().nonnegative(),
});

// Arena Match Validation
export const ArenaMatchValidation = z.object({
  matchCode: z.string().min(1, 'Match code is required'),
  arenaId: z.string().min(1, 'Arena ID is required'),
  participant1Id: z.string().min(1, 'Participant 1 ID is required'),
  participant2Id: z.string().min(1, 'Participant 2 ID is required'),
  winnerId: z.string().optional(),
  loserId: z.string().optional(),
  matchResult: z.enum(['WIN', 'LOSE', 'DRAW']),
});

// Arena Participant Validation
export const ArenaParticipantValidation = z.object({
  matchId: z.string().min(1, 'Match ID is required'),
  participantId: z.string().min(1, 'Participant ID is required'),
  characterId: z.string().min(1, 'Character ID is required'),
  score: z.number().int().nonnegative(),
});

// Participant Validation
export const ParticipantValidation = z.object({
  name: z.string().min(2, 'Participant name must be at least 2 characters'),
  characterId: z.string().min(1, 'Character ID is required'),
  avatarUrl: z.string().optional(),
});

// Match Reward Validation
export const MatchRewardValidation = z.object({
  matchId: z.string().min(1, 'Match ID is required'),
  participantId: z.string().min(1, 'Participant ID is required'),
  rewardType: z.string().min(1, 'Reward type is required'),
  quantity: z.number().int().positive().min(1),
});

// Match Reward Item Validation
export const MatchRewardItemValidation = z.object({
  matchRewardId: z.string().min(1, 'Match reward ID is required'),
  itemId: z.string().min(1, 'Item ID is required'),
  quantity: z.number().int().positive().min(1),
});