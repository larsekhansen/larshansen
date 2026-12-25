import { beforeEach, describe, expect, test } from "bun:test";
import type { Action, Input } from "@larshansen/pixelkit/input";
import { placeBody } from "@larshansen/pixelkit/physics";
import { viewFor } from "@larshansen/pixelkit/stage";
import { newPlay, stepPlay, type Events, type Play, type PlayIntent } from "../game/play";
import { GAMEPAD_WORDS } from "../game/gamepad";
import { SHIELD_WORDS, SHIELD_RULES } from "../game/shield";
import { loadLevel } from "../levels/index";
import { KART_WORDS } from "../levels/kartArt";
import { createFeel } from "../render/feel";
import { FINISH_WORDS } from "../render/finish";
import { BAR_CAP, giftPlate } from "../render/lettering";
import { width as letterWidth, writes } from "../render/letters";
import { padLayout, type Insets } from "../render/pad";
import { closerView } from "./closer";
import { GIFT, GIFT_WORDS, KINDS, forget, given, giftLayout, type GiftKind } from "./gifts";

// Order 109 (ADR 0091): a gift's moment is the page's. These hold that the rules step as they did, step for step, with the shield's moment
// held by the loop; that a press cuts it short only once its first half second is over and is then swallowed (it does not also jump or
// dash); that it comes once per browser and never on a stepped page; that the card after the ski pole waits for its moment and does not
// say its line again; that its words are the game's own lines and are all in the game's letters; and that it fits every phone.


/** The kit's input without a window: keys held, presses kept until the game's step ends (`createInput`'s own rules). */
function createInput(): Input {
  const held: Record<Action, boolean> = { left: false, right: false, jump: false, up: false, down: false, enter: false, dash: false };
  const started = new Set<Action>();
  return {
    held,
    pressed: (a) => started.has(a),
    press: (a) => void started.add(a),
    hold: (a, down) => {
      if (down && !held[a]) started.add(a);
      held[a] = down;
    },
    endStep: () => started.clear(),
    clear: () => started.clear(),
    pollPad: () => undefined
  } as Input;
}

/** The page's loop (`tick` in main.ts), as `moments.test.ts` has it: held, the moment's clock; else a step, the answers, the hold asked. */
function page(p: Play, voices: string[] = []) {
  const feel = createFeel({ sfx: { voice: (v: unknown) => void voices.push(JSON.stringify(v)) } });
  const input = createInput();
  feel.reset(p);
  feel.arrival(p.def.id, "en", false);
  let stopped = 0;
  let steps = 0;
  const intent = (): PlayIntent => ({ left: input.held.left, right: input.held.right, jumpHeld: input.held.jump, jumpPressed: input.pressed("jump") });
  return {
    feel,
    input,
    /** One tick of the loop: the game's events if it stepped, null if it was held. */
    tick(looped = true): Events | null {
      if (stopped > 0) return void (stopped = feel.wait(stopped, input)), null;
      steps++;
      feel.before(p, steps);
      const ev = stepPlay(p, intent());
      feel.react(p, ev, false, false, false, "key");
      feel.step(p, steps);
      input.endStep();
      if (looped) stopped = feel.stop();
      return ev;
    }
  };
}

/** Bygdøy just short of the prow, walking right to the shield. */
async function prow() {
  const def = await loadLevel("bygdoy");
  const p = newPlay(def, { shield: SHIELD_RULES, hasShield: false });
  placeBody(p.body, p.gift!.x - 30, p.gift!.y + p.gift!.h);
  return p;
}

beforeEach(() => forget());

describe("a gift's moment (order 109, G101)", () => {
  test(`the shield at the prow: the game held ${GIFT.steps} steps with its plate, the rules stepping as without it, step for step`, async () => {
    const held = await prow();
    const bare = await prow();
    const pg = page(held);
    const plain = page(bare);
    pg.input.hold("right", true);
    plain.input.hold("right", true);
    let n = 0;
    let gift = -1;
    const states: string[] = [];
    const bareStates: string[] = [];
    // The same game steps, held or not: the moment adds held ticks between them and changes nothing the rules see.
    let run = false;
    for (let t = 0; bareStates.length < 260 && t < 2000; t++) {
      const ev = pg.tick();
      if (ev) states.push(JSON.stringify([held.t, held.body, held.shield, held.enemies.map((e) => [e.x, e.y])]));
      // The held ticks right after the gift's step (a stomp's or a hit's stop later is not the moment's).
      run = ev ? !!ev.gift : run;
      if (!ev && run) n++;
      if (ev?.gift) gift = states.length;
      if (bareStates.length < states.length) {
        plain.tick(false);
        bareStates.push(JSON.stringify([bare.t, bare.body, bare.shield, bare.enemies.map((e) => [e.x, e.y])]));
      }
    }
    expect(gift).toBeGreaterThan(0);
    expect(n).toBe(GIFT.steps);
    expect(states.slice(0, bareStates.length)).toEqual(bareStates);
    expect(given("shield")).toBe(true);
  });

  test(`a press before ${GIFT.least} steps waits; after them it cuts the moment short and is swallowed: no jump, no dash`, async () => {
    const p = await prow();
    const pg = page(p);
    pg.input.hold("right", true);
    let ev: Events | null = null;
    for (let t = 0; t < 400 && !ev?.gift; t++) ev = pg.tick();
    expect(ev?.gift).toBe(true);
    expect(pg.feel.moments.moment?.kind).toBe("gift");
    expect(pg.feel.moments.quiet()).toBe(true);
    pg.input.hold("right", false);
    pg.input.hold("jump", true);
    pg.input.press("dash");
    let n = 0;
    while (pg.tick() === null) n++;
    expect(n).toBe(GIFT.least);
    expect(pg.feel.moments.moment).toBeNull();
    // The press is gone: the game's first step after has no jump and no dash in it.
    expect(pg.input.pressed("jump")).toBe(false);
    expect(pg.input.pressed("dash")).toBe(false);
    expect(p.body.vy).toBeGreaterThanOrEqual(0);
    expect(p.dash).toBeFalsy();
  });

  test("once per browser: a second shield taken does not hold again; a stepped page stages none and remembers none", async () => {
    const first = await prow();
    const a = page(first);
    a.input.hold("right", true);
    /** The ticks held right after the gift's step. */
    const after = (pg: ReturnType<typeof page>, looped = true) => {
      let run = false;
      let n = 0;
      let gift = false;
      for (let t = 0; t < 600; t++) {
        const ev = pg.tick(looped);
        run = ev ? !!ev.gift : run;
        gift ||= !!ev?.gift;
        if (!ev && run) n++;
      }
      return { n, gift };
    };
    expect(after(a)).toEqual({ n: GIFT.steps, gift: true });
    const again = await prow();
    const b = page(again);
    b.input.hold("right", true);
    expect(after(b)).toEqual({ n: 0, gift: true });
    forget();
    const stepped = await prow();
    const c = page(stepped);
    c.input.hold("right", true);
    expect(after(c, false)).toEqual({ n: 0, gift: true });
    expect(c.feel.moments.moment).toBeNull();
    expect(given("shield")).toBe(false);
  });

  test("the sound falls away and the sting sounds once, after the music has gone; the same sting for every gift", async () => {
    const voices: string[] = [];
    const p = await prow();
    const pg = page(p, voices);
    pg.input.hold("right", true);
    let ev: Events | null = null;
    for (let t = 0; t < 400 && !ev?.gift; t++) ev = pg.tick();
    voices.length = 0;
    let n = 0;
    let at = -1;
    while (pg.tick() === null) {
      n++;
      if (voices.length && at < 0) at = n;
    }
    expect(at).toBe(GIFT.sting);
    expect(voices.length).toBe(1);
    // The feather and the pole play the same.
    for (const k of ["feather", "pole"] as GiftKind[]) {
      const heard: string[] = [];
      const q = page(newPlay(await loadLevel("langkaia"), {}), heard);
      q.tick();
      expect(q.feel.moments.gift(k)).toBe(true);
      q.feel.stop();
      for (let i = 0; i < GIFT.steps; i++) q.feel.wait(GIFT.steps - i, q.input);
      expect(heard).toEqual(voices);
    }
  });

  test("the ski pole: the card waits for its moment and does not say its line again; stepped, the card at once with its line", async () => {
    const p = newPlay(await loadLevel("holmenkollen"), {});
    const pg = page(p);
    pg.tick();
    let shown = 0;
    expect(pg.feel.toCard({ pole: true }, () => void shown++)).toBe(true);
    expect(shown).toBe(0);
    let left = pg.feel.stop();
    expect(left).toBe(GIFT.steps);
    while (left > 0) left = pg.feel.wait(left, pg.input);
    expect(shown).toBe(1);
    expect(pg.feel.moments.told).toBe("pole");
    // The card comes up in its place: nothing of the moment fades under it.
    expect(pg.feel.moments.quiet()).toBe(false);
    // Not looped (a stepped page): the card at once, nothing told.
    forget();
    const q = newPlay(await loadLevel("holmenkollen"), {});
    const stepped = page(q);
    stepped.tick(false);
    let at = 0;
    stepped.feel.toCard({ pole: true }, () => void at++);
    expect(at).toBe(1);
    expect(stepped.feel.moments.told).toBeNull();
  });

  test("its bubble: the shield's words his bubble would say again are not shown after it; other bubbles are", async () => {
    const p = await prow();
    const pg = page(p);
    pg.input.hold("right", true);
    for (let t = 0; t < 600; t++) pg.tick();
    const m = pg.feel.moments;
    expect(m.told).toBe("shield");
    expect(m.said(SHIELD_WORDS.en.given)).toBe(true);
    expect(m.said(SHIELD_WORDS.en.givenTouch)).toBe(true);
    expect(m.said(["They say the mound-dweller keeps a raven's feather."])).toBe(false);
  });
});

describe("a gift's words (order 109)", () => {
  const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
  test("the game's own lines: the card's for the pole, his for the shield, the feather's own; the game pad's buttons as its help names them", () => {
    for (const lang of ["en", "nb"] as const) {
      const w = GIFT_WORDS[lang];
      expect(w.pole.key).toBe(cap(FINISH_WORDS[lang].finishPole.split(": ")[1]));
      expect(w.pole.touch).toBe(cap(FINISH_WORDS[lang].finishPoleTouch.split(": ")[1]));
      expect(GAMEPAD_WORDS[lang].level(true, false)).toContain(w.pole.pad.split(" ").slice(0, 3).join(" "));
      expect(w.shield.key).toBe(SHIELD_WORDS[lang].given[1]);
      expect(w.shield.touch).toBe(SHIELD_WORDS[lang].givenTouch[1]);
      const own = KART_WORDS[lang].featherLine.split(": ")[1].replace(/\.$/, "");
      for (const k of ["feather", "gold"] as const) for (const d of ["key", "touch", "pad"] as const) expect(w[k][d].startsWith(cap(own))).toBe(true);
    }
  });

  test("every name and line is in the game's own letters", () => {
    for (const lang of ["en", "nb"] as const) for (const k of KINDS) for (const t of Object.values(GIFT_WORDS[lang][k])) for (const ch of t) expect(writes(ch), `${t}: ${ch}`).toBe(true);
  });
});

describe("a gift's moment on every phone (order 109)", () => {
  const SIZES: [number, number][] = [[360, 640], [390, 844], [430, 932], [844, 390], [932, 430], [667, 375], [1280, 800]];
  const NOTCHES: Insets[] = [
    { top: 0, right: 0, bottom: 0, left: 0 },
    { top: 47, right: 0, bottom: 34, left: 0 },
    { top: 0, right: 47, bottom: 21, left: 47 },
    { top: 0, right: 47, bottom: 21, left: 0 }
  ];
  test("the thing and its plate, in both languages, on every device's words: under the bar, between the notches, off the pad, apart", () => {
    const wrong: string[] = [];
    let laid = 0;
    for (const lang of ["en", "nb"] as const)
      for (const k of KINDS)
        for (const d of ["key", "touch", "pad"] as const)
          for (const [w, h] of SIZES)
            for (const dpr of [1, 2, 3])
              // Drawn closer or not (order 130): a gift may be won in either.
              for (const closer of [false, true]) for (const safe of NOTCHES) {
                if ((safe.top > 0) !== h > w && (safe.top > 0 || safe.left > 0 || safe.right > 0)) continue;
                const v = viewFor(w, h, dpr, closerView(w, h, dpr, closer).min);
                const px = Math.max(11, Math.round(4.3 * (v.k / dpr)));
                const bar = safe.top + (h > w ? 85 : 39);
                const phone = w < 1000;
                const pad = phone && d === "touch" ? Object.values(padLayout(w, h, safe)) : [];
                const words = GIFT_WORDS[lang][k];
                const at = giftLayout(k, w, h, bar, pad, safe, v.k, dpr, (room) => giftPlate(words.name, words[d], room, px, dpr));
                const b = giftPlate(words.name, words[d], at.room, px, dpr);
                laid++;
                const where = `${k} ${d} ${lang} ${w}x${h}@${dpr} ${JSON.stringify(safe)}`;
                for (const [what, r] of [["the thing", at.thing], ["the plate", at.plate]] as const) {
                  if (r.x < safe.left || r.x + r.w > w - safe.right) wrong.push(`${where}: ${what} under a notch`);
                  if (r.y < bar) wrong.push(`${where}: ${what} under the bar`);
                  if (r.y + r.h > h) wrong.push(`${where}: ${what} off the screen`);
                  for (const q of pad) if (r.x < q.x + q.w && q.x < r.x + r.w && r.y < q.y + q.h && q.y < r.y + r.h) wrong.push(`${where}: ${what} over the pad`);
                }
                if (at.thing.y + at.thing.h > at.plate.y) wrong.push(`${where}: the thing over its plate`);
                if (letterWidth(words.name) * b.nc > b.wd || b.lines.some((l) => letterWidth(l) * b.c > b.wd)) wrong.push(`${where}: words wider than the plate`);
                if ((7 * b.c) / dpr < BAR_CAP - 0.01) wrong.push(`${where}: its line smaller than the bar's numbers`);
                if (b.nc < 1.4 * b.c && letterWidth(words.name) * Math.round(1.4 * b.c) + 2 * (b.c + 2 * b.c) <= at.room * dpr) wrong.push(`${where}: its name not a step larger`);
                if (at.n < 2) wrong.push(`${where}: drawn at ${at.n}, not large`);
              }
    expect(wrong).toEqual([]);
    expect(laid).toBeGreaterThan(500);
  });
});
