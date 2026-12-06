import { BASE_RELIGION_STATS } from "./constants";
import type { CardDatabase, CardId, ReligionStats } from "./types";

/** Calculates permanent characteristics from every card occurrence in the original deck. */
export function calculateReligionStats(deck: CardId[], cardDatabase: CardDatabase): ReligionStats {
  const stats: ReligionStats = { ...BASE_RELIGION_STATS };

  for (const cardId of deck) {
    const card = cardDatabase[cardId];
    if (!card) throw new Error(`Unknown card ID in deck: ${cardId}`);

    stats.fearResistance += card.religionContribution.resistance.fear;
    stats.inspirationResistance += card.religionContribution.resistance.inspiration;
    stats.fearMultiplier += card.religionContribution.multiplier.fear;
    stats.inspirationMultiplier += card.religionContribution.multiplier.inspiration;
  }

  return stats;
}
