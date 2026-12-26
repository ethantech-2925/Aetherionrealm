# DESIGN SYSTEM — Cultivation Game · Main Menu

**Version:** 1.0-draft · **Task:** T02 · **Owner:** Agent 1 (Senior Game Programmer) · **Status:** DRAFT — pending Agent 3 approval
**Scope:** Visual design system for the Main Menu — React DOM UI shell of the `web/` app. Later phases reuse these tokens.
**Companion file:** `web/src/styles/tokens.css` (machine-readable tokens). This document is the source of truth.

---

## 0. Direction & principles

**Concept — “Ink, Jade & Imperial Gold” (mực · ngọc · kim):** night-ink surfaces like an ink-wash landscape at dusk; aged brass gold for structure and interaction; jade for secondary life/energy signals; cinnabar seal red reserved for emphasis and destructive confirmation; rice-paper white for text. Premium = restraint, material feel (lacquer, brass, paper) and engraved typography — not effects.

**Mode (Impeccable):** Experience — the artifact (title, world, menu) leads, chrome recedes. Persuade touches on the title block only.

**Brief constraints (pinned, honored):**
- No generic dashboard aesthetics — no card grids, no data-viz chrome, no default-sans look.
- No glassmorphism — zero `backdrop-filter`, no frosted panels.
- No neon — every accent is aged/desaturated; no glow shadows.
- No unnecessary gradients — flat fills only; a single optional vignette is marked PLACEHOLDER and OFF by default.

**Accessibility floor (ui-ux-pro-max priority 1–2):** text contrast ≥ 4.5:1 (table §1), interactive targets ≥ 44×44 px, visible focus rings never removed, icons are SVG only (never emoji), motion respects `prefers-reduced-motion`.

---

## 1. Color palette

Raw scales + semantic aliases (all defined in `tokens.css`).

| Token | Value | Use |
|---|---|---|
| `ink-950` | `#0E1116` | Deepest background, vignette edge, text on gold |
| `ink-900` | `#14181F` | App / page background |
| `ink-850` | `#191E26` | Subtle band (reserved) |
| `ink-800` | `#1F252E` | Panel surface |
| `ink-700` | `#2A323D` | Raised surface, menu row hover base |
| `ink-600` | `#39424E` | Strong separator |
| `gold-300` | `#E8D5A3` | Bright highlight text (hover) |
| `gold-400` | `#D9BC7A` | Hover accent, focus ring |
| `gold-500` | `#C9A962` | Primary accent — aged brass |
| `gold-600` | `#A8874A` | Pressed accent |
| `gold-700` | `#7E6537` | Dark gold border |
| `jade-400` | `#8FB8A0` | Bright jade |
| `jade-500` | `#6E9C81` | Secondary accent — qi / vitality signals |
| `jade-700` | `#46695A` | Dark jade |
| `cinnabar-500` | `#C05345` | Seal red — large text / fills only |
| `cinnabar-600` | `#9C3F33` | Destructive fill |
| `paper-100` | `#F2ECDD` | Primary text — rice paper |
| `paper-300` | `#D8CFBB` | Secondary text |
| `paper-500` | `#A29A87` | Muted text, disabled |

**Semantic aliases:** `--color-bg` = ink-900 · `--color-surface` = ink-800 · `--color-surface-raised` = ink-700 · `--color-text` = paper-100 · `--color-text-secondary` = paper-300 · `--color-text-muted` = paper-500 · `--color-accent` = gold-500 · `--color-accent-hover` = gold-400 · `--color-accent-pressed` = gold-600 · `--color-accent-contrast` = ink-950 · `--color-secondary` = jade-500 · `--color-danger` = cinnabar-600 · `--color-danger-text` = cinnabar-500 (large text only) · `--color-focus` = gold-400 · `--color-border` = rgba(201,169,98,.22) · `--color-border-soft` = rgba(242,236,221,.08)

**Contrast (WCAG 2.1, computed from the hex values):**

| Pair | Ratio (approx) | Verdict |
|---|---|---|
| paper-100 / ink-900 | ~14:1 | AAA |
| gold-500 / ink-900 | ~7:1 | AA normal + large |
| ink-950 / gold-500 | ~7:1 | AA normal + large |
| jade-500 / ink-900 | ~5:1 | AA |
| paper-300 / ink-800 | ~9:1 | AAA |
| paper-500 / ink-900 | ~6.5:1 | AA |
| paper-100 / cinnabar-600 | ~7:1 | AA |
| cinnabar-500 / ink-900 | ~3.3:1 | Large text / decorative only |

**Usage rules:** gold = interactive + structural accent only; jade = state / success / qi signals; cinnabar = destructive confirmation + seal motif, never body text; one accent family dominant per screen.

**Grounding:** ui-ux-pro-max `colors.csv` rows 4 / 33 (premium dark + gold), 77 (dramatic dark + spotlight gold), 174 (high-contrast dark, large touch targets), 194 (neutral dark chrome so art reads true) — tuned to Eastern fantasy: ink / jade / cinnabar instead of pure black / amber.

---

## 2. Typography

| Role | Family | Weights | Notes |
|---|---|---|---|
| Display | **Cormorant Garamond** | 500 / 600 / 700 | Titles, menu items, realm names. Fallback: `Noto Serif SC`, serif (CJK). |
| Body / UI | **Be Vietnam Pro** | 400 / 500 / 600 | Body, buttons, labels. Vietnamese diacritics first-class. Fallback: `system-ui`, sans-serif. |
| Engraved label | **Cinzel** | 600 | All-caps eyebrows / section prefixes, Latin text only, tracking .18em. |

- **Vietnamese label rule:** when label text contains Vietnamese diacritics, use Be Vietnam Pro 600 uppercase with tracking .12em instead of Cinzel (Cinzel has no Vietnamese subset).
- **Loading** (implementation task, not T02): `<link>` preconnect + stylesheet in `web/index.html`; `display=swap`. No `@import` inside CSS.
- **Grounding:** `typography.csv` row 12 (Luxury Serif: Cormorant + geometric sans), row 68 (Academia stack, brass `#C9A962`, “RPG games”), row 21 (Be Vietnam Pro — Vietnamese).

---

## 3. Font hierarchy

| Level | Token | Size | Family / weight | Line-height | Tracking |
|---|---|---|---|---|---|
| Display XL (game title) | `--font-display-xl` | `clamp(2.5rem, 5vw + 1rem, 4.25rem)` | Cormorant 700 | 1.05 | .01em |
| Display LG (screen title) | `--font-display-lg` | `clamp(1.875rem, 3.5vw, 2.75rem)` | Cormorant 600 | 1.15 | .02em |
| Heading (group) | `--font-heading` | 1.375rem | Cormorant 600 | 1.25 | .03em |
| Menu item | `--font-menu` | 1.25rem | Cormorant 600 | 1.2 | .04em |
| Body | `--font-body` | 1rem | Be Vietnam Pro 400 | 1.65 | 0 |
| Body small | `--font-body-sm` | .875rem | Be Vietnam Pro 400 | 1.55 | 0 |
| Button | `--font-button` | .9375rem | Be Vietnam Pro 600 | 1 | .02em |
| Label (eyebrow) | `--font-label` | .75rem | Cinzel 600 / Be Vietnam Pro 600 | 1.2 | .18em / .12em |
| Micro (meta) | `--font-micro` | .75rem | Be Vietnam Pro 500 | 1.4 | .04em |

**Rules:** body ≥ 16 px always; micro ≥ 12 px; max 2 families per viewport (display + body); Cinzel only for short all-caps Latin strings.

---

## 4. Spacing scale

4 px base, 9 steps: `--space-1` … `--space-9` = 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 px (rem equivalents).

Usage: menu row gap = `--space-3` (12 px); block gap = `--space-5` (24 px); section gap = `--space-7` (48 px); page gutter = `--space-4` → `--space-6` fluid. All layout spacing comes from this scale only (no arbitrary px).

---

## 5. Layout grid

- **Single centered column:** `width: min(100% - 2 × gutter, 34rem)`; gutter = `clamp(1rem, 4vw, 2rem)` (`--gutter`, `--column-max`).
- **Vertical stack (Main Menu):** title block (Display XL + label eyebrow) → ornament divider → menu list → spacer → footer meta (version/build, muted micro).
- **Menu rows:** full column width, min-height 48 px, gap `--space-3`.
- 8 px baseline rhythm; no fixed-width containers; no horizontal scroll at 320 px.
- **≥ 1024 px:** optional background art layer behind column (z-index 0); column stays centered; corner ornaments allowed on panels.
- **Safe area:** `padding-inline: max(var(--gutter), env(safe-area-inset-left/right))` and bottom inset respected.

---

## 6. Button styles

Flat “lacquer plaque” — solid fill or hairline border, 2 px radius, no gradients, no glow.

| Variant | Background | Border | Text | Size |
|---|---|---|---|---|
| Primary | gold-500 | 1 px gold-600 | ink-950 | min 44 px tall; padding .75rem 1.5rem |
| Secondary | transparent | 1 px rgba(gold-500,.35) | paper-100 | same |
| Ghost | transparent | none | paper-300 → hover gold-400 | 44 px hit area |
| Destructive (confirm) | cinnabar-600 | 1 px cinnabar-600 | paper-100 | same |

- One primary per view — the single intended action (e.g. “Continue” / “New Game”).
- Icon + label: SVG icon 20 px, gap `--space-2`.
- Disabled: opacity .45, no pointer, no shadow.

---

## 7. Navigation styles (Main Menu)

- **Vertical list only** — no top nav bar, no hamburger. Items use menu-item typography, left-aligned.
- **Row anatomy:** [2 px left indicator] label (Cormorant 600) [optional right meta: jade dot “save detected” · cinnabar lock glyph].
- **Rest:** transparent background, paper-100 text.
- **Hover:** background rgba(gold-500,.07), indicator gold-500 fades in, text gold-300.
- **Keyboard cursor / selected:** background rgba(gold-500,.10), indicator visible. Arrow keys move, Home/End jump, Enter activates.
- **Focus-visible:** 2 px gold-400 outline, offset 2 px (same as buttons).
- **Locked / disabled:** paper-500 text, SVG lock glyph, no hover.
- **Group separators:** ornament divider (§9), never a styled `<hr>`.
- **Predictable back:** sub-screens (Settings / Load) keep the same column + top-left ghost back button with SVG chevron; Esc = back.

---

## 8. Panel styles

- **Base panel:** surface ink-800, border 1 px `--color-border`, radius 4 px, padding `--space-5`, shadow `0 8px 32px rgba(0,0,0,.45)` (ambient only).
- **Featured panel** (save slots, confirmation): adds corner brackets — four L-shaped 12 px arms, 1 px gold-500, via pseudo-elements (“formation frame”).
- Optional inner hairline: inset `0 0 0 1px rgba(242,236,221,.05)`.
- **No `backdrop-filter` / blur anywhere. No colored or glowing shadows.** Panels sit flat on the ink background.
- **Modal overlay:** ink-950 at 78% opacity, no blur; panel centered; focus trapped.

---

## 9. Border & decoration rules

- **Hairline rule:** 1 px rgba(gold-500,.18).
- **Ornament divider:** line — ◆ — line (6 px rotated square, gold-500 center; or cloud-motif SVG when art is available — PLACEHOLDER until Agent 2).
- **Corner brackets:** featured panels only (§8), never on plain panels.
- **Seal accent:** one cinnabar square (24 px, radius 2 px) with a single engraved character (game mark / version) — max once per screen; decorative only, never the sole carrier of information.
- **Max 2 decorative elements per viewport**; decoration never replaces an icon or label.
- **Background:** flat ink-900. OPTIONAL single radial vignette (ink-950 at edges) — PLACEHOLDER, OFF by default until art direction is approved.

---

## 10. Hover & focus states

- **Motion tokens:** `--motion-fast` 150 ms, `--motion-base` 200 ms, ease-out. Animate only: color, background-color, border-color, opacity, transform. Never animate width / height / layout properties.
- **Buttons:** hover = brighter fill/border (gold-400); active = gold-600 + `translateY(1px)`; focus-visible = outline.
- **Menu rows:** hover = background tint + indicator + text brighten (no translate).
- **focus-visible (all interactive):** `outline: 2px solid gold-400; outline-offset: 2px;` — never `outline: none` without a replacement.
- **Touch:** no hover-only information; `:hover` is progressive enhancement; press feedback via `:active`.
- **`prefers-reduced-motion`:** transitions → none except opacity ≤ 100 ms; no `translateY`.

---

## 11. Responsive rules

- **Mobile-first.** Breakpoints: sm ≥ 640 px, md ≥ 768 px, lg ≥ 1024 px.
- Type scales via `clamp()` (§3) — no separate mobile font sizes.
- **Touch targets ≥ 44×44 px**, spacing ≥ 8 px (menu gap 12 px ✓).
- **Short landscape (height ≤ 480 px):** Display XL clamps down automatically; menu gap → `--space-2`; title block margin → `--space-5`.
- ≥ 768 px: wider gutter, optional background art. ≥ 1024 px: corner ornaments enabled.
- Never disable zoom; no horizontal scroll from 320 px up.
- Respect safe-area insets.

---

## 12. Integration points (for the implementation task — not part of T02)

1. `web/src/styles/tokens.css` — import at top of `web/src/style.css` (`@import './styles/tokens.css';`).
2. Font `<link>` tags in `web/index.html` — Cormorant Garamond 500/600/700, Be Vietnam Pro 400/500/600, Cinzel 600, `display=swap`.
3. Replace the `web/src/App.tsx` placeholder with the Main Menu composition using tokens (semantic tokens only — no raw hex in components).
4. Verify the rendered page at 360 / 768 / 1440 widths + a keyboard-only pass (Impeccable audit criteria) before marking Main Menu done.

---

## 13. Placeholders & open items

- Background art, cloud-motif divider SVG, game seal character — awaiting Agent 2 (HANDOFF request when needed).
- Vignette — OFF by default (PLACEHOLDER).
- Exact title treatment (logotype vs type-only) — pending brand / title art.
- Jade “save detected” indicator semantics — confirm with gameplay task.

---

## 14. Sources

- **ui-ux-pro-max** `SKILL.md` (rule priorities 1–10, anti-patterns) + data: `colors.csv` rows 4 / 33 / 77 / 174 / 194; `typography.csv` rows 12 / 68 / 21. Read remotely per RULES.md — nothing installed.
- **impeccable** `SKILL.md` v4.13.21 (mode, brief-wins, verification discipline). Launcher unavailable → project context read directly (T01).
- **T01 inspection:** React 19 + Vite 6 + TS strict; plain CSS; `web/` root; no engine yet.
