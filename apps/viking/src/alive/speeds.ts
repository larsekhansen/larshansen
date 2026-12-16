// Order 103 (V5.1-3, ADR 0085): what moves across the screen at a speed of its own (a share of the camera's that is not its canvas's)
// asks here before it is drawn, so the speeds test (`alive/speeds.test.ts`) can draw one speed at a time and see whether it carries
// anything on the screen. On the page nothing is ever held back: `only` stays null and `sped` is always true.

/** A speed as the count keys it: a share of the camera's to a thousandth, or a receding plane's name (one plane, one speed). */
export type SpeedKey = number | string;

/** The speeds test's filter: `only`, the one speed drawn (null: all of them); `asked`, every speed asked for while it listens. */
export const SPEEDS: { only: SpeedKey | null; asked: Set<SpeedKey> | null } = { only: null, asked: null };

/** A share of the camera's speed as the count keys it, so 0.4 * 0.75 and 0.3 are one speed. */
export const speedKey = (f: SpeedKey): SpeedKey => (typeof f === "number" ? Math.round(f * 1000) / 1000 : f);

/** Whether what goes at `f` of the camera's speed (or is the receding plane `f`) is drawn now: always, but in the speeds test. */
export function sped(f: SpeedKey): boolean {
  if (SPEEDS.only === null && !SPEEDS.asked) return true;
  const k = speedKey(f);
  SPEEDS.asked?.add(k);
  return SPEEDS.only === null || SPEEDS.only === k;
}
