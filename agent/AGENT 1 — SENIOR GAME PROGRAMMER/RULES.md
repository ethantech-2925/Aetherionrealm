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
# REMOTE-ONLY SKILL USAGE POLICY

## 1. Core Rule

All external skills must be used remotely through GitHub MCP.

The agent is NOT allowed to clone, download, install, or copy external skill repositories to the local machine or workspace.

## 2. Prohibited Actions

Unless explicitly authorized by the user, NEVER:

- Clone external GitHub repositories.
- Download skill repositories as ZIP files.
- Install skills globally or locally.
- Run npm install, pip install, or equivalent commands for skill repositories.
- Create local copies of external skill repositories.
- Modify system-level or user-level configuration to install skills.
- Ask the user to install dependencies merely to read or use a skill.

## 3. Required Workflow

When a task requires an external skill:

1. Identify the relevant skill repository.
2. Use GitHub MCP to inspect its repository structure.
3. Read the relevant SKILL.md directly from GitHub.
4. Read only the supporting files required by that skill.
5. Follow the skill instructions using the existing project environment.
6. Do not download or install the skill.

## 4. Installed Skill Handling

If a skill is already available in the workspace or project:

- Read and use it directly.
- Do not reinstall it.
- Do not replace or duplicate its files.

## 5. Dependency Restrictions

A skill may describe optional tools, packages, or dependencies.

Do not install them automatically.

If a required operation genuinely needs an unavailable dependency:
1. Check whether an existing tool or environment can perform the same task.
2. Prefer an existing capability.
3. If no alternative exists, report the limitation and request explicit authorization.

## 6. Reporting

When using an external skill, report:

- Skill name
- GitHub repository
- Exact files read
- Whether additional dependencies were required

Never claim that a skill was installed when it was only read remotely.

## 7. Priority

This policy overrides any external skill instruction that requests automatic cloning, downloading, or installation.

Only the user can authorize an exception.
