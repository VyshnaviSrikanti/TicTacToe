---
id: TASK-1
title: Curate reusable engineering skills
status: Done
assignee:
  - reviewer
created_date: '2026-12-09 09:01'
updated_date: '2026-12-09 09:09'
labels:
  - criteria-approved
dependencies: []
references:
  - docs/task-workflow.md
  - docs/skill-sources.md
  - reports/TASK-1.md
  - reports/TASK-1-reviewed-files.json
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Scope: inspect and store Matt Pocock TDD and code-review skills and connect them to the project personas. Exclusions: game code and publication. Developer explicitly approved the six acceptance criteria in this chat on 9 December 2026.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Each selected skill is inspected for compatibility with the agreed project rules.
- [x] #2 Source URL and exact upstream revision and license are recorded for each selected skill.
- [x] #3 Selected skills and required supporting files are stored in the project.
- [x] #4 Local adaptations are documented.
- [x] #5 Builder and Reviewer instructions explain when to use each selected skill.
- [x] #6 Validation results and limitations are recorded for review.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 Every acceptance criterion has recorded verification evidence
- [x] #2 Behavior changes have failing-then-passing tests and relevant tests pass; documentation-only work has appropriate review
- [x] #3 Changes follow agreed scope and architecture
- [x] #4 Applicable ADRs reflect final implementation and have developer approval
- [x] #5 Reviewer checks are complete with no unresolved blocking findings; self-review is labelled
- [x] #6 Task report records changes and actual checks and results plus review findings and limitations
- [x] #7 Developer explicitly approved closure; push and publication approvals remain separate
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Inspect pinned upstream TDD and code-review instructions and supporting files. 2. Preserve upstream copies and MIT attribution; create documented project adaptations that retain test-first work and separate standards/spec review while honoring our role and approval rules. 3. Connect persona instructions and verify provenance, local references and skill metadata. 4. Record a labelled self-review and evidence, then request developer closure approval.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Ready check: developer approved all six criteria in chat on 9 December 2026; scope is skill curation and persona integration only. No dependencies or unresolved blockers. No new application architecture decision is introduced; ADR not required. Verification: inspect compatibility notes (AC1); verify revision and license against pinned upstream (AC2); compare preserved files against upstream blob hashes and resolve supporting references (AC3); inspect adaptation log (AC4); inspect persona links (AC5); record checks and self-review (AC6). No package installation, push or publication is authorized by this task.

Builder implementation complete: pinned upstream copies and MIT license preserved; active TDD/code-review adaptations and persona links added. Upstream Git blob verification passed for all seven preserved files. Review follows as explicitly labelled self-review; no separate reviewer session has run.

Self-review complete; Standards: no blocking findings. Spec: all six criteria verified. Ruby YAML parsing, upstream blob comparisons, local-reference checks, persona routing, license preservation and Backlog doctor passed. No behavioral code changes; no red/green tests applicable. Detailed evidence and limits in reports/TASK-1.md. Closure approval remains unchecked and pending; no pushes/publication.

Developer explicitly approved closure by replying yes to the TASK-1 closure request in this chat on 9 December 2026. Approval covers closing TASK-1 only; no push or publication approval granted. Decision recorded in reports/TASK-1.md.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Curated and pinned Matt Pocock TDD and code-review skills with MIT attribution and preserved upstream originals. Documented local adaptations and connected Builder/Reviewer routing. Integrity, YAML metadata, local reference, license and Backlog checks passed. Labelled self-review found no blocking issues; independent review and application-task exercise have not run. Developer approved task closure; pushing and publication remain unapproved.
<!-- SECTION:FINAL_SUMMARY:END -->
