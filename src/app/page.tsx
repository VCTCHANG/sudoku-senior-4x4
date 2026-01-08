"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy } from "lucide-react";

export default function Home() {
  const [playerId, setPlayerId] = useState("");
  const router = useRouter();

  const handleStartGame = (e: React.FormEvent) => {
    e.preventDefault();
    if (playerId.trim()) {
      router.push(`/play?playerId=${encodeURIComponent(playerId.trim())}`);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8">
      <div className="flex flex-col items-center text-center mb-8">
        <h1 className="text-4xl sm:text-6xl font-bold font-headline text-primary">Senior Sudoku</h1>
        <p className="text-lg sm:text-xl text-muted-foreground mt-2">A friendly 4x4 puzzle game</p>
      </div>

      <Card className="w-full max-w-sm">
        <form onSubmit={handleStartGame}>
          <CardHeader>
            <CardTitle>Enter Your Player ID</CardTitle>
            <CardDescription>This name will be on the leaderboard.</CardDescription>
          </CardHeader>
          <CardContent>
            <Input
              id="playerId"
              type="text"
              placeholder="e.g., Grandma Rose"
              value={playerId}
              onChange={(e) => setPlayerId(e.target.value)}
              aria-label="Player ID"
              className="text-lg h-12"
              maxLength={20}
              required
            />
          </CardContent>
          <CardFooter className="flex flex-col sm:flex-row gap-2">
            <Button type="submit" className="w-full text-lg h-12" disabled={!playerId.trim()}>
              Start Game
            </Button>
          </CardFooter>
        </form>
      </Card>

      <div className="mt-8">
        <Link href="/leaderboard" passHref>
          <Button variant="ghost" className="text-lg">
            <Trophy className="mr-2 h-5 w-5" />
            View Leaderboard
          </Button>
        </Link>
      </div>
    </main>
  );
}
