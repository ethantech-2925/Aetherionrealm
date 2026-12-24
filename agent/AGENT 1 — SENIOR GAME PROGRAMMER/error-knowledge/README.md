# ERROR KNOWLEDGE BASE

## Purpose

This directory stores verified errors, failure logs, root causes, recovery procedures, and solutions discovered during agent operations.

It serves as a persistent technical knowledge base.

The goal is to prevent repeated mistakes, reduce debugging time, and allow agents to reuse previously verified solutions.

## Mandatory Rules

Before debugging an error:

1. Read this README.md.
2. Read ERROR_INDEX.md.
3. Identify the error category.
4. Search the corresponding category directory.
5. Check whether an existing solution matches the current error.
6. Apply the documented recovery procedure when applicable.
7. Verify the result.

Do not blindly apply an old solution to a different error.

## Error Categories

- github/: GitHub API, repository, branch, commit and file operations.
- mcp/: MCP tools, schemas, arguments and connection failures.
- frontend/: Vite, React, TypeScript, CSS and build errors.
- runtime/: Runtime exceptions and application crashes.
- workflow/: Agent execution, reasoning loops, communication and workflow errors.

## Adding New Errors

Whenever a new error is encountered and successfully resolved:

1. Preserve the original error message.
2. Record the exact operation that caused it.
3. Identify the root cause using evidence.
4. Record the actual fix.
5. Include the commands or tool arguments used.
6. Record the verification result.
7. Add the new entry to ERROR_INDEX.md.

Never record an unverified guess as a confirmed solution.

## Updating Existing Entries

If a previously documented solution is improved:

- Preserve the original error.
- Update the recovery procedure.
- Record the new verification evidence.
- Keep the history of important changes.

## Important

The knowledge base is shared technical documentation.

Do not delete useful historical error records simply because a newer solution exists.

**Core principle: Every resolved error should make future debugging easier.**
