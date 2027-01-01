import { PLAYER } from "@larshansen/pixelkit/config";
import { POLE } from "@larshansen/pixelkit/checkpoint";
import { paint } from "@larshansen/pixelkit/frames";
import { view } from "@larshansen/pixelkit/paint";
import { ROLES } from "@larshansen/pixelkit/palette";
import type { Voice } from "@larshansen/pixelkit/sfx";
import type { Play } from "../game/play";
import type { Again } from "../levels/types";
import { TALK } from "../page/said";
import { outlined } from "../render/sprite";
import { AIR_MID, CROUCH, FEET, FLY, LAND, MID, SIT, WIDE } from "./frames";
import type { Laid, OnceKit } from "./once";
import { CROAK } from "./raven";
import { WINGS } from "./voices";

// The lane behind the church, a minute after Ekeberg (order 154, ADR 0147). Nobody has been on the flags, there is hardly any music, and nobody has said a word
// about it. Then somebody does: «Igjen.» He is stopped in the middle of a step, the page opens over the level (`page/over.ts`, `IN_THE_LANE`), and when it goes
// the raven is on the gravestone behind him, flies past him, and sits down on the next flag. From there on he is where he is in every level.
//
// Laid over the level, as `once.ts` is over Ekeberg. It writes to the play in one place: he stands still as the page opens. It is told when the talk is over, by
// its last line or because he has left it. Whoever comes past before there is a picture to show has it to come.

/** Steps he sits on the stone, for one who stands and looks; one who goes has him after him at once, when he has come this far. */
const SITS = { stands: 48, least: 6, moved: 5 } as const;
/** How fast he flies, in pixels a step; and how near the flag the viking is before he is let go of it. */
const FLIES = 4.4;
const LETS = 6;
/** Steps in which the view looks on to where he has sat down, for one who stands; and in which no sign speaks. */
const LOOKS = 260;
const QUIET = 120;

/** His voice, once a line: as in his other talks, and as put out as his face is. How high, and how loud. */
const SAYS: Readonly<Record<number, readonly [high: number, loud: number]>> = { 0: [0.8, 0.9], 2: [0.96, 1], 3: [1.02, 1], 4: [1.14, 1.25], 5: [1.18, 1.15], 6: [0.76, 0.7], 7: [0.84, 0.75], 8: [0.78, 0.7], 10: [1.06, 1.05] };
const croak = ([high, loud]: readonly [number, number]): readonly Voice[] =>
  CROAK.map((p) => (p[0] === "t" ? ["t", p[1], p[2] * high, p[3] * high, p[4], p[5] * loud, p[6]] : ["n", p[1] * high, p[2] * high, p[3], p[4] * loud, p[5]]) as Voice);
/** A quill pushed in between a belt and a woollen shirt. */
const TUCKS: readonly Voice[] = [["n", 1700, 900, 0.07, 0.014], ["n", 1100, 600, 0.1, 0.018, 0.1]];

type Phase = /** nobody is there */ "waits" | "page" | /** on the stone, over to the flag, and on it */ "stone" | "flies" | "flag" | /** the level as it always is from here on */ "done" | "none";

export interface AgainKit extends OnceKit {
  /** How many of the music's voices there are; null, all of them. */
  voices(n: number | null): void;
  /** The raven is the level's again: in place `i`, or wherever he would be. */
  back(i?: number): void;
}

export function createAgain(o: AgainKit): Laid {
  let def: Again | null = null;
  let play: Play | null = null;
  let phase: Phase = "waits";
  let t = 0;
  let lives = 0;
  /** The step the page went; and where he stood then. */
  let since = 0;
  let stood = 0;
  let held = 0;
  let n = -1;
  let sung: number | null = null;
  const him = { x: 0, y: 0 };
  const b = { x: 0, y: 0, px: 0, py: 0, at: 0, n: 1, dir: 1 as 1 | -1 };
  const rim = {};

  const voices = (k: number | null) => void (k !== sung && o.voices((sung = k)));
  const flagTop = (p: Play) => {
    const f = p.flags[p.def.ravens!.perches[def!.to].flag!];
    return { x: f.x + 1, y: f.bottom - POLE.h };
  };
  const goes = (to: Phase) => ((phase = to), (b.at = t));
  /** Nothing comes of it, or it is over: he is where he always is. */
  const asEver = (to: "none" | "done", i?: number) => {
    goes(to);
    o.back(i);
  };
  const opens = (p: Play) => {
    const d = def!;
    if (him.x < d.opens || !p.body.onGround || him.y < d.stone.y + 8 || p.dash || p.sitting || p.hearts <= 0) return;
    if (!o.over.ready) return;
    phase = "page";
    held = 0;
    // In the middle of a step: what he was about is over, and nothing of it is left when the page goes.
    p.dash = null;
    p.body.vx = 0;
    voices(0);
    o.over.begin();
  };

  const bird = (p: Play) => {
    const k = t - b.at;
    if (phase === "stone") {
      b.dir = him.x < b.x ? -1 : 1;
      if (k >= SITS.stands || (k >= SITS.least && Math.abs(him.x - stood) > SITS.moved)) {
        b.n = Math.round((flagTop(p).x - def!.stone.x) / FLIES);
        b.dir = 1;
        voices(1);
        goes("flies");
      }
      return;
    }
    if (phase === "flies") {
      const [from, to] = [def!.stone, flagTop(p)];
      const q = Math.min(1, k / b.n);
      // Off with a push, past the viking just over his helmet, and up to the top of the flag at the end.
      const u = q < 0.15 ? (q * q) / 0.3 : q - 0.075;
      b.x = from.x + (to.x - from.x) * (u / 0.925);
      b.y = from.y + (to.y - from.y) * q * q - Math.sin(q * Math.PI) * 5;
      if (k % 9 === 3) o.sound(WINGS, b.x);
      if (q >= 1) goes("flag"), voices(2);
      return;
    }
    b.dir = him.x < b.x ? -1 : 1;
    // He stays till the viking is by him; and then he goes on ahead, as he always has.
    if (him.x > b.x - LETS || p.runeAt !== null) asEver("done", def!.to);
  };

  return {
    visit(p) {
      if (o.over.open) o.over.leave();
      def = p.def.ravens?.again ?? null;
      play = p;
      phase = "waits";
      n = -1;
      sung = null;
      if (!def) return;
      t = p.t;
      lives = p.lives;
      him.x = p.body.x + PLAYER.w / 2;
      him.y = p.body.y + PLAYER.h;
      voices(1);
      if (o.still) after();
    },
    leave() {
      o.over.leave();
      if (def && sung !== null) voices(null);
      def = play = null;
    },
    look: () => o.over.look(),
    step(p) {
      if (!def || p !== play) return;
      const back = p.t < t || p.lives < lives;
      him.x = p.body.x + PLAYER.w / 2;
      him.y = p.body.y + PLAYER.h;
      t = p.t;
      lives = p.lives;
      b.px = b.x;
      b.py = b.y;
      if (phase === "waits") {
        opens(p);
        // No picture came, or a run was taken up again further on: the level as it always is, and this for another time.
        if (phase === "waits" && him.x > def.late) asEver("none");
      } else if (phase !== "done" && phase !== "none") {
        if (back) asEver("done");
        else bird(p);
      }
      // All of it is back by the church's tower.
      if ((phase === "done" && p.raisedAt[p.def.ravens!.perches[def.to + 1].flag!] !== null) || (phase === "none")) voices(null);
    },
    get open() {
      return o.over.open;
    },
    wait(input) {
      if (!o.over.open) return null;
      input.pollPad?.();
      if (input.pressed("jump") || input.pressed("up") || input.pressed("enter")) o.over.press();
      input.clear?.();
      // Under the first word there is nothing but the word.
      if (phase === "page" && n === 0) o.hush(0.25);
      held++;
      if (o.over.step()) return 1;
      if (input.held) Object.assign(input.held, o.over.held());
      return 0;
    },
    turned(to) {
      // (Turned back to, a line is not said again.)
      if (to > n) {
        const says = SAYS[to];
        if (says) o.sound(croak(says), def!.stone.x);
        else if (to >= 0 && !TALK[to].who) o.sound(TUCKS, him.x);
      }
      n = to;
    },
    closing() {
      if (phase !== "page" || !play) return;
      after();
      o.told();
      o.say(HEARD[o.lang()]);
    },
    still: false,
    jumps: () => false,
    get looked() {
      return def && (phase === "flag" || (phase === "flies" && t - b.at > b.n / 2)) && t - since < LOOKS && Math.abs(him.x - stood) < 2 ? flagTop(play!).x : null;
    },
    get speaks() {
      return !!def && (phase === "stone" || phase === "flies" || ((phase === "flag" || phase === "done") && t - since < QUIET));
    },
    get onFlag() {
      return def && phase === "flag" ? play!.def.ravens!.perches[def.to].flag : null;
    },
    draw(p, alpha) {
      if (!def || p !== play || (phase !== "stone" && phase !== "flies" && phase !== "flag")) return;
      const f = view.reduced ? 1 : alpha;
      const [x, y] = [Math.round(b.px + (b.x - b.px) * f), Math.round(b.py + (b.y - b.py) * f)];
      if (x < view.camX - 40 || x > view.camX + view.w + 40) return;
      const k = t - b.at;
      const sits = phase !== "flies" ? (t % 127 < 4 ? SIT.shut : phase === "stone" ? SIT.tall : SIT.level) : k < 4 ? CROUCH : k > b.n - 9 ? LAND : null;
      outlined(() => (sits ? paint(sits, x - MID, y - FEET, b.dir, WIDE) : paint(FLY[view.reduced ? 1 : Math.floor(k / 4) % 4], x - AIR_MID[0], y - 6 - AIR_MID[1], b.dir, 2 * AIR_MID[0] + 1)), rim, ROLES.calm);
    },
    get state() {
      return { phase, bird: { x: b.x, y: b.y }, n: o.over.at, since, voices: sung, ready: o.over.ready, open: o.over.open, held };
    }
  };

  /** The page is gone. He is on the stone, and the viking where he was stopped. */
  function after() {
    since = t;
    stood = him.x;
    phase = "stone";
    Object.assign(b, { x: def!.stone.x, y: def!.stone.y, px: def!.stone.x, py: def!.stone.y, at: t, dir: 1 });
  }
}

/** What it says, as the page goes, to one who hears the game and does not see it. */
const HEARD = { nb: "Ravnen flyr forbi og setter seg på det neste flagget.", en: "The raven flies past and sits down on the next flag." } as const;
