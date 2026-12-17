---
name: multiplayer-authoritative-server
description: Colyseus rooms and server-authoritative real-time 1v1 PvP simulation.
tags: [colyseus, websocket, multiplayer, pvp, security]
---
# Multiplayer Authoritative Server
- Inspect installed Colyseus APIs, room schema, shared message types and combat rules first.
- Server owns movement constraints, hit detection, damage, HP, cooldowns, match result and rewards.
- Client sends input intent only; never accept client damage, HP-after-hit, winner or reward claims.
- Validate every message at runtime; use sequence numbers, rate limits, size limits and input clamping.
- Reject malformed, stale, duplicated or invalid inputs according to documented policy.
- Use a fixed simulation step where practical; broadcast snapshots at a measured interval.
- Client interpolation may smooth display but cannot change server truth.
- Match lifecycle: validate players, create room, snapshot character stats, simulate, finalize once, persist rewards transactionally.
- Handle disconnect, timeout and reconnect explicitly.
- Test two clients, speed hacks, cooldown bypass, duplicate messages, simultaneous hits and duplicate result finalization.
- Document prototype limitations; do not claim production-grade anti-cheat.
