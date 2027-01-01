import { afterEach, describe, expect, test } from "bun:test";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { newPlay, stepPlay, type Play, type PlayIntent } from "../game/play";
import { SHIELD_RULES } from "../game/shield";
import { loadLevel } from "../levels/index";
import { HIM, MOTION } from "./him";
import { BOARD, GLANCE, begins, boardAt, resting, rests, step } from "./rests";
import { BENCH } from "./things";

// The game somebody has left on the benches of line 2, and the viking by it (order 155, ADR 0151).

const IDLE: PlayIntent = { left: false, right: false, jumpHeld: false, jumpPressed: false };
const LINE2 = { bygdoy: 1, vigelandsparken: 1, korketrekkeren: 1, ostensjovannet: 1, bjorvika: 1, gamlebyen: 2 };
const had = globalThis.location;
/** The address, and what is kept in the browser. */
const at = (search: string, kept: string[] = []) => {
  Object.assign(globalThis, { location: { search } as Location, localStorage: { getItem: () => JSON.stringify(kept), setItem() {} } });
};
afterEach(() => {
  Object.assign(globalThis, { location: had });
  delete (globalThis as { localStorage?: unknown }).localStorage;
  rests.board = false;
});
const plays = async () => Promise.all(Object.keys(LINE2).map(async (id) => newPlay(await loadLevel(id), { pole: true, shield: SHIELD_RULES, hasShield: true })));

describe("the board", () => {
  test("lies on the benches of line 2 and no other, for whoever has been told of Gamle Oslo; the tools' pictures have none", () => {
    for (const id of [...Object.keys(LINE2), "langkaia", "stortinget", "ekeberg", "nabolaget"]) {
      const there = (search: string, kept?: string[]) => (at(search, kept), begins(id), rests.board);
      expect([there("", ["langkaia", "ekeberg"]), there("", ["ekeberg", "nabolaget"]), there(`?debug&level=${id}`), there(`?debug&talk&level=${id}`)], id).toEqual([false, id in LINE2, false, id in LINE2]);
    }
  });

  test("every bench there has one, which hides nothing to take and nothing that hurts, and stands over the seat and no wider than the bench", async () => {
    for (const p of await plays()) {
      expect(p.benches.length, p.def.id).toBe(LINE2[p.def.id as keyof typeof LINE2]);
      for (const s of p.benches) {
        const [x, y] = boardAt(s.x, s.bottom);
        const [x0, x1, y0, y1] = [x + BOARD.x0, x + BOARD.x1, y + BOARD.y0, y + BOARD.y1];
        expect([x0 >= s.x - 11, x1 <= s.x - 11 + BENCH.x1, y1]).toEqual([true, true, s.bottom - 7]);
        const meets = (b: { x: number; y: number; w: number; h: number }) => b.x < x1 && b.x + b.w > x0 && b.y < y1 && b.y + b.h > y0;
        for (const b of [...p.skilling.map((c) => c.box), p.rune, p.bracteate, p.cheese?.box, p.gift]) if (b && "w" in b) expect(meets(b as Parameters<typeof meets>[0]), p.def.id).toBe(false);
        for (const e of p.enemies) expect(meets({ x: e.home - e.w / 2, y: e.y - e.h, w: e.w, h: e.h }), `${p.def.id} ${e.def.kind}`).toBe(false);
        // Nothing to stand on begins or ends behind it.
        for (let c = Math.floor(x0 / TILE); c <= Math.floor((x1 - 1) / TILE); c++) expect(p.map.isSolid(c, s.bottom / TILE - 1) || p.map.isOneWay(c, s.bottom / TILE - 1)).toBe(false);
      }
    }
  });
});

describe("the viking by it", () => {
  /** Put at a bench, facing one way, up pressed there. */
  const sat = (p: Play, i: number, facing: 1 | -1) => {
    Object.assign(p.body, { x: p.benches[i].x - PLAYER.w / 2, y: p.benches[i].bottom - PLAYER.h, facing, onGround: true });
    p.hearts = 1;
    return stepPlay(p, { ...IDLE, sit: true });
  };

  test("goes to the end of it, sits on the ground with his back against it, and looks over his shoulder now and then; there is ground under him both ways round", async () => {
    at("?debug&talk&level=bygdoy");
    for (const p of await plays())
      for (let i = 0; i < p.benches.length; i++)
        for (const facing of [1, -1] as const) {
          begins(p.def.id);
          expect([sat(p, i, facing).bench, p.hearts]).toEqual([i, 3]);
          const seen: string[] = [];
          for (let t = 0; t < GLANCE.first + GLANCE.every; t++) {
            step(p, false);
            const f = resting(p)!;
            if (!seen.includes(f.name)) seen.push(f.name);
            stepPlay(p, IDLE);
          }
          expect(seen.slice(0, 3).every((n) => HIM.run.some((f) => f.name === n))).toBe(true);
          expect(new Set(seen.filter((n) => !n.startsWith("run")))).toEqual(new Set([MOTION.ground, MOTION.groundBreath, MOTION.groundGlance].map((f) => f.name)));
          const cx = p.body.x + PLAYER.w / 2 + rests.x;
          expect(cx).toBe(p.benches[i].x + facing * 16);
          for (const x of [cx - 6, cx + 6]) expect(p.map.isSolid(Math.floor(x / TILE), p.benches[i].bottom / TILE) || p.map.isOneWay(Math.floor(x / TILE), p.benches[i].bottom / TILE), `${p.def.id} ${x}`).toBe(true);
          // Up again, he is soon where the rules have him.
          for (let t = 0; t < 16; t++) (stepPlay(p, { ...IDLE, right: t < 2 }), step(p, false));
          expect([rests.x, resting(p)]).toEqual([0, null]);
        }
  });

  test("the rules know nothing of it: the same steps, the same play", async () => {
    const played = async (board: boolean) => {
      at(board ? "?debug&talk&level=vigelandsparken" : "?debug&level=vigelandsparken");
      const p = newPlay(await loadLevel("vigelandsparken"), { pole: true });
      begins(p.def.id);
      sat(p, 0, 1);
      for (let t = 0; t < 200; t++) (step(p, false), resting(p), stepPlay(p, { ...IDLE, right: t > 120, jumpPressed: t === 150 }));
      return JSON.stringify([p.body, p.hearts, p.save, p.t]);
    };
    expect(await played(true)).toBe(await played(false));
  });

  test("without a board he sits as he always has; on the sledge and with reduced motion too there is no going there", async () => {
    at("?debug&level=vigelandsparken");
    const p = newPlay(await loadLevel("vigelandsparken"), { pole: true });
    begins(p.def.id);
    sat(p, 0, 1);
    step(p, false);
    expect([resting(p), rests.x]).toEqual([null, 0]);
    at("?debug&talk&level=vigelandsparken");
    begins(p.def.id);
    step(p, true);
    expect([resting(p), rests.x]).toEqual([MOTION.ground, 16]);
  });
});
