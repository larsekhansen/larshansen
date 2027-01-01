import type { Lang } from "../page/said";
import { createPanel } from "./panel";
import type { Job, Painted } from "./painter";
import { setFor, type Set } from "./set";
import { SCENES } from "./scenes";
import { TALKS, tell } from "./story";
import { createTalk, jobOf, type Talk } from "./talk";

// The talk on the page (order 150, ADR 0137): fetched by a level that has something unsaid, after its first picture. It has its faces painted in a
// worker, and is ready when the first line's are there; until then the raven waits with it.

export interface Where {
  /** How the screen is now: its size in CSS pixels, how far down the street is, the page's bar, a letter's cell in the bubbles. */
  (): { w: number; h: number; dpr: number; ground: number; bar: number; cell: number };
}

export function stageTalk(scene: string, o: { where: Where; lang: () => Lang; calm: () => boolean; night: () => boolean; }): Talk & { look(): void; leave(): void } {
  const { lines, acts, place, rests } = SCENES[scene];
  const stage = document.getElementById("stage")!;
  /** Painted for a street a little under the middle of the screen, wherever it is. */
  const usual = (): Set => {
    const w = o.where();
    return setFor({ ...w, ground: w.h * 0.6 });
  };
  let set = usual();
  let key = "";
  let worker: Worker | null = null;
  let by = 0;
  const talk = createTalk({
    lines,
    acts,
    first: TALKS[scene] === "call" ? 1 : 0,
    rests,
    fire: place === "fire",
    every: !(scene in TALKS),
    lang: o.lang,
    calm: o.calm,
    // The street is where the camera has it as the raven speaks: the whole of it stands that much higher or lower than it was painted for.
    panel: createPanel(stage, () => set, () => setFor(o.where()).raven.y - set.raven.y, o.calm, o.lang),
    say: (text) => {
      const a = document.getElementById("announce");
      if (a) a.textContent = text;
    },
    told: () => {
      if (!(scene in TALKS)) return;
      tell(scene);
      // Where they sit on a while without a word, their faces for it may still be on their way.
      if (!rests) stop();
    }
  });
  const stop = () => {
    worker?.terminate();
    worker = null;
    by++;
  };
  /** Without a worker: one piece at a time, when the page has a moment. */
  const alone = (job: Job, mine: number) =>
    void import("./painter").then(({ paintTalk }) => {
      const pieces = paintTalk(job);
      const one = () => {
        if (mine !== by) return;
        const p = pieces.next();
        if (p.done) return;
        talk.take(p.value);
        setTimeout(one, 40);
      };
      one();
    });
  const paint = () => {
    stop();
    talk.anew();
    const mine = by;
    const job = jobOf(lines, acts, o.lang(), set, o.night(), o.calm(), place);
    try {
      worker = new Worker(new URL("./painter.ts", import.meta.url), { type: "module" });
      worker.onmessage = (e: MessageEvent<Painted>) => mine === by && talk.take(e.data);
      worker.onerror = () => mine === by && (stop(), alone(job, by));
      worker.postMessage(job);
    } catch {
      alone(job, by);
    }
  };
  return Object.assign(talk, {
    /** He has gone to another level: nothing more is painted. */
    leave() {
      talk.drop();
      stop();
    },
    /** Asked now and then while nothing is said: painted for the screen, the language and the hour as they are, and again when one of them changes. */
    look() {
      if (talk.open || !talk.due) return;
      const next = usual();
      const k = JSON.stringify([next, o.lang(), o.night(), o.calm()]);
      if (k === key) return;
      key = k;
      set = next;
      paint();
    }
  });
}
