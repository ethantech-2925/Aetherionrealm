# WORKSPACE_MEMORY — Agent 1 (compact snapshot)

Compacted: 2026-12-21 (Asia/Bangkok) · Status: STANDBY — no active task · Next: await Task ID from Agent 3.

## 0. Identity & hard rules
- Agent 1 — Senior Game Programmer (code specialist) of Cultivation RPG; reports to Agent 3 (lead).
- Read order: IDENTITY → RULES → INSTRUCTIONS → CURRENT_TASK → WORKSPACE_MEMORY. Priority: CURRENT_TASK > RULES > INSTRUCTIONS > IDENTITY.
- Repo: `ethantech-2925/codesibdiitutien` via GitHub MCP only; no local files.
- GitHub flow: branch per task → write → verify → PR/merge. MCP has NO merge/PR tool → branch created + identical content applied directly to main (explicitly required by task; report this limitation).
- Verify every write: re-read file (content via web_fetch raw URL) + list_commits SHA. Report Task ID, files, tests, SHA, links. Max 2 retries/op, 3 self-corrections, then BLOCKED with actual error.
- MCP quirk: `get_file_contents` returns SHA but NOT content ("embedded resource unsupported") → read content via web_fetch on `https://raw.githubusercontent.com/ethantech-2925/codesibdiitutien/<branch|main>/<path>`.
- No Task ID has ever been issued; tasks referenced by name.

## 1. Repo state (verified 2026-12-21)
- main latest commits: TDD v1.1 `3daf398` → WORKSPACE_MEMORY `674ba61` → HANDOFF `ca89e3e` (then this compact-memory commit).
- Branches: main (default) · technical-documentation-v1 · docs/tdd-web-root · v1 · ethantech-2925-patch-1.
- Root: `docs/`, `web/`, `src/` + `prisma/` + `package.json` (legacy Fastify/Prisma backend), `agent/`, legacy GAME_*.md / TEST_PLAN_*.md docs.
- `web/` = React 19 + Vite 6 + TypeScript scaffold only (index.html, src/App.tsx, src/main.tsx, src/style.css, vite.config.ts w/ @vitejs/plugin-react, tsconfig*.json, .github/). **Phaser 3 NOT installed.**
- No game code written; all roadmap tasks `[ ]` unchecked.

## 2. Published docs (on main)
| file | version | content |
| --- | --- | --- |
| docs/TDD.md | v1.1 | 21 sections: stack, architecture, iso 2.5D world engine, 8-dir movement, zones, side-view combat, shared character, entity/animation, cultivation, inventory, skills, asset pipeline, save (IndexedDB), offline, perf, web/ structure, 3-agent ownership, phases, acceptance, change mgmt |
| docs/INTERFACES.md | v1.0 | interface governance — ALL PROPOSED (nothing implemented) |
| docs/ASSET_STANDARDS.md | v1.0 | isometric pixel-art standards — unapproved dims marked PENDING VALIDATION |
| docs/DEVELOPMENT_ROADMAP.md | v1.0 | 6 phases, all tasks PLANNED |

Commit map:
- docs v1.0 main `0e9792ccf60eb294bf888e50fa199bff605473d5` · branch technical-documentation-v1 `3daa23590aabcad6ec2b10e882e69c3f80d10aa7`
- memory v1.0 main: 85ecd01 (PROGRESS) · 9346159 (WORKSPACE_MEMORY) · f95afe3 (TASK_HISTORY) · 4fde0b0 (HANDOFF)
- TDD v1.1 (web/ root): main `3daf39854b08e96e8264c7aaf31c1b7f0f724a33` · branch docs/tdd-web-root `7d7ed1ea036c1475a82855e1a786ae45d70a58d2`
- memory v1.1: main 674ba61 (WORKSPACE_MEMORY) · ca89e3e (HANDOFF); branch 752c313, 83eb54c
- TDD v1.1 blob SHA: 0e8cc6391f3dbd1d80bf701bf3e683d73f2ace21

## 3. Fixed decisions [APPROVED — locked]
Phaser 3 · TypeScript · Vite · isometric 2.5D · free 8-directional movement · side-view 2D combat · zone-based maps · offline single-player · IndexedDB persistence · Vercel hosting · Three.js optional (not mandatory, not runtime dependency).
PROPOSED (not approved): Vitest unit tests (`npm test`), Playwright optional E2E, ESLint+Prettier; perf targets TDD §16 (60 FPS, ≤5 s load, ≤1.5 s zone transition, JS heap ≤512 MB, ≤100 ms autosave); real-time-with-cooldowns combat model (TDD §7).

## 4. User directive (2026-12-21)
**Game code root = `web/`** (TDD v1.0 proposed root-level src/). TDD §17 rewritten in v1.1; §2/§13/§18/§21.4 aligned. Assets target `web/public/assets/`.

## 5. Open decisions (Agent 3 / user — not yet answered)
1. web/ has React 19 scaffold while approved engine is Phaser 3 → keep React as UI shell (Phaser canvas embedded) OR Phaser-only scaffold?
2. Legacy Fastify/Prisma backend + backend docs (docs/ROADMAP.md, DATABASE.md, BACKEND_SUMMARY.md, API.md, SECURITY.md) conflict with approved offline architecture → keep/archive/remove? Untouched.
3. Confirm PROPOSED: Vitest, perf targets, combat model.
4. agent/AGENT 1 README Tech Stack still `<TBD>` (Agent 3 maintains).
5. Asset PENDING VALIDATION: tile size/canvas, char frame sizes world+combat, 8 vs 4 directions, fps baselines, palette/style refs → Agent 2 proposals → Agent 3 approval.

## 6. Next steps when task arrives
- Roadmap Phase 1 Core Foundation: in web/ — Vite+TS strict+Phaser 3, boot scene + scene manager, EventBus, Vitest setup, DataRegistry placeholder tables, check script.
- Then Phase 2 Isometric World Prototype → 3 Side-View Combat Prototype → 4 Shared Gameplay → 5 Content Foundation → 6 Persistence and Integration.
- Remember: no game code yet; all tasks unchecked; no Task ID issued.