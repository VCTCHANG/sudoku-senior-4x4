export type SudokuGrid = (number | null)[][];
export type InitialPuzzle = { row: number; col: number; value: number }[];

export interface Score {
  playerId: string;
  time: number; // in seconds
  date: string; // ISO timestamp
}
