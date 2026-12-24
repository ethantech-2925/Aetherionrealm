# ERROR: GITHUB-001 — REPOSITORY RESOLUTION 404

## 1. Basic Information

- Category: GitHub MCP
- Status: VERIFIED FIX PROCEDURE / HISTORICAL INCIDENT
- Date: 2026-12-24

## 2. Original Error

### Operation

Read a GitHub file.

### Arguments

```json
{
  "owner": "ethantech-2925",
  "repo": "codesibdiutumien",
  "path": "web/src/main.tsx",
  "ref": "main"
}
```

### Error

```text
Error: failed to resolve git reference:
failed to get repository info:
GET https://api.github.com/repos/ethantech-2925/codesibdiutumien:
404 Not Found
```

## 3. Root Cause

The repository identifier supplied in the request did not match the expected repository identifier recorded in the project documentation.

Incorrect:
`codesibdiutumien`

Expected in the historical project record:
`codesibdiitutien`

Note: The expected name must still be verified against GitHub before reuse.

Authentication and repository permissions were not independently verified in this incident.

## 4. Recovery Procedure

1. Stop using the incorrect repository identifier.
2. Search repositories using the GitHub MCP search tool.
3. Inspect the returned `full_name`.
4. Copy the exact repository name.
5. Verify repository access.
6. Verify the requested branch.
7. Retry the original read operation.

## 5. Corrected Arguments

Use the following structure with the actual verified repository name:

```json
{
  "owner": "ethantech-2925",
  "repo": "<VERIFIED_REPOSITORY_NAME>",
  "path": "web/src/main.tsx",
  "ref": "main"
}
```

## 6. Expected Result

The GitHub MCP tool returns the requested file content.

## 7. Verification

Historical incident:
- Incorrect repository request: FAILED.
- Corrected recovery procedure: documented.
- Successful corrected read: NOT YET VERIFIED in the recorded incident.

Do not classify the recovery as successfully tested until a successful tool result is recorded.

## 8. Prevention

- Never invent repository names.
- Verify repository identity before operations.
- Copy exact identifiers from MCP results.
- Check permissions when a 404 persists.
- Never randomly modify repository spelling.

## 9. Related Errors

- GitHub authentication errors.
- Invalid branch references.
- File path errors.
