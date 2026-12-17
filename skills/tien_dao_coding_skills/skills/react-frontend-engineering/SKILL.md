---
name: react-frontend-engineering
description: React and Vite UI engineering for menus, HUD, inventory and hybrid renderer lifecycle.
tags: [react, vite, frontend, ui]
---
# React Frontend Engineering
- Inspect React version, router, state management, CSS conventions and existing components first.
- Keep API calls in typed service modules; keep components focused.
- Separate server-owned character state from temporary UI state.
- Provide loading, empty, success and error states.
- Use hooks with correct dependencies and cleanup; avoid unnecessary rerenders.
- React owns menus/HUD/navigation; Three.js owns 3D rendering; Phaser owns 2D rendering.
- Define explicit mount, pause, resume and dispose behavior for each game canvas.
- Never run two active render loops unintentionally.
- Do not put authoritative combat, rewards or inventory rules in React.
- Test navigation, UI states, renderer switching, resizing and cleanup.
