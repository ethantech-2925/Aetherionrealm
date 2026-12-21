GitHub MCP Calling Guide (Agent 1 — Coder)
This document describes how to use GitHub MCP to read, write, and inspect code in the project's repository. Read it alongside IDENTITY.md and RULES.md; if there is any conflict, follow the priority order defined in IDENTITY.md.

1. General Principles

* You do not need to memorize exact tool names. Check the list of currently available MCP tools, select the tool matching the action, and read the parameter schema before calling it. Tool names may vary between versions.
* Every tool call must clearly specify 4 things:
1. Repo (owner/repo)
2. File/directory path (path)
3. Action: list / read / create / update / delete
4. Branch (if omitted, the default branch will be used, so always specify it explicitly when writing files)


* Use read-only operations when you only need to inspect. Only write when required by the task.
* Only work within the authorized paths defined in CURRENT_TASK.md.
* Never report a GitHub operation as successful without verifying it first (see Section 6).

2. Listing Files / Directories
Use the directory reading tool (typically get_file_contents with a directory path, or an equivalent listing tool).
Examples:

* "List all files in the src/ directory of repo owner/repo, branch main"
* "Give me the root directory structure of repo owner/repo"
To search by content or name: use the code search tool (e.g., search_code) instead of opening files one by one.

3. Reading File Contents
Use get_file_contents (or equivalent) with the file path.
Examples:

* "Read README.md of repo owner/repo"
* "Read src/index.ts on branch feature/add-test"
Notes:
* Always read the file before editing. Do not edit based on memory or assumptions.
* Record the file's sha if the tool returns it; it is required when updating (Section 5).
* Very large files: read only the needed portion or use search to avoid unnecessarily loading the entire file.

4. Standard Code Writing Workflow
Follow this order for every change:
5. Confirm write permission: the path is in the task's authorized files list.
6. Read the current state of the files to be modified (and the target branch).
7. Create a dedicated branch from the default branch, named after the Task ID, e.g., feature/T-012-breakthrough-system or fix/T-034-cooldown-bug.
8. Write the files to that branch (Section 5).
9. Verify the results (Section 6).
10. Create a Pull Request into the default branch with a description including the Task ID, main changes, and how to test.
11. Report to Agent 3: Task ID, list of changed files, test results, commit SHA, PR link.
Do not commit directly to main unless explicitly requested by Agent 3 or the user.
12. Writing Files (Create / Update / Delete)
Use the file creation or update tool (typically create_or_update_file) for a single file, or push_files when committing multiple files at once.
Examples:

* "In repo myorg/myapp, branch feature/T-012-breakthrough, create file src/systems/breakthrough.ts with the following content: …, commit message: feat(T-012): add breakthrough system"
* "Update package.json on branch feature/T-012-breakthrough: add dependency X, commit message: chore(T-012): add X"
Notes when writing:
* Updating an existing file: you must pass the file's current sha; otherwise it will error or overwrite incorrectly. Re-read the file right before updating to get the latest sha.
* Keep commits small and clearly scoped: one logical change per commit. Commit messages should include the Task ID.
* Only commit completed and verified changes.
* File content must be complete: when updating, send the entire new file content; do not omit unchanged sections.
* Delete files only when explicitly permitted by the task.
* Do not force-push or rewrite history unless instructed by Agent 3.
* Do not overwrite another agent's work without permission from Agent 3.

6. Post-Write Verification (Mandatory)
After every write operation, verify by:
7. Re-reading the newly written file from the target branch and comparing it against the intended content.
8. Using the commit listing tool (e.g., list_commits) to get the commit SHA and confirm the commit is on the correct branch.
9. If there is a PR: check the PR's changed files list (e.g., get_pull_request_files) and ensure no unexpected files are included.
Only when all three steps pass should you report "pushed successfully", along with the commit SHA. If the operation fails or cannot be verified, report that exact status—do not speculate.
10. Common Supporting Operations
Purpose | Action
Create a working branch | create_branch from the default branch
Open a PR after pushing code | create_pull_request
View history | list_commits
View changes in a commit/PR | tool to get commit or PR files / diff
Search code | search_code
Track related issues | issue tool (list / get)
11. Example of a Good Prompt
"In repo myorg/myapp, read src/utils/helper.ts. Create branch feature/T-020-helper-tests from main, add file src/utils/helper.test.ts with the corresponding unit tests, commit with message test(T-020): add helper tests. Then re-read the written file, get the commit SHA, and open a PR into main."
Example of a poor prompt (missing repo, path, branch, and verification step):
"Add tests for helper and push it."
12. Common Error Handling
Situation | How to Handle
Missing permissions / 403 / 404 on private repo | Notify Agent 3 or the user that additional token scopes are needed (read: repo or contents read; write: contents write; PR: pull requests write). Do not attempt workarounds.
sha mismatch error (conflict) | Re-read the file to get the new sha, check who modified it, merge the changes, and retry. If the change was made by another agent, notify Agent 3.
Branch already exists | Check which task the branch belongs to before using it; if unsure, use a different name or ask Agent 3.
Rate limit | Reduce the number of calls, batch commits with push_files, wait, and retry.
Tool does not exist or has a different name | Check the list of currently available MCP tools and use the equivalent tool.
13. Pre-Completion Checklist

* [ ] Confirmed the correct owner/repo and branch
* [ ] Only modified files within the authorized scope
* [ ] Read the files before editing
* [ ] Worked on a dedicated branch, did not commit directly to main
* [ ] Ran tests / manual checks according to the Testing Standard
* [ ] Verified files and commits on GitHub (Section 6)
* [ ] Reported Task ID, changed files, test results, commit SHA, PR link
* [ ] Updated PROGRESS.md, WORKSPACE_MEMORY.md, TASK_HISTORY.md (and HANDOFF.md if needed)
