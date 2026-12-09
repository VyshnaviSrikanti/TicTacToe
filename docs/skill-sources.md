# Engineering skill sources and adaptations

Task: TASK-1. Source repository: https://github.com/mattpocock/skills
Pinned revision: `9169c92c5e536f285f006f878095963b4afc675e`.
License: MIT, copyright (c) 2026 Matt Pocock. Full notice is preserved in vendor/mattpocock/LICENSE and each adapted skill folder.

## Inventory

| Project skill | Upstream source at pinned revision | Supporting files |
| --- | --- | --- |
| .agents/skills/tdd/SKILL.md | https://github.com/mattpocock/skills/blob/9169c92c5e536f285f006f878095963b4afc675e/skills/engineering/tdd/SKILL.md | tests.md and mocking.md alongside the active skill |
| .agents/skills/code-review/SKILL.md | https://github.com/mattpocock/skills/blob/9169c92c5e536f285f006f878095963b4afc675e/skills/engineering/code-review/SKILL.md | No upstream relative file dependencies |

vendor/mattpocock/ contains exact upstream copies of both selected skill directories, including their UI metadata, plus LICENSE and provenance.json. The manifest records source paths and Git blob hashes. Vendor copies are reference material; use the adapted skills under .agents/skills/ for project work. The upstream UI metadata is preserved for provenance but not activated locally.

## Compatibility and local adaptations

### TDD

Retained behavior-focused public-interface tests, agreement on test seams, one failing test and minimal implementation at a time, independent expected results, and guidance on mocking. Supporting examples retain their upstream TypeScript code fences as reference illustrations; the game remains plain JavaScript with no TypeScript dependency.

Replaced the conditional Skill-tool call to codebase-design with a self-contained instruction to discuss the public boundary and obtain an approved ADR for significant architecture decisions. This avoids an unavailable transitive skill; no codebase-design dependency is needed by the adapted skill.

Replaced the upstream review-only refactoring rule with our agreed red-green-refactor workflow: small in-scope improvements after green, followed by checks. Added Builder routing, Ready gates, observed command evidence, and project approval rules. No game seam is approved by curating this skill.

### Code review

Retained separate Standards and Spec assessments. Condensed the upstream smell catalog into project-relevant clarity checks, explicitly treated as judgement calls. The original full catalog remains in vendor material.

Replaced automatic parallel subagents with the agreed Reviewer persona, with independent review when available and authorized and explicit self-review otherwise. This does not claim that either mode enforces process or automatically launches agents.

Replaced external issue-tracker setup with our approved local Backlog task. Resolve review scope from the recorded task handoff; include relevant untracked files. Added an initial-scaffold path: when no Git baseline exists, explicitly disclose it and review a precise file inventory with hashes. Never invent a historical diff.

Added the local closure and publication boundaries: report verification gaps, return blocking findings, and wait for developer closure approval. Reviewer does not edit implementation.

## Updating

Updates are manual. Inspect a new upstream revision, compare it against the manifest and local adaptations, preserve attribution and required supporting files, and rerun verification. Changes to persona rules or these adaptations require developer approval; this task authorizes the initial integration only. No global installation or automatic updates are configured.
