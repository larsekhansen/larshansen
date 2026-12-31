import { LANGKAIA, SLOTTET, type Acted } from "./acts";
import type { Job } from "./painter";
import { FIRST, WIND, type Line } from "./words";

// What is said in which level (order 151): its lines and the faces that go with them. `TALKS` in `story.ts` has the names alone, for the page to
// ask before any of this is fetched.

export interface Scene {
  lines: readonly Line[];
  acts: readonly Acted[];
  /** What stands behind their faces, where it is not the fjord. */
  place?: Job["place"];
}
export const SCENES: Readonly<Record<string, Scene>> = {
  langkaia: { lines: FIRST, acts: LANGKAIA },
  slottet: { lines: WIND, acts: SLOTTET, place: "street" }
};
