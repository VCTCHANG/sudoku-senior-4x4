"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { PartyPopper } from "lucide-react";

interface WinDialogProps {
  open: boolean;
  time: number;
  onContinue: () => void;
  onPlayAgain: () => void;
}

export function WinDialog({ open, time, onContinue, onPlayAgain }: WinDialogProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <AlertDialog open={open}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="flex justify-center items-center mb-4">
            <PartyPopper className="h-16 w-16 text-yellow-500" />
          </div>
          <AlertDialogTitle className="text-center text-3xl">Congratulations!</AlertDialogTitle>
          <AlertDialogDescription className="text-center text-lg">
            You solved the puzzle in <strong>{formatTime(time)}</strong>.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="mt-4 sm:justify-center">
          <AlertDialogCancel onClick={onPlayAgain} className="h-12 text-lg">Play Again</AlertDialogCancel>
          <AlertDialogAction onClick={onContinue} className="h-12 text-lg">Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
