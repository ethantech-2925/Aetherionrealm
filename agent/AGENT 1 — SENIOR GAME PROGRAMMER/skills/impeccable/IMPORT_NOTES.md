# Impeccable — Remote-Readable Import

This directory is a **documentation-only** import of the official DeepSeek Harness build of Impeccable. It makes the skill guidance readable through GitHub and GitHub MCP; it is not an installed executable skill runtime.

## Source snapshot

- Repository: `https://github.com/pbakaus/impeccable`
- Version: Impeccable **4.13.21 (beta)**, release tag `skill-v4.13.21`
- Source commit: `2160106898cabc7f9ba307d0dc02f1facd055cd2`
- Upstream path: `.dsh/skills/impeccable/`
- License: Apache License 2.0 (see `LICENSE`); upstream attribution is preserved in `NOTICE.md` and `UPSTREAM_README.md`

`SKILL.md`, the 49 files under `reference/` (including `reference/degraded/`), `LICENSE`, `NOTICE.md`, and `UPSTREAM_README.md` are verbatim upstream files. This note was added by the importer. Repository-level inventory and verification records live in the parent `skills/` directory.

## Read this remotely

Read `SKILL.md` first, then the linked `reference/*.md` playbook for the requested command. Relative Markdown links inside those files resolve within this directory. The guidance supports design direction, UX reviews, critique rubrics, audits, refinement playbooks, documentation workflows, and native-platform checklists.

The upstream text preserves literal project-install paths such as `.dsh/skills/impeccable/scripts/impeccable`. Those paths refer to an executable installation and are **not present in this import**. In this repository the guidance lives under `agent/AGENT 1 — SENIOR GAME PROGRAMMER/skills/impeccable/`.

## Intentionally excluded

The following parts of the upstream DSH bundle were deliberately not imported because they are local runtime code, installable plugin material, or engine data rather than remote-readable guidance:

- `dsh-plugin/` — optional installable DeepSeek Harness edit-time hook plugin and its package/config/locale/icon/README files.
- `scripts/impeccable`, `scripts/impeccable.cmd` — local launcher scripts that resolve and run the engine.
- `scripts/live-browser*.js`, `scripts/modern-screenshot.umd.js` — browser/runtime helpers.
- `scripts/engine-checksums.txt` — checksums for downloadable engine binaries.
- `scripts/VERSION`, `scripts/command-metadata.json` — runtime/CLI metadata; the source version is recorded here and in the parent manifest.
- `scripts/data/font-index.json`, `scripts/data/font-index-failures.json` — engine font-lookup data.
- All other source-repository areas (apps, CLI, crates, browser extension, demos, docs site material, tests, UI, installation/build files, and non-DSH harness builds) — outside the selected DSH skill bundle.

No binary, dependency installation, or local installation step was executed.

## Features unavailable in this remote-readable copy

Any instruction that calls the `impeccable` engine or launcher cannot run from this import. This includes `context` setup and staleness routing, `pin` shortcuts, `doctor`, deterministic detector scans and their JSON/SARIF/annotation outputs, screenshots/measurement/motion capture, native capture, live browser/HMR variants and `generate`, component-review capture/server, served choice pages, `concept-seed` and `build-phase` state, font fetching, image-plate generation/prompt embedding, audit/critique storage, and network catalogue/update/telemetry operations. The optional design hook and its DSH plugin are also unavailable. The upstream launcher-unavailable fallback still applies: read `PRODUCT.md` / `DESIGN.md` directly and continue using the written guidance and tools that are actually available.

No `npx impeccable install`, update, dependency installation, or plugin enablement was run or is implied by this import.
