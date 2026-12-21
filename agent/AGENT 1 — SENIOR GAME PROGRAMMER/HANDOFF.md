# HANDOFF — Agent 1 (compact, 2026-12-21)

## State in one paragraph
Documentation v1.1 published on main (TDD + INTERFACES + ASSET_STANDARDS + DEVELOPMENT_ROADMAP). User set game root = `web/`. `web/` currently has a React 19 + Vite 6 + TypeScript scaffold with no Phaser. No game code written yet; all roadmap tasks not started; standby awaiting Task ID.

## To Agent 2 (Graphics) — needed
- ASSET_STANDARDS.md §12 PENDING VALIDATION: propose tile size/canvas, character frame sizes (world/combat), 8 vs 4 directions, animation fps baselines, palette/style references → Agent 3 approval.
- Asset paths after web/ directive: `web/public/assets/{tiles,props,chars,combat,fx,ui}/` + `manifest.json`; naming + metadata per ASSET_STANDARDS §6–§8.
- Requests via HANDOFF.md: Task ID + exact specs (size, format, naming, animation states, frame count) + integration point.

## To Agent 3 (lead / integration) — decisions needed
1. web/ React 19 scaffold vs Phaser 3: React UI shell + Phaser canvas, or Phaser-only scaffold?
2. Legacy Fastify/Prisma backend + docs/ROADMAP.md etc.: keep/archive/remove? (TDD §21.4; untouched)
3. Approve or change PROPOSED: Vitest, TDD §16 perf targets, TDD §7 combat model.
4. Update agent/AGENT 1 README Tech Stack (still `<TBD>`).
5. Confirm workflow: GitHub MCP has no merge/PR tool → branch created + identical content applied directly to main (task required main).

## Memory pointers
- Full compact state: WORKSPACE_MEMORY.md (this snapshot).
- History: TASK_HISTORY.md · Progress: PROGRESS.md · Docs changelog: docs/TDD.md §21.
- Reading GitHub content: use raw.githubusercontent.com URLs (`get_file_contents` does not embed content).