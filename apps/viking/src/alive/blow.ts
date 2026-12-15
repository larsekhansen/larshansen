import { view } from "@larshansen/pixelkit/paint";
import { shakeAt } from "../render/feel";
import { BLOW99 } from "./parts";

export { BLOW99 };

/**
 * The blow that lands (order 99, G45, ADR 0081): what the four bosses share of their hit reactions and their ends, each drawn in its own
 * level's file (the troll in `levels/nordmarka.ts`, the plough in `levels/nabolaget.ts`, the serpent in `levels/gamlebyen.ts`, Loki in
 * `render/loki.ts`). Drawing only: no box, speed, timing or rule changes; each frame is chosen by the steps since the rules' own phase
 * began, so a flinch never holds him or a press. `?debug&blow=0` draws them as order 98 left them, to compare (`BLOW99`, in
 * `alive/parts.ts`, which feel's file reads too).
 */

/**
 * A hit reaction's frames, by the steps since the blow: `struck` (the blow's own steps, the game held on the first: the body knocked from
 * where the blow landed and its flash), `recoil` (it swings back past rest), `stagger` (a beat of it reeling before its next tell), then
 * itself again. The steps each ends at.
 */
export const BLOW = { struck: 4, recoil: 12, stagger: 40 };
export type BlowFrame = "struck" | "recoil" | "stagger";

/** The frame `age` steps after the blow, or null when it is itself again (or the switch is off). */
export function blowFrame(age: number): BlowFrame | null {
  if (!BLOW99.on || age < 0) return null;
  return age < BLOW.struck ? "struck" : age < BLOW.recoil ? "recoil" : age < BLOW.stagger ? "stagger" : null;
}

/**
 * How far the blow knocks it, `age` steps after: `amp` art pixels at the blow, swinging back and settling over `steps` as order 94's shake
 * does (`shakeAt`, a swing every 8 steps), `slow` times slower for a heavy thing. None with reduced motion: the flash stays, the shake goes.
 */
export const knock = (amp: number, steps: number, age: number, slow = 1) => (view.reduced || !BLOW99.on ? 0 : shakeAt(amp, steps, Math.floor(age / slow)));

/** Its flash, in its own colours: lit on the blow's steps and once more after (kept with reduced motion: a flash, not a motion). */
export const flashing = (age: number) => BLOW99.on && age >= 0 && (age < BLOW.struck || (age >= 8 && age < 11));

/** Where an ending is, `age` steps in, among its frames' starts (`at`, rising): the last frame begun, and how far into it (0 to 1). */
export function stage(at: readonly number[], age: number): { k: number; into: number } {
  let k = 0;
  while (k + 1 < at.length && age >= at[k + 1]) k++;
  const next = at[k + 1];
  return { k, into: next === undefined ? 1 : Math.min(1, (age - at[k]) / (next - at[k])) };
}
