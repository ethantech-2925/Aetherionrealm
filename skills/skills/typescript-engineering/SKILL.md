---
name: typescript-engineering
description: Type-safe TypeScript implementation, refactoring and shared domain logic.
tags: [typescript, coding, architecture]
---
# TypeScript Engineering
- Inspect package.json, tsconfig, installed versions, neighboring files and call sites before editing.
- Respect strict TypeScript. Avoid `any`; use `unknown` and narrow untrusted data.
- Prefer discriminated unions, explicit interfaces and small pure functions.
- Separate domain logic from rendering and framework code.
- Validate network/API payloads at runtime; TypeScript types alone are not validation.
- Preserve public interfaces unless explicitly asked to change them.
- Make the smallest coherent change; do not rewrite unrelated files.
- Update tests and docs when contracts change.
- Run available typecheck, lint, tests and build. Report actual commands/results; never claim unrun checks passed.
- Never expose secrets in logs. Inspect commands and dependencies before execution.
