// when.ts (order 118): him put at x and left standing; the steps at which a boss's end-of-opening warning starts and its bite comes.
import { placeBody } from "@larshansen/pixelkit/physics";
import { newPlay, stepPlay } from "../../../src/game/play";
import { SHIELD_RULES } from "../../../src/game/shield";
import { closing } from "../../../src/game/loki";
import { catching } from "../../../src/game/plough";
import { loadLevel } from "../../../src/levels/index";
const NONE = { left: false, right: false, jumpHeld: false, jumpPressed: false };
for (const [id, x] of [["encore", Number(process.argv[2] ?? 300)], ["nabolaget", Number(process.argv[3] ?? 2700)]] as [string, number][]) {
  const def = await loadLevel(id);
  const p = newPlay(def, { pole: true, shield: SHIELD_RULES, hasShield: true });
  const at = p.map.surfaceBelow(x, 0);
  placeBody(p.body, x, at ?? 0);
  let phase = "";
  const out: string[] = [];
  for (let k = 0; k < 3000 && out.length < 14; k++) {
    stepPlay(p, NONE);
    const s = p.boss?.state as any;
    if (!s) continue;
    const w = id === "encore" ? closing(s, p.t) : catching(s, p.t);
    const now = `${s.phase}${w ? "+warn" : ""}`;
    if (now !== phase) out.push(`${p.t}:${now}`), (phase = now);
  }
  console.log(id, x, "hearts", p.hearts, out.join(" "));
}
