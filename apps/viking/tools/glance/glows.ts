// Every glow after dark, frame by frame (order 50): whether a look's glow keeps one colour through its beat. After dusk each invader
// gets a soft glow of its own neon under its outline (`glows` in `src/alive/glamour.ts`), made once a shape; until order 50 its
// colour was the commonest of the glamour's colours in each frame, so a gull whose wing beat changed which neon was commonest glowed
// another colour on every frame of it, with reduced motion too. Three passes, each a list of what changes within one state:
//
//   census   every look in every level it is met in (`census(true)`, as the figures' page and `alive/natural.test.ts` walk it): its
//            idle, moving and wind-up frames, each frame's glow as the page works it out, and the glamour's colours summed over
//            each state's frames (to choose a steady glow by numbers)
//   play     every level and the encore played by its scripted route, every step, with reduced motion and without: every enemy,
//            what is thrown, the troll and the bosses drawn through `outlined` as the page draws them (on a document whose canvases
//            draw nothing), each shape's glow worked out as `glows` works it out; grouped by the thing and its state (an enemy's
//            wind-up, moving or still, a jumper in its leap; a boss's phase and hits)
//   lights   every light each scene registers after dark (`src/render/lightcensus.ts`) at sixteen steps of the clock (every eighth
//            from 600), under its own sky and at night, with reduced motion and without: a place whose light changes colour or size
//            from step to step, or is lit in two runs or more (it blinks; a thing that moves past a place twice shows so too: read it)
//
//   bun tools/glance/glows.ts [--root=<checkout>] [--part=census,play,lights] [--levels=a,b] [--all]
//
// `--root` runs it on another checkout's code (origin/main's archive, for before and after); `--all` prints every row, not only
// those that change.

import { resolve } from "node:path";

const args = process.argv.slice(2);
const opt = (name: string) => args.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];
const ROOT = resolve(opt("root") ?? `${import.meta.dir}/../../../..`);
const PARTS = (opt("part") ?? "census,play,lights").split(",");
const ONLY = opt("levels")?.split(",");
const ALL = args.includes("--all");
const V = `${ROOT}/apps/viking/src`;

const { ENEMY, ROLES } = await import(`${ROOT}/packages/pixelkit/src/palette`);
const { view, target, ctx } = await import(`${ROOT}/packages/pixelkit/src/paint`);
const { skyFor } = await import(`${ROOT}/packages/pixelkit/src/oslo`);
const { LEANS, NEON_A, leanFor } = await import(`${V}/alive/glamour`);
const NAMES: Record<string, string> = Object.fromEntries(Object.entries(ENEMY as Record<string, string>).map(([k, v]) => [v, k]));
const nm = (c: string) => NAMES[c] ?? c;
const GLAMOUR = new Set<string>(ROLES.glamour as string[]);
const wanted = (id: string) => !ONLY || ONLY.includes(id);

/** The glow `glows` makes for a shape: the one its drawing asked for (order 50), else the commonest of the glamour's colours in it, else the level's first neon. */
function hueOfKey(key: string, asked: string | undefined, first: string): string {
  if (asked) return asked;
  const area = new Map<string, number>();
  for (const m of key.matchAll(/(#[0-9a-f]{6})-?\d+,-?\d+,(\d+),(\d+);/g)) if (GLAMOUR.has(m[1])) area.set(m[1], (area.get(m[1]) ?? 0) + +m[2] * +m[3]);
  let hue = first;
  let most = 0;
  for (const [c, a] of area) if (a > most) [hue, most] = [c, a];
  return hue;
}

// --- census ----------------------------------------------------------------------------------------------------------------
if (PARTS.includes("census")) {
  const { census } = await import(`${V}/alive/census`);
  const looks = await census(true);
  console.log("census: each look in every level it is met, each state's frames' glow (* asked by its drawing), and the glamour's colours summed over the state");
  let changing = 0;
  for (const [key, l] of Object.entries(looks) as [string, any][]) {
    const level = key.split("@")[1];
    if (!wanted(level)) continue;
    const lean = LEANS[level] ?? {};
    const first = lean[NEON_A] ?? NEON_A;
    const rows: string[] = [];
    let changes = false;
    for (const [state, frames] of [["idle", l.idle], ["move", l.move], ["windup", l.windup ? [l.windup] : []]] as [string, any[]][]) {
      if (!frames.length) continue;
      const sum = new Map<string, number>();
      const hues = frames.map((d: any) => {
        const area = new Map<string, number>();
        for (const r of d.rects) if (!r.plain && GLAMOUR.has(r.c)) area.set(r.c, (area.get(r.c) ?? 0) + r.w * r.h);
        for (const [c, a] of area) sum.set(c, (sum.get(c) ?? 0) + a);
        if (d.glow) return `${nm(d.glow)}*`;
        let hue = first;
        let most = 0;
        for (const [c, a] of area) if (a > most) [hue, most] = [c, a];
        return nm(hue);
      });
      const steady = new Set(hues).size === 1;
      if (!steady) changes = true;
      rows.push(`${steady ? " " : "!"}${state}: ${hues.join(" ")} [${[...sum].sort((a, b) => b[1] - a[1]).map(([c, a]) => `${nm(c)} ${a}`).join(", ")}]`);
    }
    if (changes) changing++;
    if (changes || ALL) console.log(`  ${changes ? "CHANGES" : "steady "} ${key.padEnd(32)} ${rows.join(" | ")}`);
  }
  console.log(`census: ${changing} of ${Object.keys(looks).length} looks in their levels have a glow that changes within a state\n`);
}

// --- play ------------------------------------------------------------------------------------------------------------------
if (PARTS.includes("play")) {
  const { newPlay, stepPlay } = await import(`${V}/game/play`);
  const { autopilot } = await import(`${V}/game/bot`);
  const { windingUp, leap } = await import(`${V}/game/enemies`);
  const { SHIELD_RULES } = await import(`${V}/game/shield`);
  const { BUILT, loadLevel } = await import(`${V}/levels/index`);
  const ROUTES = await import(`${V}/levels/routes`);
  await import(`${V}/render/feel`);
  const { drawEnemy, drawShot } = await import(`${V}/render/pickups`);
  const { outlined, freshRings, forgetShapes, invaders, THROWN } = await import(`${V}/render/sprite`);
  const { moving, clock } = await import(`${V}/alive/parts`);
  const g = globalThis as { document?: unknown };
  const was = { document: g.document, view: { ...view }, ctx: ctx() };
  const nothing = () => ({ fillStyle: "", strokeStyle: "", globalAlpha: 1, globalCompositeOperation: "source-over", fillRect() {}, clearRect() {}, drawImage() {}, strokeRect() {}, beginPath() {}, fill() {}, rect() {} });
  g.document = { createElement: () => { const c = { width: 0, height: 0, ctx: nothing(), getContext: () => c.ctx }; return c; } };
  target(nothing() as unknown as CanvasRenderingContext2D);
  const POLE = new Set(["akerselva", "nordmarka", "stortinget", "ekeberg", "nabolaget", "bygdoy", "vigelandsparken", "korketrekkeren", "ostensjovannet", "bjorvika", "gamlebyen", "encore"]);
  const scenes = [...BUILT.map((s: { id: string }) => s.id), "encore"].filter(wanted);
  console.log("play: every level and the encore by its route, every step; a thing whose glow changes within one state");
  let changing = 0;
  let things = 0;
  try {
    for (const reduced of [false, true]) {
      for (const id of scenes) {
        const def = await loadLevel(id);
        leanFor(id);
        const first = (LEANS[id] ?? {})[NEON_A] ?? NEON_A;
        forgetShapes();
        const p = newPlay(def, { pole: POLE.has(id), shield: SHIELD_RULES, hasShield: id === "encore" || def.rune > 10 });
        const route = (ROUTES as Record<string, unknown>)[`${id.toUpperCase()}_ROUTE`];
        const pilot = autopilot(route);
        // What each thing glowed in each state: thing -> state -> hue -> steps.
        const seen = new Map<string, Map<string, Map<string, number>>>();
        const note = (thing: string, state: string) => {
          invaders((s: { key: string; hue?: string }, _x: number, _y: number) => {
            const hue = nm(hueOfKey(s.key, s.hue, first));
            const st = seen.get(thing) ?? seen.set(thing, new Map()).get(thing)!;
            const h = st.get(state) ?? st.set(state, new Map()).get(state)!;
            h.set(hue, (h.get(hue) ?? 0) + 1);
          });
        };
        for (let n = 0; n < 60 * 300 && p.run.state !== "done" && p.run.state !== "over"; n++) {
          stepPlay(p, pilot(p));
          const sky = skyFor(new Date(2026, 0, 15, 23), "night");
          const v = { sky, t: p.t, alpha: 1, doors: new Map(), now: new Date(2026, 0, 15, 23), him: { x: p.body.x, y: p.body.y }, flourish: null, facing: p.body.facing, troll: p.troll, flags: [], enemies: p.enemies, boss: p.boss?.state ?? null, cleared: [], runeAt: p.runeAt, grounds: p.grounds?.state ?? null };
          Object.assign(view, { camX: Math.round(p.body.x) - 2000, camXf: Math.round(p.body.x) - 2000, camY: Math.round(p.body.y) - 2000, camYf: Math.round(p.body.y) - 2000, w: 4000, h: 4000, reduced });
          clock.t = p.t;
          p.enemies.forEach((e: any, i: number) => {
            if (!e.alive || e.calm) return;
            freshRings();
            outlined(() => void (def.art.enemy?.(e, v) || drawEnemy(e, p.t)), e, ENEMY.warning);
            const state = [e.def.kind === "thrower" && windingUp(e, p.t) ? "winding up" : "", e.def.kind === "jumper" ? (leap(e, p.t).up > 0 ? "leaping" : "under") : moving(e) ? "moving" : "still"].filter(Boolean).join(", ");
            note(`${e.def.drawAs ?? e.def.look} #${i} (${e.def.kind})`, state);
          });
          for (const s of p.shots) {
            freshRings();
            outlined(() => void (def.art.shot?.(s, v) || drawShot(s)), THROWN);
            note(`thrown by ${p.enemies[s.by]?.def.look ?? "?"}`, "flying");
          }
          if (p.troll) {
            freshRings();
            def.art.troll?.(p.troll, v);
            note("troll", `${p.troll.phase}, ${p.troll.hits} hits`);
          }
          if (p.boss) {
            freshRings();
            def.art.boss?.(p.boss.state, v);
            const b = p.boss.state as { phase?: string; hits?: number };
            note(`boss of ${id}`, `${b.phase ?? "?"}, ${b.hits ?? 0} hits`);
          }
        }
        freshRings();
        for (const [thing, states] of seen) {
          things++;
          const bad = [...states].filter(([, h]) => h.size > 1);
          if (bad.length) changing++;
          if (bad.length || ALL)
            console.log(`  ${bad.length ? "CHANGES" : "steady "} ${reduced ? "reduced" : "motion "} ${id.padEnd(16)} ${thing.padEnd(30)} ${[...states].map(([st, h]) => `${h.size > 1 ? "!" : ""}${st}: ${[...h].map(([c, k]) => `${c} ${k}`).join(", ")}`).join(" | ")}`);
        }
      }
    }
  } finally {
    freshRings();
    forgetShapes();
    leanFor("");
    if (was.document === undefined) delete g.document;
    else g.document = was.document;
    Object.assign(view, was.view);
    target(was.ctx);
  }
  console.log(`play: ${changing} of ${things} things (both motions) have a glow that changes within a state\n`);
}

// --- lights ----------------------------------------------------------------------------------------------------------------
if (PARTS.includes("lights")) {
  const { census } = await import(`${V}/render/lightcensus`);
  const { BUILT, loadLevel } = await import(`${V}/levels/index`);
  await import(`${V}/render/feel`);
  const scenes = [...BUILT.map((s: { id: string }) => s.id), "encore"].filter(wanted);
  console.log("lights: every light a scene registers, at sixteen steps from 600 (every eighth), under its own sky and at night, with reduced motion and without: a light whose colour or size changes");
  let changing = 0;
  for (const reduced of [true, false])
  for (const id of scenes) {
    const def = await loadLevel(id);
    // As `render/lights.test.ts` takes them: the night, and a level's own sky where it has one that is not the night.
    const skies: [string, unknown][] = [["night", skyFor(new Date(2026, 0, 15, 12), "night")]];
    if (def.sky && def.sky !== "night") skies.push(["own", skyFor(new Date(2026, 0, 15, 12), def.sky === "winterday" ? "day" : def.sky)]);
    for (const [skyName, sky] of skies) {
      // Each light by who drew it and where, its colour and size at each step.
      // Each place a light stands (who drew it, its kind, where): what is lit there at each step (two pieces may stand at one place,
      // a bolt's strokes, windows of two layers), and the set of those over the steps. A place lit at some steps only (a moving thing
      // passing) is not a change of colour or size: it counts only where it is lit at every step.
      const by = new Map<string, Set<string>>();
      const steps = 16;
      const lit = new Map<string, number>();
      // At which steps each place was lit: a place lit, then not, then lit again blinks (a thing passing is lit in one run).
      const when = new Map<string, number[]>();
      for (let t = 600; t < 600 + 8 * steps; t += 8) {
        const now = new Map<string, string[]>();
        for (const l of census(id, { ...def, art: withClock(def.art, t, reduced) }, sky as never)) {
          const k = `${l.who} ${l.kind} at ${Math.round(l.x)},${Math.round(l.y)}`;
          (now.get(k) ?? now.set(k, []).get(k)!).push(`${l.colour || "kind"} ${l.w}x${l.h}`);
        }
        for (const [k, ds] of now) {
          (by.get(k) ?? by.set(k, new Set()).get(k)!).add(ds.sort().join(" + "));
          lit.set(k, (lit.get(k) ?? 0) + 1);
          (when.get(k) ?? when.set(k, []).get(k)!).push((t - 600) / 8);
        }
      }
      for (const [k, n] of lit) {
        if (n === steps) continue;
        const at = when.get(k)!;
        const runs = at.filter((i, j) => j === 0 || at[j - 1] !== i - 1).length;
        if (runs > 1) by.set(k, new Set([...by.get(k)!].map((d) => `${d} (lit at ${at.length} of ${steps} steps, in ${runs} runs: it blinks)`)).add("off"));
        else by.delete(k);
      }
      for (const [k, set] of by)
        if (set.size > 1 || ALL) {
          if (set.size > 1) changing++;
          console.log(`  ${set.size > 1 ? "CHANGES" : "steady "} ${reduced ? "reduced" : "motion "} ${id.padEnd(16)} ${skyName.padEnd(6)} ${k}: ${[...set].join(" / ")}`);
        }
    }
  }
  console.log(`lights: ${changing} lights change colour or size from step to step (a level's own drawing at each step; its sky, scenery and water at step 600)\n`);
}

/** A level's drawing with the view's clock set to `t` and reduced motion as asked (the light census draws at step 600, reduced). */
function withClock(art: Record<string, unknown>, t: number, reduced: boolean) {
  const out: Record<string, unknown> = {};
  for (const [k, f] of Object.entries(art))
    out[k] =
      typeof f === "function"
        ? (...a: unknown[]) => {
            view.reduced = reduced;
            return (f as (...a: unknown[]) => unknown)(...a.map((x) => (x && typeof x === "object" && "t" in x && "sky" in x ? { ...(x as object), t } : x)));
          }
        : f;
  return out;
}
