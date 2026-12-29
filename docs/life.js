// Finite board. Neighbors outside the rectangle are dead.
function evolve(cells, width) {
  const height = cells.length / width;
  const next = new Uint8Array(cells.length);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      let neighbors = 0;
      for (let row = Math.max(0, y - 1); row <= Math.min(height - 1, y + 1); row++) {
        for (let col = Math.max(0, x - 1); col <= Math.min(width - 1, x + 1); col++) {
          const j = row * width + col;
          if (j !== i && cells[j]) neighbors++;
        }
      }
      next[i] = Number(neighbors === 3 || (cells[i] && neighbors === 2));
    }
  }
  return next;
}

if (typeof module !== 'undefined') module.exports = evolve;
