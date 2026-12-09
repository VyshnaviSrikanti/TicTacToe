import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, playMove } from '../src/game.js';
import { chooseComputerMove } from '../src/opponent.js';

test('Easy chooses only empty squares across the random selection range', () => {
  const state = playMove(createGame(), 4);
  const expected = [0,1,2,3,5,6,7,8];
  for (let n = 0; n < expected.length; n++) {
    assert.equal(chooseComputerMove(state, () => n / 8), expected[n]);
    assert.equal(chooseComputerMove(state, () => (n + 0.99) / 8), expected[n]);
  }
  assert.equal(chooseComputerMove(state, () => 0.999999), 8);
});

test('Easy never moves after a won or drawn round', () => {
  let won = createGame();
  for (const index of [0,3,1,4,2]) won = playMove(won,index);
  assert.equal(chooseComputerMove(won, () => 0),null);
  let drawn = createGame();
  for (const index of [0,1,2,4,3,5,7,6,8]) drawn = playMove(drawn,index);
  assert.equal(chooseComputerMove(drawn, () => 0),null);
});
