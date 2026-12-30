// A stand-in canvas: only fillRect. Frames as raw RGB, for a look at the film without a browser.
const dir = process.argv[2], times = process.argv.slice(3).map(Number);
const sp = { ...(await Bun.file(dir + "/sprites.json").json()), ...(await Bun.file(dir + "/sprites2.json").json()) };
const src = await Bun.file(dir + "/film.js").text();
const { drawAt, SCENES, LENGTH, sceneAt } = new Function("SPRITES", src + "\nreturn {drawAt,SCENES,LENGTH,sceneAt};")(sp);
const W = 320, H = 180; const buf = new Uint8Array(W * H * 3); let col = [0, 0, 0, 1];
const parse = (c: string) => c.length === 7 ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)).concat(1) : c.length === 4 ? [1, 2, 3].map((i) => parseInt(c[i] + c[i], 16)).concat(1) : [0, 0, 0, 0];
const ctx = { set fillStyle(c: string) { if (typeof c !== "string" || !c.startsWith("#")) throw new Error("colour " + c); col = parse(c); }, fillRect(x: number, y: number, w: number, h: number) { if (!col[3]) return; if (![x, y, w, h].every(Number.isFinite)) throw new Error("NaN"); for (let j = Math.max(0, y); j < Math.min(H, y + h); j++) for (let i = Math.max(0, x); i < Math.min(W, x + w); i++) { const o = (j * W + i) * 3; buf[o] = col[0]; buf[o + 1] = col[1]; buf[o + 2] = col[2]; } } };
const list = times.length ? times : SCENES.flatMap((s: any) => [0.2, 0.45, 0.7, 0.95].map((p) => s.at + s.d * p));
const meta = [];
for (const [n, T] of list.entries()) { drawAt(ctx, T); await Bun.write(`${dir}/out/${n}.rgb`, buf); const s = SCENES[sceneAt(T)], u = T - s.at; const N = (s.notes || []).filter((x: any) => x[0] <= u).pop(); meta.push({ T, id: s.id, note: N?.[1], says: (s.says || []).filter((x: any) => x[0] <= u && u < x[1]).map((x: any) => ({ t: x[3], x: x[4], y: x[5] })), lines: (s.lines || []).filter((x: any) => x[0] <= u && u < (x[4] ?? s.d)).map((x: any) => ({ t: x[1], x: x[2], y: x[3] })) }); }
await Bun.write(dir + "/out/meta.json", JSON.stringify(meta)); 
let t0 = performance.now(); for (let T = 0; T < LENGTH; T += 1) drawAt(ctx, T); console.log("length", LENGTH, "s;", list.length, "frames; mean draw", ((performance.now() - t0) / LENGTH).toFixed(1), "ms");
