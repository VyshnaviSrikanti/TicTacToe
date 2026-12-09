---
name: code-review
description: Review agreed task changes separately against project standards and approved acceptance criteria, recording evidence and findings for the Reviewer persona.
---

# Code review

Adapted from Matt Pocock's MIT-licensed two-axis review. See docs/skill-sources.md and vendor/mattpocock/ for the original, attribution and pinned revision.

Use through the Reviewer persona. Read AGENTS.md and docs/task-workflow.md. Review does not authorize implementation edits, task closure, pushes or publication.

## Establish review scope

Read the Backlog task's approved criteria, scope, exclusions, plan, approval record and Builder report. Inspect actual changes and surrounding code.

For an existing repository, identify the task's base revision from its recorded handoff; confirm it resolves before comparing. Include task-relevant untracked files. Do not silently substitute another base. Ask if the baseline is ambiguous.

For the initial scaffold with no commits, explicitly record that no historical Git baseline exists. Review the Builder's exact file inventory against the approved task; do not claim a commit diff was checked. Record file hashes so later edits invalidate the reviewed snapshot.

## Standards

Inspect project standards, persona rules, applicable ADRs, code clarity, separation of game rules from browser code, test evidence, and scope boundaries. Consider naming, duplication, unnecessary indirection and speculative abstractions as judgement calls rather than automatic violations. Favor the project's documented rules and the smallest clear design serving current behavior.

## Spec

Check every approved acceptance criterion against actual implementation and evidence. Identify missing or incorrect behavior and unrequested additions. Unverified criteria are gaps rather than passes. Passing tests alone do not prove test-first development.

## Report

Keep Standards and Spec findings separate so success in one cannot hide a problem in the other. Give findings a file location, concrete impact and suggested correction. Run relevant non-mutating checks and distinguish observed results from Builder claims.

The project has two personas; this skill does not automatically spawn extra reviewers. A distinct Reviewer agent/session should inspect work when available and authorized. If the same agent built it, label the result self-review. Never call it independent.

Record both axes and all verification gaps in the task report and link it on the Backlog task. Return blocking findings to Builder. When the engineering checklist is satisfied, move to Awaiting Approval; only the developer can approve closure. Do not alter acceptance criteria to obtain a pass.

