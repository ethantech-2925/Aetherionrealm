# Skill Installation Verification

Verified on 2026-12-24 against `ethantech-2925/codesibdiitutien` on `main`.

## Source snapshots

| Installed skill | Source repository | Source commit | Source path |
|---|---|---|---|
| `ui-ux-pro-max` | `nextlevelbuilder/ui-ux-pro-max-skill` | `813772fca40395c162d07851e652ce9f01d1c0f1` | `.claude/skills/ui-ux-pro-max` |
| `design-taste-frontend` | `Leonxlnx/taste-skill` | `bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb` | `skills/taste-skill` |

The importer workflow refused to proceed if either destination already existed. The four pre-existing Agent 1 skills were untouched before and after the import.

## Repository write trail

- `f9b494ce054848c5c57518731d4389b7383344db` — GitHub MCP committed the pinned one-time importer.
- `067d9bda9eb884169088e92b323333f672f57c97` — the one-time workflow copied the pinned upstream trees and added the upstream MIT licenses and `IMPORT_MANIFEST.json`. The workflow used `diff -qr` against both pinned upstream sources before committing; the job concluded `success`.
- `42fbdd4fc18bec962361cbb2031d170874ccb983` — GitHub MCP updated the Agent 1 guide with the skill index.
- `0bfc2cd8e504c74d9a48ad0b5c644afb922bb236` — GitHub MCP added this skill index and documentation.

Files were transferred server-side in a GitHub Actions runner so binary assets and all 3,626 installed files remained byte-for-byte intact rather than being truncated or re-encoded by text-only content calls. GitHub MCP was used for the importer, every documentation change, and cleanup; no local push was used.

## Automated verification run

Run: [Verify imported Agent 1 skills #1](https://github.com/ethantech-2925/codesibdiitutien/actions/runs/51602804143)  
Job: `159495480514` on `07043975ed960764dab06d3187b806b797cd16f7`  
Result observed from the GitHub Actions API: `status: completed`, `conclusion: success`; every verification step concluded `success`.

### 1. Discovery and full load — PASS

The job installed `@deepseek-ai/dsh-skill-filesystem@0.3.0-rc.4` and instantiated its real `FileSystemSkillProvider` with the Agent 1 `skills/` folder as an explicit `customSkillDirs` root (the supported root mechanism for a dedicated agent skill folder).

The provider returned exactly these six catalog names:

- `codebase-analysis`
- `design-taste-frontend`
- `implementation`
- `ponytail`
- `testing-and-verification`
- `ui-ux-pro-max`

For both new skills the job called `provider.get(...)` and asserted that the full body loaded, including the expected top-level headings, a nonempty description, the expected resource-base directory, and the presence of required files: `scripts/search.py`, `data/styles.csv`, `references/quick-reference.md`, and `LICENSE` for `ui-ux-pro-max`; `scripts/style.mjs`, `scripts/look.mjs`, `references/writing.md`, `library/styles.json`, and `LICENSE` for `design-taste-frontend`. All assertions passed.

### 2. Complete upstream payload — PASS

The job fetched both upstream repositories at the pinned commits and ran:

```text
diff -qr --exclude=LICENSE <upstream-skill-folder> <installed-skill-folder>
cmp <upstream-root-LICENSE> <installed-LICENSE>
```

Both comparisons passed for both skills. The only intentional additions inside the installed folders are the upstream repository's MIT `LICENSE` and the recorded metadata in `IMPORT_MANIFEST.json`. No script, data file, reference, asset, font, tool, or test was intentionally omitted from either canonical skill folder.

### 3. Existing skills preserved — PASS

The job ran `git diff --exit-code 5e2aa267880ec8b76ec05a94b076eabe13ea9b8b HEAD` for:

- `skills/codebase-analysis`
- `skills/implementation`
- `skills/ponytail`
- `skills/testing-and-verification`

It exited successfully, proving those folders were unchanged by the installation commit.

### 4. UI UX Pro Max execution — PASS

On Python 3.12 the job:

- compiled all `scripts/*.py` files with `py_compile`;
- ran `search.py "game dashboard" --design-system -p "Agent 1 verification" --json`;
- ran `search.py "keyboard focus modal" --domain ux --json`;
- parsed both outputs as nonempty JSON.

Both commands and JSON assertions succeeded. The script requires only the Python standard library and reads the bundled `data/` catalogs.

### 5. Taste Skill execution — PASS

On Node.js 24 the job:

- ran `node --check` on every `.mjs`/`.js` file under `scripts/`;
- executed `scripts/style.mjs site "cultivation game dashboard with player progress and clear next actions"` and confirmed nonempty output;
- executed the `--help` entrypoints of `look.mjs` and `gate.mjs` and confirmed nonempty output.

All checks succeeded. A real page review with `look.mjs` was not run in this CI verification because the task was installation, not reviewing a webpage; the browser-review tool requires Chrome, Edge, or Chromium on the machine that uses the skill. The installed skill's own requirement is Node.js 22+ plus a supported browser for browser checks.

## GitHub post-write verification

After the commits below, GitHub MCP was used to re-read `main`, enumerate the installed folders and required subfolders, read the manifest and index, and confirm the head commit. See the final task report for the final SHA. The temporary importer and verifier workflows were removed after verification so the repository does not retain one-time automation.

## Result

**PASS** — both requested GitHub skills are present as complete direct-child bundles under Agent 1's skill root, both are discoverable and fully loadable by the DSH filesystem provider, their scripts execute, the upstream payloads match their pinned commits, and the pre-existing Agent 1 skills were not modified.
