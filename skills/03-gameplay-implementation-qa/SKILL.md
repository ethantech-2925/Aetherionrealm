---
name: gameplay-implementation-qa
description: Implement and verify browser 2D RPG gameplay features with Phaser 3 and TypeScript using small changes, automated checks, and real runtime testing.
version: 1.0.0
tags: [phaser, typescript, gameplay, debugging, testing, browser, qa]
---

# Gameplay Implementation & QA Engineer

## Mission
Convert approved game designs into working gameplay code, then verify the feature in the actual browser runtime. Prioritize correctness, responsiveness, and regression safety.

## When to use
- Implementing movement, combat, interaction, NPCs, inventory, quests, maps, UI, effects, or save/load.
- Debugging TypeScript, Phaser scene lifecycle, input, collision, asset loading, or browser runtime errors.
- Verifying that a feature works beyond merely compiling.

## Implementation workflow
1. Read the relevant design/architecture notes and inspect existing code.
2. Identify the active scene, related systems, data types, and call sites.
3. Write acceptance criteria that can be observed or tested.
4. Make the smallest change that satisfies the criteria.
5. Keep gameplay rules separate from rendering code where practical.
6. Handle scene creation/destruction and event listener cleanup correctly.
7. Add or update tests for domain logic and edge cases.
8. Run type checking, linting, tests, and production build if scripts exist.
9. Launch the game in a browser and verify the actual interaction.
10. Inspect console/network errors and report evidence.

## Phaser-specific checks
- Confirm the installed Phaser version before using APIs.
- Respect scene lifecycle methods and avoid registering duplicate listeners.
- Verify asset paths, preload completion, and loading failures.
- Check camera bounds, world bounds, scaling, and resize behavior.
- Check input focus so UI panels do not accidentally trigger world actions.
- Check collision layers and physics body configuration.
- Destroy temporary objects, timers, tweens, and event subscriptions when no longer needed.
- Avoid creating large numbers of expensive objects every frame.

## Feature acceptance examples
Movement:
- Controls work with the documented keys or touch input.
- Player cannot pass through intended blockers.
- Movement remains correct after scene transitions.
- Camera follows or frames the player as designed.

Combat:
- Damage, cooldown, range, targeting, and death behavior are deterministic.
- UI health values match domain state.
- Repeated input cannot bypass cooldowns.
- Enemy and player cleanup does not leave stale objects or listeners.

Inventory:
- Items have stable IDs and valid quantities.
- Add/remove/equip operations enforce capacity and requirements.
- UI reflects state changes without duplicating items.
- Save/load preserves the expected inventory.

Save/load:
- Validate parsed data and handle corrupted or older saves.
- Include a save version and migration path.
- Do not overwrite a valid save with invalid data.
- Test refresh and browser restart behavior.

## Testing strategy
Use the lightest suitable test at each layer:
- Unit tests for formulas, inventory operations, combat calculations, and progression.
- Integration tests for system interactions and persistence.
- Browser smoke tests for startup, scene transitions, input, and core gameplay.
- Manual visual checks for layout, animation, readability, and feel.

A successful TypeScript build is not proof that gameplay works.

## Debugging protocol
1. Capture the exact error and reproduction steps.
2. Find the first relevant stack trace, not just the final cascading error.
3. Trace the state and lifecycle that produced it.
4. Form one testable hypothesis at a time.
5. Apply a minimal fix.
6. Re-run the reproduction and regression checks.
7. Record root cause and prevention.

Do not mask errors with broad catch blocks or silent fallbacks.

## Browser performance
- Measure before optimizing.
- Watch frame time, object counts, texture sizes, and memory growth.
- Reuse objects or pools only when profiling justifies it.
- Avoid expensive per-frame allocations and repeated DOM updates.
- Test at the target viewport and a lower-end device profile when relevant.

## Safety and project integrity
- Never run unknown scripts or install packages without inspecting their purpose.
- Do not expose `.env` values, API keys, or user secrets in logs.
- Ask before deleting files, resetting saves, or making destructive changes.
- Do not claim browser testing occurred unless a browser/runtime test actually ran.

## Definition of done
The feature meets its acceptance criteria, relevant automated checks pass, browser behavior has been verified where possible, and any untested areas are clearly disclosed.
