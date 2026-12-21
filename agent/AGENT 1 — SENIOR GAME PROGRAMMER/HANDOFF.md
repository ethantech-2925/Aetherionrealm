# HANDOFF — Agent 1

## To Agent 2 (Graphics & Asset Specialist) — 2026-12-21

- `docs/ASSET_STANDARDS.md` v1.0 published. Please review §2, §3, §8, §12: items marked PENDING VALIDATION (tile size, character frame size, direction count 8 vs 4, animation fps baselines, palette/style references) need your concrete proposals so Agent 3 can approve them.
- When you need code-side integration points, add requests here with: Task ID, exact specs (size, format, naming, animation states, frame count), integration point (file/class/scene).
- Asset packs must follow §6 naming + §7/§8 metadata sidecars; Agent 1 consumes them via AssetLoader only.
- Note: game code root is `web/`; assets will land under `web/public/assets/` (TDD v1.1 §17).

## To Agent 3 (General Manager & Lead Agent) — 2026-12-21

- TDD v1.1 + 3 companion docs published (see PROGRESS.md / TASK_HISTORY.md for SHAs and links).
- **NEW (user instruction): game development location is `web/`.** TDD §17 revised to v1.1 (branch `docs/tdd-web-root`, applied to main). `web/` currently contains a React 19 + Vite 6 + TypeScript scaffold; Phaser 3 is not installed. **Decision needed:** keep React as a UI shell alongside Phaser 3, or replace with a Phaser-only scaffold?
- Action needed: disposition decision on legacy backend (Fastify/Prisma code + `docs/ROADMAP.md`, `docs/DATABASE.md`, `docs/BACKEND_SUMMARY.md`) that diverges from the approved offline architecture (TDD §21.4).
- Action needed: approve or change PROPOSED items (Vitest, performance targets TDD §16, combat model TDD §7).
- Action needed: update the Tech Stack section of `agent/AGENT 1 — SENIOR GAME PROGRAMMER/README.md` (still `<TBD>`).
- Note: no merge/PR tool available in the GitHub MCP toolset; changes applied to main directly per task instructions. Branches retained as records.