---
name: backend-api-engineering
description: Fastify, PostgreSQL, Prisma and Zod backend for accounts and persistent game data.
tags: [nodejs, fastify, postgres, prisma, zod]
---
# Backend API Engineering
- Inspect Node, Fastify, Prisma versions, schema, migrations, routes and auth model first.
- Validate all external input with Zod; TypeScript types do not validate runtime data.
- Keep route handlers thin; put business rules in services/domain modules.
- Authenticate and authorize every character-specific operation.
- Use transactions for related updates; enforce foreign keys, unique constraints and useful indexes.
- Use migrations; never mutate production schema ad hoc.
- Prevent duplicate rewards with idempotency and database constraints.
- Hash passwords; never store plaintext. Keep secrets in environment variables.
- Avoid mass assignment; explicitly allow writable fields.
- Rate-limit authentication and sensitive endpoints.
- Test invalid payloads, unauthorized access, duplicate requests, rollback and migrations.
- Never trust client-supplied currency, item ownership, stats or match results.
