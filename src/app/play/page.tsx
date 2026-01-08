"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Home, TimerIcon, RotateCw } from "lucide-react";

import SudokuBoard from "@/components/sudoku-board";
import { WinDialog } from "@/components/win-dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { generateSudoku, isBoardFull } from "@/lib/sudoku";
import type { SudokuGrid, Score } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function PlayPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const playerId = searchParams.get("playerId");

  const [puzzle, setPuzzle] = useState<SudokuGrid>([]);
  const [solution, setSolution] = useState<SudokuGrid>([]);
  const [playerBoard, setPlayerBoard] = useState<SudokuGrid>([]);
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);
  
  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isWon, setIsWon] = useState(false);
  
  const { toast } = useToast();

  const startNewGame = useCallback(() => {
    const { puzzle: newPuzzle, solution: newSolution } = generateSudoku();
    setPuzzle(newPuzzle);
    setSolution(newSolution);
    setPlayerBoard(JSON.parse(JSON.stringify(newPuzzle))); // Deep copy
    setSelectedCell(null);
    setIsWon(false);
    setTimer(0);
    setIsTimerRunning(true);
  }, []);
  
  useEffect(() => {
    if (!playerId) {
      router.replace("/");
    } else {
      startNewGame();
    }
  }, [playerId, router, startNewGame]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerRunning && !isWon) {
      interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, isWon]);

  const checkWinCondition = useCallback((board: SudokuGrid) => {
    if (isBoardFull(board)) {
      const isCorrect = JSON.stringify(board) === JSON.stringify(solution);
      if (isCorrect) {
        setIsTimerRunning(false);
        setIsWon(true);
        
        // Save score to localStorage
        const newScore: Score = { playerId: playerId!, time: timer, date: new Date().toISOString() };
        const scores: Score[] = JSON.parse(localStorage.getItem("sudoku-leaderboard") || "[]");
        scores.push(newScore);
        localStorage.setItem("sudoku-leaderboard", JSON.stringify(scores));

        toast({
          title: "Puzzle Solved!",
          description: "Great job! Your score has been saved.",
        });
      } else {
         toast({
          title: "Almost there!",
          description: "Some numbers are incorrect. Keep trying!",
          variant: "destructive",
        });
      }
    }
  }, [solution, timer, playerId, toast]);

  const handleNumberInput = (num: number | null) => {
    if (!selectedCell || isWon) return;

    const newBoard = playerBoard.map(row => [...row]);
    newBoard[selectedCell.row][selectedCell.col] = num;
    setPlayerBoard(newBoard);
    checkWinCondition(newBoard);
  };
  
  const handleContinue = () => {
    startNewGame();
  };

  const handlePlayAgain = () => {
    router.push("/");
  };
  
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  if (!playerId) {
    return null; // Or a loading state, though useEffect handles redirect
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <Button variant="ghost" size="icon" onClick={() => router.push('/')}>
            <Home className="h-6 w-6" />
          </Button>
          <h1 className="text-2xl sm:text-4xl font-bold font-headline text-primary">Senior Sudoku</h1>
          <Button variant="ghost" size="icon" onClick={startNewGame}>
            <RotateCw className="h-6 w-6" />
          </Button>
        </div>
        
        <Card className="mb-4">
            <CardContent className="p-4 flex justify-between items-center text-lg">
                <div className="font-medium">Player: <span className="text-primary">{playerId}</span></div>
                <div className="flex items-center gap-2 font-mono">
                    <TimerIcon className="h-5 w-5"/>
                    <span>{formatTime(timer)}</span>
                </div>
            </CardContent>
        </Card>

        {playerBoard.length > 0 ? (
          <SudokuBoard
            puzzle={puzzle}
            playerBoard={playerBoard}
            solution={solution}
            selectedCell={selectedCell}
            onSelectCell={(row, col) => setSelectedCell({ row, col })}
            onNumberInput={handleNumberInput}
          />
        ) : (
          <p>Loading puzzle...</p>
        )}
      </div>
      <WinDialog
        open={isWon}
        time={timer}
        onContinue={handleContinue}
        onPlayAgain={handlePlayAgain}
      />
    </div>
  );
}


export default function PlayPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading game...</div>}>
      <PlayPageContent />
    </Suspense>
  );
}
