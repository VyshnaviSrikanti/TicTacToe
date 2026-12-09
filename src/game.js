const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

export function createGame() {
  return { board: Array(9).fill(null), currentPlayer: 'X', result: null, winningCells: [] };
}
export function playMove(state, index) {
  if (state.result) return state;
  if (!Number.isInteger(index) || index < 0 || index > 8 || state.board[index] !== null) return state;
  const board = [...state.board];
  board[index] = state.currentPlayer;
  const winningCells = WINNING_LINES.find(line => line.every(cell => board[cell] === state.currentPlayer));
  if (winningCells) return { ...state, board, result: state.currentPlayer, winningCells };
  if (board.every(cell => cell !== null)) return { ...state, board, result: 'draw' };
  return { ...state, board, currentPlayer: state.currentPlayer === 'X' ? 'O' : 'X' };
}
