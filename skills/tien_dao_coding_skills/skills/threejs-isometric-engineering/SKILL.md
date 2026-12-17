---
name: threejs-isometric-engineering
description: Three.js isometric world, camera, movement, environment, interactions and performance.
tags: [threejs, 3d, isometric]
---
# Three.js Isometric Engineering
- Inspect installed Three.js version, renderer setup, coordinate conventions and asset pipeline.
- Prefer an orthographic camera for the initial isometric prototype unless design specifies otherwise.
- Document world axes, camera angle, zoom, target and movement conversion.
- Separate visual meshes from collision/world logic.
- Handle resize, device pixel ratio, camera bounds and camera follow.
- Use raycasting for selection/interactions where appropriate.
- Load assets asynchronously with progress and failure states; inspect actual asset paths.
- Prefer optimized GLB/glTF; reuse geometries/materials and dispose GPU resources correctly.
- Avoid allocations in the render loop; pause rendering when the 3D view is hidden.
- Client collision is not a security boundary. Server validates rewards and progression.
- Verify movement, collisions, camera, resize, asset failure and renderer cleanup in browser.
