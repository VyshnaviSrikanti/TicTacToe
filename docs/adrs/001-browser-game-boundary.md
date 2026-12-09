# ADR-001: Separate game rules from browser interaction

Status: Accepted — developer approved the revised architecture and all three testing boundaries in chat on 9 December 2026.
Related Backlog task: TASK-2
Date: 9 December 2026

## Context

The developer wants a small browser game and visible test-first evidence, without learning TypeScript or installing a framework. No game code exists yet. The already agreed direction separates game rules from UI code; this record makes the concrete boundary and verification approach explicit.

## Options considered

- One HTML file containing all rules, event handlers and styles: fewer files but makes rules harder to exercise independently.
- Plain HTML/CSS and JavaScript modules with a separate game module: small runtime, direct testing, no application dependencies.
- A UI framework and external test packages: more tooling and dependencies than this first slice needs.

## Decision

Use index.html, styles.css, src/game.js and src/ui.js. No build step, framework, backend, database or third-party package. A minimal package.json sets ES modules and provides npm test using Node’s built-in test runner. Node is already installed. Serve the directory locally for browser module loading; no deployment in this task.

The game module owns the nine cells, current player, result and winning cells. Expose createGame() for a fresh board and playMove(state, index) for a move. Add src/opponent.js with chooseComputerMove(state, random) to choose uniformly from available empty squares; inject a random-number function for deterministic tests. Return no move for a completed round. The UI owns mode selection and routes human/computer actions through game rules; it does not calculate wins or turns. Human is X and moves first in one-player mode. Ignore human input on O’s turn. Cancel pending computer work when New game returns to selection so an old round cannot affect a new round. Use native buttons with clear square labels and a live turn indicator so keyboard and touch share the same activation path.

## Approved public test boundaries

1. Game module public interface: Node tests call createGame and playMove and inspect returned board/turn state. Catches initialization, mark placement, alternation, occupied-cell rejection, all eight winning lines for both players, draws and terminal-state rejection. Does not verify rendering, focus, touch targets or accessible announcements.
2. Opponent public interface: Node tests call chooseComputerMove with controlled random values. Catches choosing only available squares, mapping each available square to an equal selection interval, and no move after game completion. Does not prove a random generator’s statistical quality.
3. Rendered browser UI: verify opening state, mouse clicks, keyboard Tab plus Enter/Space activation, a touch/tap interaction where available, narrow-screen layout, mode selection, computer-turn input lock, result/highlight feedback, and New game including stale-turn cancellation. Catches integration, control activation and visible state. It does not replace game-rule tests; if a device/input cannot be exercised, record the gap rather than claim coverage.

Confirm these boundaries before writing tests. Each behavioral test must first fail due to the missing behavior, not a missing module or broken setup. Record actual commands, exit codes and outputs in reports/TASK-2/.

## Consequences

No third-party packages are needed. Game-rule tests run independently of a browser, while UI checks remain necessary. The revised slice includes win/draw handling and New game returning to selection. Scores and Hard difficulty are excluded. The opponent is local logic and needs no external AI/API key. Reloading clears the board. Built-in Node test APIs are development tooling; the game itself runs in the browser. Review cannot assume test-first sequencing from a final pass alone.

## Developer approval

Developer explicitly replied yes to approval of the revised architecture and testing boundaries in chat on 9 December 2026, following separate approval of the nine acceptance criteria. Scope: ADR-001 and game/opponent/browser test boundaries for TASK-2. No push, publication or task-closure approval.
