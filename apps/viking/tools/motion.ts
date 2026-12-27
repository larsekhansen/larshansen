// The game as it moves (order 138, ADR 0117). Every picture the rounds look at is a still, and a still never shows a hill that jumps when he
// does. This plays each level by its own proved route with the page's own loop, camera and drawing, a sixtieth of a second a frame, and
// reckons from what is drawn on each of the page's canvases how far that canvas's picture moved from one frame to the next.
//
//   bun tools/motion.ts <dist> [--phone=iphone,iphone-side] [--levels=akershus,bygdoy] [--port=5186] [--out=<file.jsonl>] [--top=10] [--most=15000] [--query=undressed]
//
// <dist> is a built game (`apps/viking/dist`). Each phone has a browser of its own, side by side; the whole game both ways up is under ten
// minutes. Nothing is painted: what the page draws on its own canvases is written down in place of drawn (its kept pieces are made as ever),
// so it is no clock. Printed, for each phone, four lists, the worst first (level, step, x, how much, what):
//   1 LAYERS   a layer that moved otherwise than its share: up or down more than the camera did, or against it, or sideways off its own speed,
//              by more than a pixel within twelve frames;
//   2 SHIVERS  a layer, or one thing on it, that goes to and fro within three frames, while the camera does not;
//   3 POPS     a thing in the picture that is there in one frame and was not in the one before, and nothing like it where it stands;
//   4 JERKS    the camera's speed changed in one frame by more than anywhere in a plain run and jump (Langkaia's first quay).
// Steps are the page's own frames from the level's start (a held step counts). Lengths are art pixels.
import { appendFileSync, existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { phoneOf, phonePrefs } from "../../../tools/shots";

const LEVELS = "langkaia akershus radhuset slottet holmenkollen akerselva nordmarka stortinget ekeberg nabolaget bygdoy vigelandsparken korketrekkeren ostensjovannet bjorvika gamlebyen encore".split(" ");
const args = process.argv.slice(2);
const opt = (name: string, or: string) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3) ?? or;
const dist = args.find((a) => !a.startsWith("--"));
const phones = opt("phone", "iphone,iphone-side").split(",");
if (!dist || !existsSync(join(dist, "index.html")) || phones.some((p) => !phoneOf(p))) {
  console.error("usage: bun tools/motion.ts <dist> [--phone=iphone,iphone-side] [--levels=a,b] [--port=5186] [--out=<file.jsonl>] [--top=10] [--most=15000] [--query=undressed]");
  process.exit(2);
}
const PORT = Number(opt("port", "5186"));
const OUT = opt("out", "");
const TOP = Number(opt("top", "10"));
const QUERY = opt("query", "");
const levels = opt("levels", LEVELS.join()).split(",");
/** What is seen of less than this is behind something. */
const SEEN = 0.1;

/** Something found: the frame, where he is, how much (art pixels), on which canvas, and in words what. */
interface Found {
  at: number;
  x: number;
  by: number;
  on: string;
  what: string;
  /** How much of it is seen, 0 to 1 (the rest is behind something nearer). */
  seen: number;
}
interface Pass {
  ask: string;
  level: string;
  error?: string;
  frames: number;
  /** Of them, those he only waited in, not drawn. */
  waited: number;
  ms: number;
  ended: string;
  size: string;
  layers: Found[];
  shivers: Found[];
  pops: Found[];
  /** Each frame's change of the camera's speed over `floor`, for list 4 (`by`), and the most of the first 400 frames. */
  jerks: Found[];
  plain: [x: number, y: number];
  /** How far each canvas went up and down in all while he was in the air and the camera stood still. */
  air: Record<string, number>;
}

/** Put into the page before its own code: it holds the page's loop, writes down what is drawn, and drives the game by its `?debug` hooks. */
const inPage = () => {
  // biome-ignore lint: the page's own debug object, and what is hung on a context here
  type Any = any;
  const game = () => (window as Any).__game;
  const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));
  const raf = window.requestAnimationFrame.bind(window);
  let held = false;
  window.requestAnimationFrame = (f) => (held ? 0 : raf(f));
  /** One mark: what it is (a number for a picture's part, a colour), where, how large, how solid; the same one a frame before, and for how many. */
  interface Mark {
    k: number;
    x: number;
    y: number;
    w: number;
    h: number;
    a: number;
    p: Mark | null;
    t: number;
  }
  const P = CanvasRenderingContext2D.prototype as Any;
  let on = false;
  let [W, H] = [0, 0];
  let nth = 0;
  /** What is known of a canvas: its number, and, of one of the page's own (as large as the view), what is drawn on it now. */
  interface Known {
    id: number;
    big: boolean;
    words: boolean;
    marks: Mark[];
    /** Its marks have been laid on another since they were drawn (they are the other's now: whoever takes them after gets copies). */
    given: boolean;
    /** The street's, or the band's in front of it. */
    street?: boolean;
    [style: string]: unknown;
    tx: number;
    ty: number;
    kept: [number, number, unknown, unknown, unknown][];
  }
  const known = new WeakMap<object, Known>();
  const bigs: Known[] = [];
  const of = (c: Any): Known => {
    let o = known.get(c);
    if (!o) {
      known.set(c, (o = { id: ++nth, big: c.width === W && c.height === H, words: c.id === "ui", marks: [], given: false, tx: 0, ty: 0, kept: [], fillStyle: "#000000", globalAlpha: 1, globalCompositeOperation: "source-over" }));
      if (o.big) bigs.push(o);
    }
    return o;
  };
  const PAINTS = new Set(["fillRect", "drawImage", "fill", "stroke", "strokeRect", "fillText", "strokeText"]);
  /** Of the page's own canvases only, and once it is on: `f` in place of the canvas's own. */
  const over = (name: string, f: (o: Known, a: Any[]) => unknown) => {
    const was = P[name];
    P[name] = function (this: Any, ...a: Any[]) {
      if (on) {
        const o = (this.known ??= of(this.canvas)) as Known;
        if (o.big) return f(o, a);
        // The words' own canvas is not looked at, and is the dearest to paint.
        if (o.words && PAINTS.has(name)) return;
      }
      return was.apply(this, a);
    };
  };
  for (const name of ["fillStyle", "globalAlpha", "globalCompositeOperation"]) {
    const { get, set } = Object.getOwnPropertyDescriptor(P, name)!;
    Object.defineProperty(P, name, {
      get(this: Any) {
        return on && (this.known ??= of(this.canvas)).big ? this.known[name] : get!.call(this);
      },
      set(this: Any, v) {
        if (on && (this.known ??= of(this.canvas)).big) this.known[name] = v;
        else set!.call(this, v);
      }
    });
  }
  over("setTransform", (o, a) => void ([o.tx, o.ty] = a.length > 1 ? [a[4], a[5]] : [0, 0]));
  over("translate", (o, a) => void ((o.tx += a[0]), (o.ty += a[1])));
  over("save", (o) => void o.kept.push([o.tx, o.ty, o.fillStyle, o.globalAlpha, o.globalCompositeOperation]));
  over("restore", (o) => {
    const k = o.kept.pop();
    if (k) [o.tx, o.ty, o.fillStyle, o.globalAlpha, o.globalCompositeOperation] = k;
  });
  over("getTransform", (o) => ({ a: 1, b: 0, c: 0, d: 1, e: o.tx, f: o.ty }));
  over("clearRect", (o, a) => {
    if (a[2] >= W && a[3] >= H) (o.marks = []), (o.given = false);
  });
  /** A kind of mark as one number: whose (a picture's or a colour's), which part of it, how large. */
  const kindOf = (id: number, sx: number, sy: number, w: number, h: number) => (((id * 1024 + (sx & 1023)) * 1024 + (sy & 1023)) * 1024 + (w & 1023)) * 1024 + (h & 1023);
  const colours = new Map<unknown, number>();
  const named = (o: Mark) => {
    const id = Math.floor(o.k / 2 ** 40);
    const c = [...colours].find((e) => e[1] === id);
    return c ? `${c[0]} ${o.w}x${o.h}` : `#${id} ${Math.floor(o.k / 2 ** 30) % 1024},${Math.floor(o.k / 2 ** 20) % 1024} ${o.w}x${o.h}`;
  };
  const mark = (o: Known, k: number, x: number, y: number, w: number, h: number) => {
    x += o.tx;
    y += o.ty;
    if (x < W && y < H && x + w > 0 && y + h > 0) o.marks.push({ k, x, y, w, h, a: o.globalAlpha as number, p: null, t: 0 });
  };
  const takes = (o: Known) => (o.globalCompositeOperation as string).startsWith("destination");
  over("fillRect", (o, [x, y, w, h]) => {
    // Grains and the street's own rows of colour are left out: thousands a frame, and the street is what the rest is measured against.
    if (w * h < 4 || o.street || (w >= W && h >= H) || takes(o)) return;
    const s = typeof o.fillStyle === "string" ? o.fillStyle : "a shade";
    let id = colours.get(s);
    if (!id) colours.set(s, (id = ++nth));
    mark(o, kindOf(id, 0, 0, w, h), x, y, w, h);
  });
  over("drawImage", (o, [from, ...a]) => {
    if (takes(o)) return;
    const f = of(from);
    // One of the page's own laid on another (the spare one a pass is drawn on): its marks are there now.
    if (f.big) {
      if (f === o) return;
      for (const m of f.marks) o.marks.push(f.given || from.isConnected ? { ...m } : m);
      f.given = true;
    } else if (a.length > 4) mark(o, kindOf(f.id, a[0], a[1], a[2], a[3]), a[4], a[5], a[2], a[3]);
    else mark(o, kindOf(f.id, 0, 0, a[2] ?? from.width, a[3] ?? from.height), a[0], a[1], a[2] ?? from.width, a[3] ?? from.height);
  });
  for (const n of ["fill", "stroke", "strokeRect", "fillText", "strokeText", "clip", "beginPath", "rect", "moveTo", "lineTo", "closePath"]) over(n, () => undefined);

  const send = (o: object) => fetch("/done", { method: "POST", body: JSON.stringify({ ask: new URLSearchParams(location.search).get("ask"), ...o }) });
  const ready = async (level: string) => {
    for (let i = 0; i < 1200; i++) {
      try {
        if (game()?.play?.body && game().level.id === level) return true;
      } catch {}
      await pause(50);
    }
    return false;
  };

  /** A canvas: its marks in the frame before, and its own nudge (the fraction of a pixel it is moved by) in the last thirteen. */
  interface Layer {
    name: string;
    f: number;
    canvas: HTMLCanvasElement;
    was: Map<number, Mark[]>;
    nx: number[];
    ny: number[];
  }
  const BACK = 13;
  /** How much of a layer (its area on the glass) did what, and the largest thing among it. */
  type Tally = Map<number, { area: number; most: Mark }>;
  const add = (o: Tally, k: number, area: number, m: Mark) => {
    const e = o.get(k);
    if (!e) o.set(k, { area, most: m });
    else {
      e.area += area;
      if (m.w * m.h > e.most.w * e.most.h) e.most = m;
    }
  };
  const go = async () => {
    const q = new URLSearchParams(location.search);
    const level = q.get("level")!;
    if (!(await ready(level))) return send({ level, error: "the level did not come" });
    await pause(1500);
    const g = game();
    const view = g.view;
    [W, H] = [view.w, view.h];
    const most = Number(q.get("most") ?? 15000);
    const css = view.dpr / view.k;
    const FACTORS = [0, 0.12, 0.2, 0.4, 0.6, 0.8, 1, 1.5];
    const layers: Layer[] = [...document.querySelectorAll("canvas")].filter((c) => c.width === W && c.height === H).map((canvas, i) => ({ name: i ? `${FACTORS[i]}` : "sky", f: FACTORS[i], canvas, was: new Map(), nx: [], ny: [] }));
    for (const l of layers) of(l.canvas).street = l.f >= 1;
    held = on = true;
    // Nothing to paint: a hidden page is laid out as ever, and the browser has nothing to put together between the frames.
    document.documentElement.style.visibility = "hidden";
    const out = { layers: [] as Any[], shivers: [] as Any[], pops: [] as Any[], jerks: [] as Any[], air: {} as Record<string, number>, plain: [0, 0] };
    let now = performance.now() + 100;
    g.frame(now);
    now += 8;
    const cx: number[] = [];
    const cy: number[] = [];
    const put = (a: number[], v: number) => (a.push(v), a.length > BACK && a.shift());
    let speed: [number, number] | null = null;
    let n = 0;
    let blow = -99;
    let rests = 0;
    let waited = 0;
    /** The first frame drawn after a wait: there is none before it to hold it against. */
    let fresh = 0;
    let at = "";
    let clock = -1;
    let ended = `${most} frames`;
    const t0 = performance.now();
    let before = "";
    /** How much of a thing on a canvas is seen, 0 to 1: this frame drawn once more, painted this time, and what of its box no nearer canvas covers. */
    const probe = document.createElement("canvas");
    const eye = probe.getContext("2d", { willReadFrequently: true })!;
    let looks = 0;
    let painted = -1;
    const seen = (l: Layer, m: Mark): number => {
      const [x, y] = [Math.max(0, Math.floor(m.x)), Math.max(0, Math.floor(m.y))];
      const [w, h] = [Math.min(W, Math.ceil(m.x + m.w)) - x, Math.min(H, Math.ceil(m.y + m.h)) - y];
      if (w <= 0 || h <= 0) return 0;
      // One painting does for all that is found in a frame: it is the dearest thing here.
      if (painted !== n) {
        if (++looks > 200) return 0;
        on = false;
        g.draw(1, 0, 0);
        painted = n;
      }
      on = false;
      [probe.width, probe.height] = [w, h];
      const layer = (list: Layer[]) => {
        eye.clearRect(0, 0, w, h);
        for (const o of list) eye.drawImage(o.canvas, -x, -y);
        return eye.getImageData(0, 0, w, h).data;
      };
      const mine = layer([l]);
      const over = layer(layers.slice(layers.indexOf(l) + 1));
      on = true;
      let [there, open] = [0, 0];
      for (let i = 3; i < mine.length; i += 4) if (mine[i] > 40) there++, (open += over[i] < 128 ? 1 : 0);
      return there ? open / there : 0;
    };
    /** Of one kind on one canvas, a run of frames is one finding: the worst of it. `m`: a thing of it to look at. */
    const open = new Map<string, Any>();
    const looked = new Map<string, [number, number]>();
    const find = (list: Any[], on: string, by: number, kind: string, what: string, apart = 30, l?: Layer, m?: Mark | null) => {
      const o = open.get(`${on} ${kind}`);
      const x = Math.round(g.play.body.x);
      // The same kind of thing on the same canvas a quarter of a minute after is taken to be seen as much: a look is a whole frame painted.
      const look = () => {
        if (!l || !m) return 1;
        const was = looked.get(`${on} ${kind}`);
        if (was && n - was[0] < 900) return was[1];
        const v = seen(l, m);
        looked.set(`${on} ${kind}`, [n, v]);
        return v;
      };
      if (o && n - o.until <= apart) {
        o.until = n;
        if (by > o.by) {
          Object.assign(o, { by, at: n, what, x });
        }
      } else {
        const e = { until: n, at: n, x, by, on, what, seen: look() };
        list.push(e);
        open.set(`${on} ${kind}`, e);
      }
    };
    for (; n < most; n++) {
      if (g.state.finished || g.state.card || g.level.id !== level) {
        ended = g.state.card ? `the ${g.state.card} card` : "the end";
        break;
      }
      // He waits (for a boat, a boss's turn): after a second of it the steps are taken without their drawing, until he or the camera moves.
      if (rests > 60) {
        const [bx, by] = [g.play.body.x, g.play.body.y];
        g.tick();
        waited++;
        if (g.play.body.x === bx && g.play.body.y === by) continue;
        rests = 0;
        cx.length = cy.length = 0;
        speed = null;
        for (const l of layers) (l.was = new Map()), (l.nx.length = l.ny.length = 0);
        fresh = n;
      }
      for (const o of bigs) (o.marks = []), (o.given = false);
      now += 1000 / 60;
      g.frame(now);
      if (n % 100 === 0) await pause(0);
      const b = g.play.body;
      put(cx, view.camXf);
      put(cy, view.camYf);
      // A blow holds the game a moment and shakes the picture (order 94): its own answer, not a fault.
      if (g.play.t === clock) blow = n;
      clock = g.play.t;
      const shaken = n - blow < 26;
      const N = cy.length;
      const here = `${b.x} ${b.y} ${view.camXf} ${view.camYf}`;
      rests = here === at ? rests + 1 : 0;
      at = here;
      const state = `${b.onGround ? "on the ground" : "in the air"}${g.play.riding ? ", riding" : ""}${g.play.boss ? `, the boss ${g.play.boss.state?.phase ?? ""}` : ""}`;
      const [ux, uy] = [N > 1 ? cx[N - 1] - cx[N - 2] : 0, N > 1 ? cy[N - 1] - cy[N - 2] : 0];
      // 4: the camera's own speed.
      if (speed && n > 3 && !shaken) {
        const [jx, jy] = [Math.abs(ux - speed[0]), Math.abs(uy - speed[1])];
        if (level === "langkaia" && n < 400) out.plain = [Math.max(out.plain[0], jx), Math.max(out.plain[1], jy)];
        if (jx > 0.5) find(out.jerks, "across", jx, "", `${speed[0].toFixed(2)} -> ${ux.toFixed(2)} a frame, ${before} -> ${state}`, 8);
        if (jy > 0.5) find(out.jerks, "down", jy, "", `${speed[1].toFixed(2)} -> ${uy.toFixed(2)} a frame, ${before} -> ${state}`, 8);
      }
      speed = [ux, uy];
      before = state;
      /** To and fro within three frames: a, then b (or a rest, then b). */
      const fro = (a: number, m: number, z: number) => (z * m < 0 ? Math.min(Math.abs(z), Math.abs(m)) : m === 0 && z * a < 0 ? Math.min(Math.abs(z), Math.abs(a)) : 0);
      const reels = N > 3 && (fro(cy[N - 3] - cy[N - 4], cy[N - 2] - cy[N - 3], uy) > 0.2 || fro(cx[N - 3] - cx[N - 4], cx[N - 2] - cx[N - 3], ux) > 0.2);
      for (const l of layers) {
        const is = new Map<number, Mark[]>();
        for (const o of of(l.canvas).marks) {
          const s = is.get(o.k);
          if (s) s.push(o);
          else is.set(o.k, [o]);
        }
        const t = /translate3d\(([-\d.]+)px, ([-\d.]+)px/.exec(l.canvas.style.transform);
        put(l.nx, t ? Number(t[1]) * css : 0);
        put(l.ny, t ? Number(t[2]) * css : 0);
        // How much of the picture (by area) went how far beyond where the camera went, or to and fro.
        const beyond: Tally = new Map();
        const beside: Tally = new Map();
        const shiver: Tally = new Map();
        const rose: Tally = new Map();
        let all = 0;
        const slid = Math.abs(cx[0] - cx[N - 1]);
        let quakes: [number, Mark] | null = null;
        const street = l.f >= 1;
        for (const [k, s] of is) {
          const w = l.was.get(k);
          if (!w || w.length !== s.length || s.length > 40) continue;
          for (let i = 0; i < s.length; i++) {
            const o = s[i];
            if (o.x + o.w <= 0 || o.x >= W || o.y + o.h <= 0 || o.y >= H || o.a < 0.12) continue;
            const p = w[i];
            if (Math.abs(o.x - p.x) > 12) continue;
            o.p = p;
            o.t = Math.min(BACK - 1, p.t + 1);
            const area = Math.min(o.w * o.h, 3000);
            all += area;
            if (!street) {
              // Where it was on the glass, now less then, against the camera in the same frames: between not at all and as the street.
              let [worst, hi, lo, far] = [0, 0, 0, 0];
              const side = l.f > 0 && o.w < W / 2;
              let q: Mark = p;
              for (let j = 1; j <= o.t; j++) {
                const M = N - 1 - j;
                const up = cy[M] - cy[N - 1];
                if (up > hi) hi = up;
                if (up < lo) lo = up;
                const d = o.y - q.y + l.ny[N - 1] - l.ny[M];
                const off = d > hi ? d - hi : d < lo ? d - lo : 0;
                if (off > worst ? off > -worst : -off > Math.abs(worst)) worst = off;
                if (side) {
                  const e = o.x - q.x + l.nx[N - 1] - l.nx[M] + (cx[N - 1] - cx[M]) * l.f;
                  if (Math.abs(e) > Math.abs(far)) far = e;
                }
                if (j === o.t) q.p = null;
                else q = q.p!;
              }
              // Drawn by the screen's columns (a hill's edge, a bank): it has no place of its own to move from as the view goes across.
              const columns = slid > 1 && o.x === q.x;
              if (Math.abs(worst) > 1.05 && !columns) add(beyond, Math.round(worst), area, o);
              if (Math.abs(far) > 1.05 && !columns) add(beside, Math.round(far), area, o);
            } else if (o.t > 3) p.p!.p!.p = null;
            const d1 = o.y - p.y + l.ny[N - 1] - l.ny[N - 2];
            if (Math.abs(uy) < 0.001 && !b.onGround && Math.abs(d1) > 0.3) add(rose, Math.round(d1), area, o);
            if (o.t > 2 && !shaken && !reels) {
              const p2 = p.p!;
              const p3 = p2.p!;
              const f = fro(p2.y - p3.y + l.ny[N - 3] - l.ny[N - 4], p.y - p2.y + l.ny[N - 2] - l.ny[N - 3], d1);
              if (f > 0.45) {
                add(shiver, Math.round(f * 4) / 4, area, o);
                if (f >= 1.4 && s.length === 1 && area >= 30 && (!quakes || f > quakes[0])) quakes = [f, o];
              }
              const e = fro(p2.x - p3.x, p.x - p2.x, o.x - p.x);
              if (e >= 2 && s.length === 1 && area >= 30 && (!quakes || e > quakes[0])) quakes = [e, o];
            }
          }
        }
        const top = (o: Tally): [number, number, Mark | null] => {
          let best: [number, number, Mark | null] = [0, 0, null];
          for (const [k, e] of o) if (e.area > best[1]) best = [k, e.area, e.most];
          return best;
        };
        const part = (a: number, m: Mark | null) => `${Math.round((100 * a) / Math.max(1, all))} % of it (${m ? `${named(m)} at ${Math.round(m.x)},${Math.round(m.y)}` : ""})`;
        // A layer, not one bird on it: a tenth of what is drawn on it, and no little thing.
        const much = (a: number) => a > 1500 && a > all * 0.1;
        const [r, ra] = top(rose);
        if (much(ra)) out.air[l.name] = +((out.air[l.name] ?? 0) + Math.abs(r)).toFixed(1);
        if (l.f !== 1) {
          const [w, wa, wm] = top(beyond);
          if (much(wa)) find(out.layers, l.name, Math.abs(w), slid > 3 ? "rides" : "down", `${slid > 3 ? "as the view goes across, " : ""}down ${w} beyond the camera's ${(cy[0] - cy[N - 1]).toFixed(1)}, ${part(wa, wm)}, ${state}`, 30, l, wm);
          const [o, oa, om] = top(beside);
          if (much(oa)) find(out.layers, l.name, Math.abs(o), "across", `across ${o} off its speed, ${part(oa, om)}, ${state}`, 30, l, om);
          const [f, fa, fm] = top(shiver);
          if (much(fa)) find(out.shivers, l.name, f, "layer", `the layer, ${part(fa, fm)}, the camera ${uy.toFixed(2)} a frame, ${state}`, 30, l, fm);
        }
        if (quakes) find(out.shivers, l.name, quakes[0], `${quakes[1].k}`, `a thing, ${named(quakes[1])}, at ${Math.round(quakes[1].x)},${Math.round(quakes[1].y)}, ${state}`, 30, l, quakes[1]);
        // 3: what was not there.
        if (n > fresh + 5) {
          const lone = (a: Map<number, Mark[]>, z: Map<number, Mark[]>) => {
            const o: Mark[] = [];
            for (const [k, s] of a) {
              const w = z.get(k);
              if (w && w.length === s.length) continue;
              for (const e of s) if (e.a >= 0.35 && e.w * e.h >= 100 && !w?.some((r) => Math.abs(r.x - e.x) <= 10 && Math.abs(r.y - e.y) <= 10)) o.push(e);
            }
            return o;
          };
          const come = lone(is, l.was);
          if (come.length) {
            const gone = lone(l.was, is);
            for (const o of come) {
              // Come in over the picture's edge, or in the place of something like it (the next picture of a thing that moves).
              if (o.x < 8 || o.y < 8 || o.x + o.w > W - 8 || o.y + o.h > H - 8) continue;
              const like = (r: Mark) => Math.min(o.x + o.w, r.x + r.w) - Math.max(o.x, r.x) > -4 && Math.min(o.y + o.h, r.y + r.h) - Math.max(o.y, r.y) > -4;
              if (gone.some(like)) continue;
              find(out.pops, l.name, Math.round(Math.sqrt(o.w * o.h)), `${o.k}`, `${named(o)} at ${Math.round(o.x)},${Math.round(o.y)}, ${Math.round(o.a * 100)} %, ${state}`, 5, l, o);
            }
          }
        }
        l.was = is;
      }
    }
    const tidy = (a: Any[]) => a.sort((x, y) => y.by - x.by).map(({ at, x, by, on, what, seen }) => ({ at, x, by: +by.toFixed(2), on, what, seen: +seen.toFixed(2) }));
    return send({ level, frames: n, waited, ms: Math.round(performance.now() - t0), ended, size: `${W}x${H}, ${looks} looks`, layers: tidy(out.layers), shivers: tidy(out.shivers), pops: tidy(out.pops), jerks: tidy(out.jerks), plain: out.plain, air: out.air });
  };
  go().catch((e) => send({ level: location.search, error: `${e} ${e?.stack ?? ""}` }));
};

const waits = new Map<string, (p: Pass) => void>();
/** A phone's browser asking for its next level: handed what to answer with. */
const nexts = new Map<string, (go: (at: string) => void) => void>();
const headers = { "Cross-Origin-Opener-Policy": "same-origin", "Cross-Origin-Embedder-Policy": "require-corp" };
const server = Bun.serve({
  port: PORT,
  idleTimeout: 0,
  async fetch(req) {
    const { pathname, searchParams } = new URL(req.url);
    if (pathname === "/done") {
      const p = (await req.json()) as Pass;
      waits.get(p.ask)?.(p);
      return new Response("ok", { headers });
    }
    // The next level for a phone's browser, once the one before it is answered for.
    if (pathname === "/next") return new Response(await new Promise<string>((go) => nexts.get(searchParams.get("phone")!)!(go)), { headers });
    if (pathname === "/phone") {
      const { w, h } = phoneOf(searchParams.get("phone")!)!;
      const next = `const f = document.querySelector("iframe"); (async () => { for (;;) { const at = await (await fetch("/next?phone=${searchParams.get("phone")}")).text(); if (!at) break; f.src = at; } })();`;
      return new Response(`<!doctype html><body style="margin:0"><iframe style="border:0;width:${w}px;height:${h}px"></iframe><script>${next}</script>`, { headers: { ...headers, "content-type": "text/html" } });
    }
    const file = pathname.replace(/^\/viking\//, "") || "index.html";
    const path = join(dist!, file);
    if (file.includes("..") || !existsSync(path)) return new Response("no", { status: 404, headers });
    if (file !== "index.html") return new Response(Bun.file(path), { headers });
    const html = await Bun.file(path).text();
    return new Response(html.replace("<head>", () => `<head><script>(${inPage.toString()})()</script>`), { headers: { ...headers, "content-type": "text/html" } });
  }
});

/** The browser's own work left out as far as it goes: it puts the page together ten times a second, and draws in the page's own process. */
const QUIET = ['user_pref("layout.frame_rate", 10);', 'user_pref("gfx.canvas.remote", false);', 'user_pref("gfx.canvas.accelerated", false);'];

let asked = 0;
/** Each level in turn in one phone's browser, `each` handed what was found. */
async function play(phone: string, each: (r: Pass) => void) {
  const profile = mkdtempSync(join(tmpdir(), "motion-"));
  writeFileSync(join(profile, "user.js"), [...phonePrefs(phoneOf(phone)!.dpr, true), ...QUIET].join("\n"));
  const asks: ((at: string) => void)[] = [];
  let wants: ((go: (at: string) => void) => void) | null = null;
  nexts.set(phone, (go) => (wants ? wants(go) : asks.push(go)));
  const browser = Bun.spawn(["firefox", "--headless", "--no-remote", "--profile", profile, "--window-size=1400,1400", `http://localhost:${PORT}/phone?phone=${phone}`], { stdout: "ignore", stderr: "ignore" });
  for (const level of levels) {
    const go = asks.shift() ?? (await new Promise<(at: string) => void>((done) => (wants = done)));
    wants = null;
    const ask = `${++asked}`;
    const got = new Promise<Pass>((done) => waits.set(ask, done));
    go(`/viking/?debug&told&quality=4&steps=0&auto&level=${level}&most=${opt("most", "15000")}&ask=${ask}${QUERY ? `&${QUERY}` : ""}`);
    const timer = new Promise<Pass>((done) => setTimeout(() => done({ level, error: "no answer in five minutes" } as Pass), 300_000));
    each(await Promise.race([got, timer]));
  }
  browser.kill();
  await browser.exited;
  rmSync(profile, { recursive: true, force: true });
}

const plainly = (f: Found[]) => f.filter((o) => o.seen >= SEEN).length;
const t0 = performance.now();
const results = new Map<string, Pass[]>();
await Promise.all(
  phones.map(async (phone) => {
    const list: Pass[] = [];
    results.set(phone, list);
    await play(phone, (r) => {
      const { level } = r;
      if (OUT) appendFileSync(OUT, `${JSON.stringify({ phone, dist, ...r })}\n`);
      if (r.error) {
        console.log(`${phone} ${level}: ${r.error}`);
        return;
      }
      list.push(r);
      const air = Object.entries(r.air).map(([k, v]) => `${k} ${v}`).join(", ");
      console.log(`${phone} ${level}: ${r.frames} frames (${r.waited} of them a wait, not drawn) to ${r.ended} in ${(r.ms / 1000).toFixed(0)} s; ${r.size}; seen: layers ${plainly(r.layers)}, shivers ${plainly(r.shivers)}, pops ${plainly(r.pops)}; moved in the air with the camera at rest: ${air || "nothing"}`);
    });
  })
);
for (const [phone, list] of results) {
  const plain = list.find((r) => r.level === "langkaia")?.plain ?? [1.5, 1.5];
  const jerks = (r: Pass) => r.jerks.filter((j) => j.by > (j.on === "across" ? plain[0] : plain[1]) + 0.05);
  const of = (name: string, f: (r: Pass) => Found[]) => {
    const every = list.flatMap((r) => f(r).map((o) => ({ level: r.level, ...o }))).sort((a, b) => b.by - a.by);
    const all = every.filter((o) => o.seen >= SEEN);
    console.log(`\n${phone}, ${name}: ${all.length}${every.length > all.length ? ` (and ${every.length - all.length} behind something nearer)` : ""}`);
    for (const o of all.slice(0, TOP)) console.log(`  ${o.level.padEnd(16)} frame ${String(o.at).padStart(5)} x ${String(o.x).padStart(5)}  ${o.by.toFixed(1).padStart(5)}  on ${o.on.padEnd(6)} ${Math.round(o.seen * 100)} % seen, ${o.what}`);
  };
  of("1 layers that moved otherwise than their share", (r) => r.layers);
  of("2 what shivers", (r) => r.shivers);
  of("3 what pops", (r) => r.pops);
  of(`4 where the camera jerks (over ${plain.map((p) => p.toFixed(2)).join(" across, ")} down)`, jerks);
}
console.log(`\n${((performance.now() - t0) / 60000).toFixed(1)} minutes`);
server.stop(true);
process.exit(0);
