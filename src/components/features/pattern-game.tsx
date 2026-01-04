"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { RotateCw, Lightbulb, LightbulbOff } from "lucide-react";

const GRID_SIZE = 3;
const INITIAL_SEQUENCE_LENGTH = 2;
const MAX_LEVEL = 7;

type GameState = "idle" | "watching" | "playing" | "finished";

const generateSequence = (length: number): number[] => {
  const sequence: number[] = [];
  for (let i = 0; i < length; i++) {
    sequence.push(Math.floor(Math.random() * (GRID_SIZE * GRID_SIZE)));
  }
  return sequence;
};

export function PatternGame() {
  const [sequence, setSequence] = useState<number[]>([]);
  const [playerSequence, setPlayerSequence] = useState<number[]>([]);
  const [activeTile, setActiveTile] = useState<number | null>(null);
  const [level, setLevel] = useState(INITIAL_SEQUENCE_LENGTH);
  const [gameState, setGameState] = useState<GameState>("idle");
  const [message, setMessage] = useState("Press Start to begin.");

  const startNextLevel = useCallback(() => {
    setPlayerSequence([]);
    const newSequence = generateSequence(level);
    setSequence(newSequence);
    setGameState("watching");
    setMessage("Watch the pattern...");

    let i = 0;
    const interval = setInterval(() => {
      if (i < newSequence.length) {
        setActiveTile(newSequence[i]);
        i++;
      } else {
        clearInterval(interval);
        setActiveTile(null);
        setGameState("playing");
        setMessage("Your turn! Repeat the pattern.");
      }
    }, 800);

    const resetActiveTileTimeout = setTimeout(() => {
        setActiveTile(null);
    }, newSequence.length * 800 + 400);

    return () => {
        clearInterval(interval);
        clearTimeout(resetActiveTileTimeout);
    };

  }, [level]);

  const handleTileClick = (index: number) => {
    if (gameState !== "playing") return;

    const newPlayerSequence = [...playerSequence, index];
    setPlayerSequence(newPlayerSequence);

    // Check if the latest click is correct
    if (newPlayerSequence[newPlayerSequence.length - 1] !== sequence[newPlayerSequence.length - 1]) {
      setMessage("Incorrect pattern. Press Restart.");
      setGameState("idle");
      return;
    }

    // Check if the level is complete
    if (newPlayerSequence.length === sequence.length) {
      if(level + 1 > MAX_LEVEL) {
        setGameState("finished");
        setMessage("Congratulations! You've completed all levels.");
      } else {
        setMessage("Correct! Get ready for the next level.");
        setLevel(level + 1);
        setTimeout(() => startNextLevel(), 1500);
      }
    }
  };

  const restartGame = () => {
    setLevel(INITIAL_SEQUENCE_LENGTH);
    setSequence([]);
    setPlayerSequence([]);
    setActiveTile(null);
    setGameState("idle");
    setMessage("Press Start to begin.");
  };

  return (
    <Card className="w-full overflow-hidden shadow-lg border-none bg-card">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">
          Pattern Memory Game
        </CardTitle>
        <CardDescription>
          Watch the pattern, then repeat it. A workout for your memory.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-6 pt-4">
        <div className="w-full max-w-sm text-center p-3 bg-accent rounded-lg min-h-[50px] flex items-center justify-center">
            <p className="text-accent-foreground font-medium">{message}</p>
        </div>

        <div
          className="grid gap-2"
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, index) => (
            <div
              key={index}
              onClick={() => handleTileClick(index)}
              className={cn(
                "w-24 h-24 rounded-lg transition-colors duration-200",
                "bg-muted hover:bg-muted/80",
                gameState === 'playing' && "cursor-pointer",
                activeTile === index ? "bg-primary" : ""
              )}
            />
          ))}
        </div>

        {gameState === 'finished' ? (
             <Button onClick={restartGame}>
                <RotateCw className="mr-2" />
                Play Again
            </Button>
        ) : (
            <div className="flex gap-4">
                <Button onClick={startNextLevel} disabled={gameState !== 'idle'}>
                    <Lightbulb className="mr-2" />
                    Start Game
                </Button>
                <Button onClick={restartGame} variant="outline" disabled={gameState === 'watching'}>
                    <LightbulbOff className="mr-2" />
                    Restart
                </Button>
            </div>
        )}

      </CardContent>
    </Card>
  );
}
