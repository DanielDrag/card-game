import { MAX_HAND_SIZE } from "./constants";
import type { BattleState, CardId, PlayerState } from "./types";

function createPlayerState(deck: CardId[]): PlayerState {
  return {
    deck: [...deck],
    drawPile: [...deck],
    hand: [],
    fearDamage: 0,
    inspirationDamage: 0
  };
}

/** Creates deterministic initial state. No shuffle or random opponent generation is performed. */
export function createBattle(
  playerDeck: CardId[],
  opponentDeck: CardId[],
  firstAttacker: "player" | "opponent" = "player"
): BattleState {
  return {
    player: createPlayerState(playerDeck),
    opponent: createPlayerState(opponentDeck),
    discardPile: [],
    currentAttacker: firstAttacker,
    turnNumber: 0,
    phase: "setup",
    status: "not-started"
  };
}

/** Draws from the front of the draw pile until the hand limit or deck exhaustion. */
export function drawToHandLimit(state: PlayerState): void {
  while (state.hand.length < MAX_HAND_SIZE && state.drawPile.length > 0) {
    const nextCard = state.drawPile.shift();
    if (nextCard !== undefined) state.hand.push(nextCard);
  }
}
