# Agent 1 — Skill Index

This directory is Agent 1's skill root. Every skill is a direct child folder named after its frontmatter `name`, with a `SKILL.md` at its root and its resources kept beside it. Load `SKILL.md` first and resolve every relative path against that skill's folder.

DSH's filesystem provider accepts this one-level directory-bundle layout when this folder is supplied as a skill root (for example through `customSkillDirs`). Files under a bundle's `references/`, `scripts/`, `assets/`, `data/`, `library/`, `subskills/`, and `tools/` folders are resources, not separately discovered top-level skills.

## Installed catalog

| Skill | Load | Use when | Origin |
|---|---|---|---|
| [codebase-analysis](codebase-analysis/SKILL.md) | `codebase-analysis` | Analyze requirements, existing code, execution flow, risks, and implementation options before changes. | Pre-existing in Agent 1 |
| [implementation](implementation/SKILL.md) | `implementation` | Implement features, bug fixes, and approved plans with small, verified edits. | Pre-existing in Agent 1 |
| [ponytail](ponytail/SKILL.md) | `ponytail` | Choose the simplest complete design and avoid unnecessary code, abstractions, or dependencies. | Pre-existing in Agent 1 |
| [testing-and-verification](testing-and-verification/SKILL.md) | `testing-and-verification` | Test implemented changes, check regressions, and report evidence. | Pre-existing in Agent 1 |
| [ui-ux-pro-max](ui-ux-pro-max/SKILL.md) | `ui-ux-pro-max` | Design, build, review, or fix web, mobile, and desktop interfaces using searchable UI/UX data and stack guidance. | GitHub: `nextlevelbuilder/ui-ux-pro-max-skill` |
| [design-taste-frontend](design-taste-frontend/SKILL.md) | `design-taste-frontend` | Design, build, or critique distinctive websites, landing pages, portfolios, and dashboards, including local browser review. | GitHub: `Leonxlnx/taste-skill` |
| [impeccable](impeccable/SKILL.md) | `impeccable` | Design, redesign, critique, audit, polish, or otherwise improve frontend interfaces using Impeccable's playbooks, rubrics, and design guidance. Remote-readable guidance only; engine-driven checks require local execution. | GitHub: `pbakaus/impeccable` |

The four pre-existing skills were not modified during this installation.

## GitHub installations

The exact source commits, upstream paths, file counts, byte counts, and SHA-256 tree digests are recorded in [IMPORT_MANIFEST.json](IMPORT_MANIFEST.json). The full verification evidence is in [VERIFICATION.md](VERIFICATION.md).

### ui-ux-pro-max

- **Install path:** `skills/ui-ux-pro-max/`
- **Source:** `nextlevelbuilder/ui-ux-pro-max-skill` at commit `813772fca40395c162d07851e652ce9f01d1c0f1`
- **Upstream path:** `.claude/skills/ui-ux-pro-max`
- **Upstream version:** 2.15.0
- **Included payload:** 94 files, 3,881,361 bytes, including the upstream MIT `LICENSE` copied from the repository root
- **Bundled resources:** `SKILL.md`, `data/` (CSV catalogs, stack files, font/icon metadata, and provenance), `references/`, `scripts/` (search, design-system, preview, validation, and upstream tests)

From the repository root, a local search looks like:

```bash
python3 "agent/AGENT 1 — SENIOR GAME PROGRAMMER/skills/ui-ux-pro-max/scripts/search.py" "game dashboard" --design-system -p "My Game"
```

**Requirements:** Python 3.x. The search scripts use the standard library only and make no network calls. Keep the `data/` directory beside `scripts/`; the search code reads it through paths relative to the bundle. Do not add `--force` when persisting design-system output without checking for existing project files first.

### design-taste-frontend

- **Install path:** `skills/design-taste-frontend/`
- **Source:** `Leonxlnx/taste-skill` at commit `bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb`
- **Upstream path:** `skills/taste-skill`
- **Upstream version:** Taste Skill 2.6.0
- **Directory-name adaptation:** the upstream folder is named `taste-skill`, but the skill's frontmatter `name`, marketplace skill ID, and official install name are all `design-taste-frontend`. The folder was renamed to match the Agent Skills/DSH discovery convention that the folder name equals the skill name.
- **Included payload:** 3,532 files, 117,244,564 bytes, including the upstream MIT `LICENSE` copied from the repository root
- **Bundled resources:** `SKILL.md`, `assets/`, `library/`, `references/`, `scripts/`, `subskills/`, and `tools/` — including fonts, images, design guides, browser-review and visual-tool scripts, and the full-kit resources

**Requirements:** Node.js 22+; Chrome, Edge, or Chromium for the browser checks. The default 2.6 workflow in `SKILL.md` runs without a package install. Set `CHROME_PATH` when the browser is in a nonstandard location. Browser checks are for trusted local HTML or loopback pages only.

From the repository root, a local style selection looks like:

```bash
node "agent/AGENT 1 — SENIOR GAME PROGRAMMER/skills/design-taste-frontend/scripts/style.mjs" site "cultivation game with player progress"
```

The bundle also contains its writing guide at `references/writing.md`. The upstream repository separately offers an independent `taste-copywriting` skill; it was not added as a third Agent 1 skill because the requested design skill already carries that guide and does not depend on the separate bundle.

### impeccable

- **Install path:** `skills/impeccable/`
- **Source:** `pbakaus/impeccable` at tag `skill-v4.13.21` (commit `2160106898cabc7f9ba307d0dc02f1facd055cd2`)
- **Upstream path:** `.dsh/skills/impeccable`
- **Upstream version:** Impeccable 4.13.21 (beta)
- **Import scope:** remote-readable guidance only. The preserved instructions and playbooks can be read through GitHub MCP, but this is not an executable skill runtime.
- **Included payload:** 54 files, 454,182 bytes: `SKILL.md`, 49 files under `reference/` (including `reference/degraded/`), the upstream Apache-2.0 `LICENSE`, `NOTICE.md`, the upstream README preserved as `UPSTREAM_README.md`, and the importer's `IMPORT_NOTES.md`. The 53 upstream files are byte-for-byte identical to the pinned source.
- **Intentionally excluded:** `scripts/` (engine launchers, browser/runtime helpers, checksum/runtime metadata, and font-index data) and `dsh-plugin/` (optional local hook plugin), plus every part of the repository outside the DSH skill bundle. No binary, dependency, or installation script was imported.
- **Local execution is unavailable:** `context`, `pin`, `doctor`, detector scans, screenshots/measurement/motion capture, live browser variants and `generate`, component review, served questions, concept/build state, font fetching, image generation, report storage, network/update/telemetry operations, and the edit hook all require the missing local engine or plugin. Follow `SKILL.md`'s launcher-unavailable fallback and use the written guidance with available local tools. See `impeccable/IMPORT_NOTES.md`.
- **Read next:** `impeccable/SKILL.md`, then its `reference/` playbook.
## Change discipline

- Keep upstream resources intact when updating a GitHub skill; do not replace a bundle with only its `SKILL.md`.
- If an upstream update touches an existing skill, review and preserve local adaptations before replacing anything.
- Do not edit or remove the four pre-existing skills as part of a UI/UX skill update.
- Keep documentation-only imports honest: when launchers, binaries, or a local hook plugin are omitted, mark the import remote-readable only and record which features are unavailable instead of implying that they can run.
- Record any future upstream commit change, counts, and verification results in the manifest and verification log.
