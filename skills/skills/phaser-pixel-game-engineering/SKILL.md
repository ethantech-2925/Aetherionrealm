---
name: phaser-pixel-game-engineering
description: Phaser 3 side-view pixel arena, fighter controls, animation, hitboxes and client presentation.
tags: [phaser, pixel-art, 2d, combat]
---
# Phaser Pixel Game Engineering
- Inspect installed Phaser version, physics config, scenes, assets and shared combat protocol first.
- Keep scenes, fighter presentation, input, effects and network transport separate.
- Maintain consistent pixel scale, sprite dimensions, texture filtering and animation manifest.
- Separate visual animation state from authoritative fighter state.
- Client sends input intent only, never claimed damage, HP, winner or rewards.
- Use sequence numbers for network inputs; server validates range, cooldown, movement and skill ownership.
- Interpolate remote positions for visual smoothness without changing server truth.
- Clean up listeners, timers, tweens and subscriptions on scene shutdown.
- Pause arena loop when inactive; handle disconnect/reconnect explicitly.
- Test controls, hitbox display, animation transitions, resize and scene cleanup.
