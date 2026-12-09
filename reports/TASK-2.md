# TASK-2: Create a playable first round

Status: Done — developer explicitly approved closure with real touch-device input verification deferred in chat on 9 December 2026.
Builder: current Codex session.
Reviewer: same session, explicitly SELF-REVIEW, not independent review.

## Ready record

The developer approved revised nine acceptance criteria, then explicitly approved revised ADR-001 and game/opponent/browser test boundaries in chat on 9 December 2026. TASK-1 is Done. Scope includes one-player Easy mode, two local players, wins/draws, highlights and New game returning to selection. Scores, Hard difficulty, backend, push and publication excluded. No third-party packages were added. Local preview permission was granted. Plan and verification approach are recorded on Backlog TASK-2.

## Implementation

- index.html and styles.css: mode selection, responsive board, status, result feedback and native controls.
- src/game.js: pure public initial-state and move functions; legal move checks, turn transitions, eight winning lines, draw detection and terminal lock.
- src/opponent.js: random choice from available cells with injectable random input; no move for terminal states.
- src/ui.js: human/computer turn orchestration, delayed O response, input guard, rendering and pending-turn cancellation on reset.
- tests/game.test.js and tests/opponent.test.js: ten automated behavioral tests. One parameterized win test checks eight lines for both players.
- package.json: ES modules and built-in Node test command, no dependencies.
- README.md, docs/requirements.md and accepted ADR-001: run instructions and current state.

No existing Git commit baseline exists. Review uses the exact eleven-file inventory and SHA-256 snapshot in reports/TASK-2-reviewed-files.json, not a historical commit diff. Backlog and report files record the review separately.

## Verification by acceptance criterion

1. PASS: actual browser displayed both choices before starting a round.
2. PASS: Node initial-state test and browser observed nine empty cells and X’s turn.
3. PASS: automated move/alternation checks plus actual two-player browser round.
4. PASS: random selector tested with the beginning/end of each available-square interval; actual full one-player round showed human X first and computer O replies. Controlled tests inspect mapping, not statistical generator quality.
5. PASS: automated occupied/out-of-range rejection; browser forced extra human click during Computer’s turn was ignored. The UI presents unavailable cells with aria-disabled and enforces the guard in its event handler.
6. PASS: all winning lines for both players; draw; ninth-move win precedence; no post-result moves. Browser X win showed three highlighted top-row squares; draw announced A perfect tie and stopped input.
7. PASS: New game returned to mode selection; next round was empty. Reset while the computer move was pending prevented that move affecting a new two-player round.
8. PARTIAL: mouse, Enter, Space, Tab, visible focus, desktop 1280x900 and phone-width 390x844 verified. No horizontal overflow observed. Real touch/tap input was not exercised; available browser controls do not expose touch emulation. This criterion remains unchecked.
9. PASS: chronological per-slice red/green outputs are in reports/TASK-2/. Node skeleton exports existed before first behavioral assertion, avoiding a missing-import setup failure. Browser feature checks observed absence before implementing mode selection, start, square activation, reset and computer response. Additional ninth-move regression is explicitly recorded as extra verification, not falsely claimed as an initial red cycle.

## Commands and evidence

- npm test: final exit 0; 10 tests passed, zero failed. Raw output: reports/TASK-2/final-tests.txt.
- node --check for all three src modules: exit 0 each.
- backlog doctor: exit 0; no duplicate IDs, self-dependencies or cycles.
- Browser actions and results: reports/TASK-2/browser-checks.md. No warning/error entries at inspection.
- Preview: http://127.0.0.1:6432/ while the local server is running.
- User-facing screenshots: outputs/tic-tac-toe-preview.png and outputs/tic-tac-toe-mobile.png in the parent workspace, outside repository source.

## Standards — self-review

Read game, opponent and UI modules against project rules, accepted ADR and persona instructions. No blocking implementation findings. Game rules stay free of DOM code; computer choice stays separate from event scheduling. Pending computer work is canceled on reset and guarded again before execution. No external dependencies or publication actions.

## Spec — self-review

Eight criteria have evidence; criterion 8 is incomplete because actual touch input has not been verified. At review this was a closure-blocking verification gap, not an observed touch defect. The developer subsequently explicitly accepted deferral for closure; the touch portion remains unverified and is not claimed as passed. No independent review has run. The local browser preview is not a deployed game and is only accessible from this computer.

## Developer decisions

Criteria and ADR approval: granted as above.
Closure approval: granted by the developer’s yes to the explicit question approving TASK-2 closure with the real touch-device check deferred. This is a task-specific exception to the usual evidence gate; it does not change the shared rules. AC8 and the all-criteria-evidence checkbox remain unchecked to preserve the verification record.
Push approval: subsequently granted by the developer’s explicit push request in chat on 9 December 2026. Scope: source and project records to VyshnaviSrikanti/TicTacToe; publication remains unapproved.
Publication approval: not granted.

## Closure addendum

On 9 December 2026 the developer confirmed closing TASK-2 with actual touch-device testing deferred. All other implementation and verification results above stand. No application source changed during closure. The existing DRAFT-6 review task records the deferred check for later discussion; it is not approved or started. The board may show 8/9 acceptance criteria because actual touch evidence is intentionally still missing. No push or publication approval was included.
