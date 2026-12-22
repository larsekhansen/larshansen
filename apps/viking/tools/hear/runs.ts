// What sounded when in a sloppy run (order 70): the sloppy player (`tools/review/sloppy.ts`) plays a level as it does for the run
// files, unchanged; through its step hook (`__onStep`, which it already calls after every step of the run itself) the page's answers
// are attached as the page attaches them, and every sound they ask for is written down with the step it was asked at. Nothing it
// does writes to the play: `render/feel.ts` only reads it (its test holds that), the kit's footsteps keep their own count, and the
// encore's music reads Loki's state. The record is then played into the real synth by `replay` (`hear.ts`).
//
// What is the page's and is copied here, because the page itself (`src/main.ts`) needs a browser: its `react`, which plays the
// kit's named sounds for the rules' events (`kitSounds` below, line for line; `hear.test.ts` holds that every `sfx.play` in
// `main.ts` is named here), the bells of a chime after a rune, and the card's sounds a flight after the rune. The answers' own
// sounds are `feel`'s real `react` and `step`, the footsteps (by his stride, as the page asks since order 72) and the jump the kit's real `afterStep`, the tune the encore's real music.
// Not in the record: the arrival's thud and the door he came in by (the first second of a level, alone), the map's sounds, the sound
// switch (always on), and a slow frame (the page asks the music once a frame, here once a step: on a phone that keeps up, the same).

import type { Voice } from "@larshansen/pixelkit/sfx";

/** A sound asked for at step `n` of the run: a kit sound by name (and its note), a voice of `feel`'s by name, or parts (the tune's). */
export interface Call {
  n: number;
  kit?: string;
  note?: number;
  voice?: string;
  parts?: readonly Voice[];
  /** Where it was heard (order 119, the page's pan): to a side and how much quieter; none in the middle. */
  at?: { pan: number; db: number };
  /** Who asked: the page's `react` (kit), `feel`, the footsteps and jump (`scene`), the tune, the card. */
  by: "kit" | "feel" | "scene" | "tune" | "card";
}

export interface Log {
  level: string;
  seed: number;
  k: number;
  outcome: string;
  steps: number;
  calls: Call[];
  /**
   * Since order 80, what the score reads of the play: at a step, his x (world pixels), his lives, and whether the level's boss is in
   * its fight (1) and beaten (1); every tenth of a second and wherever one of them changes. Records before it have none.
   */
  track?: [n: number, x: number, lives: number, awake: number, beaten: number, y?: number][];
}

const HERE = import.meta.dir;
const REVIEW = `${HERE}/../review`;
const SRC = `${HERE}/../../src`;
const KIT = `${HERE}/../../../../packages/pixelkit/src`;

/** The page's `react` (`src/main.ts`): the kit's named sounds for the rules' events, as it plays them. */
export function kitSounds(ev: Record<string, any>, p: any, play: (name: string, note?: number, at?: Call["at"]) => void, at: (x: number) => Call["at"] = () => undefined) {
  // Since order 119 the world's things heard where they are, as feel's `heard` and `bossHeard` play them (`game/score/pan.ts`).
  const mid = (l: { x: number; w: number }) => at(l.x + l.w / 2);
  if (ev.loaded !== null) play("door", 0, mid(p.cannons[ev.loaded]));
  if (ev.fired !== null) play("cannon", 0, mid(p.cannons[ev.fired]));
  if (ev.flag !== null) play("flag", 0, at(p.flags[ev.flag].x));
  if (ev.bell !== null && (p.def.timed[ev.bell].note ?? 0) >= 0) play("bell", p.def.timed[ev.bell].note ?? ev.bell, mid(p.def.timed[ev.bell]));
  if (ev.bleat) {
    const x = p.body.x + 5;
    const near = p.sheep.reduce((b: number, s: { x: number }) => (b === x || Math.abs(s.x - x) < Math.abs(b - x) ? s.x : b), x);
    play("bleat", 0, at(near));
  }
  if (ev.drum !== null) play("stomp", 0, mid(p.drums[ev.drum]));
  if (ev.coin !== null) play("coin", ev.coin);
  if (ev.life) play("life");
  if (ev.bench !== null) play("bench");
  if (ev.gift) play("fanfare");
  const box = p.troll && p.def.trollRules?.box(p.troll);
  const boss = box ? box.x + box.w / 2 : p.boss ? p.boss.rules.top(p.boss.state).x : NaN;
  if (ev.troll) {
    const sound: Record<string, string> = { wake: "gate", slam: "cannon", stone: "fanfare" };
    if (sound[ev.troll]) play(sound[ev.troll], 0, at(boss));
  }
  if (ev.boss) {
    const sound: Record<string, string> = { wake: "gate", slam: "cannon", line: "stomp", beaten: "fanfare" };
    if (sound[ev.boss]) play(sound[ev.boss], 0, at(boss));
  }
  // A first visit: the bracteate is not yet his, so taking it sounds.
  if (ev.bracteate && p.bracteate) play("gold");
  if (ev.rune && p.rune) {
    play("pickup", p.def.rune);
    if (p.def.flourish && !p.def.chime) play("hurra");
  }
}
/** Every name `kitSounds` and the card can play, for the test that holds it to `main.ts`. */
export const KIT_IN_REACT = ["door", "cannon", "flag", "bell", "bleat", "stomp", "coin", "life", "bench", "dash", "fanfare", "gate", "gold", "pickup", "hurra", "clear", "over", "land"];

/** The page's step from the rune to its card (`FLIGHT_STEPS` in `src/main.ts`). */
export const FLIGHT_STEPS = 50;
/** The cards that lift a line's glamour as the line's last rune is taken (`render/finish.ts`): played here as the loudest case. */
const LIFTS = new Set(["nabolaget", "gamlebyen"]);

let loaded: any = null;
async function load() {
  if (loaded) return loaded;
  const score = await import(`${SRC}/game/score/heard.ts`);
  const common = await import(`${REVIEW}/common.ts`);
  const sloppy = await import(`${REVIEW}/sloppy.ts`);
  const feel = await import(`${SRC}/render/feel.ts`);
  const paint = await import(`${KIT}/paint.ts`);
  const scene = await import(`${KIT}/scene.ts`);
  const config = await import(`${KIT}/config.ts`);
  const pan = await import(`${SRC}/game/score/pan.ts`);
  return (loaded = { common, sloppy, feel, paint, scene, config, score, pan });
}

/** The sloppy player's run of `id` on `seed` with timing errors of +-k steps, and every sound asked for in it. */
export async function sloppyLog(id: string, seed: number, k: number): Promise<Log> {
  const { common, sloppy, feel, paint, scene, config, score, pan } = await load();
  const entry = common.LEVELS.find((l: any) => l[0] === id);
  if (!entry) throw new Error(`no level ${id}`);
  const [, def, moves] = entry;
  const pole = common.POLE.has(id);
  const ref = sloppy.reference(def, moves, pole);
  const calls: Call[] = [];
  const track: NonNullable<Log["track"]> = [];
  let n = 0;
  const parts = new Map<unknown, string>(Object.entries(feel.VOICES).map(([name, v]) => [v, name]));
  const sound = (by: Call["by"]) => ({
    muted: false,
    play: (name: string, note?: number, at?: Call["at"]) => void calls.push({ n, kit: name, ...(note === undefined ? {} : { note }), ...(at ? { at } : {}), by }),
    voice: (v: readonly Voice[], _vary?: boolean, at?: Call["at"]) => {
      const name = parts.get(v);
      calls.push({ n, ...(name ? { voice: name } : { parts: v.map((x) => [...x] as unknown as Voice) }), ...(at ? { at } : {}), by });
    },
    toggleMute: () => false
  });
  const kit = sound("kit");
  const fe = feel.createFeel({ sfx: sound("feel") });
  const steps = sound("scene");
  const tune = sound("tune");
  // The view a 1920 x 1080 screen shows at 5 (the sloppy player's own), on him: what `feel` hears only when it is seen.
  const view = paint.view;
  view.w = 385;
  view.h = 207;
  const footState = { moved: false, walk: 0, stride: 0 };
  let intent: any = null;
  let cur: any = null;
  let runeAt: number | null = null;
  const g = globalThis as any;
  const keep = { trace: g.__trace, onStep: g.__onStep };
  g.__trace = { push: (out: any) => void (intent = out) };
  g.__onStep = (p: any, ev: any) => {
    if (p !== cur) {
      cur = p;
      fe.reset(p);
    }
    const cx = p.body.x + config.PLAYER.w / 2;
    view.camX = Math.round(cx + p.body.facing * 22 - view.w / 2);
    view.camY = Math.round(p.body.y + config.PLAYER.h - view.h / 2);
    fe.react(p, ev, id === "holmenkollen" && ev.rune, false, false);
    fe.step(p, n);
    scene.afterStep(footState, p.body, intent, ev.step, steps, feel.strideSteps);
    kitSounds(ev, p, kit.play, (x) => pan.whereOf(x, view.camX, view.w));
    if (ev.over) calls.push({ n, kit: "over", by: "card" });
    if (ev.boss === "gone") calls.push({ n, kit: "clear", by: "card" });
    if (ev.rune && p.rune) runeAt = n;
    if (p.def.music) p.def.music(tune, p.boss?.state ?? null, p.t);
    // Since order 93 his height too (a place's sound is heard across and up or down).
    const now: [number, number, number, number, number, number] = [n, Math.round(p.body.x), p.lives, score.awake(p) ? 1 : 0, score.beaten(p) ? 1 : 0, Math.round(p.body.y)];
    const last = track.at(-1);
    if (!last || n % 6 === 0 || now[2] !== last[2] || now[3] !== last[3] || now[4] !== last[4]) track.push(now);
    n++;
    fe.before(p, n);
  };
  let res: any;
  try {
    res = sloppy.sloppyRun(id, def, moves, ref, { k, drop: 0, overhold: 0, seed, pole });
  } finally {
    g.__trace = keep.trace;
    g.__onStep = keep.onStep;
  }
  // After the rune: a chime's bells one after another, then the card (a flight of 50 steps, or the flourish's length).
  if (runeAt !== null) {
    const chime: number[] | undefined = def.chime;
    if (chime) for (let i = 1; i <= chime.length; i++) calls.push({ n: runeAt + 14 * i, kit: "bell", note: chime[i - 1], by: "kit" });
    const card = runeAt + Math.max(FLIGHT_STEPS, def.flourish ?? 0);
    calls.push({ n: card, kit: "clear", by: "card" });
    if (LIFTS.has(id)) calls.push({ n: card, voice: "lifted", by: "card" });
  }
  return { level: id, seed, k, outcome: res.outcome, steps: res.steps, calls, track };
}
