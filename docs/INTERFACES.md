# Interface Governance — Cultivation RPG

| Field | Value |
| --- | --- |
| Document | INTERFACES.md |
| Version | 1.0 (initial) |
| Date | 2026-12-21 |
| Owner | Agent 1 (proposes) / Agent 3 (approves) |
| Aligned with | TDD v1.0 |

**Status: INITIAL — all interfaces PROPOSED.** No implementation exists yet; nothing in this document is operational. Interfaces are marked PROPOSED until implemented and approved by Agent 3.

---

## 1. Purpose

Governs how modules communicate, who owns shared data, and the contracts between systems. Prevents hidden coupling as the codebase grows. Complements `docs/TDD.md` §3.

## 2. Module Communication Rules

1. **Event-first:** modules notify others via EventBus (§4). Events carry intents and notifications, never commands with side effects.
2. **Service APIs:** direct calls only into a module's publicly owned service interface (e.g., `CharacterDataService`). Never reach into internal state; never import another module's non-public files.
3. **No cycles:** dependencies must follow §10.
4. **Data in, data out:** interfaces pass plain serializable objects (DTOs); no live references to internal collections.
5. **Change control:** every cross-module contract changes only via Agent 3 approval + a version note in this file.

## 3. Shared Data Ownership

Single-writer principle: each data domain has exactly one owning module that mutates it; everyone else reads snapshots or requests mutations through the owner's API.

| Domain | Owner | Mutations | Readers |
| --- | --- | --- | --- |
| Character state | CharacterDataService | typed mutators; combat-result application | all systems (read) |
| Zone / world state | WorldEngine | WorldEngine | TransitionService, SaveSystem (snapshots) |
| Combat state | CombatEngine | CombatEngine | UI (read via events) |
| Static config tables | DataRegistry (boot load) | none at runtime | all modules |
| Loaded assets | AssetRegistry | AssetLoader | all renderers |
| Save slots | SaveSystem | SaveSystem | UI (metadata only) |
| Settings | SettingsService | SettingsService | all modules |

## 4. EventBus Conventions [PROPOSED]

- **Typed event map:** one `GameEvents` map (event name → payload interface). Untyped events are forbidden.
- **Naming:** `domain:action`, lowercase (e.g., `character:leveled-up`, `combat:ended`, `zone:entered`, `save:completed`, `inventory:changed`, `assets:missing`).
- **Payloads:** immutable plain objects; type definitions live in `src/core/events.ts` once implemented.
- **Dispatch:** synchronous dispatch within the same tick. Handlers must not mutate game state directly — they emit intents or call owned services.
- **Lifecycle:** scene-scoped subscriptions must unsubscribe on scene shutdown (EventBus provides `subscribeFor(scene, ...)` [PROPOSED]).
- **No business logic in handlers;** handlers are glue only.
- **No per-frame events:** modules must not emit events every frame; per-frame state flows through direct reads.

## 5. Scene Transition Interface [PROPOSED]

```text
TransitionService
  enterWorld(zoneId: string, spawnId?: string): void
  enterCombat(context: CombatContext): void
  returnToWorld(result: CombatResult | null): void
```

Rules:

- Scenes never reference each other directly; all handoff data goes through TransitionService payloads or CharacterDataService.
- `enterCombat` builds a `CombatContext` from the current character snapshot + encounter config.
- `returnToWorld` applies the `CombatResult` via CharacterDataService, then restores world state.
- Transitions are atomic: scene swap + asset load/unload complete before gameplay input resumes.
- Pending transitions are queued (no double-entry while a transition is in flight).

## 6. Character Data Interfaces [PROPOSED]

```text
CharacterState {
  id: string
  name: string
  realmId: string            // current realm
  stageIndex: number         // stage within realm
  experience: number
  hp: number; hpMax: number
  qi: number; qiMax: number
  stats: CharacterStats      // base + derived (attack, defense, speed, foundation, ...)
  skillLoadout: string[]     // active skill ids
  equipment: EquipmentSlots
  inventoryVersion: number   // pointer to inventory state version
}

CharacterSnapshot = deep, read-only copy of CharacterState (used for combat)
CharacterStats = { attack, defense, speed, foundation, ... }   // exact fields PROPOSED
```

CharacterDataService API [PROPOSED]: `getSnapshot()`, `applyCombatResult(result)`, `gainExperience(n)`, `attemptBreakthrough()`, `equip(itemId, slot)`, `useItem(itemId, target)`, … All mutators validate inputs and emit `character:*` events.

## 7. World ↔ Combat Data Exchange [PROPOSED]

```text
CombatContext (world → combat) {
  playerSnapshot: CharacterSnapshot
  enemies: EnemyDefinition[]      // from zone encounter table
  zoneId: string
  modifiers: CombatModifiers      // optional: terrain/buff effects
}

CombatResult (combat → world) {
  outcome: 'win' | 'lose' | 'flee'
  experienceGained: number
  loot: LootItem[]
  hpDelta: number
  qiDelta: number
  statusEffectsApplied: string[]
  flags: Record<string, boolean>  // e.g., encounter cleared
}
```

The snapshot pattern prevents combat from mutating live world state; the result diff is the only write path back (applied via CharacterDataService).

## 8. Asset Loading Interfaces [PROPOSED]

```text
AssetManifest { packs: AssetPack[] }
AssetPack { id: string; basePath: string; atlas?: string; metadata?: string; version: string }

AssetLoader {
  preload(scene: Phaser.Scene, manifest: AssetManifest): void
  getAtlas(packId: string): Atlas
  getAnimation(packId: string, animName: string): AnimationMetadata
}
```

- Missing pack → placeholder sprite + `assets:missing` event + console warning; the game keeps running.
- AnimationMetadata schema: see `docs/ASSET_STANDARDS.md` §8.

## 9. Persistence Interfaces [PROPOSED]

```text
SaveProvider (IndexedDB implementation) {
  listSlots(): Promise<SaveMeta[]>
  load(slotId: string): Promise<SavePayload | null>
  save(slotId: string, payload: SavePayload): Promise<void>   // async, non-blocking
  delete(slotId: string): Promise<void>
}

SavePayload {
  schemaVersion: number
  character: CharacterState
  world: WorldState            // zoneId, position, flags
  settings: GameSettings
  timestamp: number
}

SaveSystem {
  autosave(reason: string): void
  manualSave(slotId: string): void
  load(slotId: string): void   // triggers transition to the loaded zone
  migrate(payload: SavePayload): SavePayload
}
```

- Schema versioning: integer versions; migration chain `v1 → v2 → …`; old records backed up before migration.
- Failure handling: retry once, then emit `save:failed` event; never corrupt an existing slot (write-then-swap [PROPOSED]).

## 10. Module Dependency Rules [PROPOSED]

Allowed dependency direction (`A → B` means A may import B's public interface):

- `data` → (none) — pure data, no imports.
- `core` → `data` (config types only).
- `character`, `cultivation`, `inventory`, `skills` → `data`, `core` (EventBus types).
- `world`, `combat` → `character`, `data`, `core`.
- `save` → `character` (types), `data`, `core`.
- `ui` → service interfaces of any module (read + user-intent calls only).

Forbidden:

- Any circular dependency.
- Feature module → another feature module's internal files (public service interfaces only).
- `core` importing feature modules (core knows features only through events/registration).

## 11. Governance

- **New interface:** propose in this file (PROPOSED) → implement → Agent 3 review → mark APPROVED with date.
- **Changed interface:** same process; breaking changes require a migration note.
- This document is owned by Agent 1; Agent 3 approves all changes.

### Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1.0 | 2026-12-21 | Initial publication (all PROPOSED) |
