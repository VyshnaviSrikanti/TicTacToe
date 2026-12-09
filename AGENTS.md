# TicTacToe working agreement

Build a small browser game while making agent work understandable and reviewable.
Read docs/requirements.md and docs/task-workflow.md before implementation. Explain changes and commands in plain language.

## Roles

- Builder: use .agents/skills/builder/SKILL.md for tests and implementation.
- Reviewer: use .agents/skills/reviewer/SKILL.md for a separate review of the resulting changes.
- The developer approves pushes and publication. Neither persona can grant that approval.

These are role instructions, not a sandbox or an automatic two-agent runner. A single agent switching roles must label the review as self-review. An independent review requires a separate agent or session with its own inspection of the changes.

## Boundaries

- Ask before pushing to GitHub or publishing. Show the concrete changes and verification results first.
- Ask before adding dependencies, changing these rules or persona skills, or editing unrelated files. Initial creation of these agreed rules is authorized.
- Do not overwrite existing user work, expose secrets, disable checks to obtain a pass, or claim commands ran when they did not.
- Keep each change tied to the task's acceptance criteria. Report discovered unrelated issues without fixing them.
- Write and run a failing behavioral test before implementing each new game behavior. Record the observed failure and subsequent pass.
- Keep game rules independent of browser code. Use meaningful names and the smallest abstraction that serves current behavior.
- Preserve approval requirements across handoffs. Reviewer approval does not authorize publication.

## Handoff

Each task gets a report based on reports/TEMPLATE.md. Builder supplies evidence; Reviewer checks it and records findings. Unverified requirements remain explicitly unverified.

## Task gates and tracking

Follow docs/task-workflow.md as the source of truth for Ready, Done, ADRs, and scope changes. Use Backlog.md for task status, approved criteria, plans, approval references, and report links. All current drafts still need task-specific criteria discussion and approval. Read the applicable `backlog instructions` guide before task mutations.

Builder must check Ready before implementation. Reviewer must assess Done and explicitly label self-review. Only the developer can approve closure; readiness for closure does not authorize pushing or publication. Record significant architecture decisions with docs/adrs/TEMPLATE.md and obtain developer approval before implementing them.
