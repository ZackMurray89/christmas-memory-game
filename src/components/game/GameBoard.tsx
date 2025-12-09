import { useGameState } from "@/hooks/useGameState";

import { GAME_CONFIG } from "@/lib/constants";

import { Button } from "../ui/button";

import { Card } from "./Card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";

export function GameBoard() {
  const { gameState, flipCard, resetGame } = useGameState();

  const isGameComplete = gameState.matchedPairs === GAME_CONFIG.TOTAL_PAIRS;

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-900 to-blue-700 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Christmas Memory Game
          </h1>
          <p className="text-blue-200 text-lg">
            Matches: {gameState.matchedPairs} / {GAME_CONFIG.TOTAL_PAIRS}
          </p>
        </header>

        <div className="grid grid-cols-4 gap-4">
          {gameState.cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              onFlip={flipCard}
              disabled={gameState.isChecking}
            />
          ))}
        </div>

        <Dialog open={isGameComplete}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-3xl text-center">
                You Won
              </DialogTitle>
              <DialogDescription className="text-center text-lg pt-4">
                Congratulations You've Matced All Of The Pairs
              </DialogDescription>
            </DialogHeader>
            <div className="flex justify-center pt-4">
              <Button onClick={resetGame} size={"lg"}>
                Play Again
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
