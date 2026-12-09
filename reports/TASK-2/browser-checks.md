# Actual browser observations

Executed using cua_repl against http://127.0.0.1:6432/ on 9 December 2026.

- Mode selection: One player and Two players controls observed; starting shows nine empty squares and X’s turn.
- Click: Row 1 column 1 becomes X and turn changes to O.
- Keyboard: Enter places X; Space places O. Tab from first square advances focus to second square; Space places X at that focused square. Focus outline visible.
- Two-player win: moves 0,3,1,4,2 result in X wins, top row winning highlights and all squares marked unavailable.
- Draw: moves 0,1,2,4,3,5,7,6,8 result in A perfect tie and no further playable squares.
- Computer: human X is followed by Computer’s turn, exactly one legal O, then X’s turn. A forced extra click while Computer’s turn left only the initial X; human input rejected.
- Reset: New game returns to mode selection. Reset during pending computer turn followed by starting a two-player round left nine empty squares and X’s turn, including after the old turn would have elapsed.
- Full single-player round: repeatedly chose first available human square; observed alternating computer replies and final X wins on the full board. No move after result.
- Phone-width browser layout: viewport 390x844; document scroll width 375 <= viewport 390; squares approximately 90.34x90.34 CSS pixels. No horizontal overflow observed. Saved outputs/tic-tac-toe-mobile.png outside repository.
- Desktop layout: viewport 1280x900; document width 1265 <= viewport 1280; mode buttons 215x195 CSS pixels. Saved outputs/tic-tac-toe-preview.png outside repository. Restored viewport afterward.
- Browser warning/error log: empty at inspection.

## Verification gap

No real touch/tap input was exercised. The connected browser exposes viewport and visibility controls, not touch emulation or tap actions. Mobile-width testing and native buttons support the intended design but do not establish actual touch-device behavior. Acceptance criterion 8 remains partially verified and must not be checked complete. Physical-device touch and screen-reader testing have not run.
