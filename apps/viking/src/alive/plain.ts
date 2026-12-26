import { R, ctx, view } from "@larshansen/pixelkit/paint";
import { PLAIN, glow } from "./dressed";
import { frame, stamp, type Frame } from "./frames";
import { pix, rows, turn, type Pix } from "./wig";
import { LANDS, clamp, heronIn, once } from "./wardrobe";

// What stood there before the Neon Invaders came (order 129, ADR 0107): under each poster the place's own, behind each neon heart the town's clock
// or the path's sign, where each pink flamingo stands a heron or something from a garden or a shed, and on the mirror ball's cable a crane's hook.
// Oslo's own colours, no neon and no red outline; and how each of Loki's goes (`alive/invasion.ts` says where they stand).

const C: Record<string, string> = {
  a: "#d08058",
  P: "#e9e2d2", p: "#c9c0ae", i: "#6a6258", m: "#4a4e58", M: "#6b707b",
  b: "#a9c4d2", B: "#7ea3b8", u: "#4f7c98", g: "#6f8f62", G: "#3f5c48", s: "#8d8a80", S: "#bdb6a6", r: "#8a4a44", R: "#6e3a38", y: "#b89a5a", Y: "#8a7040", n: "#3a3e46", w: "#f2efe6", o: "#8a6a48", O: "#b08a5c", D: "#5e4630", e: "#3a628c", E: "#2c4c70"
};
const make = (name: string, art: readonly string[]) => frame(name, C, [art]);

// --- The place's own poster: a small picture of it, twelve by eight, and two lines of print --------------------------------------------------

const VIEWS: Record<string, readonly string[]> = {
  akershus: ["bbbbnbbbbbbb", "bbbnnnbbbbbb", "bbbSssbbbbbb", "bbbSssbSbSbS", "bbbSssbSssss", "SbSSssSSssss", "SSsssssSsnss", "uuuuuuuuuuuu"],
  radhuset: ["bbbbbbbbbbbb", "brrrbbbrrrbb", "brRrbbbrRrbb", "brrrbbbrwrbb", "brRrbbbrRrbb", "brrrrrrrrrbb", "brRrRrRrRrbb", "SSSSSSSSSSSS"],
  slottet: ["bbbbbrbbbbbb", "bbbbbnbbbbbb", "bbbbyyyybbbb", "yyyywywyyyyy", "ynynwnwnynyn", "yyyywywyyyyy", "ynynwnwnynyn", "gggggSSggggg"],
  holmenkollen: ["bbbbbbbbbnnb", "bbbbbbbbnnbb", "bbbbbbbnwbbb", "bbbbbnnwbbbb", "bbbnnwwbbbbb", "GwwwwwbbbGbb", "GGwwwwwwGGGb", "wwwwwwwwwwww"],
  akerselva: ["bbbbbbbbbbbb", "bbrrrrbbbbbb", "bbrnrnrbbGGb", "bbrrrrrbGGGG", "gguwwwgggGGg", "gguwwwgggggg", "guuwwwuugggg", "uuuuuuuuuuuu"],
  nordmarka: ["bbbbbbbbbbbb", "bbGbbbbbGbbb", "bGGGbbbGGGbb", "bGGGbGbGGGbG", "GGGGGGGGGGGG", "bbobGGGbobGG", "ggogggggoggg", "gggggSSSgggg"],
  stortinget: ["bbbbbnbbbbbb", "bbbbyyybbbbb", "bbbyyyyybbbb", "yybyyyyybyyy", "ynyynynyynyn", "yyyyyyyyyyyy", "ynyynynyynyn", "SSSSSSSSSSSS"],
  ekeberg: ["bbbbbbbbbbbb", "bbbbwwwwwbbb", "bbbbnwnwnbbb", "bbbwwwwwwwbb", "bbGgggggggGb", "bGGGgggGGGGg", "GGGgggGGGggg", "uuuuuuuuuuuu"],
  nabolaget: ["bbbbbbbbbbbb", "bbbbwwbbbbbb", "bbwwwwwwbbbb", "bwwwwwwwwbbG", "bbyyyyyybbGG", "bbynyynybbGG", "bbyyDyyybbob", "wwwwwwwwwwww"],
  bygdoy: ["bbbbbbbbDDbb", "bbbbbbbbbDbb", "bDbbbSSSbDbb", "bDbbbSrSbDbb", "bDDbbSSSbDbb", "bbDooooooDbb", "uuDDooooDDuu", "uuuuDDDDuuuu"],
  vigelandsparken: ["bbbbbSbbbbbb", "bbbbbSsbbbbb", "bbbbbSsbbbbb", "bbbbbSsbbbbb", "GbbbbSsbbbbG", "GGbbbSsbbbGG", "GGGbSSSSbGGG", "ggSSSSSSSSgg"],
  ostensjovannet: ["BBBBBBBBBBBB", "BBBBBBnoBBBB", "BBBBBBwyBBBB", "BBBBBBwBBBBB", "uuuDoowouuuu", "uuuuoooouuuu", "uuuuBBBBuuug", "gguuuuuuuugg"],
  bjorvika: ["bbybbbbbbbbb", "byyyyyyyybbb", "bbybbbbnbbbb", "bbybbbbnbbSb", "bbybSSbbbSSS", "bbybSnSbbSnS", "bbySSSSSSSSS", "oooooooooooo"],
  gamlebyen: ["bbbbbbbbbbbb", "bbbbbbbSSbbb", "bSSSbbbSnsbb", "SSnSSbSSnSsb", "SnnnSSSnnnSb", "SnnnSsSnnnSs", "SnnnSsSnnnSs", "gggggggggggg"]
};
const bill = (id: string): Pix => {
  const p = pix(16, 21);
  rows(p, 0, 0, ["mmmmmmmmmmmmmmmm", ...Array(14).fill("mPPPPPPPPPPPPPPm"), "mppppppppppppppm", ...Array(4).fill("..m..........m.."), ".mmm........mmm."], C);
  rows(p, 2, 2, VIEWS[id] ?? VIEWS.akershus, C);
  rows(p, 3, 11, ["iiiiiiiiii", "..........", ".iiiiiii.."], C);
  return p;
};
export const billOf = (id: string) => once(`the poster of ${id}`, () => bill(id), null);

// --- The town's clock, and the path's sign -----------------------------------------------------------------------------------------------------

const CLOCK = ["...GGGGGG...", "..GPPnPPPG..", ".GPPPnPPPPG.", ".GPPPnPPPPG.", ".GPPPnnnPPG.", ".GpPPPPPPpG.", "..GpPPPPpG..", "...GGGGGG..."];
const PATH = ["............", ".OOOOOOOOO..", ".owowwowooO.", ".DDDDDDDDD..", "............", "..OOOOOOOOO.", ".OoowwowowO.", "..DDDDDDDDD."];
const POST = [".....mM.....", ".....mM.....", ".....mM.....", ".....mM.....", ".....mM.....", ".....mM.....", ".....mM.....", ".....mM.....", "....mmMM....", "...mmmmmm..."];
const WOOD = POST.map((r, i) => (i < 8 ? r.replace("mM", "oD") : i === 8 ? "....goDg...." : "....gggg...."));
/** Slottet's own (order 131): a street's name in white on blue enamel, on a post of green iron with a small crown. */
const STREET = ["....y.yy.y..", "....yyyyyy..", "....yYyyYy..", "wwwwwwwwwwww", "weeeeeeeeeew", "wewwewewwwew", "wEEEEEEEEEEw", "wwwwwwwwwwww"];
const IRON = POST.map((r) => r.replace("mM", "Gg").replace(/m/g, "G").replace(/M/g, "g"));
/** Holmenkollen's (order 131): the trail's, a skier on blue, its post banded red. */
const TRAIL = [".eeeeeeeeee.", "eeeeewweeeee", "eeeeewweeewe", "eewewwwwwwee", "eeewewweeeee", "eeeewewweeee", "ewwwwwwwwwwe", ".EEEEEEEEEE."];
const BANDED = POST.map((r, i) => (i < 8 ? r.replace("mM", i > 0 && i < 4 ? "rR" : "oD") : i === 8 ? "...wwwwww..." : "..wwwwwwww.."));
/** Akerselva's (order 133): the river's lifebuoy, on its post. */
const BUOY = ["...waaaw....", "..wwaaaww...", ".aaa.oDaaa..", ".aa..oD.aa..", ".aa..oD.aa..", ".aaa.oDaaa..", "..wwaaaww...", "...waaaw...."];
/** Stortinget's (order 133): the platform's sign, a train's front in white on blue. */
const TRAIN = ["eeeeeeeeeeee", "eeewwwwwweee", "eewwwwwwwwee", "eewEEwwEEwee", "eewEEwwEEwee", "eewwwwwwwwee", "eewyywwyywee", "EEEEEEEEEEEE"];
/** Gamle Oslo's (order 136): a yard's bird table, snow on its roof and a blue tit under it, on a wooden post. */
const TABLE = ["....wwww....", "..wwwwwwww..", ".wwwSwwwSww.", ".oOOOOOOOOo.", "..D..b...D..", "..D.byy..D..", ".oOOOOOOOOo.", ".DDDDDDDDDD."];
const SNOWED = WOOD.map((r, i) => (i < 8 ? r : i === 8 ? "...wwwwww..." : "..wwwwwwww.."));
/** Ekeberg's (order 136): the viewpoint's, the looped square in white on blue, on a wooden post. */
const LOOPED = ["eeewweewweee", "eeweewweewee", "eeewwwwwweee", "eeeeweeweeee", "eeeeweeweeee", "eeewwwwwweee", "eeweewweewee", "EEEwwEEwwEEE"];
/** Where the way is a path, not a street. */
const PATHS = new Set(["holmenkollen", "akerselva", "nordmarka", "ekeberg", "vigelandsparken", "korketrekkeren", "ostensjovannet"]);
/** The signs that have a lamp in them, after dark. */
const lampIn = (id: string) => !PATHS.has(id) && id !== "slottet" && id !== "nabolaget";
/** Each level's ordinary sign: its board and its post. */
const signFor = (id: string): [string, readonly string[], readonly string[]] =>
  id === "slottet" ? ["the palace square's sign", STREET, IRON] : id === "holmenkollen" ? ["the trail's sign", TRAIL, BANDED] : id === "akerselva" ? ["the river's lifebuoy", BUOY, WOOD] : id === "stortinget" ? ["the platform's sign", TRAIN, POST] : id === "nabolaget" ? ["the yard's bird table", TABLE, SNOWED] : id === "ekeberg" ? ["the viewpoint's sign", LOOPED, WOOD] : PATHS.has(id) ? ["a path's sign", PATH, WOOD] : ["the town's clock", CLOCK, POST];
export const signOf = (id: string) => {
  const [name, board, post] = signFor(id);
  return once(`${name} on its post`, () => signPix(board, post), null);
};
function signPix(board: readonly string[], post: readonly string[]) {
  const p = pix(12, 18);
  rows(p, 0, 8, post, C);
  if (board === PATH) rows(p, 5, 0, Array(8).fill("oD"), C);
  rows(p, 0, 0, board, C);
  return p;
}
/** A board turning on its post: one row of columns picked from it, `w` of its twelve. */
const squeezed = (name: string, f: Frame, w: number) =>
  once(`${name}, ${w} wide`, () => {
    const p = pix(12, 18);
    const r = f.runs;
    for (let i = 0; i < r.length; i += 4)
      for (let k = 0; k < r[i + 2]; k++) {
        const x = r[i] + k;
        const y = r[i + 1];
        if (y >= 8) p.c[y * 12 + x] = f.ink[r[i + 3]];
        else if (w >= 12) p.c[y * 12 + x] = f.ink[r[i + 3]];
      }
    if (w < 12)
      for (let y = 0; y < 8; y++)
        for (let j = 0; j < w; j++) {
          const from = Math.floor(((j + 0.5) / w) * 12);
          const at = pixelOf(f, from, y);
          if (at) p.c[y * 12 + Math.floor(6 - w / 2) + j] = at;
        }
    return p;
  }, null);
function pixelOf(f: Frame, x: number, y: number): string | null {
  const r = f.runs;
  for (let i = 0; i < r.length; i += 4) if (r[i + 1] === y && x >= r[i] && x < r[i] + r[i + 2]) return f.ink[r[i + 3]];
  return null;
}
export const SIGN_ENDS = 54;
/** The board spins on its post, slower and slower, his side and the town's, until the town's stays: three flips in all, no more (ADR 0098: dark to light and back once). */
export function signGoes(neon: Frame, id: string, x: number, y: number, age: number) {
  const own = signOf(id);
  if (age >= SIGN_ENDS) {
    stamp(own, x, y);
    // The town's clock has a lamp in it, after dark.
    if (lampIn(id)) glow(x + 3, y + 1, 6, 6, "lamp");
    return;
  }
  const q = age / SIGN_ENDS;
  const turnsDone = 1.5 * (1 - (1 - q) * (1 - q));
  const half = Math.floor(turnsDone * 2 + 0.5);
  const c = Math.abs(Math.cos(turnsDone * Math.PI * 2));
  const w = c > 0.86 ? 12 : c > 0.6 ? 9 : c > 0.3 ? 6 : 2;
  stamp(half % 2 ? squeezed(`${id}'s own`, own, w) : squeezed("his heart", neon, w), x, y);
}

// --- The poster rolls up ------------------------------------------------------------------------------------------------------------------------

export const POSTER_ENDS = 56;
/** His poster rolls itself up from its foot, LOKI last, drops off, bounces once and is gone behind the ground; the place's own was under it. */
export function posterGoes(his: Frame, own: Frame, x: number, y: number, age: number) {
  stamp(own, x, y);
  if (age >= POSTER_ENDS) return;
  const up = clamp((age - 2) / 16);
  const left = Math.round(15 * (1 - up * up));
  if (left > 0) {
    const g = ctx();
    g.save();
    g.beginPath();
    g.rect(x - view.camX - 1, y - view.camY, 18, left);
    g.clip();
    stamp(his, x, y);
    g.restore();
  }
  // The roll, fatter as it goes, its paper's back showing.
  const k = age - 19;
  const drop = k < 0 ? 0 : k < 14 ? k * k * 0.11 : 21 - Math.sin(((k - 14) / 12) * Math.PI) * 6 + Math.max(0, k - 26) * 1.2;
  const ry = y + (k < 0 ? left : 0) + drop;
  const h = 2 + Math.round(up * 2);
  const rx = x + (k > 0 ? k * 0.35 : 0);
  R(Math.round(rx) - 1, Math.round(ry), 18, h, "#1a0f14");
  R(Math.round(rx), Math.round(ry), 16, Math.max(1, h - 1), "#cfc4e6");
  R(Math.round(rx), Math.round(ry) + h - 2, 16, 1, "#ff2d95");
}

// --- Where the flamingos stand -------------------------------------------------------------------------------------------------------------------

const HERON = make("a heron on one leg", ["...nn.....", "..nPPn....", "...PPyyy..", "...PP.....", "...sP.....", "...PP.....", "..BBPp....", ".BBBBPp...", ".BMBBBp...", "nMMBBp....", "nnMM......", "...i......", "...i......", "..ii......", "...i......", "..iii....."]);
const URN = make("a garden urn, pansies in it", ["..g.w.g...", ".wgyguwg..", "gyuwgwyug.", "gguggyggg.", ".SSSSSSSs.", "..SSSsss..", "..SSssss..", "...Ssss...", "....Ss....", "...SSss...", "..SSssss.."]);
const CAN = make("a watering can", ["...gggg.....", "..g....g....", "..g....g..gG", ".gggggggG.gG", ".gGgggggGgG.", ".gggggggGG..", ".gggggggG...", ".GGGGGGGG..."]);
const SKIS = make("a pair of skis crossed in the snow", [".OO.......OO.", "OO.........OO", ".OO.......OO.", "..OO.....OO..", "..DOO...OOD..", "...DOO.OOD...", "...mDOOODm...", "....nnOnn....", "....OOnOO....", "...OOD.DOO...", "..OOD...DOO..", "..OD.....DO..", ".OOD.....DOO.", "wwwww...wwwww"]);
const BLOCK = make("a chopping block, the axe in it", ["......oo....", ".....oo.....", "....oo......", "..nMMo......", ".nMMMn......", "..OOOOOOO...", ".OyOyyOyOO..", ".DooDoooDo..", ".DooDoooDo..", ".DDoDDooDD.."]);
const SLED = make("a kick-sled", ["nnn.........", "..M.........", "..M.........", "..M.........", "..MOOOOO....", "..M.oooM....", "..M....M....", "..M....M....", ".MM....M...M", "MMMMMMMMMMM."]);
/** What is there instead of a flamingo. */
const STANDS: Record<string, Frame> = { slottet: URN, holmenkollen: SKIS, akerselva: HERON, nordmarka: BLOCK, ekeberg: URN, nabolaget: SLED, bygdoy: CAN, vigelandsparken: URN, korketrekkeren: SLED, ostensjovannet: HERON, gamlebyen: CAN };
export const standOf = (id: string) => STANDS[id] ?? URN;
const tipped = (his: Frame, deg: number) =>
  once(`the flamingo tipped ${deg}`, () => {
    const p = pix(8, 14);
    const r = his.runs;
    for (let i = 0; i < r.length; i += 4) for (let k = 0; k < r[i + 2]; k++) p.c[r[i + 1] * 8 + r[i] + k] = his.ink[r[i + 3]];
    return turn(p, deg, 3, 13, 32, 32, 15, 20);
  }, null);
export const STAND_ENDS = 100;
/** The flamingo rocks on its wire, over and back, and falls stiff as a board; what stands there is back in its place, or flies in. */
export function flamingoGoes(his: Frame, id: string, x: number, foot: number, age: number) {
  const own = standOf(id);
  const ox = x + 4 - Math.round((own.x1 + own.x0) / 2);
  if (age >= STAND_ENDS) return stamp(own, ox, foot - own.y1);
  if (age < 54) {
    const deg = age < 24 ? Math.sin(age * 0.42) * age * 1.3 : age < 32 ? 20 + ((age - 24) / 8) * 70 : 90 - (age < 38 ? Math.sin(((age - 32) / 6) * Math.PI) * 14 : 0);
    stamp(tipped(his, Math.round(deg / 10) * 10), x + 3 - 15, foot - 21 + (age > 44 ? Math.round((age - 44) ** 1.5 * 0.4) : 0));
  }
  const k = age - 48;
  if (k < 0) return;
  if (own === HERON) return k < LANDS ? heronIn(x + 4, foot - 9, k) : stamp(own, ox, foot - own.y1);
  // Up from behind where the ground dips, with a small hop.
  const up = k < 9 ? 1 - k / 9 : 0;
  stamp(own, ox, foot - own.y1 + Math.round(up * own.y1) - (k > 9 && k < 17 ? Math.round(Math.sin(((k - 9) / 8) * Math.PI) * 2) : 0));
}

// --- The crane's hook ----------------------------------------------------------------------------------------------------------------------------

const HOOK = make("a crane's hook in its block", ["..mmm..", ".myyym.", ".myMym.", ".myyym.", "..mmm..", "...M...", "...MM..", ".M..MM.", ".MM.MM.", "..MMM.."]);
export const HOOK_ENDS = 66;
/** The ball lets go of its cable; what the cable is for comes down on it. */
export function hook(x: number, y: number, up: number, age: number) {
  const q = clamp((age - 26) / 34);
  const cable = Math.round(up * (age >= PLAIN ? 1 : age < 10 ? 1 - age / 14 : 0.3 + 0.7 * q * q * (3 - 2 * q)));
  const foot = y - 4 - up + cable;
  R(x, y - 4 - up, 1, cable, "#5f6878");
  if (age > 22) stamp(HOOK, x - 3, foot);
}
