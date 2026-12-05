export const GRID_SIZE = 4;
export const SOLVED_BOARD = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0];

export function isSolved(board) {
  for (let i = 0; i < SOLVED_BOARD.length; i++) {
    if (board[i] !== SOLVED_BOARD[i]) return false;
  }
  return true;
}

export function countInversions(board) {
  let inversions = 0;
  for (let i = 0; i < board.length; i++) {
    if (board[i] === 0) continue;
    for (let j = i + 1; j < board.length; j++) {
      if (board[j] !== 0 && board[i] > board[j]) {
        inversions++;
      }
    }
  }
  return inversions;
}

/**
 * For a 4x4 grid (even width), a board is solvable if and only if
 * (inversions + emptyRowFromBottom) is odd (where bottom row = 1).
 */
export function isSolvable(board) {
  const emptyIndex = board.indexOf(0);
  const emptyRowFromTop = Math.floor(emptyIndex / GRID_SIZE);
  const emptyRowFromBottom = GRID_SIZE - emptyRowFromTop;
  const inversions = countInversions(board);
  return (inversions + emptyRowFromBottom) % 2 === 1;
}

export function createShuffledBoard() {
  const board = [...SOLVED_BOARD];
  do {
    for (let i = board.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [board[i], board[j]] = [board[j], board[i]];
    }
  } while (!isSolvable(board) || isSolved(board));
  return board;
}

export function canMoveTile(board, tileIndex) {
  const emptyIndex = board.indexOf(0);
  if (tileIndex === emptyIndex || tileIndex < 0 || tileIndex >= board.length) {
    return false;
  }
  const tileRow = Math.floor(tileIndex / GRID_SIZE);
  const tileCol = tileIndex % GRID_SIZE;
  const emptyRow = Math.floor(emptyIndex / GRID_SIZE);
  const emptyCol = emptyIndex % GRID_SIZE;
  const manhattan = Math.abs(tileRow - emptyRow) + Math.abs(tileCol - emptyCol);
  return manhattan === 1;
}

export function moveTile(board, tileIndex) {
  if (!canMoveTile(board, tileIndex)) return board;
  const emptyIndex = board.indexOf(0);
  const next = [...board];
  next[emptyIndex] = next[tileIndex];
  next[tileIndex] = 0;
  return next;
}
