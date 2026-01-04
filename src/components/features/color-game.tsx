"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Check, RotateCw } from "lucide-react";

type ColorItem = {
  id: number;
  color: string;
  shape: "circle" | "square";
  matched: boolean;
};

const gameColors = [
  { color: "#A9B2C3", shape: "circle" }, // Muted Blue
  { color: "#B2CDBB", shape: "square" }, // Soft Green
  { color: "#D8BFD8", shape: "circle" }, // Thistle
  { color: "#ADD8E6", shape: "square" }, // Light Blue
];

const shuffleArray = (array: any[]) => {
  return array
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
};

const generateBoard = (): ColorItem[] => {
  const items: Omit<ColorItem, "id" | "matched">[] = [
    ...gameColors,
    ...gameColors,
  ];
  return shuffleArray(items).map((item, index) => ({
    ...item,
    id: index,
    matched: false,
  }));
};

export function ColorGame() {
  const [board, setBoard] = useState<ColorItem[]>([]);
  const [selected, setSelected] = useState<ColorItem[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    setBoard(generateBoard());
  }, []);

  useEffect(() => {
    if (selected.length === 2) {
      const [first, second] = selected;
      if (first.color === second.color && first.shape === second.shape) {
        setBoard((prev) =>
          prev.map((item) =>
            item.color === first.color && item.shape === first.shape
              ? { ...item, matched: true }
              : item
          )
        );
      }
      setTimeout(() => setSelected([]), 800);
    }
  }, [selected]);

  useEffect(() => {
    if (board.length > 0 && board.every((item) => item.matched)) {
      setTimeout(() => setIsCompleted(true), 500);
    }
  }, [board]);

  const handleSelect = (item: ColorItem) => {
    if (
      selected.length < 2 &&
      !selected.find((s) => s.id === item.id) &&
      !item.matched
    ) {
      setSelected((prev) => [...prev, item]);
    }
  };

  const restartGame = () => {
    setSelected([]);
    setIsCompleted(false);
    // Add a small delay for the exit animation before generating a new board
    setTimeout(() => {
        setBoard(generateBoard());
    }, 300);
  };

  return (
    <Card className="w-full overflow-hidden shadow-lg border-none bg-card">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">
          Color Association Game
        </CardTitle>
        <CardDescription>
          Match the pairs of colors and shapes to clear the board. A gentle
          exercise for focus.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-8 pt-8">
        {isCompleted ? (
          <div className="text-center p-8 space-y-4 animate-fade-in">
            <Check className="w-16 h-16 mx-auto text-green-500" />
            <h3 className="text-2xl font-semibold">Well Done!</h3>
            <p className="text-muted-foreground">
              You've completed the exercise. Take a deep breath.
            </p>
            <Button onClick={restartGame}>
              <RotateCw className="mr-2" />
              Play Again
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-4 w-full max-w-md">
            {board.map((item) => (
              <div
                key={item.id}
                className="aspect-square perspective-1000"
                onClick={() => handleSelect(item)}
              >
                <div
                  className={cn(
                    "w-full h-full relative transition-transform duration-500 transform-style-preserve-3d",
                    selected.find((s) => s.id === item.id) || item.matched
                      ? "rotate-y-180"
                      : ""
                  )}
                >
                  <div className="absolute w-full h-full backface-hidden bg-muted rounded-lg" />
                  <div
                    className={cn(
                      "absolute w-full h-full backface-hidden rotate-y-180 flex items-center justify-center",
                      { "rounded-full": item.shape === "circle", "rounded-lg": item.shape === "square" }
                    )}
                    style={{ backgroundColor: item.color }}
                  >
                    {item.matched && (
                      <Check className="text-white w-1/2 h-1/2 opacity-75" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        {!isCompleted && (
          <Button onClick={restartGame} variant="outline">
            <RotateCw className="mr-2" />
            Restart
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
