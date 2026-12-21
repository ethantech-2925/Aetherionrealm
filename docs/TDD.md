# Cultivation RPG — Technical Design Document (TDD)

| Field | Value |
| --- | --- |
| Document | TDD.md |
| Version | 1.1 |
| Status | APPROVED for fixed decisions; PROPOSED items marked individually |
| Date | 2026-12-21 |
| Author | Agent 1 — Senior Game Programmer |
| Approver | Agent 3 — General Manager & Lead Agent |
| Supersedes | v1.0 (2026-12-21) |

Status legend:

- **[APPROVED]** — fixed decision, locked by Agent 3. Cannot change without the change-management process (Section 21).
- **[PROPOSED]** — design proposal awaiting Agent 3 approval.
- **[PENDING VALIDATION]** — awaiting numeric/visual validation (Agent 2 / Agent 3).

---

## 1. Purpose and Scope

**Purpose:** define the technical design of the Cultivation RPG — a single-player cultivation (xianxia) game combining an isometric 2.5D exploration world with side-view 2D combat.

**In scope:**

- Game client: world engine, combat engine, gameplay systems, persistence.
- Data-driven configuration for realms, techniques, skills, items, enemies, zones.
- Local save system and offline architecture.
- Asset pipeline contract with Agent 2.

**Out of scope:**

- Server-side game backend (the game is offline single-player [APPROVED]).
- PvP, guilds, social features (not in v1.0).
- Art production itself (owned by Agent 2; this document defines the contract).
- Balance numbers (owned by Agent 3; systems consume data-driven values with `// PLACEHOLDER` marks until real numbers arrive).

## 2. Technology Stack [APPROVED]

| Area | Decision |
| --- | --- |
| Game engine | Phaser 3 [APPROVED] |
| Language | TypeScript (strict mode) [APPROVED] |
| Build tool / dev server | Vite [APPROVED] |
| World rendering | Isometric 2.5D via Phaser 3 renderer [APPROVED] |
| Combat rendering | Side-view 2D [APPROVED] |
| World layout | Zone-based maps [APPROVED] |
| Movement | Free 8-directional movement [APPROVED] |
| Multiplayer | None — offline single-player [APPROVED] |
| Persistence | IndexedDB [APPROVED] |
| Hosting | Vercel (static hosting) [APPROVED] |
| 3D support | Three.js optional, not mandatory — not a runtime dependency [APPROVED] |

Supporting choices [PROPOSED]:

- Test framework: Vitest (unit) — run command `npm test`. Pending Agent 3 confirmation.
- E2E (optional, later phase): Playwright.
- Lint/format: ESLint + Prettier.
- No other runtime dependencies without written justification (Agent 1) and approval (Agent 3).

**Note on existing repository state:** the repo currently contains a legacy backend (Fastify + Prisma, root `src/api`, `prisma/`) and backend-oriented docs (`docs/ROADMAP.md`, `docs/DATABASE.md`, `docs/BACKEND_SUMMARY.md`). These predate TDD v1.0 and diverge from the approved offline architecture. They are out of scope here; disposition is Agent 3's decision (Section 21.4). The game client lives under `web/` (Section 17).

## 3. Overall Architecture

Layered, event-driven, single-player client architecture:

- **Core layer:** boot sequence, game config, scene manager, EventBus, service registry.
- **Data layer:** static data-driven config tables (realms, techniques, skills, items, enemies, zones). Loaded at boot; immutable at runtime.
- **Character layer:** the single shared character model + CharacterDataService (single writer of character state).
- **World layer:** isometric world engine (zone scenes, tile maps, movement, camera, interactions).
- **Combat layer:** side-view combat engine (combat scenes, combat entities, combat resolution).
- **Gameplay systems:** cultivation, inventory/equipment, skills — operate on character data.
- **Save layer:** IndexedDB persistence (save/load/migrate).
- **UI layer:** HUD, menus, inventory UI (visuals owned by Agent 2, logic wiring by Agent 1).

Data-flow rules:

1. Input flow: user input → controller (world/combat) → system call → CharacterDataService (write) → EventBus notification → UI/HUD refresh.
2. No module reaches directly into another module's internal state; all cross-module communication uses the interfaces in `docs/INTERFACES.md` or EventBus.
3. Character state has exactly one writer (CharacterDataService). Other modules request mutations or emit intent events.

## 4. Isometric 2.5D World Engine [APPROVED direction]

- Projection: classic isometric 2.5D with diamond tiles (2:1 width:height ratio proposed — [PENDING VALIDATION], see ASSET_STANDARDS.md §2).
- Renderer: Phaser 3 WebGL renderer, Canvas fallback [PROPOSED].
- Tile maps: zone maps defined as tile grids + object layers (props, spawners, portals). Map data format: JSON tile maps [PROPOSED].
- Depth sorting: y-based depth for entities/props to fake 2.5D occlusion; explicit depth layers for tall objects [PROPOSED].
- Camera: follows player with dead-zone and zoom limits [PROPOSED]; clamped to zone bounds.
- Walkability: per-tile walkability masks; collision resolved in the movement layer (Section 5).
- Lighting/atmosphere: static per-zone tint/palette rather than dynamic lighting in v1.0 [PROPOSED].

## 5. Free 8-Directional Movement [APPROVED]

- Input: WASD / arrow keys; touch joystick on mobile browsers [PROPOSED].
- Movement model: velocity-based free movement (not grid-locked). Input vector normalized; 8 primary directions with interpolated diagonals [APPROVED: free 8-directional].
- Speed/acceleration: data-driven per character (base speed from stats); values `// PLACEHOLDER` until Agent 3 supplies numbers.
- Animation binding: movement direction selects the world animation set (8 directions [PENDING VALIDATION — 4-direction fallback acceptable; Agent 2 to confirm]).
- Collision: slide-along-wall resolution against tile walkability masks; entity-entity collision disabled in v1.0 [PROPOSED].
- Determinism: movement is local-only (offline); no rollback/networking concerns.

## 6. Zone-Based World Architecture [APPROVED]

- A zone = self-contained map + spawn configuration + encounter configuration. Zones are separate Phaser scenes [APPROVED: zone-based maps].
- Zone registry (data-driven): id, display name, map asset reference, spawn points, ambient settings, enemy encounter table, progression gating.
- Transitions: portal tiles / trigger volumes call TransitionService (`docs/INTERFACES.md` §5); scenes are fully swapped; per-zone assets load/unload around transitions.
- World state persistence: current zone, player position, cleared-encounter flags — saved via the save system (Section 14).
- v1.0 content target: 3–5 zones [PROPOSED].

## 7. Side-View 2D Combat Engine [APPROVED direction]

- Triggered from world exploration (enemy contact, event triggers) via TransitionService; combat runs in a dedicated side-view scene [APPROVED: side-view 2D combat].
- Composition: player character + 1..N enemy entities (from zone encounter tables).
- Model: real-time with cooldowns [PROPOSED — pending Agent 3 confirmation]: player acts via skills/attacks with cooldowns and qi costs; enemies act on AI timers.
- Damage pipeline: attacker stats + skill multiplier − defender defense → variance → status effects → HP/qi updates. All formulas centralized in the combat resolution module; all coefficients data-driven (`// PLACEHOLDER`).
- Edge cases covered by mandatory unit tests: cooldown boundaries, resource-cost floor (no negative qi), simultaneous-death resolution, defense ≥ attack floor (damage ≥ 0 rule [PROPOSED]), status-effect stacking/dispel rules.
- Enemy AI: behavior timers + simple state machine (idle/attack/skill/flee) [PROPOSED]; behavior trees are a later-phase option.
- Result: CombatResult (experience gained, loot, qi/HP deltas, flags) applied to character data via CharacterDataService at combat end (win/lose/flee) [PROPOSED].

## 8. Shared Character System

- One character model shared by world, combat, cultivation, inventory, skills, and save — no duplicated character state [APPROVED direction].
- Character data domains (`docs/INTERFACES.md` §6): identity, progression (realm/stage/experience), resources (HP, qi), stats, skills + loadout, equipment slots, inventory reference.
- CharacterDataService is the single writer; exposes typed mutators and emits `character:*` events.
- Combat entry: character snapshot (read-only copy) → combat operates on the snapshot → result diff applied on exit [PROPOSED].
- Multi-character: not in v1.0 (single character per save slot; multiple slots [PROPOSED]).

## 9. Entity and Animation System

- Entity = sprite-driven actor with an animation state machine (world entities, combat entities, NPCs, animated props).
- Animation sources: sprite sheet/atlas packs produced by Agent 2 per `docs/ASSET_STANDARDS.md`; consumed via AnimationMetadata sidecars.
- State machines: world (idle, walk per direction, interaction, meditation/channeling); combat (idle, attack, cast, hit-react, death, victory).
- Pixel-perfect rendering: Phaser `pixelArt: true`, `roundPixels: true` [PROPOSED].
- Entity lifecycle: spawn → active → despawn; object pooling for combat enemies [PROPOSED].

## 10. Cultivation System

Systems only; all numbers data-driven (`// PLACEHOLDER` until Agent 3 supplies them).

- **Realms and stages:** ordered realm chain (e.g., Qi Refining → …) with N stages each; realm table data-driven [PROPOSED chain].
- **Experience and foundation:** cultivation XP accrues from meditation, combat, consumption; foundation stat influences breakthrough odds (proposed model).
- **Qi / spiritual energy:** accumulated resource consumed by techniques and combat skills; regenerated via meditation (rate data-driven).
- **Breakthrough:** attempt to advance a stage/realm — probability computed from foundation, qi fullness, items/buffs; success/failure applies state changes + events (qi deviation / injury as status effects [PROPOSED]).
- **Bottlenecks:** optional gating state requiring conditions before breakthrough attempts (data-driven).
- **Techniques / manuals:** learnable abilities granting passive boosts or unlocking skills; upgradeable via fragments/resources (data-driven).
- All cultivation state lives in character data and is persisted (Section 14).

## 11. Inventory and Equipment

- Item catalog: data-driven definitions (id, type, stack rules, effects, asset reference).
- Inventory: list of (item, quantity); operations: add/remove/move/use/split [PROPOSED].
- Equipment slots: weapon, armor, trinket [PROPOSED — slot count pending Agent 3]; equipping applies stat modifiers via CharacterDataService; unequipping returns items to inventory.
- Consumables: apply effects (heal, restore qi, temporary buffs, breakthrough aids); effects data-driven.
- Loot: combat rewards insert items into inventory via the combat-result pipeline.
- Constraints: inventory capacity (data-driven) with overflow rules (propose: block + notify).

## 12. Skill System

- Skill catalog: data-driven (id, type — active/passive, cooldown, qi cost, effects, animation reference, unlock conditions).
- Loadout: player equips a limited number of active skills (count data-driven [PLACEHOLDER]) + passive techniques.
- Combat execution: skill use checks cooldown readiness and qi cost; starts cooldown timer; applies effect via combat resolution; emits events for UI.
- Cooldown/resource edge cases (mandatory tests): cooldown cannot go negative; use blocked when qi < cost (no partial spend); cooldown expiry timing across scene boundaries.
- Skill progression: skill levels via use or items [PROPOSED — later phase].

## 13. Asset Pipeline

- Producer: Agent 2 (Graphics & Asset Specialist) — pixel art, atlases, metadata per `docs/ASSET_STANDARDS.md`.
- Contract: asset packs land under `web/public/assets/...` (structure in ASSET_STANDARDS.md §9) with `.json` metadata sidecars; an AssetManifest aggregates them.
- Loader: AssetLoader (boot-time preload; `docs/INTERFACES.md` §8); missing assets → placeholder sprite + console warning (never a silent crash).
- Requests: asset requests flow through `HANDOFF.md` with Task ID, exact specs, integration points (README collaboration rules).
- Placeholders: temporary placeholders allowed only to keep the build running; never shipped as final (README rule).
- Versioning: asset packs versioned with the game build; manifest hashes checked at load [PROPOSED].

## 14. Save System

- Backend: IndexedDB [APPROVED]. Stores: `saves` (payloads), `meta` (slot index) [PROPOSED layout].
- Payload: character snapshot + world state (current zone, position, flags) + settings; schema-versioned.
- Migrations: `schemaVersion` + migration function chain; load-time migration with backup of the old record [PROPOSED].
- Triggers: manual save (menu), autosave on zone change / combat end / interval (interval data-driven) [PROPOSED].
- Robustness: write failure → retry + user notification; corrupted save → fallback to backup slot [PROPOSED].
- No cloud sync in v1.0 (offline [APPROVED]); cloud save is a possible later, Agent-3-approved addition.

## 15. Offline Architecture

- Fully client-side game; static hosting on Vercel [APPROVED].
- No account system, no game server, no gameplay network calls [APPROVED].
- All progression and state live in IndexedDB on the player's device.
- Initial load requires network (static assets); optional service-worker caching for repeat offline loads [PROPOSED — optional].
- Telemetry: none in v1.0 (privacy + offline alignment) [PROPOSED].

## 16. Performance Requirements [PROPOSED targets — pending Agent 3 approval]

- Frame rate: 60 FPS on mid-range laptop (2020-class) in world and combat.
- Initial load: ≤ 5 s on broadband to interactive boot scene.
- Zone transition: ≤ 1.5 s including asset load/unload.
- Memory: JS heap ≤ 512 MB; atlas texture budget per zone ≤ 64 MB VRAM [PROPOSED].
- Save write: ≤ 100 ms per autosave (non-blocking).
- Frame-time monitoring hook + debug overlay [PROPOSED].
- Pixel-art constraints: integer zoom levels only; no image smoothing.

## 17. Project Structure [PROPOSED — revised in v1.1]

**Game code root: `web/`** (user instruction, 2026-12-21). The repository root additionally contains the legacy backend (root `src/`, `prisma/` — see Section 2 note) and this `docs/` set; the game itself is developed under `web/`.

**Current state of `web/` (2026-12-21):** Vite 6 + TypeScript scaffold with React 19 (`index.html`, `src/App.tsx`, `src/main.tsx`, `src/style.css`, `vite.config.ts` with `@vitejs/plugin-react`, tsconfig set, `.github/`). Phaser 3 is not yet installed. **PENDING DECISION (Agent 3 / user):** keep React as a UI shell alongside Phaser 3 (Phaser canvas embedded in the React app), or replace the scaffold with a Phaser-only setup. Either way the approved engine remains Phaser 3 (Section 2).

Target structure under `web/` [PROPOSED]:

```text
web/
├── index.html
├── vite.config.ts
├── tsconfig*.json
├── package.json
├── public/
│   └── assets/               # Agent 2 output (see ASSET_STANDARDS.md §9)
└── src/
    ├── core/                 # Boot, config, scene manager, EventBus, services
    ├── data/                 # Data-driven tables (realms, skills, items, enemies, zones)
    ├── character/            # Character model + CharacterDataService
    ├── world/                # Isometric engine: zones, tiles, movement, camera
    ├── combat/               # Side-view engine: entities, resolution, AI
    ├── cultivation/          # Realms, breakthrough, qi, techniques
    ├── inventory/            # Items, equipment, containers
    ├── skills/               # Skill catalog, loadout, execution support
    ├── save/                 # IndexedDB persistence + migrations
    └── ui/                   # HUD, menus, panels (logic wiring)
```

Tests live under `web/tests/`, mirroring `src/`.

Rules: one module per directory; no cross-module internal imports (INTERFACES.md §10); data tables are pure data (no logic).

## 18. Three-Agent Responsibilities [APPROVED]

| Agent | Role | Ownership |
| --- | --- | --- |
| Agent 1 — Code Specialist (Senior Game Programmer) | Core architecture, game engine, world & combat logic, gameplay systems, data & persistence, technical integration | `web/src/core`, `web/src/data`, `web/src/character`, `web/src/world`, `web/src/combat`, `web/src/cultivation`, `web/src/inventory`, `web/src/skills`, `web/src/save`, `web/tests/` |
| Agent 2 — Graphics Specialist | Pixel art, isometric maps, character sprites, combat animations, visual effects, UI assets, asset metadata | `web/public/assets/`, asset manifests, art tooling |
| Agent 3 — General / Integration | Documentation, architecture review, asset validation, testing coordination, integration verification, progress tracking | `docs/`, agent memory files, releases |

Ownership rules:

- No agent modifies another agent's modules without explicit Agent 3 authorization.
- Cross-agent needs go through `HANDOFF.md` (Task ID + exact specs + integration point).
- Agent 3 arbitrates conflicts and approves architectural changes.

## 19. Development Phases [APPROVED phase list]

Six phases — full task breakdown in `docs/DEVELOPMENT_ROADMAP.md`:

1. Core Foundation
2. Isometric World Prototype
3. Side-View Combat Prototype
4. Shared Gameplay
5. Content Foundation
6. Persistence and Integration

Sequencing rule: a phase's acceptance criteria must be met and verified (Agent 3) before dependent tasks of the next phase begin.

## 20. Acceptance Criteria [APPROVED process]

Global Definition of Done (README §9):

1. Required functionality works as specified.
2. Existing tests pass (no regressions); full test suite run before commit.
3. Mandatory unit tests for damage calculation, breakthrough, cooldown/resource cost, and progression (README §8).
4. Code is clean; non-obvious logic documented.
5. Memory files updated (PROGRESS.md, WORKSPACE_MEMORY.md, TASK_HISTORY.md, HANDOFF.md if needed).
6. Commit SHA reported and verified on GitHub (how-to-call-github-MCP.md §6).

Per-phase acceptance criteria: see `docs/DEVELOPMENT_ROADMAP.md`.
Documentation acceptance: files verified on the target branch/commit; content consistent with this TDD's terminology and status legend.

## 21. Change Management

**21.1 Changing fixed decisions:** any change to a Section 2 [APPROVED] item requires a written request to Agent 3, impact analysis by Agent 1, Agent 3 approval, TDD version bump, and a changelog entry below.

**21.2 PROPOSED → APPROVED:** Agent 3 marks items approved; the legend updates in the same commit.

**21.3 Conflict priority (README §6):** `CURRENT_TASK.md` > `RULES.md` > `INSTRUCTIONS.md` > `IDENTITY.md`; unresolved conflicts escalate to Agent 3.

**21.4 Known divergence (logged 2026-12-21):** legacy backend code/docs in the repo (Fastify/Prisma; `docs/ROADMAP.md`, `docs/DATABASE.md`, `docs/BACKEND_SUMMARY.md`) describe an online architecture conflicting with the approved offline single-player direction. Additionally, `web/` contains a React 19 scaffold while the approved engine is Phaser 3 (Section 17). Dispositions pending Agent 3 decision. Agent 1 will not modify or delete them without authorization.

**21.5 Escalation triggers (README §10):** architectural conflicts, cross-agent core-system changes, blocked > 1 cycle, conflicting requests, critical performance/technical debt.

### Changelog

| Version | Date | Change | Author |
| --- | --- | --- | --- |
| 1.0 | 2026-12-21 | Initial approved publication | Agent 1 |
| 1.1 | 2026-12-21 | §17 revised: game code root is `web/` per user instruction; recorded current React 19 scaffold state and pending React-vs-Phaser decision; §2/§13/§18/§21.4 aligned | Agent 1 |