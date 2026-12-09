import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, playMove } from '../src/game.js';

test('a new round has nine empty squares and X to move', () => {
  assert.deepEqual(createGame(), {
    board: [null, null, null, null, null, null, null, null, null],
    currentPlayer: 'X', result: null, winningCells: []
  });
});

test('a valid move places X without changing the prior board', () => {
  const before = createGame();
  const after = playMove(before, 4);
  assert.deepEqual(after.board, [null, null, null, null, 'X', null, null, null, null]);
  assert.equal(before.board[4], null);
});

test('valid moves alternate players', () => {
  const first = playMove(createGame(), 0);
  assert.equal(first.currentPlayer, 'O');
  const second = playMove(first, 8);
  assert.deepEqual(second.board, ['X', null, null, null, null, null, null, null, 'O']);
  assert.equal(second.currentPlayer, 'X');
});

test('occupied and out-of-board moves leave board and turn unchanged', () => {
  const state = playMove(createGame(), 4);
  for (const index of [4, -1, 9, 1.5, '2']) {
    assert.deepEqual(playMove(state, index), state);
  }
});

test('each of the eight winning lines is recognized for either player', () => {
  const lines = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]];
  for (const player of ['X', 'O']) {
    for (const line of lines) {
      const state = createGame();
      state.currentPlayer = player;
      state.board[line[0]] = player;
      state.board[line[1]] = player;
      const result = playMove(state, line[2]);
      assert.equal(result.result, player, `${player} wins on ${line}`);
      assert.deepEqual(result.winningCells, line);
    }
  }
});

test('a full board without a winning line is a draw', () => {
  let state = createGame();
  for (const index of [0,1,2,4,3,5,7,6,8]) state = playMove(state, index);
  assert.equal(state.result, 'draw');
  assert.deepEqual(state.winningCells, []);
});

test('moves stop after a win or a draw', () => {
  let won = createGame();
  for (const index of [0,3,1,4,2]) won = playMove(won,index);
  assert.equal(won.result, 'X');
  assert.deepEqual(playMove(won,8),won);
  let drawn = createGame();
  for (const index of [0,1,2,4,3,5,7,6,8]) drawn = playMove(drawn,index);
  assert.deepEqual(playMove(drawn,0),drawn);
});

test('a winning ninth move is a win rather than a draw', () => {
  let state = createGame();
  for (const index of [0,1,2,3,4,5,7,6,8]) state = playMove(state,index);
  assert.equal(state.result,'X');
  assert.deepEqual(state.winningCells,[0,4,8]);
});
