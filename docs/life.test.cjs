const assert = require('node:assert/strict');
const evolve = require('./life.js');

function board(indices) {
  const grid = new Uint8Array(25);
  for (const index of indices) grid[index] = 1;
  return grid;
}

const block = board([0, 1, 5, 6]);
assert.deepEqual(evolve(block, 5), block);
assert.deepEqual(evolve(board([12]), 5), board([]));
const line = board([11, 12, 13]);
assert.deepEqual(evolve(line, 5), board([7, 12, 17]));
assert.deepEqual(evolve(evolve(line, 5), 5), line);
assert.deepEqual(line, board([11, 12, 13]));
assert.deepEqual(evolve(board([4, 9, 14]), 5), board([8, 9]));
let glider = board([1, 7, 10, 11, 12]);
for (let i = 0; i < 4; i++) glider = evolve(glider, 5);
assert.deepEqual(glider, board([7, 13, 16, 17, 18]));
console.log('Life rules, finite edges, input isolation and glider motion passed.');
