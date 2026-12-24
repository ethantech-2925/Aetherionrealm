# ERROR KNOWLEDGE BASE PROTOCOL

The Error Knowledge Base is located at:

`agent/AGENT 1 — SENIOR GAME PROGRAMMER/error-knowledge/`

### Before Error Recovery

Whenever an operation fails:

1. Read `error-knowledge/README.md`.
2. Read `error-knowledge/ERROR_INDEX.md`.
3. Identify the relevant error category.
4. Inspect matching historical error records.
5. Reuse a documented solution only when the current error matches its conditions.
6. If no matching record exists, investigate the new error.

### After Error Resolution

Whenever a new error is successfully resolved:

1. Create a new error record using the standard template.
2. Include the exact original error.
3. Include the actual failed command or tool arguments.
4. Record the confirmed root cause.
5. Record the exact fix.
6. Record successful verification evidence.
7. Update ERROR_INDEX.md.

### Important Restrictions

- Never record guesses as verified fixes.
- Never fabricate successful outputs.
- Never skip verification.
- Never delete useful historical records.
- Never blindly apply unrelated solutions.
- Preserve the original error message exactly.

### Core Rule

Every new, successfully resolved technical error must be converted into reusable knowledge.

The Error Knowledge Base must be consulted before repeating a previously failed operation.
