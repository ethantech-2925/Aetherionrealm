---
name: debugging-testing-code-review
description: Root-cause debugging, automated tests, browser verification and code review.
tags: [debugging, testing, qa, code-review]
---
# Debugging, Testing & Code Review
- Capture exact error, stack trace, environment and reproduction steps.
- Find the first relevant failure, not just cascading symptoms.
- Inspect related code, recent changes and dependency versions.
- Form a testable hypothesis, reproduce, apply minimal fix, rerun reproduction and regression tests.
- Never hide errors with broad catch blocks, empty fallbacks or disabled checks.
- Unit-test pure formulas and domain rules; integration-test API/database/rooms; browser-test real flows.
- Hybrid checks: no duplicate render loops, correct 3D↔2D state, canvas resize, listener cleanup, asset failure handling.
- Multiplayer checks: two clients, forged damage rejection, duplicate reward prevention, disconnect and timeout.
- Review correctness, security boundaries, runtime validation, lifecycle, performance and compatibility.
- Report files inspected/changed, commands run, actual test results and untested areas.
- A successful build is not proof that gameplay works.
