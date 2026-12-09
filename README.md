# TicTacToe — agent harness prototype

A small browser game developed with two explicit personas: Builder and Reviewer.

## Current state

The local game supports one player against an Easy random opponent or two players on one screen. Wins, draws, winning highlights, turn locking and New game are implemented. Scores and Hard difficulty are future work.

TASK-1 skill curation is Done. TASK-2 implementation and self-review are recorded in reports/TASK-2.md; real touch-device input verification is still pending. These skills do not automatically enforce tool permissions or create a second agent.

## Run the game

No package installation is required. From this project folder run:

```sh
python3 -m http.server 6432 --bind 127.0.0.1
```

Open http://127.0.0.1:6432 in your browser. This command uses the already-installed Python tool only to serve the files; the application is plain HTML/CSS/JavaScript. Keep the terminal running while you play; Ctrl+C stops it. The game is local to this computer.

## Run tests

```sh
npm test
```

Uses Node's built-in test runner with no downloaded packages. Tests cover public game rules and controlled random computer choices. Browser observations are recorded separately and are not an automated end-to-end suite.

## Where to start

- `AGENTS.md`: shared rules and approval boundaries.
- `.agents/skills/builder/SKILL.md`: test-first implementation and evidence handoff.
- `.agents/skills/reviewer/SKILL.md`: review without modifying implementation.
- `docs/requirements.md`: agreed game behavior.
- `docs/task-workflow.md`: approved Ready and Done checklists and Backlog status rules.
- `docs/adrs/TEMPLATE.md`: significant architecture decisions and their approvals.
- `backlog/`: local task board; proposed tasks remain drafts until their criteria are approved.
- `reports/TEMPLATE.md`: task evidence and review format.

Example Builder request: “Use the Builder skill to implement the first game behavior: an empty board with X to move. Show a failing test before implementing it and prepare a task report.”

Example Reviewer request in a separate session: “Use the Reviewer skill to inspect this task's changed files and report. Run relevant checks and record findings. Do not change implementation.”

The developer approves pushes and publication after reviewing concrete changes and results. The custom persona skills use project adaptations of Matt Pocock’s TDD and code-review skills. See docs/skill-sources.md for sources, pinned revision, license and adaptations. Original upstream copies are preserved under vendor/mattpocock/.

## View progress

From this project's folder, run `backlog browser` to open the local board. The browser process must remain running. Tasks move through To Do, In Progress, Review, Awaiting Approval, and Done. Look in Drafts for proposed tasks that still need criteria discussion. This local board is separate from GitHub and is not published automatically.
