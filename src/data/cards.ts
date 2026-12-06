import type { CardDatabase } from "../game/types";

/** Temporary test cards. Replace their values and image paths as real cards are created. */
export const cardDatabase: CardDatabase = {
  placeholder_01: {
    id: "placeholder_01",
    name: "Заглушка 01",
    attack: { fear: 0, inspiration: 0 },
    religionContribution: {
      resistance: { fear: 0, inspiration: 0 },
      multiplier: { fear: 0, inspiration: 0 }
    },
    image: "/assets/cards/placeholder.svg"
  },
  placeholder_02: {
    id: "placeholder_02",
    name: "Заглушка 02",
    attack: { fear: 0, inspiration: 0 },
    religionContribution: {
      resistance: { fear: 0, inspiration: 0 },
      multiplier: { fear: 0, inspiration: 0 }
    },
    image: "/assets/cards/placeholder.svg"
  }
};
