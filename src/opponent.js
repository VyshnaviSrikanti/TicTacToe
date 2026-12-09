export function chooseComputerMove(state, random = Math.random) {
  if (state.result) return null;
  const available = state.board.flatMap((cell, index) => cell === null ? [index] : []);
  return available[Math.floor(random() * available.length)] ?? null;
}
