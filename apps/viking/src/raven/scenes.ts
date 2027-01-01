import { BOARD, CRANES, LAKE, LAKESIDE, LANGKAIA, LIES, NORDMARKA, QUESTION, SHIP, SLEDGE, SLOTTET, STONE, STORTINGET, THINKS, TRIED, type Acted } from "./acts";
import type { Job } from "./painter";
import type { Rests } from "./talk";
import { ANSWERED, ASKED, FETCHED, FIRE, FIRST, GAME, NOBODY, ONCE, PLEASANT, SCREAM, WATCHED, WIND, type Line } from "./words";

// What is said in which level (order 151): its lines and the faces that go with them. `TALKS` in `story.ts` has the names alone, for the page to
// ask before any of this is fetched.

export interface Scene {
  /** So many of the script's lines are said in the level itself, before it. */
  after?: number;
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
  nordmarka: { lines: FIRE, acts: NORDMARKA, place: "fire", rests: { least: 100, quiet: 110 } },
  stortinget: { lines: ANSWERED, acts: STORTINGET, after: 1, place: "station" },
  "bygdoy/bench": { lines: GAME, acts: BOARD, place: "deck" },
  bygdoy: { lines: NOBODY, acts: SHIP, place: "hall" },
  vigelandsparken: { lines: PLEASANT, acts: STONE, place: "park" },
  korketrekkeren: { lines: ASKED, acts: SLEDGE, place: "slope" },
  // The word goes, and they sit there, and look at the water.
  ostensjovannet: { lines: SCREAM, acts: LAKESIDE, place: "lake", rests: { least: LAKE + 64, quiet: 50 } },
  // The words go, and the last there is of it is his face.
  "gamlebyen/bench": { lines: ONCE, acts: TRIED, place: "market" },
  // What he was told he has to himself for a while (order 157). It is not told by itself: who comes back to that stage without having got home is asked again.
  "encore/asks": { lines: WATCHED, acts: QUESTION, place: "show", rests: { least: LIES + 130, quiet: 120 } },
  bjorvika: { lines: FETCHED, acts: CRANES, place: "cranes", rests: { least: THINKS + 110, quiet: 150 } }
};
