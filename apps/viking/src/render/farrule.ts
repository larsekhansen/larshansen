import { ENEMY, ROLES, STAND } from "@larshansen/pixelkit/palette";
import type { LevelDef } from "../levels/types";
import { deltaE, mixRgb, parseColour, tinted } from "./fields";
import { farAirOf } from "./haze";

// For the tests only (order 65, from order 43's test in `render/warning.test.ts`): what stands behind the play is never mistaken for what
// means something. A far, mid or near layer's colour that fills more than a few pixels of a view, washed toward the level's air by its
// layer's haze and tinted as each sky tints it (`kit.pass`: the haze, then the tint), stands 10 or more off the warning red and the
// paint's yellow under every sky, off what he takes, a boss's "now", the mark of things to use and the calm outline under every sky as
// each is seen then, and off his tunic's blue by day; but by name. `render/warning.test.ts` holds it on its walk of every view at 320 x
// 200 (a wide screen), `render/upright.test.ts` on its upright frames (what a far layer draws only upright: Ekeberg's fjord, order 46).

/** A few pixels of a far colour in a view: a window, a spire's tip. */
export const FEW_FAR = 6;
/** The distance (CIEDE2000) within which a colour reads as another. */
const NEAR = 10;
export type Phase = "day" | "evening" | "twilight" | "night";
export const PHASES: Phase[] = ["day", "evening", "twilight", "night"];
const rgbOf = (c: string) => parseColour(c)!.rgb;
/** Each role's colours, the skies it is held under, and how much of its own light it keeps under a tint (null: all of it). */
export const FAR_ROLES: { role: string; colours: readonly string[]; phases: Phase[]; own: number | null }[] = [
  { role: "the warning red", colours: [ENEMY.red], phases: PHASES, own: null },
  { role: "the paint", colours: [STAND.top], phases: PHASES, own: null },
  { role: "his tunic", colours: [ROLES.him.tunic, ROLES.him.tunicLit, ROLES.him.tunicShade], phases: ["day"], own: null },
  { role: "what he takes", colours: [ROLES.take.copper, ROLES.take.gold, ROLES.take.goldDark], phases: PHASES, own: 0.8 },
  { role: "a boss's now", colours: ROLES.COLOURS.now, phases: PHASES, own: 0.25 },
  { role: "things to use", colours: ROLES.COLOURS.use, phases: PHASES, own: null },
  { role: "the calm outline", colours: ROLES.COLOURS.calm, phases: PHASES, own: null }
];
/** Far colours that may come within 10 of a role's, by level, colour as drawn and role, and why. */
const FAR_OCHRE = "the far shore's ochre houses over the fjord (the kit's `drawFjord`, the front page's colours), six pixels by five a house, near a coin's copper only under an evening sky";
export const NAMED_FAR: Record<string, string> = {
  "langkaia #c9a14a what he takes": FAR_OCHRE,
  "akershus #c9a14a what he takes": FAR_OCHRE,
  "radhuset #c9a14a what he takes": FAR_OCHRE,
  "bygdoy #c9a14a what he takes": FAR_OCHRE,
  "kart #c9a14a what he takes": `${FAR_OCHRE}; on the line map, which has no haze (ADR 0044), 9.5 off it (order 44 brought the map under this test)`,
  "kart (every rune) #c9a14a what he takes": `${FAR_OCHRE}; on the line map, which has no haze (ADR 0044), 9.5 off it`,
  "stortinget #a1864b what he takes": "a lamp far off in the rock, faded into the vault's dark",
  "stortinget #7e693f what he takes": "the lamps along the far platforms and in their trains' windows, faded into the vault's dark",
  "stortinget #24457e his tunic": "the T-bane's own blue on the roundels of the cavern's far columns (the line's colour), under the ground",
  "stortinget #1e335a his tunic": "the T-bane's blue band along the far platforms' walls, faded into the vault's dark",
  "nabolaget #917b4f what he takes": "Kampen's ochre houses far off; near a coin's copper only under an evening sky, which the winter night's level has only when a player asks for it (the T key)",
  "bjorvika #5f79a3 the calm outline": "the fjord's far strips by day, which the evening's level has only when a player asks for it (the T key)",
  "bjorvika #5e78a2 the calm outline": "the fjord's far strips by day (the T key)",
  "bjorvika #5d77a1 the calm outline": "the fjord's far strips by day (the T key)",
  "bjorvika #969eb5 the calm outline": "the fjord's first far strip by day (the T key), a few pixels",
  "bjorvika #93a9cf the calm outline": "the fjord's glints and the far ferry's wake by day (the T key), a few pixels"
};

/**
 * A scene's far colours against the rule: `far` is each colour's most pixels in one view, keyed `<haze> <colour as drawn>`. Pushes what
 * is wrong into `wrong`, every name it used into `used`, and the least distance from each role into `least`.
 */
export function farFaults(id: string, def: LevelDef, far: Iterable<[string, number]>, wrong: string[], used: Set<string>, least: Record<string, { d: number; at: string }>) {
  for (const [key, n] of far) {
    if (n < FEW_FAR) continue;
    const at = key.indexOf(" ");
    const k = Number(key.slice(0, at));
    const p = parseColour(key.slice(at + 1));
    if (!p) continue;
    const hex = `#${p.rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
    for (const phase of PHASES) {
      const seen = tinted(mixRgb(p.rgb, rgbOf(farAirOf(def, phase)), k), phase);
      for (const r of FAR_ROLES) {
        if (!r.phases.includes(phase)) continue;
        for (const c of r.colours) {
          const shown = r.own === null || phase === "day" ? rgbOf(c) : mixRgb(tinted(rgbOf(c), phase), rgbOf(c), r.own);
          const d = deltaE(seen, shown);
          if (d < (least[r.role]?.d ?? Infinity)) least[r.role] = { d, at: `${id} ${hex} (${phase})` };
          if (d >= NEAR) continue;
          const name = `${id} ${hex} ${r.role}`;
          if (NAMED_FAR[name]) used.add(name);
          else wrong.push(`${name} (${phase}): ${d.toFixed(1)}, ${n} pixels at the most in a view`);
        }
      }
    }
  }
}
