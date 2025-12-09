import { useState, useCallback, useEffect } from "react";

import type { Card, GameState } from "@/types/game.types";
import { CHRISTMAS_ICONS, GAME_CONFIG } from "@/lib/constants";

export function useGameState() {
  const initializeGame = useCallback((): GameState => {
    const selectedIcons = [...CHRISTMAS_ICONS]
      .sort(() => Math.random() - 0.5)
      .slice(0, GAME_CONFIG.TOTAL_PAIRS);

    const icons = [...selectedIcons, ...selectedIcons].sort(
      () => Math.random() - 0.5
    );

    const cards: Card[] = icons.map((icon, index) => ({
      id: `card-${index}`,
      icon,
      isFlipped: false,
      isMatched: false,
    }));

    return {
      cards,
      flippedCards: [],
      matchedPairs: 0,
      isChecking: false,
    };
  }, []);

  const [gameState, setGameState] = useState<GameState>(() => initializeGame());

  const flipCard = useCallback((cardId: string) => {
    setGameState((prev) => {
      if (prev.isChecking || prev.flippedCards.length >= 2) return prev;

      const card = prev.cards.find((c) => c.id === cardId);

      if (!card || card.isFlipped || card.isMatched) return prev;

      const updatedCards = prev.cards.map((c) =>
        c.id === cardId ? { ...c, isFlipped: true } : c
      );

      const flippedCards = [...prev.flippedCards, card];

      return {
        ...prev,
        cards: updatedCards,
        flippedCards,
        isChecking: flippedCards.length === 2,
      };
    });
  }, []);

  useEffect(() => {
    if (gameState.flippedCards.length === 2) {
      const [cardOne, cardTwo] = gameState.flippedCards;
      const isMatch = cardOne.icon === cardTwo.icon;

      setTimeout(() => {
        setGameState((prev) => {
          if (isMatch) {
            return {
              ...prev,
              cards: prev.cards.map((c) =>
                c.id === cardOne.id || c.id === cardTwo.id
                  ? { ...c, isMatched: true, isFlipped: true }
                  : c
              ),
              flippedCards: [],
              matchedPairs: prev.matchedPairs + 1,
              isChecking: false,
            };
          } else {
            return {
              ...prev,
              cards: prev.cards.map((c) =>
                c.id === cardOne.id || c.id === cardTwo.id
                  ? { ...c, isFlipped: false }
                  : c
              ),
              flippedCards: [],
              isChecking: false,
            };
          }
        });
      }, GAME_CONFIG.MATCH_CHECK_DELAY);
    }
  }, [gameState.flippedCards]);

  const resetGame = useCallback(() => {
    setGameState(initializeGame());
  }, [initializeGame]);

  return {
    gameState,
    flipCard,
    resetGame,
  };
}
