"use client";

import { cn } from "@/lib/utils";
import type { SudokuGrid } from "@/lib/types";
import { Eraser } from "lucide-react";
import { Button } from "./ui/button";

interface SudokuBoardProps {
  puzzle: SudokuGrid;
  playerBoard: SudokuGrid;
  solution: SudokuGrid;
  selectedCell: { row: number; col: number } | null;
  onSelectCell: (row: number, col: number) => void;
  onNumberInput: (num: number | null) => void;
}

export default function SudokuBoard({
  puzzle,
  playerBoard,
  solution,
  selectedCell,
  onSelectCell,
  onNumberInput,
}: SudokuBoardProps) {

  const isInitialNumber = (row: number, col: number) => puzzle[row][col] !== null;

  const renderCell = (row: number, col: number) => {
    const isSelected = selectedCell?.row === row && selectedCell?.col === col;
    const isInitial = isInitialNumber(row, col);
    const value = playerBoard[row][col];
    const isCorrect = solution[row][col] === value;

    const cellClasses = cn(
      "flex items-center justify-center aspect-square text-3xl md:text-4xl rounded-md transition-colors duration-200",
      "border-2",
      (row % 2 === 1 && row !== 3) ? "border-b-4 border-b-muted-foreground" : "",
      (col % 2 === 1 && col !== 3) ? "border-r-4 border-r-muted-foreground" : "",
      isInitial
        ? "font-bold text-foreground bg-secondary"
        : "cursor-pointer hover:bg-accent",
      isSelected && !isInitial ? "ring-4 ring-primary ring-offset-2" : "",
      !isInitial && value !== null && !isCorrect ? "text-destructive animate-pulse" : "",
    );

    return (
      <button
        key={`${row}-${col}`}
        className={cellClasses}
        onClick={() => !isInitial && onSelectCell(row, col)}
        disabled={isInitial}
        aria-label={`Cell ${row + 1}, ${col + 1}, value ${value || 'empty'}`}
      >
        {value}
      </button>
    );
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-md">
      <div className="grid grid-cols-4 gap-1 p-2 bg-card rounded-lg shadow-md w-full">
        {playerBoard.map((row, rowIndex) =>
          row.map((_, colIndex) => renderCell(rowIndex, colIndex))
        )}
      </div>

      <div className="grid grid-cols-5 gap-2 w-full mt-4">
        {[1, 2, 3, 4].map((num) => (
          <Button
            key={num}
            onClick={() => onNumberInput(num)}
            className="h-16 text-3xl"
            variant="outline"
            disabled={!selectedCell}
            aria-label={`Input ${num}`}
          >
            {num}
          </Button>
        ))}
        <Button
          onClick={() => onNumberInput(null)}
          className="h-16 text-3xl"
          variant="destructive"
          disabled={!selectedCell}
          aria-label="Erase number"
        >
          <Eraser className="h-8 w-8" />
        </Button>
      </div>
    </div>
  );
}
