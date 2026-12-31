import { CLASSIC, PLAYER, type Feel } from "@larshansen/pixelkit/config";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { autopilot, type Move } from "./bot";
import { LANGS, LETTERS, NONE, PLANT, bossLine, buttons, look, notched, shotOf, signLines, signsOf, snapped } from "./framewalk";
import { newPlay, stepPlay } from "./play";
import { SHIELD_RULES } from "./shield";
import { ORDER, loadLevel } from "../levels/index";
import * as ROUTES from "../levels/routes";
import type { Insets } from "../render/pad";
import { NAME, NEAR, blockAt, homeOf, isAt, isTurned, needs, reader, stayOf, wholeOf, type Place, type Rect, type Room, type Sign } from "../render/read";
import type { Box } from "../render/say";
import { typeAt } from "../render/readtype";

// Order 135 (ADR 0114): a sign's words along every level's route, on the page's own camera, in the place the page puts them: whether they lie
// over him or anything he needs, how long each stands, and what cuts one short. For `render/read.test.ts`, and for the tables of
// `apps/viking/tools/review/o135/` (`READ=1 bun test src/render/read.test.ts` prints them).

/** The screens (the suite's six first): each phone upright and on its side, with a browser's bars up too, the smallest phones; a tablet and two desktops with keys. */
export const READ_AT: { name: string; w: number; h: number; dpr: number; safe?: Insets; keys?: boolean }[] = [
  { name: "iPhone", w: 390, h: 844, dpr: 3, safe: notched(390, 844) },
  { name: "Android", w: 360, h: 800, dpr: 3 },
  { name: "small", w: 360, h: 640, dpr: 3 },
  { name: "iPhone, side", w: 844, h: 390, dpr: 3, safe: notched(844, 390) },
  { name: "small, side", w: 667, h: 375, dpr: 2 },
  { name: "desktop", w: 1280, h: 720, dpr: 1, keys: true },
  { name: "iPhone, no notch", w: 390, h: 844, dpr: 3 },
  { name: "iPhone, bars up", w: 390, h: 664, dpr: 3 },
  { name: "Pixel", w: 412, h: 915, dpr: 2.625 },
  { name: "Android, side", w: 800, h: 360, dpr: 3 },
  { name: "Pixel, side", w: 915, h: 412, dpr: 2.625 },
  { name: "tablet", w: 1024, h: 768, dpr: 2 },
  { name: "large desktop", w: 1920, h: 1080, dpr: 1, keys: true }
];

/** One sign's words on one screen in one language. */
export interface Told {
  level: string;
  sign: number;
  screen: string;
  lang: string;
  /** The step he was first at it; the step its words came up (-1: never); how many steps they were seen; how many it takes to read them. */
  at: number;
  from: number;
  up: number;
  whole: number;
  place: Place | "";
  moved: boolean;
  /** Steps they were out of the way, and how many times they went. */
  away: number;
  times: number;
  /** What they stepped out of the way of, the times it did. */
  why: Record<string, number>;
  /** What ended them the last time: their `time`, the `next` sign, a `warning` before they could have been read, a `boss`, the route's `end`, or `away` too long. */
  end: string;
  /** Steps they lay over what he needs (`needs`), his next landing, by what (none wanted); how many different coins far from him. */
  over: Record<string, number>;
  coins: number;
  rows: number;
  /** How often they jumped (moved a pixel or more where they stood, between two frames they were seen in; not to the other place). */
  jumps: number;
  /** Steps a ledge lay behind them while he stood still at the sign. */
  rested: number;
}

const meet = (p: Box, q: Box) => p.x0 < q.x1 && q.x0 < p.x1 && p.y0 < q.y1 && q.y0 < p.y1;

function playOf(def: Awaited<ReturnType<typeof loadLevel>>, id: string, feel: Feel) {
  const i0 = ORDER.indexOf(id);
  const p = newPlay(def, { pole: i0 > ORDER.indexOf("holmenkollen"), shield: SHIELD_RULES, hasShield: i0 > ORDER.indexOf("bygdoy"), feel });
  const pilot = autopilot((feel === SNAPPY ? ROUTES.SNAPPY_OWN[id] : undefined) ?? (ROUTES as unknown as Record<string, Move[]>)[`${id.toUpperCase()}_ROUTE`]);
  return { p, pilot };
}

/** Where he lands along the route, by the step: his feet's place then; and the steps he comes to a sign at (`ats`). */
function landings(def: Awaited<ReturnType<typeof loadLevel>>, id: string, feel: Feel) {
  const { p, pilot } = playOf(def, id, feel);
  const signs = signsOf(p);
  const ats: number[] = [];
  const out: { n: number; x: number; y: number }[] = [];
  let air = 0;
  for (let n = 0; n < 60 * 400 && p.runeAt === null; n++) {
    const k = pilot(p);
    if (!k) break;
    stepPlay(p, k);
    const b = p.body;
    if (signs.some((q) => isAt(b.x + PLAYER.w / 2, b.y + PLAYER.h, q)) && !(ats[ats.length - 1] > n - 60)) ats.push(n);
    if (b.onGround && air >= 6) out.push({ n, x: b.x + PLAYER.w / 2, y: b.y + PLAYER.h });
    air = b.onGround ? 0 : air + 1;
  }
  return { lands: out, ats };
}

/** One level's signs along its route with one body, on each screen in each language. */
export async function readWalk(id: string, feel: Feel = CLASSIC, screens = READ_AT): Promise<Told[]> {
  const def = await loadLevel(id);
  const { lands, ats } = landings(def, id, feel);
  const { p, pilot } = playOf(def, id, feel);
  const signs = signsOf(p);
  const all: Told[] = [];
  const views = screens.map((q) => {
    const fresh = () => Object.assign(shotOf(q.w, q.h, q.dpr, "", q.safe ?? NONE, !!def.closer), { keys: q.keys });
    const s = fresh();
    return {
      q,
      fresh,
      s,
      type: typeAt(s.unit, q.dpr, LETTERS),
      said: LANGS.map((lang) => ({ lang, read: reader(), told: new Map<number, Told>(), coins: new Map<number, Set<unknown>>(), box: null as Box | null, place: "", named: 0 }))
    };
  });
  let boss: { until: number } | null = null;
  let gift = -Infinity;
  let land = 0;
  for (let n = 0; n < 60 * 400 && p.runeAt === null; n++) {
    const k = pilot(p);
    if (!k) break;
    const ev = stepPlay(p, k);
    const b = p.body;
    const cx = b.x + PLAYER.w / 2;
    const feet = b.y + PLAYER.h;
    if (bossLine(p, ev)) boss = { until: n + 180 };
    if (ev.gift) gift = n;
    const cut = (!!boss && n <= boss.until) || n - gift < 300;
    const sg = signs.find((q) => isAt(cx, feet, q));
    while (land < lands.length && lands[land].n < n) land++;
    // What he needs to see now (`needs`), and besides where he will land next on this route, if within the time of a jump.
    // Nobody speaks nor will within four seconds: no camera to follow (it is put on him again when it is time, and has eased by then).
    const quiet = !sg && !views.some((v) => v.said.some((l) => l.read.turn || l.read.next));
    if (quiet) {
      // Past the last sign and all said: the rest of the route says nothing more.
      if (n > (ats[ats.length - 1] ?? 0) + 60) break;
      const soon = ats.some((a) => a >= n && a - n < 240);
      for (const v of views)
        if (soon) look(v.s, p);
        else if (v.s.cam) v.s = v.fresh();
      continue;
    }
    const need = needs(p, b);
    const next = lands[land];
    const landing: [string, Rect] | null = next && next.n - n < 36 ? ["his next landing", { x: next.x - PLAYER.w, y: next.y - 1, w: 2 * PLAYER.w, h: 5 }] : null;
    // Each sign's words once a step, whoever asks.
    const words = sg ? signLines(def, sg.i) : [];
    const touch = !!sg && !!def.signs[sg.i]?.touch;
    for (const v of views) {
      look(v.s, p);
      const u = v.s.unit;
      const cam = v.s.cam!;
      const on = (q: Box, r: Rect, more = 0) => (r.x - cam.x - more) * u < q.x1 && q.x0 < (r.x - cam.x + r.w + more) * u && (r.y - cam.y - more) * u < q.y1 && q.y0 < (r.y - cam.y + r.h + more) * u;
      const room: Room = { w: v.q.w, h: v.q.h, left: v.s.safe.left, right: v.s.safe.right, bar: v.s.bar * u, unit: u, pad: buttons(v.s, p).map((r) => ({ x0: r.x, y0: r.y, x1: r.x + r.w, y1: r.y + r.h })) };
      const home = homeOf(room, v.type);
      v.said.forEach((l, li) => {
        const sign: Sign | null = sg ? { i: sg.i, lines: words[touch ? li * 2 + (v.q.keys ? 1 : 0) : li], turned: isTurned(id, sg.i, home), warns: def.signs[sg.i]?.warns, quiet: def.signs[sg.i]?.quiet } : null;
        if (!sign && !l.read.turn && !l.read.next) return;
        let rested = false;
        const met = (place: Place, lines: readonly string[], near: boolean, rests: boolean) => {
          rested = rests;
          const { all: box } = blockAt(place, lines, room, v.type);
          return PLANT !== "deaf" && need.some(([what, r]) => !(rests && what === "a ledge") && on(box, r, near ? NEAR : 0));
        };
        // The place's name: up for its 165 steps, or going from its 75th for a sign that waits.
        if (l.read.next && n >= NAME.least && !l.named) l.named = n + NAME.going;
        const was = l.read.turn;
        const seen = was?.seen ?? 0;
        const up = l.read.step({ at: sign, steps: n, cut, wait: n < Math.min(165, l.named || 165), still: Math.abs(b.vx) < 0.1 && b.onGround, rides: Math.abs(p.lastGround.x - b.x - PLAYER.w / 2) > 1, home, met });
        if (sign && !l.told.has(sign.i)) l.told.set(sign.i, { level: id, sign: sign.i, screen: v.q.name, lang: l.lang, at: n, from: -1, up: 0, whole: wholeOf(sign.lines), place: "", moved: false, away: 0, times: 0, why: {}, end: "", over: {}, coins: 0, rows: 0, jumps: 0, rested: 0 });
        const turn = l.read.turn;
        if (was && was !== turn) l.told.get(was.sign.i)!.end = cut ? "boss" : seen + 1 >= stayOf(was.sign.lines) ? "time" : was.away ? "away" : seen + 1 < wholeOf(was.sign.lines) && l.read.next?.warns ? "warning" : "next";
        if (!turn) return;
        const t = l.told.get(turn.sign.i)!;
        if (t.from < 0) Object.assign(t, { from: n, place: turn.place });
        t.moved ||= turn.moved;
        if (!up) {
          t.away++;
          if (turn.away === 1) {
            t.times++;
            const { all: box } = blockAt(turn.place, turn.sign.lines, room, v.type);
            for (const what of new Set(need.filter(([, r]) => on(box, r)).map((q) => q[0]))) t.why[what] = (t.why[what] ?? 0) + 1;
          }
          return;
        }
        t.up++;
        const { all: box, lines } = blockAt(up.place, up.sign.lines, room, v.type);
        t.rows = Math.max(t.rows, lines.length);
        if (l.box && l.place === `${up.sign.i} ${up.place}` && Math.max(Math.abs(l.box.x0 - box.x0), Math.abs(l.box.y0 - box.y0)) >= 1) t.jumps++;
        Object.assign(l, { box, place: `${up.sign.i} ${up.place}` });
        // While he stands reading at the sign, a ledge may lie behind (`rests`): counted apart.
        for (const [what, r] of landing && !rested ? [...need, landing] : need) if (on(box, r)) rested && what === "a ledge" ? t.rested++ : (t.over[what] = (t.over[what] ?? 0) + 1);
        const coins = l.coins.get(turn.sign.i) ?? l.coins.set(turn.sign.i, new Set()).get(turn.sign.i)!;
        for (const c of p.skilling) if (c.at === null && on(box, c.box)) coins.add(c);
        t.coins = coins.size;
      });
    }
  }
  for (const v of views)
    for (const l of v.said)
      for (const t of l.told.values()) {
        if (t.from >= 0 && !t.end) t.end = "end";
        all.push(t);
      }
  return all;
}

/**
 * Him standing at each sign of a level, at either end of where it speaks and under it, facing it, the camera on him, on every screen in
 * each language: where the words cannot stand on the screen (off its safe sides, under the bar, over a control, past its foot), or have no
 * place clear of what he needs there but the ledges, which he does not while he stands reading (`none`).
 */
export async function standing(id: string, screens = READ_AT): Promise<{ off: string[]; none: string[] }> {
  const def = await loadLevel(id);
  const { p } = playOf(def, id, SNAPPY);
  const off: string[] = [];
  const none: string[] = [];
  const all = screens.map((q) => ({ q, s: Object.assign(shotOf(q.w, q.h, q.dpr, "", q.safe ?? NONE, !!def.closer), { keys: q.keys }) }));
  for (const sg of signsOf(p))
    for (const [dx, facing] of [[-27, 1], [0, 1], [0, -1], [27, -1]] as const) {
      Object.assign(p.body, { x: sg.x + dx - PLAYER.w / 2, y: sg.bottom - PLAYER.h, vx: 0, vy: 0, onGround: true, facing });
      const need = needs(p, p.body);
      for (const { q, s } of all) {
        const cam = snapped(s, p, p.body);
        const u = s.unit;
        const type = typeAt(u, q.dpr, LETTERS);
        const pad = buttons(s, p).map((r) => ({ x0: r.x, y0: r.y, x1: r.x + r.w, y1: r.y + r.h }));
        const room: Room = { w: q.w, h: q.h, left: s.safe.left, right: s.safe.right, bar: s.bar * u, unit: u, pad };
        const home = homeOf(room, type);
        for (const lines of signLines(def, sg.i)) {
          const clear = (["sky", "foot"] as const).filter((place) => {
            const { box, all } = blockAt(place, lines, room, type);
            if (box.x0 < s.safe.left + 6 - 0.01 || box.x1 > q.w - s.safe.right - 6 + 0.01 || box.y0 < room.bar || box.y1 > q.h - s.safe.bottom || pad.some((r) => meet(box, r))) off.push(`${id} ${sg.i}, ${q.name}, ${place}: "${lines[0]}"`);
            return !need.some(([what, r]) => what !== "a ledge" && meet(all, { x0: (r.x - cam.x - NEAR) * u, y0: (r.y - cam.y - NEAR) * u, x1: (r.x - cam.x + r.w + NEAR) * u, y1: (r.y - cam.y + r.h + NEAR) * u }));
          });
          const may = home === "sky" || isTurned(id, sg.i, home) ? clear : clear.filter((c) => c === "foot");
          if (!may.length) none.push(`${sg.i} ${q.name}`);
        }
      }
    }
  return { off, none: [...new Set(none)] };
}
