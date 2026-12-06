# Combat prototype specification

This document describes the deliberately small first PvE combat prototype. Unresolved rules remain explicit rather than being silently invented in code.

## 1. Core model

- A deck is the composition of a religion.
- Every card has two attack values: fear and inspiration.
- Every card contributes permanent modifiers to its religion.
- Religion characteristics are calculated from the complete original deck, not from the hand or remaining draw pile.
- The initial standard hand limit is 6.
- The first scenario is player versus one predefined bot opponent.
- Both sides use predefined decks. No random deck generation or shuffle is required initially.
- Cards played by either side enter one shared discard pile.

## 2. Card data

Each card definition contains a unique ID, display name, fear attack, inspiration attack, contributions to both resistances, contributions to both multipliers, and an image path. Placeholder cards currently share one neutral image.

A card may have zero attack and still be useful through its religion contribution. Abilities are outside the first implementation.

## 3. Religion characteristics

Characteristics are derived by summing contributions from every card occurrence in the original deck.

Base values:
- resistances: 0;
- multipliers: 1.

Resistance values are fractions: 0.16 means 16%. Multiplier contributions are additive deltas to the base multiplier: +0.10 changes 1.00 to 1.10.

This aggregation convention is a prototype implementation choice and can be revised if later card designs require another model.

## 4. Battle state

Each side stores:
- original deck list (unchanged during a battle);
- draw pile (mutable copy of the deck);
- hand;
- accumulated fear damage;
- accumulated inspiration damage.

The battle stores both sides, one shared discard pile, current attacker, turn number, current phase and battle status.

Religion characteristics are calculated from each original deck and passed to combat calculations; they do not need to be duplicated inside mutable player state.

## 5. Turn outline

1. Initialize both predefined decks and calculate religion characteristics.
2. Draw cards up to the standard hand limit, limited by cards available.
3. Select the first attacker (fixed for the first test; random selection is not required).
4. Attacker selects cards from hand and forms an attack.
5. Defender selects response cards.
6. Resolve both sides' card values and calculate resulting damage.
7. Move played cards from hands to the shared discard pile.
8. Check for knockout.
9. If the battle continues, draw up to the hand limit and switch roles.

The exact response arithmetic, whether all played cards are always consumed, and the precise knockout comparison remain open until explicitly agreed.

## 6. Damage calculation

The current helper applies:

appliedDamage = max(0, rawDamage * attackerMultiplier * (1 - defenderResistance))

The calculation is intended to happen during each turn, so accumulated damage reflects the current resistance and multiplier values.

Resistance must not be applied a second time at the end of battle. Final scoring uses damage already applied and accumulated during turns, unless the rules are deliberately changed later.

## 7. End conditions

Two end conditions are part of the design:
- early knockout based on a critical difference in fear or inspiration;
- both draw piles exhausted, followed by final comparison of accumulated damage after per-turn calculations.

The exact knockout threshold and comparison formula are not yet specified. The prototype must not invent them.

## 8. Current test data

Both predefined decks currently contain two placeholder cards. Their attack values and religion contributions are zero, and both refer to the same neutral placeholder image. These are fixtures to be replaced with real test cards and images.

The two-card decks are temporary test data, not a decision about the eventual standard deck size.
