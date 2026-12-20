// Where he was, the page's half (order 111, ADR 0093): the run kept in localStorage["viking.run"] as he plays (`game/back.ts` says
// what), and brought back on the next load within the hour, under the pause card with a line that says where he is. Feel's file's,
// so the first script carries one call (`feel.back` in `openScene`). A `?debug` page neither reads, writes nor drops a kept run:
// `?debug&back=<n>` (the nth flag) or `&back=bench` (the last bench, a boss's) pretends one, as `&cleared=` pretends progress, with
// `&time=<seconds>` on its clock and `&hits=<n>` on its boss; `&hearts=` and `&lives=` as ever; `&go`: as after Resume, the card not up.
import { browserLang } from "@larshansen/pixelkit/i18n";
import { BACK_KEY, BACK_VERSION, BACK_MS, keepRun, readRun, resumeRun, shapeOf, type Kept } from "../game/back";
import type { Events, Play } from "../game/play";

const ORDINAL = {
  nb: ["første", "andre", "tredje", "fjerde", "femte", "sjette", "sjuende", "åttende", "niende", "tiende"],
  en: ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth"]
};
export const BACK_WORDS = {
  nb: {
    flag: (n: string) => `Du er tilbake ved det ${n} flagget, der du var.`,
    bench: "Du er tilbake ved benken, der du var.",
    time: "Tiden borte er ikke talt med."
  },
  en: {
    flag: (n: string) => `You are back at the ${n} flag, where you were.`,
    bench: "You are back at the bench, where you were.",
    time: "The time away is not counted."
  }
};

/** What the page hands the call: its pause (the card over the game, `game/pause.ts`) and what a visit carries from level to level. */
type Pause = (look?: boolean) => boolean;
interface Session {
  lives: number;
  purse: number;
  cheese: Set<string>;
  paid: Map<string, number[]>;
}

const params = () => new URLSearchParams(typeof location === "undefined" ? "" : location.search);
const get = () => {
  try {
    return localStorage.getItem(BACK_KEY);
  } catch {
    return null;
  }
};

/** The level a stored run is for, if it is of this version and kept within the hour: where a load of the game's own address goes. */
export function keptLevel(raw: string | null, now: number): string | null {
  try {
    const k = JSON.parse(raw ?? "null");
    return k?.v === BACK_VERSION && typeof k.id === "string" && now - k.at >= 0 && now - k.at < BACK_MS ? k.id : null;
  } catch {
    return null;
  }
}

/** `?debug&back=…`: a kept run pretended on this play, read as a stored one is. */
function pretend(p: Play, q: string): string | null {
  const at = q === "bench" ? p.benches.at(-1) : p.flags[Number(q) - 1];
  if (!at) return null;
  const hits = Number(params().get("hits") ?? 0) || 0;
  const zeros = (n: number) => "0".repeat(n);
  const k: Kept = {
    v: BACK_VERSION,
    id: p.def.id,
    shape: shapeOf(p.def),
    at: Date.now(),
    feel: p.body.feel?.name ?? "classic",
    help: p.help,
    save: [at.x, at.bottom],
    lives: p.lives,
    purse: p.purse,
    paid: [],
    cheese: false,
    steps: Math.round(Number(params().get("time") ?? 0) * 60) || 0,
    hearts: p.hearts,
    hurt: false,
    flags: p.flags.map((f) => (f.x <= at.x ? "1" : "0")).join(""),
    coins: zeros(p.skilling.length),
    beaten: zeros(p.enemies.length),
    ...(hits && p.troll ? { troll: { hits } } : {}),
    ...(hits && p.boss ? { boss: { hits } } : {})
  };
  return JSON.stringify(k);
}

export function createBack() {
  // No page (a test of feel's file) keeps nothing either.
  const debug = typeof location === "undefined" || params().has("debug");
  /** The play kept from, as he plays it; null on the map, after a run ended, and on a `?debug` page. */
  let cur: Play | null = null;
  /** The page has opened no scene yet: only its first may come back (or the level it goes on to from the map, `wanted`). */
  let first = true;
  let wanted: string | null = null;
  /** The run that came back, at a flag or bench: its card says how its time was kept. */
  let back: Kept | null = null;
  const write = () => {
    if (!cur || debug) return;
    const k = keepRun(cur, Date.now());
    try {
      if (k) localStorage.setItem(BACK_KEY, JSON.stringify(k));
      else localStorage.removeItem(BACK_KEY);
    } catch {
      /* storage refused: today's load */
    }
  };
  const drop = () => {
    cur = null;
    if (debug) return;
    try {
      localStorage.removeItem(BACK_KEY);
    } catch {
      /* nothing kept */
    }
  };
  // Kept as the page goes: out of sight (a phone's home button, another app, a call), or closed.
  if (!debug && typeof document !== "undefined" && typeof document.addEventListener === "function") {
    document.addEventListener("visibilitychange", () => document.hidden && write());
    addEventListener("pagehide", write);
  }

  return {
    get back() {
      return back;
    },
    /**
     * A play just made for a scene (`openScene`, before anything is drawn): the kept run put back on it, if it is the page's first
     * scene (or the level the game's own address went on to) and the run may come back; otherwise whatever was kept is dropped
     * (another level, the map, starting again), and a level's new run is kept from here as he plays.
     */
    open(p: Play, pause: Pause, session: Session, told = true) {
      // `?debug&hearts=1&lives=1` (the first script's until order 111): a level started with fewer, to look at a hit, a lost life or
      // the game over. The lives are the page's (`session`).
      if (debug && params().has("hearts")) p.hearts = Math.max(1, Math.min(p.hearts, Number(params().get("hearts")) || 9));
      const was = first;
      first = false;
      back = null;
      const q = debug ? params().get("back") : null;
      if (p.def.id === "kart") {
        // The game's own address (an app on the home screen opens it), with a run kept: on to its level, through the address. Not over
        // the way in's story (the first time on the map, `told`): that is a first visit's, and it holds the map until it is read.
        const id = was && told && !debug && !location.hash.slice(1) && !params().has("from") ? keptLevel(get(), Date.now()) : null;
        if (id) {
          wanted = id;
          setTimeout(() => (location.hash = `#${id}`));
          return;
        }
        return drop();
      }
      const mine = was || wanted === p.def.id;
      wanted = null;
      const raw = !mine ? null : q ? pretend(p, q) : debug ? null : get();
      const k = readRun(raw, p, Date.now());
      drop();
      cur = debug ? null : p;
      if (!k) return;
      resumeRun(p, k);
      Object.assign(session, { lives: p.lives, purse: p.purse });
      session.paid.set(p.def.id, k.paid);
      if (k.cheese) session.cheese.add(p.def.id);
      if (!k.save) return;
      back = k;
      if (q && params().has("go")) return;
      // Under the pause card, which says where he is; Resume goes on, Start again (R) is the level's start, To the map the map.
      const lang = browserLang();
      const i = p.checkpoints.reached;
      const bench = p.benches.some((b) => b.x === k.save![0] && b.bottom === k.save![1]);
      const note = bench || i === null ? BACK_WORDS[lang].bench : BACK_WORDS[lang].flag(ORDINAL[lang][i] ?? String(i + 1));
      queueMicrotask(() => {
        if (!pause(true)) return;
        const line = document.getElementById("finish-line");
        if (line) line.textContent = line.textContent ? `${note} ${line.textContent}` : note;
        const say = document.getElementById("announce");
        if (say) say.textContent += ` ${note}`;
      });
    },
    /** Going on after a Game over (a boss's bench, or with help): the run is kept again. */
    again(p: Play) {
      if (p.def.id !== "kart" && p.run.state === "running" && !debug) (cur = p), write();
    },
    /** What happened this step: kept when it changes what a reload would give; dropped when the run ends. */
    react(p: Play, ev: Events) {
      if (p !== cur) return;
      if (ev.rune || ev.over || ev.boss === "gone") return drop();
      if (ev.flag !== null || ev.bench !== null || ev.hurt || ev.coin !== null || ev.stomp !== null || ev.life || ev.bracteate || ev.gift || ev.troll || ev.boss) write();
    },
    /** The card at the level's end: a run that came back says so after its time. */
    card(lang: "nb" | "en") {
      const line = back && document.getElementById("finish-line");
      if (line) line.textContent += ` · ${BACK_WORDS[lang].time}`;
      return back ? BACK_WORDS[lang].time : "";
    }
  };
}
