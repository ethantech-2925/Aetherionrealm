# Development Roadmap — Cultivation RPG

| Field | Value |
| --- | --- |
| Document | DEVELOPMENT_ROADMAP.md |
| Version | 1.0 |
| Date | 2026-12-21 |
| Aligned with | TDD v1.0 |

**Status: PLANNED.** No task below is completed. Tasks are checked only when implemented, tested, and verified by Agent 3.

Status legend: `[ ]` not started · `[~]` in progress · `[x]` complete + verified (Agent 3).

---

## Phase 1 — Core Foundation

**Objectives:** stand up the client skeleton so every later phase has a stable base.

**Tasks (Agent 1 unless noted):**

- [ ] Vite + TypeScript (strict) + Phaser 3 project scaffold; build + dev server working.
- [ ] Boot scene + scene manager + game config.
- [ ] EventBus implementation (typed events, scene-scoped subscriptions).
- [ ] Vitest test setup + first unit tests (EventBus, config).
- [ ] DataRegistry loading placeholder data tables (realms, items) with `// PLACEHOLDER` values.
- [ ] Local check script: type-check + lint + tests.

**Dependencies:** none.

**Responsible agent:** Agent 1.

**Acceptance criteria:** `npm run dev` boots to a placeholder scene at 60 FPS; `npm test` passes; strict TypeScript compiles with zero errors; committed and verified on GitHub (SHA reported).

## Phase 2 — Isometric World Prototype

**Objectives:** prove the isometric 2.5D world engine with free 8-directional movement in one zone.

**Tasks:**

- [ ] Isometric tile renderer + depth sorting (one test zone; placeholder tiles until Agent 2 tile art arrives).
- [ ] Free 8-directional movement controller (velocity-based, collision vs walkability masks).
- [ ] Camera follow (dead-zone, zone bounds).
- [ ] Zone registry + one prototype zone (JSON map).
- [ ] World animation state machine (idle/walk per direction).
- [ ] Unit tests: movement vectors, collision resolution, zone lookup.

**Dependencies:** Phase 1 complete.

**Responsible agent:** Agent 1 (code); Agent 2 (tile/character placeholder art via HANDOFF.md).

**Acceptance criteria:** player walks freely in 8 directions around one zone with no clipping through solid tiles; sustained 60 FPS; tests pass; verified on GitHub.

## Phase 3 — Side-View Combat Prototype

**Objectives:** prove the side-view combat engine with one enemy type.

**Tasks:**

- [ ] Combat scene + side-view entity rendering (placeholder combat sprites).
- [ ] Player attack + one enemy AI (idle/attack state machine).
- [ ] Damage pipeline (stats + multiplier − defense, floored at 0) + HP tracking.
- [ ] Win/lose flow + CombatResult generation.
- [ ] Mandatory unit tests: damage calculation edge cases (defense ≥ attack, simultaneous death), cooldown/resource floors.

**Dependencies:** Phase 1 complete (may run parallel to Phase 2 after Phase 1).

**Responsible agent:** Agent 1 (code); Agent 2 (combat sprite placeholders via HANDOFF.md).

**Acceptance criteria:** player can defeat (or be defeated by) one enemy type in a side-view arena; all mandatory damage/cooldown tests pass; verified on GitHub.

## Phase 4 — Shared Gameplay

**Objectives:** connect world and combat through the shared character system; make the core cultivation loop playable.

**Tasks:**

- [ ] CharacterDataService (single-writer character state, snapshot API).
- [ ] TransitionService (world → combat → world with CombatContext/CombatResult).
- [ ] Cultivation basics: experience accrual, realm/stage data, breakthrough attempt (probability from data tables, PLACEHOLDER numbers).
- [ ] Qi resource + meditation regen (data-driven).
- [ ] Inventory basics (add/remove/use consumables) + equipment slots (2–3 slots).
- [ ] Skill system basics: skill catalog, loadout, cooldown + qi cost in combat.
- [ ] HUD: HP/qi bars, realm/stage display, skill bar.
- [ ] Mandatory unit tests: breakthrough boundaries, cooldown/resource costs, experience/leveling, equipment stat application.

**Dependencies:** Phases 2 and 3 complete.

**Responsible agent:** Agent 1; Agent 2 (HUD/UI assets via HANDOFF.md); Agent 3 (balance placeholder review).

**Acceptance criteria:** player can explore, fight, gain experience, attempt a breakthrough, use items/skills; character state consistent across world/combat; all mandatory tests pass; verified on GitHub.

## Phase 5 — Content Foundation

**Objectives:** expand from prototype to a content-complete vertical slice.

**Tasks:**

- [ ] 3–5 zones (maps, spawns, encounter tables) — Agent 2 art + Agent 1 wiring.
- [ ] 3+ enemy types with distinct AI/behavior timers.
- [ ] Item catalog expansion (weapons/armor/consumables/breakthrough aids).
- [ ] 5+ skills + techniques/manuals (learn/upgrade paths).
- [ ] Realm chain content (multiple realms, stages) — data tables.
- [ ] Dialogue/interaction basics (NPCs, simple interactions).
- [ ] Asset pipeline hardening: manifest aggregation, missing-asset fallbacks.

**Dependencies:** Phase 4 complete.

**Responsible agent:** Agent 1 (systems/wiring); Agent 2 (all art via HANDOFF.md); Agent 3 (content/balance review, acceptance).

**Acceptance criteria:** a player can progress from the first zone through multiple realms' worth of content with no prototype-only placeholders in the critical path; existing tests pass + new content tests; verified on GitHub.

## Phase 6 — Persistence and Integration

**Objectives:** ship-ready offline build with saves, integration verification, and deployment.

**Tasks:**

- [ ] IndexedDB SaveSystem (slots, schema versioning + migrations, autosave triggers, corruption handling).
- [ ] Save/load UI + settings persistence.
- [ ] Full integration test pass (world + combat + cultivation + save round-trip).
- [ ] Performance pass against TDD §16 targets (frame rate, load time, memory).
- [ ] Vercel deployment config + production build verification.
- [ ] Final documentation sync (TDD / INTERFACES / ASSET_STANDARDS status updates).

**Dependencies:** Phase 5 complete.

**Responsible agent:** Agent 1 (implementation); Agent 3 (integration verification + deployment sign-off); Agent 2 (final asset validation).

**Acceptance criteria:** a save survives a full browser refresh and reload restores exact state (zone, position, character); migration from an old schema version works; performance targets met or waived in writing by Agent 3; production build deploys and runs on Vercel; all memory files updated; verified on GitHub.

---

## Cross-Phase Rules

- A phase starts only when the previous phase's acceptance criteria are verified by Agent 3.
- Asset work is requested via HANDOFF.md with exact specs; Agent 1 continues with placeholders/logic while waiting (never ships placeholders as final).
- Balance numbers: Agent 3 supplies; Agent 1 uses `// PLACEHOLDER` until then.
- No task is marked `[x]` without tests (or documented manual verification where tests do not apply) and a verified GitHub commit SHA.

### Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1.0 | 2026-12-21 | Initial publication (all tasks PLANNED) |
