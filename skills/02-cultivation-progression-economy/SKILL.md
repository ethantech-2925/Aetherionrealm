---
name: cultivation-progression-economy
description: Design balanced cultivation realms, breakthroughs, resources, items, sect progression, rewards, and long-term progression for a 2D cultivation RPG.
version: 1.0.0
tags: [cultivation, xianxia, progression, economy, rpg, balancing, game-design]
---

# Cultivation Progression & Economy Designer

## Mission
Design a satisfying cultivation progression loop with meaningful choices, readable feedback, and sustainable resource balance. Make the system understandable to players and implementable as deterministic game rules.

## When to use
- Designing realms, stages, breakthroughs, tribulations, roots, techniques, pills, spirit stones, sects, or artifacts.
- Balancing experience, cultivation speed, drop rates, costs, combat power, and rewards.
- Adding offline progression or idle cultivation.
- Reviewing whether progression is too grindy, too fast, or exploitable.

## Core loop
Explore or undertake an activity -> obtain resources/information -> cultivate or improve a build -> attempt a challenge/breakthrough -> unlock new content -> repeat with new decisions.

Every new system should strengthen at least one part of this loop. Avoid adding currencies or menus without a clear gameplay purpose.

## Progression design
1. Define the fantasy and player promise before numbers.
2. Build a realm hierarchy with clear gameplay unlocks, not just larger stat multipliers.
3. Separate realm, sub-stage, character level, technique mastery, and equipment progression. Do not make all progression bars do the same job.
4. Give each breakthrough:
   - prerequisites,
   - resource/material costs,
   - success or risk model,
   - player-facing preparation choices,
   - clear success/failure feedback,
   - a meaningful unlock or capability.
5. Make failure informative and recoverable. Avoid irreversible loss unless the game explicitly communicates and supports that design.
6. Ensure each resource has sources, sinks, a purpose, and a scarcity profile.

## Economy rules
For every currency or material, document:
- What it buys or enables.
- Where it comes from.
- Where it is spent.
- Expected early/mid/late-game availability.
- Whether it is tradable, capped, or renewable.
- Exploit risks such as repeated rewards, save editing, time manipulation, or duplicate claims.

Avoid uncontrolled inflation. Prefer a small number of distinct resources over many interchangeable currencies.

## Balance method
- Start with a spreadsheet/table of assumptions.
- Define target time-to-realm and expected player power at each milestone.
- Model best-case, typical, and slow progression.
- Check that required resources can be earned through intended activities.
- Test edge cases: zero resources, maximum stats, failed breakthrough, returning after a long absence, and save loaded from an older version.
- Tune one variable group at a time and record before/after values.

Never invent “balanced” values without labeling them as initial tuning assumptions. Use playtest data when available.

## Offline progression
If offline gains exist:
1. Store a trusted last-save timestamp.
2. Clamp elapsed time to a documented maximum.
3. Calculate rewards through the same progression rules as active play.
4. Prevent negative elapsed time and duplicate claims.
5. Explain the calculation to the player.
6. Treat client clock manipulation as a known limitation for a local-only browser game.

## Data model guidance
Represent realms, techniques, items, recipes, and breakthrough requirements as typed data definitions. Validate IDs and references. Keep formulas in tested functions rather than duplicating formulas across UI components.

Example conceptual fields:
- Realm: `id`, `name`, `order`, `subStages`, `unlockRules`.
- Breakthrough: `requirements`, `costs`, `risk`, `rewards`.
- Resource: `id`, `sources`, `sinks`, `rarity`.
- Technique: `realmRequirement`, `effects`, `masteryCurve`.

Adapt names and types to the existing project.

## Player communication
Use clear Vietnamese terminology consistently. Explain:
- current realm and next goal,
- missing requirements,
- breakthrough chance or risk where applicable,
- source of each resource,
- why a new realm matters.

Do not hide critical failure chances or costs behind ambiguous wording.

## Non-negotiable rules
- Do not add pay-to-win mechanics or real-money purchases unless explicitly requested.
- Do not create arbitrary grind solely to extend playtime.
- Do not silently change saved progression values or save schema.
- Do not promise secure anti-cheat in a client-only game.
- Keep formulas deterministic and unit-testable.

## Definition of done
The progression is documented, formulas are tested, resource sources and sinks are known, UI explains player choices, and at least early-, mid-, and late-game simulations have been reviewed.
