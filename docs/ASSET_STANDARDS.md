# Asset Standards — Cultivation RPG (Initial)

| Field | Value |
| --- | --- |
| Document | ASSET_STANDARDS.md |
| Version | 1.0 (initial) |
| Date | 2026-12-21 |
| Owner | Agent 2 (Graphics & Asset Specialist) with Agent 1 (technical requirements) |
| Approval | Agent 3 |
| Aligned with | TDD v1.0 |

**Status: INITIAL STANDARDS.** Items marked **PENDING VALIDATION** require Agent 2 proposals + Agent 3 approval before production. Unvalidated values below are candidates only — do not treat them as mandatory.

---

## 1. Art Direction [APPROVED direction]

- Isometric pixel art for the world; side-view pixel art for combat.
- Consistent pixel density across all packs (1 art pixel = 1 game pixel at 1× zoom).
- No anti-aliasing on pixel art; crisp edges.
- Consistent light source across all packs [PROPOSED: top-left, 45°].
- Limited palette per zone/biome; palette definitions delivered as metadata [PROPOSED].
- Style references and final palette approval: Agent 3.

## 2. Tile Dimensions and Proportions

- Tile shape: isometric diamond, 2:1 width:height ratio [PROPOSED].
- Tile size: **PENDING VALIDATION.** Candidate: 64×32 px diamond.
- Tile art canvas: **PENDING VALIDATION** (typically larger than the diamond footprint to allow overhang; candidate 128×128 px per tile art, trimmed).
- Grid mapping: world coordinates → isometric projection formula owned by WorldEngine (TDD §4); art must match the validated tile size exactly.
- Elevation/height tiers: none in v1.0 (flat zones only) [PROPOSED].

## 3. Character Sprite Conventions

- World sprites: multi-directional sets (idle, walk minimum). Direction count **PENDING VALIDATION** — 8 directions vs 4 + mirroring; Agent 2 to propose.
- Combat sprites: side-view sets (idle, attack, cast, hit-react, death minimum). Facing handled per encounter; view side **PENDING VALIDATION** [PROPOSED].
- Frame size: **PENDING VALIDATION.** Candidates: world 96×96 px, combat 128×128 px per frame.
- All character frames share one canvas size per mode (world set and combat set may differ from each other).
- NPC variants: palette swap vs unique art per Agent 2 / Agent 3 decision [PENDING VALIDATION].

## 4. World and Combat Animation Separation

- World animation sets and combat animation sets are separate packs; no frame mixing between modes.
- Shared static art (icons, portraits) lives in a shared UI pack.
- A character's world walk cycle must not be reused as a combat animation, and vice versa (different camera/projection) [APPROVED separation per TDD §9].

## 5. Sprite Origin and Pivot Rules [PROPOSED]

- World sprites: origin at bottom-center of the feet (tile contact point); anchor recorded per frame in metadata.
- Combat sprites: origin at the ground-contact point (bottom-center); headroom allowed within the frame.
- Props/buildings: origin at bottom-center of the footprint.
- Effects (FX): origin at the effect's logical anchor (e.g., caster hand) — specified per-FX in metadata.
- UI: 9-slice where applicable; anchor top-left unless specified otherwise.

## 6. Naming Conventions [PROPOSED]

- Files: lowercase snake_case: `{category}_{subject}_{variant}_{action}_{frame}.png`.
  - Examples: `char_disciple_m_walk_03.png`, `tile_grass_01.png`, `fx_strike_slash_02.png`, `ui_btn_confirm.png`.
- Packs: `{pack}.png` + `{pack}.json` (same basename), e.g., `chars_disciple_m.png` / `chars_disciple_m.json`.
- Categories: `tile_`, `prop_`, `char_`, `enemy_`, `fx_`, `ui_`, `icon_`.
- No spaces, no uppercase, no diacritics.

## 7. Atlas Metadata

Each atlas pack ships a `{pack}.json` sidecar:

```json
{
  "pack": "chars_disciple_m",
  "version": "1",
  "image": "chars_disciple_m.png",
  "size": { "w": 0, "h": 0 },
  "pixelRatio": 1,
  "frames": {
    "walk_e_0": { "x": 0, "y": 0, "w": 96, "h": 96, "anchor": { "x": 0.5, "y": 1.0 } }
  },
  "tags": ["char", "world"]
}
```

- Atlas dimensions: power-of-two preferred [PROPOSED].
- Frames are keyed `{anim}_{dir}_{frame}`; AnimationMetadata (§8) references these keys.

## 8. Animation Metadata

Each animation is described in the pack JSON (or a sibling `anims.json`):

```json
{
  "walk_e": { "frames": ["walk_e_0", "walk_e_1", "walk_e_2", "walk_e_3"], "fps": 8, "loop": true }
}
```

- Fields: `frames[]` (atlas frame keys), `fps`, `loop` (bool), optional per-frame durations.
- FPS baseline: world walk 8 fps [PENDING VALIDATION]; combat attack fps per Agent 2 proposal.
- Direction keys: `_n, _ne, _e, _se, _s, _sw, _w, _nw` (8-directional, if validated) or `_s, _sw, _w, _nw` + mirroring (4-directional, if validated).

## 9. Asset Directory Structure [PROPOSED]

```text
public/assets/
├── tiles/         # zone tilesets (per zone or biome)
├── props/         # static world objects
├── chars/         # world character sprites (per character type)
├── combat/        # combat sprites (player + enemies)
├── fx/            # effects (world + combat)
├── ui/            # HUD, menus, icons, portraits
└── manifest.json  # aggregated AssetManifest (generated, reviewed)
```

- Zone maps: `public/assets/maps/{zoneId}.json` + tileset references [PROPOSED].
- Agent 2 owns everything under `public/assets/`; Agent 1 consumes via AssetLoader only.

## 10. Transparency and Export Requirements

- Format: PNG-24 with alpha channel (PNG-8 palette allowed for UI/icons if lossless) [PROPOSED].
- No background mattes; no baked shadows outside the sprite's own alpha.
- Export at 1× (native pixel scale); no upscaled/interpolated art.
- Trim transparent margins; keep consistent padding within frames (candidate 2 px [PENDING VALIDATION]).
- Atlas packing: no overlapping frames; 1–2 px gutter between frames [PROPOSED].
- Deliverable check: Agent 2 runs an export lint (naming, alpha, sizes) before handoff [PROPOSED]; Agent 3 validates.

## 11. Handoff Process

- Requests via `HANDOFF.md`: Task ID, exact specs (size, format, naming, animation states, frame count), integration point (file/class/scene).
- Delivery: files + metadata under the agreed paths; Agent 1 integrates and verifies loading; Agent 3 validates style consistency.
- Placeholders: allowed only to keep the build running; never final (README rule).

## 12. Open Items (PENDING VALIDATION)

| Item | Waiting on |
| --- | --- |
| Tile size and art canvas | Agent 2 proposal → Agent 3 approval |
| Character frame size (world/combat) | Agent 2 proposal → Agent 3 approval |
| Direction count (8 vs 4) | Agent 2 proposal → Agent 3 approval |
| Animation fps baselines | Agent 2 proposal → Agent 3 approval |
| Palette / style references | Agent 3 |

### Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1.0 | 2026-12-21 | Initial publication (unvalidated values marked PENDING VALIDATION) |
