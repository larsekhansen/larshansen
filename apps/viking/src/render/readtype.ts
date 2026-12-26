import { PLATE_PAD } from "./say";
import { PITCH, PLATE, TAIL, cellOf, plateWOf } from "./lettering";
import { widest } from "./widest";
import type { Type } from "./read";

// For tests only (`widest` is a table of the widest font): how the words are set on a screen, as feel's file measures them.
/** `letters`: in the game's own; without, in the widest font the page falls back to (`?type=system`), a plate a line. */
export function typeAt(unit: number, dpr: number, letters: boolean): Type {
  const font = Math.max(11, Math.round(4.3 * unit));
  if (!letters) {
    const px = Math.max(12, font);
    const h = Math.max(24, font + 12);
    return { key: `widest ${px}`, measure: (t) => widest(t, px), tall: (n) => n * (h + 4) - 4, tail: 0 };
  }
  const c = cellOf(font, dpr);
  return { key: `${c}@${dpr}`, measure: (t) => plateWOf(t, c, dpr) - PLATE_PAD, tall: (n) => ((PLATE.rows + PITCH * (n - 1)) * c) / dpr, tail: (TAIL * c) / dpr };
}
