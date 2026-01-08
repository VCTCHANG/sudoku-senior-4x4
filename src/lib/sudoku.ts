import type { SudokuGrid } from './types';

const SIZE = 4;
const BOX_SIZE = 2;

export function generateSudoku(holes = 8): { puzzle: SudokuGrid; solution: SudokuGrid } {
  const solution: SudokuGrid = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
  
  // Fill the grid with a valid solution
  fillGrid(solution);

  // Create a copy for the puzzle
  const puzzle: SudokuGrid = solution.map(row => [...row]);

  // Poke holes in the puzzle
  let attempts = holes;
  while (attempts > 0) {
    const row = Math.floor(Math.random() * SIZE);
    const col = Math.floor(Math.random() * SIZE);

    if (puzzle[row][col] !== null) {
      puzzle[row][col] = null;
      attempts--;
    }
  }

  return { puzzle, solution };
}

function fillGrid(grid: SudokuGrid): boolean {
  for (let row = 0; row < SIZE; row++) {
    for (let col = 0; col < SIZE; col++) {
      if (grid[row][col] === null) {
        const numbers = shuffle([1, 2, 3, 4]);
        for (const num of numbers) {
          if (isValidPlacement(grid, row, col, num)) {
            grid[row][col] = num;
            if (fillGrid(grid)) {
              return true;
            }
            grid[row][col] = null; // Backtrack
          }
        }
        return false;
      }
    }
  }
  return true;
}

function shuffle(array: number[]): number[] {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export function isBoardFull(board: SudokuGrid): boolean {
  return board.every(row => row.every(cell => cell !== null));
}

export function isValidPlacement(grid: SudokuGrid, row: number, col: number, num: number): boolean {
  // Check row
  for (let x = 0; x < SIZE; x++) {
    if (grid[row][x] === num) {
      return false;
    }
  }

  // Check column
  for (let y = 0; y < SIZE; y++) {
    if (grid[y][col] === num) {
      return false;
    }
  }

  // Check 2x2 box
  const startRow = row - (row % BOX_SIZE);
  const startCol = col - (col % BOX_SIZE);
  for (let i = 0; i < BOX_SIZE; i++) {
    for (let j = 0; j < BOX_SIZE; j++) {
      if (grid[i + startRow][j + startCol] === num) {
        return false;
      }
    }
  }

  return true;
}
