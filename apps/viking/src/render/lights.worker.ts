import { skyFor, type SkyName } from "@larshansen/pixelkit/oslo";
import { fresh, type Progress } from "../game/progress";
import { ORDER, loadLevel } from "../levels/index";
import { kartDef } from "../levels/kart";
import { kartArt } from "../levels/kartArt";
import type { LevelDef } from "../levels/types";
import "./feel";
import { census, type Lit } from "./lightcensus";

// One scene's lights after dark (order 32, `lights.test.ts`), in a worker of its own (order 56). Drawn on the suite's own thread, the
// census (every scene across its whole length, as a browser draws it, through its stand-in canvases) left every test after it slower:
// the reduced-motion test by about 10 s of its 46 (`tools/review/o56/after.md`), not by anything the census kept (forgetting every
// piece, stamp, sheet and shape it made changed nothing) but by what the kit's drawing had been through on that thread; the same census
// in a worker left nothing behind. Four scenes are counted side by side.

declare const self: Worker;

/** A scene by its name: a level, the encore, the line map with no runes or with every rune. */
async function scene(name: string): Promise<LevelDef> {
  if (name === "kart") return kartDef(fresh(), kartArt);
  if (name === "kart (every rune)") {
    const all: Progress = { ...fresh(), cleared: [...ORDER], best: Object.fromEntries(ORDER.map((id) => [id, 60000])) };
    return kartDef(all, kartArt);
  }
  return loadLevel(name);
}

const night = skyFor(new Date(2026, 0, 15, 12), "night");
/** A scene's own sky (Langkaia and the map, which follow the clock, at night). */
const own = (def: LevelDef) => skyFor(new Date(2026, 0, 15, 12), (def.sky === "winterday" ? "day" : (def.sky ?? "night")) as SkyName);

self.onmessage = async (e: MessageEvent<{ name: string }>) => {
  const { name } = e.data;
  const def = await scene(name);
  const at: Lit[] = [...census(name, def, night)];
  // Under its own sky too, where that is not the night: what a level draws can change with it (Gamlebyen's dawn, the snow).
  if (def.sky && def.sky !== "night") at.push(...census(name, def, own(def)));
  self.postMessage({ name, lits: at });
};
