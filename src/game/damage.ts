import type { DamageType, ReligionStats } from "./types";

/** Applies the attacker's multiplier and defender's resistance. Resistance 0.16 means 16%. */
export function calculateAppliedDamage(
  rawDamage: number,
  damageType: DamageType,
  attackerStats: ReligionStats,
  defenderStats: ReligionStats
): number {
  const multiplier = damageType === "fear"
    ? attackerStats.fearMultiplier
    : attackerStats.inspirationMultiplier;
  const resistance = damageType === "fear"
    ? defenderStats.fearResistance
    : defenderStats.inspirationResistance;

  return Math.max(0, rawDamage * multiplier * (1 - resistance));
}
