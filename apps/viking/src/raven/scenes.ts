import { LANGKAIA, NORDMARKA, SLOTTET, type Acted } from "./acts";
import type { Job } from "./painter";
import type { Rests } from "./talk";
import { FIRE, FIRST, WIND, type Line } from "./words";

// What is said in which level (order 151): its lines and the faces that go with them. `TALKS` in `story.ts` has the names alone, for the page to
// ask before any of this is fetched.

export interface Scene {
  lines: readonly Line[];
  acts: readonly Acted[];
  /** What stands behind their faces, where it is not the fjord. */
  place?: Job["place"];
  /** After the last line it is let be quiet (order 152): the steps that line has at the least, and the steps the two of them sit there after it, with nothing said. */
  rests?: Rests;
}
export const SCENES: Readonly<Record<string, Scene>> = {
  langkaia: { lines: FIRST, acts: LANGKAIA },
  slottet: { lines: WIND, acts: SLOTTET, place: "street" },
  nordmarka: { lines: FIRE, acts: NORDMARKA, place: "fire", rests: { least: 100, quiet: 110 } }
};
