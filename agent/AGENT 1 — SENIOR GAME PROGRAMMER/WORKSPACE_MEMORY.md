# WORKSPACE_MEMORY — Agent 1

## Current state (2026-12-21)

- No game client code exists yet. TDD v1.1 published to `docs/` (see PROGRESS.md for SHAs/links).
- **Game code root: `web/`** (user instruction 2026-12-21). Current state of `web/`: Vite 6 + TypeScript scaffold with React 19 (`index.html`, `src/App.tsx`, `src/main.tsx`, `src/style.css`, `vite.config.ts` with `@vitejs/plugin-react`, tsconfig set, `.github/`). Phaser 3 NOT yet installed.
- Tech stack FIXED by Agent 3's task: Phaser 3, TypeScript, Vite, isometric 2.5D, free 8-directional movement, side-view combat, zone-based maps, offline single-player, IndexedDB persistence, Vercel hosting; Three.js optional (not mandatory, not a runtime dependency).
- The repo also contains a legacy backend (Fastify + Prisma: root `src/api`, `prisma/`) and backend-oriented docs (`docs/ROADMAP.md`, `docs/DATABASE.md`, `docs/BACKEND_SUMMARY.md`, `docs/API.md`, `docs/SECURITY.md`). These diverge from the approved offline architecture. Out of scope; untouched; awaiting Agent 3 disposition decision.

## Key decisions

- 2026-12-21: Published documentation v1.0 via branch `technical-documentation-v1`, then applied directly to main because the GitHub MCP toolset has no merge/PR tool and the task explicitly requires the files on main. Logged in TDD §21.4.
- 2026-12-21 (later): User designated `web/` as the game development location. TDD §17 revised (v1.1) to target `web/` as game root; branch `docs/tdd-web-root`, applied to main.
- Interfaces marked PROPOSED (nothing implemented yet). Asset dimensions marked PENDING VALIDATION (Agent 2 proposals → Agent 3 approval).
- Roadmap tasks all PLANNED; none marked complete.

## Assumptions recorded (README §6)

- No Task ID was issued for the documentation task; referenced by task name ("PUBLISH GAME TECHNICAL DOCUMENTATION TO GITHUB").
- Test framework proposed as Vitest (PROPOSED, pending Agent 3 confirmation).

## Open questions for Agent 3

1. Disposition of legacy backend code/docs (keep, archive, or remove)?
2. **React 19 scaffold in `web/` vs approved Phaser 3 engine: keep React as a UI shell (Phaser canvas embedded) or replace with a Phaser-only scaffold?** (New — user designated `web/` as game root.)
3. Confirm Vitest as test framework; confirm performance targets (TDD §16).
4. Update the Tech Stack section of `agent/AGENT 1 — SENIOR GAME PROGRAMMER/README.md` (still `<TBD>`) to match the fixed decisions.
5. Balance numbers source — systems use `// PLACEHOLDER` until supplied.