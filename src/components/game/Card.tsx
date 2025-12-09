import { motion } from "motion/react";

import type { Card as CardType } from "@/types/game.types";

import CardImage from "./CardImage";

interface CardProps {
  card: CardType;
  onFlip: (cardId: string) => void;
  disabled: boolean;
}

export function Card({ card, onFlip, disabled }: CardProps) {
  const isRevealed = card.isFlipped || card.isMatched;

  return (
    <motion.button
      onClick={() => !disabled && onFlip(card.id)}
      disabled={disabled || isRevealed}
      whileHover={!disabled && !isRevealed ? { scale: 1.05 } : {}}
      whileTap={!disabled && !isRevealed ? { scale: 0.95 } : {}}
      className="w-full aspect-square relative"
      style={{ perspective: 1000 }}
    >
      <motion.div
        animate={{ rotateY: isRevealed ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
        className="w-full h-full relative"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Card Back */}
        <div
          className="absolute inset-0 bg-linear-to-br from-red-600 to-green-600 rounded-xl shadow-lg flex items-center justify-center border-4 border-white/50"
          style={{ backfaceVisibility: "hidden" }}
        >
          <span className="text-6xl">🎄</span>
        </div>

        {/* Card Front */}
        <div
          className="absolute inset-0 bg-white rounded-xl shadow-lg p-4 border-4 border-green-500"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <CardImage
            icon={card.icon}
            className="w-full h-full object-contain"
          />
        </div>
      </motion.div>
    </motion.button>
  );
}
