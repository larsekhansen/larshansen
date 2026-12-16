// meet.ts <level> [all] (env ROOT: another checkout, as origin/main's archive; FEEL, ROUTES as common.ts): the perfect route, and where he meets each thing: per enemy the first step he is within
// five tiles across and four up or down of it alive, and its state then (x, way, its own clock in its beat); per carrier the first
// step he rides it; each wait's first step; hurts. Run at origin/main's archive and at the branch, and compare (order 101).
const ROOT = process.env.ROOT ?? new URL("../../../..", import.meta.url).pathname.replace(/\/$/, "");
const { LEVELS, POLE, play: P } = await import(`${ROOT}/apps/viking/tools/review/common.ts`);
const { KIND } = await import(`${ROOT}/apps/viking/src/game/enemies.ts`);
const { rides } = await import(`${ROOT}/apps/viking/src/levels/routes/common.ts`);
const { PLAYER, TILE } = await import(`${ROOT}/packages/pixelkit/src/config.ts`);
const id = process.argv[2];
const [, def, moves] = LEVELS.find((l: any) => l[0] === id)!;
const p = P.newPlay(def, { pole: POLE.has(id) });
const NONE = { left: false, right: false, jumpHeld: false, jumpPressed: false };
let m = 0, mem: any = { i: 0, air: false }, n = 0;
const met: Record<number, string> = {}, rode: Record<number, number> = {}, waits: string[] = [], hurts: string[] = [];
let lastMove = -1, hearts = p.hearts;
for (; n < 60 * 300 && p.run.state !== "done"; n++) {
  let kk: any = NONE;
  while (m < moves.length) { const r = moves[m].keys(p, mem); if (r === "done") { m++; mem = { i: 0, air: false }; continue; } mem.i++; kk = r; break; }
  if (m !== lastMove && m < moves.length) { if (!/^(walk|jump|leap|stomp)/.test(moves[m].name) || process.argv[3] === "all") waits.push(`${p.t} ${moves[m].name} x=${p.body.x.toFixed(1)} vx=${p.body.vx.toFixed(2)}`); lastMove = m; }
  const hx = p.body.x + PLAYER.w / 2, hy = p.body.y + PLAYER.h / 2;
  p.enemies.forEach((e: any, i: number) => {
    if (met[i] || !e.alive) return;
    if (Math.abs(e.x - hx) <= 5 * TILE && Math.abs(e.y - e.h / 2 - hy) <= 4 * TILE) {
      const per = e.def.period ?? KIND[e.def.kind].period;
      const beat = per ? ` beat ${(((p.t + (e.def.offset ?? 0) + (e.def.phase ?? 0)) % per) + per) % per}/${per}` : "";
      met[i] = `${p.t} ${e.def.look}@${e.def.c} x ${e.x.toFixed(2)} dir ${e.dir}${beat}`;
    }
  });
  (def.carriers ?? []).forEach((d: any, i: number) => { if (rode[i] === undefined && rides(d, p.t, p.body)) rode[i] = p.t; });
  if (process.env.TR && p.t >= +process.env.TR.split(",")[0] && p.t <= +process.env.TR.split(",")[1] && p.t % 8 === 0) console.log("tr", p.t, p.body.x.toFixed(1), p.body.vx.toFixed(2), p.body.onGround, JSON.stringify(kk));
  P.stepPlay(p, kk);
  if (p.hearts < hearts) hurts.push(`${p.t} hurt at col ${Math.floor(hx / TILE)}`);
  hearts = p.hearts;
}
console.log(`${id}: ${p.run.state} at step ${n}`);
for (const w of waits) console.log("move", w);
for (const [i, s] of Object.entries(met)) console.log("met", i, s);
for (const [i, s] of Object.entries(rode)) console.log("rode", i, s);
for (const h of hurts) console.log(h);
