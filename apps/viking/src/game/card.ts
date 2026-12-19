// The card at a level's end, as small pure rules, so the tests can hold the flow (ADR 0037).
//
// After a rune the card shows what he did and has one action, to the map: any key, tap or click
// takes him there, and after six seconds it goes by itself (not under reduced motion, where it waits
// for him). Playing a level again is what the map is for. A Game over and a level's file that did not
// come keep two actions: try again, and the map.

// Order 78 (ADR 0061): two more, over the game rather than at its end. "broken": a step or a draw threw (G83), and the level can be
// started again (the page again, at that level) or left for the map. "paused": the visitor paused (G77): resume, or the map; since
// order 85 (ADR 0067) also start again (the bar's restart button moved here, out of a stray thumb's way) and the sound.

export type CardKind = "clear" | "over" | "failed" | "broken" | "paused";
export type CardAction = "map" | "again" | "resume" | "sound" | "help";

/** Steps the card after a rune stays before it goes by itself: six seconds. */
export const CARD_AUTO = 360;
/** Keys pressed this soon after the card comes (0.4 s) do not take it away: one pressed as he took the rune is no answer to it. */
export const CARD_GRACE = 24;

/**
 * The card's actions, the first the main one. Since order 106 (ADR 0088) a Game over that would start the level again (help off, away
 * from a boss: `goesOnFrom` in `play.ts` has nowhere) offers help beside trying again: `offer`.
 */
export const cardActions = (kind: CardKind, offer = false): CardAction[] =>
  kind === "clear" ? ["map"] : kind === "paused" ? ["resume", "again", "map", "sound"] : kind === "over" && offer ? ["again", "help", "map"] : ["again", "map"];

/** Keys that never answer the card: moving the focus, and the modifiers alone. */
const NOT_AN_ANSWER = new Set(["Tab", "Shift", "Control", "Alt", "Meta", "AltGraph", "CapsLock"]);

/** Whether a key answers at all: newly pressed, and not one that moves the focus or a modifier alone. */
export const answers = (key: string, repeat: boolean) => !repeat && !NOT_AN_ANSWER.has(key);

/** Whether a key takes him from the card to the map: on the card after a rune, any key newly pressed, once the card has been up a moment. */
export const cardKey = (kind: CardKind | null, key: string, repeat: boolean, age: number) => kind === "clear" && age >= CARD_GRACE && answers(key, repeat);

/**
 * Whether a tap on the game takes him from the card to the map. Since order 92 only once the card has been up as long as a key waits
 * (`CARD_GRACE`): a tap can cut the rune's flight short, and the tap after it, a moment later, must not go on through the card unread.
 */
export const cardTap = (kind: CardKind | null, age: number) => kind === "clear" && age >= CARD_GRACE;

/** Whether the card after a rune goes by itself now, `age` steps after it came. */
export const cardGoes = (kind: CardKind | null, age: number, reduced: boolean) => kind === "clear" && !reduced && age >= CARD_AUTO;

/** Where he stands on the map after clearing a level: at its own station, the next one open ahead of him. */
export const arriveAfterClear = (id: string) => id;
