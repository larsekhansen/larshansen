// Runs the page's own script against a small stand-in for the browser: does it start, play to the end, wait at Rop, and jump?
const dir = process.argv[2]; const t = await Bun.file(dir + "/site/index.html").text(); const src = t.slice(t.lastIndexOf("<script>") + 8, t.lastIndexOf("</script>"));
const els: any = {}; const mk = (id = ""): any => ({ id, style: {}, className: "", textContent: "", hidden: false, value: "", children: [] as any[], clientWidth: 360, offsetWidth: 120, dataset: {}, append(...k: any[]) { this.children.push(...k); }, setAttribute() {}, scrollIntoView() {}, matches: () => false, getContext: () => ({ fillStyle: "", fillRect() {} }) });
let q: any = null, now = 0; const g: any = globalThis;
g.document = { getElementById: (i: string) => (els[i] ??= mk(i)), createElement: () => mk(), fonts: { load: () => Promise.resolve(), addEventListener() {} } }; g.window = g; g.location = { hash: "" }; g.addEventListener = () => {}; g.requestAnimationFrame = (f: any) => { q = f; };
Object.defineProperty(g, "performance", { value: { now: () => now }, configurable: true });
els.rop = mk("rop"); els.rop.hidden = true;
new Function(src)(); await 0;
const run = (press: boolean) => { let ropAt = -1, pressed = false, seen = new Set<string>(), n = 0; const t0 = now; els.start.onclick({ stopPropagation() {} }); while (q && n++ < 60000) { const f = q; q = null; now += 40; f(now); seen.add(els.note.textContent); if (!els.rop.hidden) { if (ropAt < 0) ropAt = +els.pos.value; if (press && !pressed) { pressed = true; els.rop.onclick({ stopPropagation() {} }); } } } return { seconds: (now - t0) / 1000, ropAt, notes: seen.size, end: els.start.textContent, rop: els.rop.hidden }; };
console.log("waits out:", run(false)); console.log("pressed:  ", run(true)); console.log("chapters:", els.list.children.length, "notes in all:", els.list.children.reduce((a: number, c: any) => a + c.children.length - 1, 0));
els.list.children[8].children[0].onclick(); console.log("jump to Kritikken:", els.pos.value, els.note.textContent);
