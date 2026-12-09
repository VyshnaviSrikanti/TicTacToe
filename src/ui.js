import { createGame, playMove } from './game.js';
import { chooseComputerMove } from './opponent.js';

const selection = document.querySelector('#selection');
const round = document.querySelector('#round');
const board = document.querySelector('#board');
const status = document.querySelector('#status');
let game = null;
let mode = null;
let computerTimer = null;
const squares = Array.from({ length: 9 }, (_, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'square';
  button.dataset.index = index;
  button.addEventListener('click', () => handleMove(index));
  board.append(button);
  return button;
});
function render() {
  const computerTurn = mode === 'single' && game.currentPlayer === 'O' && !game.result;
  status.textContent = game.result === 'draw' ? 'A perfect tie.'
    : game.result ? `${game.result} wins!`
    : computerTurn ? 'Computer’s turn' : `${game.currentPlayer}’s turn`;
  document.querySelector('#hint').textContent = game.result === 'draw' ? 'Well matched. Ready for another?'
    : game.result ? 'Three in a row. Nicely played!'
    : computerTurn ? 'Finding a spot. No grand strategy here.' : 'Pick an empty square.';
  const mark = document.querySelector('#turn-mark');
  mark.textContent = game.result === 'draw' ? '=' : game.result ?? game.currentPlayer;
  mark.classList.toggle('o', (game.result ?? game.currentPlayer) === 'O');
  for (const [index, square] of squares.entries()) {
    square.textContent = game.board[index] ?? '';
    square.setAttribute('aria-label', `Row ${Math.floor(index / 3) + 1}, column ${index % 3 + 1}, ${game.board[index] ?? 'empty'}`);
    square.classList.toggle('o', game.board[index] === 'O');
    square.classList.toggle('winning', game.winningCells.includes(index));
    square.setAttribute('aria-disabled', String(Boolean(game.result) || computerTurn || game.board[index] !== null));
  }
}
function handleMove(index) {
  if (!game || game.result || (mode === 'single' && game.currentPlayer === 'O')) return;
  const next = playMove(game, index);
  if (next === game) return;
  game = next;
  render();
  if (mode === 'single' && !game.result) {
    computerTimer = setTimeout(() => {
      computerTimer = null;
      if (!game || mode !== 'single' || game.result || game.currentPlayer !== 'O') return;
      const index = chooseComputerMove(game);
      if (index !== null) game = playMove(game, index);
      render();
    }, 650);
  }
}
function start(selectedMode) {
  clearTimeout(computerTimer);
  computerTimer = null;
  mode = selectedMode;
  game = createGame();
  selection.hidden = true;
  round.hidden = false;
  document.querySelector('#mode-label').textContent = mode === 'single' ? 'One player · Easy' : 'Two players';
  document.querySelector('#x-name').textContent = mode === 'single' ? 'You' : 'Player X';
  document.querySelector('#o-name').textContent = mode === 'single' ? 'Computer' : 'Player O';
  render();
  squares[0].focus();
}
document.querySelector('#single').addEventListener('click', () => start('single'));
document.querySelector('#two').addEventListener('click', () => start('two'));
document.querySelector('#new-game').addEventListener('click', () => {
  clearTimeout(computerTimer);
  computerTimer = null;
  game = null;
  mode = null;
  round.hidden = true;
  selection.hidden = false;
  document.querySelector('#single').focus();
});
