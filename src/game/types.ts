/**
 * Core data contracts for the card-game prototype.
 * Data shapes only; battle flow is not implemented here.
 */
export type CardId = string;
export type DamageType = "fear" | "inspiration";

export interface DamageValues {
  fear: number;
  inspiration: number;
}

/** Resistance values are fractions (0.16 means 16%). Multiplier contributions are additive deltas to 1. */
export interface ReligionContribution {
  resistance: DamageValues;
  multiplier: DamageValues;
}

export interface CardDefinition {
  id: CardId;
  name: string;
  attack: DamageValues;
  religionContribution: ReligionContribution;
  image: string | null;
}

export type CardDatabase = Record<CardId, CardDefinition>;

export interface ReligionStats {
  fearResistance: number;
  inspirationResistance: number;
  fearMultiplier: number;
  inspirationMultiplier: number;
}

export interface PlayerState {
  /** Original deck composition; used to calculate religion characteristics. */
  deck: CardId[];
  /** Mutable battle copy. Cards move from drawPile to hand and shared discardPile. */
  drawPile: CardId[];
  hand: CardId[];
  fearDamage: number;
  inspirationDamage: number;
}

export type BattlePhase = "setup" | "attack" | "response" | "resolution" | "turn-end" | "finished";
export type BattleStatus = "not-started" | "in-progress" | "finished";

export interface BattleState {
  player: PlayerState;
  opponent: PlayerState;
  discardPile: CardId[];
  currentAttacker: "player" | "opponent";
  turnNumber: number;
  phase: BattlePhase;
  status: BattleStatus;
}
