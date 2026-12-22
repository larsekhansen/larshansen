import { describe, expect, test } from "bun:test";
import type { CarrierDef } from "@larshansen/pixelkit/carrier";
import { placeBody } from "@larshansen/pixelkit/physics";
import { pulsePhase, timedPhase } from "@larshansen/pixelkit/timed";
import { autopilot, type Move } from "../game/bot";
import { RIPPLE, WINDUP } from "../game/enemies";
import { CLOSING, LOKI_STEPS, closing, type Loki } from "../game/loki";
import { newPlay, stepPlay, type Play } from "../game/play";
import { CATCHING, PLOUGH_STEPS, catching, type Plough } from "../game/plough";
import { SERPENT_STEPS } from "../game/serpent";
import { SHIELD_RULES } from "../game/shield";
import { TROLL_STEPS } from "../game/troll";
import { ORDER, loadLevel } from "../levels/index";
import { HERON } from "../levels/ostensjovannet";
import * as ROUTES from "../levels/routes";
import type { Boss, LevelDef } from "../levels/types";
import { leavingSoon } from "./feel";

// Fair warning (order 118, ADR 0098; G61, S1.3-3): every timed or moving rule shows its state at least half a second (30 steps) before
// it bites, read from the rules' own clocks. "The bite" is the step the rule acts on him (a ledge gone, a gust pushing, a hazard live,
// a carrier setting off, a throw, a leap, a pad under water with him on it, a boss's blow or touch); "the warning" is the first step its
// sign is drawn. Where the sign blinks, the first step it is drawn lit. A rule he sets off himself in the step he touches it (a cannon he
// walks into, a drum, a statue he turns his back on) cannot warn before his own touch and is not here (`tools/review/o118/before.md`).

const FAIR = 30;
const NONE = { left: false, right: false, jumpHeld: false, jumpPressed: false };
const optsFor = (def: LevelDef) => ({ pole: ORDER.indexOf(def.id) > ORDER.indexOf("holmenkollen"), shield: SHIELD_RULES, hasShield: def.rune > 10 });
const routeOf = (id: string) => (ROUTES as unknown as Record<string, Move[]>)[`${id.toUpperCase()}_ROUTE`];
const IDS = [...ORDER, "encore"];
/** `FAIR_TABLE=1`: each rule's lead printed, a line each (order 118's tables). */
const note = (...a: unknown[]) => void (process.env.FAIR_TABLE && console.log("FAIR", ...a));

describe("every rule on a beat warns at least half a second before it bites", () => {
  test("ledges on a beat: shaking from their warning's first step, gone at its end", async () => {
    for (const id of IDS) {
      const def = await loadLevel(id);
      for (const l of def.timed) {
        const period = l.on + l.warn + l.off;
        // From the first step of the warning (it shakes from there: `render/stand.ts`) to the first step it is gone.
        let first = -1;
        for (let t = 0; t < 2 * period; t++) {
          if (first < 0 && timedPhase(t, l) === "warn" && timedPhase(t - 1, l) === "on") first = t;
          if (first >= 0 && timedPhase(t, l) === "off") {
            note(id, "ledge", l.x, t - first);
            expect({ id, x: l.x, lead: t - first, fair: t - first >= FAIR }).toEqual({ id, x: l.x, lead: t - first, fair: true });
            break;
          }
        }
      }
    }
  }, 60_000);

  test("hazards and gusts on a beat: their warning drawn lit at least half a second before they are live", async () => {
    for (const id of IDS) {
      const def = await loadLevel(id);
      const beats = [...(def.hazards ?? []).map((h) => ({ what: "hazard", beat: h.beat, blinks: true })), ...(def.zones ?? []).map((z) => ({ what: "gust", beat: z.beat, blinks: false }))];
      for (const { what, beat, blinks } of beats) {
        if (!beat) continue;
        const period = beat.rest + beat.warn + beat.live;
        let first = -1;
        for (let t = 1; t < 3 * period; t++) {
          const phase = pulsePhase(t, beat);
          // A hazard's edge blinks through its warning, lit every other eight steps (`hazardEdge`); a gust's leaves stream from its first.
          if (first < 0 && phase === "warn" && pulsePhase(t - 1, beat) === "rest") first = -2;
          if (first === -2 && phase === "warn" && (!blinks || Math.floor(t / 8) % 2 === 0)) first = t;
          if (first >= 0 && phase === "live") {
            note(id, what, t - first);
            expect({ id, what, lead: t - first, fair: t - first >= FAIR }).toEqual({ id, what, lead: t - first, fair: true });
            break;
          }
        }
      }
    }
  }, 60_000);

  test("a lift, a train or a log that stands: its stripe flashes from at least half a second before it sets off", async () => {
    let seen = 0;
    for (const id of IDS) {
      const def = await loadLevel(id);
      for (const d of def.carriers as CarrierDef[]) {
        if (!(d.kind === "lift" || (d.kind === "path" && d.stops?.length))) continue;
        // Every setting off in its first 4,000 steps: the first step its stripe was drawn lit before it, unbroken by a step not leaving.
        for (let t = 1; t < 4000; t++) {
          if (!(leavingSoon(d, t - 1) && !leavingSoon(d, t))) continue;
          let first = t - 1;
          while (leavingSoon(d, first - 1)) first--;
          while ((first >> 3) % 2 !== 0) first++;
          seen++;
          note(id, d.kind, t - first);
          expect({ id, kind: d.kind, lead: t - first, fair: t - first >= FAIR }).toEqual({ id, kind: d.kind, lead: t - first, fair: true });
        }
      }
    }
    expect(seen).toBeGreaterThan(50);
  }, 60_000);

  test("enemies and bosses: every wind-up, ripple and tell is half a second or more", () => {
    const tells: Record<string, number> = {
      "a thrower's wind-up": WINDUP,
      "a jumper's ripple": RIPPLE,
      "the troll waking": TROLL_STEPS.waking,
      "the troll's club raised": TROLL_STEPS.windup,
      "the plough waking": PLOUGH_STEPS.waking,
      "the plough revving": PLOUGH_STEPS.windup,
      "the plough turning": PLOUGH_STEPS.turn,
      "the serpent's ring": SERPENT_STEPS.ring,
      "the serpent's ring, again": SERPENT_STEPS.ring2,
      "the serpent's fin before the tail": SERPENT_STEPS.tailWarn,
      ...Object.fromEntries(SERPENT_STEPS.tell.map((n, i) => [`the serpent rearing, round ${i + 1}`, n])),
      "Loki's show starting": LOKI_STEPS.waking,
      "Loki's club raised": LOKI_STEPS.club,
      "Loki revving": LOKI_STEPS.rev,
      "Loki's ring before the jaws": LOKI_STEPS.ring
    };
    for (const [name, n] of Object.entries(tells)) note(name, n);
    for (const [name, n] of Object.entries(tells)) expect({ name, n, fair: n >= FAIR }).toEqual({ name, n, fair: true });
  });
});

/** He is put on what gives way and left there: steps from the first it trembles (`soon`) to the step he loses a heart. */
async function givesWay(id: string, put: (p: Play) => void, hold?: (p: Play) => boolean) {
  const def = await loadLevel(id);
  const p = newPlay(def, optsFor(def));
  put(p);
  const pilot = hold ? autopilot(routeOf(id) ?? []) : null;
  let held = !hold;
  let first = -1;
  const h0 = p.hearts;
  for (let k = 0; k < 6000; k++) {
    held ||= !!hold?.(p);
    stepPlay(p, !held && pilot ? (pilot(p) ?? NONE) : NONE);
    if (held && first < 0 && def.grounds?.stands?.(p.grounds!.state, p.t)?.some((s) => s.soon)) first = p.t;
    if (p.hearts < h0) return { first, bite: p.t, lead: first < 0 ? -1 : p.t - first };
  }
  return { first, bite: -1, lead: -1 };
}
const putAt = (x: number, y: number, fall = false) => (p: Play) => {
  const at = fall ? null : p.map.surfaceBelow(x, y);
  placeBody(p.body, x, at ?? y);
  if (at === null) p.body.onGround = false;
};

describe("what gives way under him trembles at least half a second before he is in the water", () => {
  for (const [name, id, put, hold] of [
    ["a lily pad (Østensjøvannet)", "ostensjovannet", putAt(712, 250)],
    ["a bundle of balsa (Bygdøy)", "bygdoy", putAt(2112, 200)],
    ["the heron (Østensjøvannet)", "ostensjovannet", putAt(HERON.x + 1, HERON.y - 20, true)],
    ["the stone that sinks (Gamlebyen)", "gamlebyen", () => {}, (p: Play) => (p.grounds!.state as { on: (number | null)[] }).on.some((on) => on !== null)]
  ] as const)
    test(name, async () => {
      const got = await givesWay(id, put, hold);
      note(name, got.lead, got.first, got.bite);
      expect({ name, ...got, fair: got.lead >= FAIR }).toEqual({ name, ...got, fair: true });
    }, 60_000);
});

describe("a boss whose opening closes by its own clock shows it closing at least half a second before its touch hurts again (order 118)", () => {
  const far = { x: 0, y: 0, w: 10, h: 14, vx: 0, vy: 0, onGround: true } as never;
  test("Loki: his pose and his reel each end in the strut, and the warning comes first", async () => {
    const def = await loadLevel("encore");
    const boss = def.boss as Boss<Loki>;
    for (const [phase, hits, length] of [["pose", 0, LOKI_STEPS.pose], ["reel", 1, LOKI_STEPS.reel], ["pose", 2, LOKI_STEPS.pose]] as const) {
      const s = boss.create();
      Object.assign(s, { phase, since: 1000, hits, round: 1, x: (s.def.x0 + s.def.x1) / 2 });
      // He stands on the stage clear of him (off it, the show would wait for him).
      const him = { ...(far as object), x: s.x + 60, y: s.def.floor - 14 } as never;
      let first = -1;
      let bite = -1;
      for (let t = 1001; t < 1000 + length + 5 && bite < 0; t++) {
        boss.step(s, t, him);
        if (s.phase === "strut") bite = t;
        else if (first < 0 && closing(s, t) > 0) first = t;
      }
      note("loki", phase, hits, bite - first);
      expect({ phase, hits, first, bite, lead: bite - first, fair: bite - first >= FAIR && bite - first === CLOSING }).toEqual({ phase, hits, first, bite, lead: bite - first, fair: true });
    }
  });
  test("the plough: stuck in the bank or resting at the far end, it drives again, and the warning comes first", async () => {
    const def = await loadLevel("nabolaget");
    const boss = def.boss as Boss<Plough>;
    for (const [phase, length] of [["stuck", PLOUGH_STEPS.stuck], ["rest", PLOUGH_STEPS.rest]] as const) {
      const s = boss.create();
      Object.assign(s, { phase, since: 1000, hits: 0, x: s.def.rounds[0].x1 });
      let first = -1;
      let bite = -1;
      for (let t = 1001; t < 1000 + length + 5 && bite < 0; t++) {
        boss.step(s, t, far);
        if (s.phase === "drive") bite = t;
        else if (first < 0 && catching(s, t) > 0) first = t;
      }
      note("plough", phase, bite - first);
      expect({ phase, first, bite, lead: bite - first, fair: bite - first === CATCHING && CATCHING >= FAIR }).toEqual({ phase, first, bite, lead: bite - first, fair: true });
    }
  });
});
