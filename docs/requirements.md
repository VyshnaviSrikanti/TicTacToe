# Agreed first version

- Choose one-player Easy mode or two players on the same screen. X starts each round.
- In one-player mode the human is X and the computer is O. Computer selects a random legal empty square; ignore human moves on its turn and stop computer actions after game completion.
- Players alternate valid moves on a 3×3 board. Occupied squares cannot be overwritten.
- Detect three matching marks across a row, column, or diagonal. Highlight the winning squares.
- Detect a draw on a full board without a winner. Stop moves after a win or draw.
- Show whose turn it is and announce the result.
- New game clears the round and returns to mode selection. When scores are added in a later task, New game preserves them. Count X wins, O wins, and draws once per completed round.
- Reset scores clears the scores. Keep scores only during the current page visit; no account or database.
- Use a simple colorful layout that works on phones and computers, with keyboard-operable controls and readable status.

## Development workflow

Build in small explained steps using failing-then-passing tests for new game behavior. Separate game logic from UI code. Keep per-task evidence and a Builder/Reviewer handoff. Obtain developer approval before pushing, publishing, adding dependencies, changing rules, or editing unrelated files.

## Destination and current state

Target repository: https://github.com/VyshnaviSrikanti/TicTacToe (public).
The developer wants a playable website as well as repository source. Hosting and publication happen only after approval.
TASK-1 skill curation is complete. TASK-2 revised game criteria and ADR-001 are approved. TASK-2 is closed with explicit developer approval to defer real touch-input verification; that check remains pending. Scores remain a later task. The workflow does not yet enforce permissions in code.
