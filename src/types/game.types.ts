export type ChristmasIcon =
  | "cookie"
  | "elf"
  | "gift"
  | "reindeer"
  | "santa"
  | "snowflake"
  | "sleigh"
  | "snowglobe"
  | "snowman"
  | "stocking"
  | "tree"
  | "wreath";

export interface Card {
  id: string;
  icon: ChristmasIcon;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameState {
  cards: Card[];
  flippedCards: Card[];
  matchedPairs: number;
  isChecking: boolean;
}
