"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Trophy } from "lucide-react";
import type { Score } from "@/lib/types";

export default function LeaderboardPage() {
  const [scores, setScores] = useState<Score[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedScores = localStorage.getItem("sudoku-leaderboard");
    if (storedScores) {
      const parsedScores: Score[] = JSON.parse(storedScores);
      parsedScores.sort((a, b) => a.time - b.time);
      setScores(parsedScores);
    }
    setIsLoading(false);
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8">
      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-between mb-8">
            <Link href="/" passHref>
                <Button variant="ghost" size="icon">
                    <Home className="h-6 w-6" />
                </Button>
            </Link>
            <div className="flex items-center gap-2">
                <Trophy className="h-8 w-8 text-yellow-500" />
                <h1 className="text-3xl sm:text-5xl font-bold font-headline text-primary">Leaderboard</h1>
            </div>
            <div className="w-10"></div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Top Players</CardTitle>
            <CardDescription>Ranked by the fastest puzzle completion time.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px] text-center text-lg">Rank</TableHead>
                  <TableHead className="text-lg">Player ID</TableHead>
                  <TableHead className="text-right text-lg">Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={3} className="h-24 text-center text-lg">
                      Loading scores...
                    </TableCell>
                  </TableRow>
                ) : scores.length > 0 ? (
                  scores.slice(0, 10).map((score, index) => (
                    <TableRow key={`${score.date}-${index}`} className="text-base">
                      <TableCell className="font-medium text-center text-lg">{index + 1}</TableCell>
                      <TableCell className="text-lg">{score.playerId}</TableCell>
                      <TableCell className="text-right font-mono text-lg">{formatTime(score.time)}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} className="h-24 text-center text-lg">
                      No scores yet. Be the first to play!
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
