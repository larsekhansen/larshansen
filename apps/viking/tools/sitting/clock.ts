// The clock of a sitting (README.md beside this): every beat of the story, with the seconds of play between it and the one before.
//
//   bun tools/sitting/clock.ts <a sitting's folder> [<another, for its seconds beside the first's>]
//
// A beat is a talk, a call, a page, the way in, or a thing he passes that nobody says a word about (`TRACES` in hands.ts). The signs, the flags and the cards are none.
// Seconds of play are counted from where the beat before let go of him; the map takes no time here, since how long one stays there is one's own.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Met } from "./hands";

interface Beat {
  key: string;
  level: string;
  x: number;
  what: string;
  /** Steps played when it began, and how long the clock stood for it. */
  play: number;
  stood: number;
  lines: number;
}
const WORDS = { trace: "passes", call: "the raven calls", "way in": "the words on the map" } as Record<string, string>;
const beats = (folder: string) => {
  const met: Met[] = readFileSync(join(folder, "met.jsonl"), "utf8").trim().split("\n").map((l) => JSON.parse(l));
  const out: Beat[] = [];
  // (From «Igjen» he goes to the first page before there is a level.)
  let again = false;
  met.forEach((m, i) => {
    again ||= m.what === "card" && m.of === "finish-tell";
    // What the raven says in passing has no talk to turn: it is told when he has said it.
    const passing = m.what === "told" && m.of === m.level && !met.slice(0, i).some((n) => n.level === m.level && ((n.what === "talk" && n.of.split("/").length === 2 && n.of.startsWith(`${m.level}/`) && /^\d+$/.test(n.of.split("/")[1])) || n.what === "page"));
    // Ekeberg's answer comes out of the wind, and no raven's call has a mark of its own there (`raven/once.ts`).
    if (m.what === "aloud" && /Váfuðr\.?$/.test(m.text ?? "") && m.level === "ekeberg") return void out.push({ key: "ekeberg answer 0", level: m.level, x: m.x, what: "he calls, and the right word comes back", play: m.play, stood: 0, lines: 1 });
    if (passing) return void out.push({ key: `${m.level} says in passing 0`, level: m.level, x: m.x, what: "the raven says something in passing", play: m.play, stood: 0, lines: 1 });
    if (!["talk", "page", "call", "way in", "trace"].includes(m.what)) return;
    const name = m.what === "talk" ? `talk: ${m.of.replace(/\/\d+$/, "")}` : m.what === "page" ? `page: ${m.level === "langkaia" || !m.level ? "the first page" : again ? "the first page, again" : m.level}` : m.what === "trace" ? `passes ${m.of}` : WORDS[m.what];
    const last = out.at(-1);
    const until = met.slice(i + 1).find((n) => n.play > m.play)?.stood ?? met.at(-1)!.stood;
    if (last && last.level === m.level && last.what === name && m.play - last.play < 30) return void ((last.lines += 1), (last.stood = Math.max(last.stood, until - (last as Beat & { from: number }).from)));
    const n = out.filter((b) => b.level === m.level && b.what === name).length;
    out.push(Object.assign({ key: `${m.level} ${name} ${n}`, level: m.level, x: m.x, what: name, play: m.play, stood: until - m.stood, lines: 1 }, { from: m.stood }));
  });
  return { out, end: met.at(-1)! };
};
const [a, b] = process.argv.slice(2);
if (!a) throw new Error("usage: bun clock.ts <folder> [<another>]");
const one = beats(a);
const two = b ? beats(b) : null;
const s = (steps: number) => (steps / 60).toFixed(0);
const gap = (of: Beat[], i: number) => (i ? of[i].play - of[i - 1].play : of[0].play);
const at = (n: number) => `${Math.floor(n / 3600)}:${String(Math.floor(n / 60) % 60).padStart(2, "0")}`;
console.log(`| Played | Level | What | Lines | Since the one before (s) | The clock stands (s) |${two ? " The other's (s) |" : ""}\n|---|---|---|---|---|---|${two ? "---|" : ""}`);
one.out.forEach((e, i) => {
  const j = two?.out.findIndex((o) => o.key === e.key) ?? -1;
  console.log(`| ${at(e.play)} | ${e.level} | ${e.what} | ${e.what.startsWith("talk") || e.what.startsWith("page") ? e.lines : ""} | ${s(gap(one.out, i))} | ${e.stood > 30 ? s(e.stood) : ""} |${two ? ` ${j < 0 ? "never" : s(gap(two.out, j))} |` : ""}`);
});
for (const e of two?.out ?? []) if (!one.out.some((o) => o.key === e.key)) console.log(`| | ${e.level} | only the other: ${e.what} | ${e.lines} | | | ${s(gap(two!.out, two!.out.indexOf(e)))} |`);
for (const [who, of] of [[a, one.out], ...(two ? [[b, two.out] as const] : [])] as const) {
  const g = of.map((e, i) => ({ e, i, n: gap(of, i) })).slice(1);
  const name = (i: number) => `${of[i].level}, ${of[i].what}`;
  console.log(`\n${who}\n\nThe longest with nothing: ${g.toSorted((p, q) => q.n - p.n).slice(0, 5).map((p) => `${s(p.n)} s (${name(p.i - 1)} → ${name(p.i)})`).join("; ")}`);
  console.log(`On top of each other (under 4 s of play): ${g.filter((p) => p.n < 240).map((p) => `${(p.n / 60).toFixed(1)} s (${name(p.i - 1)} → ${name(p.i)})`).join("; ") || "none"}`);
}
