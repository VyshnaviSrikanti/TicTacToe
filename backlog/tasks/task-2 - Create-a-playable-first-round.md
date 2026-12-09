---
id: TASK-2
title: Create a playable first round
status: Done
assignee:
  - reviewer
created_date: '2026-12-09 09:01'
updated_date: '2026-12-09 09:24'
labels:
  - criteria-approved
  - touch-check-deferred
dependencies:
  - TASK-1
references:
  - docs/task-workflow.md
  - docs/adrs/001-browser-game-boundary.md
  - reports/TASK-2/browser-checks.md
  - reports/TASK-2.md
  - reports/TASK-2-reviewed-files.json
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Scope: a complete local browser round with one-player Easy computer mode and two local players; human is X and starts against computer O. Include outcomes and New game returning to mode selection. Exclusions: scores; Hard difficulty; accounts; backend; push; publication. Revised nine acceptance criteria approved by developer replying ok in chat on 9 December 2026. Replaces previous six-criterion scope.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Choose one player or two players before starting.
- [x] #2 Each round starts with an empty board and X’s turn.
- [x] #3 Two-player mode alternates X and O after valid moves.
- [x] #4 In one-player mode the human plays X first; the computer plays O and randomly selects an empty square.
- [x] #5 Occupied squares cannot be overwritten and the human cannot play during the computer’s turn.
- [x] #6 Detect wins and draws; highlight winning squares; announce the result; stop further moves.
- [x] #7 New game clears the round and returns to mode selection.
- [ ] #8 Controls work with mouse and touch and keyboard on mobile and desktop layouts.
- [x] #9 Tests cover these rules and computer behavior with recorded failing-then-passing evidence.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Every acceptance criterion has recorded verification evidence
- [x] #2 Behavior changes have failing-then-passing tests and relevant tests pass; documentation-only work has appropriate review
- [x] #3 Changes follow agreed scope and architecture
- [x] #4 Applicable ADRs reflect final implementation and have developer approval
- [x] #5 Reviewer checks are complete with no unresolved blocking findings; self-review is labelled
- [x] #6 Task report records changes and actual checks and results plus review findings and limitations
- [x] #7 Developer explicitly approved closure; push and publication approvals remain separate
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Obtain approval of revised ADR-001 and game/opponent/browser test boundaries. 2. Establish dependency-free Node tests and implement one observed failing behavioral test at a time: initialization, valid moves, alternation, invalid move rejection, wins and draws, terminal lock. 3. Add a random legal-move selector with injectable random input for deterministic tests; verify legal choices and no moves after completion. 4. Add mode selection and UI orchestration: human X, computer O, ignore human actions during computer turns, cancel stale computer work on New game. 5. Exercise mouse, touch and keyboard plus narrow/wide layouts; record gaps honestly. 6. Run full checks, prepare evidence and review, request closure approval.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Criteria explicitly approved in chat on 9 December 2026. TASK-1 is Done. Current blocker: developer approval of proposed ADR-001 and public test boundaries; no game code or tests have been written. Verification: AC1 Node initial-state test plus opening browser state; AC2 move placement test plus click/tap; AC3 sequence test plus visible turn updates; AC4 occupied-square rejection test plus UI check; AC5 actual mouse/touch/keyboard interaction and narrow viewport; AC6 saved per-slice red/green outputs and final suite. Scope excludes outcomes, restart, scores, AI, push and publication. Node v26.5.0 is present; no third-party dependency is proposed.

Scope revision approved in chat. Previous criteria and plan superseded by nine current criteria. Verification: AC1 mode selection UI; AC2 initial-state test and browser; AC3 alternation tests; AC4 deterministic random-boundary selector tests and full computer round; AC5 rejection/turn-lock tests and browser; AC6 all eight winning lines for both players plus draw and post-game rejection tests with visible result/highlights; AC7 reset-to-selection and stale-turn cancellation checks; AC8 actual input and viewport checks; AC9 chronological red/green command evidence. Remaining blocker: revised ADR-001 and test boundary approval. No implementation started.

Ready satisfied: revised criteria and ADR-001 with all three test boundaries explicitly approved in chat. TASK-1 dependency Done; no blockers or additional packages required. Builder starting the recorded vertical-slice plan. Game module callable skeleton and Node test setup established before behavioral tests; skeleton is not an implemented feature.

Rules and Easy-opponent vertical slices implemented with recorded red/green outputs for initialization, placement, alternation, invalid move rejection, wins, draws, terminal lock, random legal choice and terminal opponent behavior. UI mode selection, start, move and reset checks observed failing before handlers and passing afterward. Computer integration added after observed missing response; browser QA in progress.

Implementation complete. Actual browser checks passed for both modes, win/draw feedback, keyboard Enter/Space and Tab, computer input rejection, reset cancellation and desktop/phone-width layout. Final Node suite: 10 passing tests. No browser warnings/errors observed. Real touch/tap input cannot be exercised by the available browser controls; AC8 remains partially verified and unchecked. Moving to Review for labelled self-review; closure remains blocked by this evidence gap and developer approval.

Labelled self-review completed. Standards: no blocking implementation findings. Spec: AC8 remains partially verified because actual touch input has not run. Other eight criteria have evidence; no task closure requested until gap is resolved. Detailed review, commands, limitations and per-criterion mapping are in reports/TASK-2.md. No independent review, push or publication occurred.

Developer explicitly approved closing TASK-2 with real touch-device input verification deferred, replying yes to that exact clarification in chat on 9 December 2026. Task-specific exception accepted; AC8 and DoD1 intentionally remain unchecked because actual touch evidence is absent. This does not relax shared workflow rules or claim the touch check passed. Deferred item recorded in existing DRAFT-6. No source changes during closure; no push or publication approved.

Developer explicitly requested push in chat on 9 December 2026, authorizing source and project records to VyshnaviSrikanti/TicTacToe. This does not authorize publication. Preparing the initial GitHub source upload; existing draft publication task remains unstarted.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Implemented one-player Easy and two-player tic-tac-toe with wins, draws, highlights and New game. Ten automated tests pass; red/green evidence and labelled self-review recorded. Browser checks cover mouse, keyboard, computer-turn protection, reset safety and narrow/wide layouts. Developer approved closure with actual touch-device testing explicitly deferred; AC8 remains partially verified. No push or publication authorized.
<!-- SECTION:FINAL_SUMMARY:END -->
