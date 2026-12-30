// The film: every picture is a pure function of the time, drawn only with fillRect, so that it can be checked without a browser.
const W = 320, H = 180;
let g;
const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };
const rnd = (i, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
/** One of the game's own frames, at a whole number of times its size. */
function spr(name, x, y, s = 1, flip = false) {
  const f = SPRITES[name], r = f.runs;
  for (let i = 0; i < r.length; i += 4) {
    const px = flip ? f.w - (r[i] - f.x) - r[i + 2] : r[i] - f.x;
    R(x + px * s, y + (r[i + 1] - f.y) * s, r[i + 2] * s, s, f.ink[r[i + 3]]);
  }
}
const INK = { K: "#15131f", b: "#4a5380", G: "#8b8b96", w: "#f4f1e6", x: "#5a5a66", P: "#2b2d47", q: "#454b74", M: "#ff2d95", m: "#c4147a", y: "#c6ff2e", W: "#ffffff", v: "#cfd6ea", o: "#ff9a1f", r: "#2a1a24" };
function art(rows, x, y, s = 1, flip = false) {
  rows.forEach((row, j) => { const n = row.length; for (let i = 0; i < n; i++) { const c = row[i]; if (c !== ".") R(x + (flip ? n - 1 - i : i) * s, y + j * s, s, s, INK[c]); } });
}
const SIT = ["......KKKK....", ".....KKbbKK...", ".....KKwKKKGG.", ".....KKKKKGGGG", "....KKKKKK....", "...KKbKKKK....", "..KKbbKKKK....", "..KKbKKKKK....", ".KKKKKKKK.....", "KKKKKKKK......", "KK.KKKK.......", "....G.G.......", "....G.G......."];
const TILT = ["........KKK...", "......KKKbKK..", ".....KKKKwKKK.", ".....KKKKKKGG.", "....KKKKKKKGG.", "...KKbKKKK..G.", "..KKbbKKKK....", "..KKbKKKKK....", ".KKKKKKKK.....", "KKKKKKKK......", "KK.KKKK.......", "....G.G.......", "....G.G......."];
const DIVE = ["KK..........KK", ".KKK......KKK.", "..KKKK..KKKK..", "...KKKKKKKK...", "....KKKKKK....", ".....KbbK.....", ".....KwKK.....", "......KKG.....", ".......GG.....", ".......G......"];
const LIE = ["...KKKKKK.........", "..KKbbKKKKKKKKK...", ".KKbKKKKKKKKKxKGG.", "KKKKKKKKKKKKKKKGGG", "..KKK..G.G........"];
const CRY = [".......KKKKKK.......", ".....KKKbbbbKKK.....", "....KKKbKKKKbKKK....", "..PPKKKKKKKKKKKKPP..", ".PqPPKKKKKKKKKKPPqP.", ".PqqPPKwwKKwwKPPqqP.", "PPqqPPKKKGGKKKPPqqPP", "PPqqqPKKGGGGKKPqqqPP", ".PPqqPPKKGGKKPPqqPP.", ".PPqqqPKKKKKKPqqqPP.", "..PPqqPPKKKKPPqqPP..", "..PPPqPPKKKKPPqPPP..", "...PPPKKKKKKKKPPP...", "....KKKKKKKKKKKK....", "....KKbKKKKKKbKK....", ".....KKKKKKKKKK.....", "......KKKKKKKK......", ".......GG..GG......."];
const CHAIR = ["K.......", "K.......", "K.......", "K.......", "KKKKKKKK", "KKKKKKKK", "K......K", "K......K", "K......K"];
const FEATHER = ["......KK", ".....KbK", "....KbK.", "...KbK..", "..KKK...", ".KK.....", "x......."];

function night(p, t) {
  const sky = ["#0c0a1e", "#120e2a", "#191236", "#221641", "#2d1b4d", "#3a2158"];
  sky.forEach((c, i) => R(0, i * 20, W, 20, c));
  for (let i = 0; i < 46; i++) if ((Math.floor(t * 2 + i) % 9) !== 0) R(rnd(i, 1) * W, rnd(i, 2) * 78, 1, 1, i % 5 ? "#8f88b8" : "#fff");
  R(0, 112, W, 68, "#0b0918");
  const neon = ["#ff2d95", "#c6ff2e", "#38e1ff", "#ff9a1f", "#b45bff"];
  for (let i = 0; i < 27; i++) {
    const x = i * 12 - 2, h = 16 + rnd(i, 3) * 34, on = p * 30 > (i * 7) % 27;
    R(x, 116 - h, 11, h + 8, "#0b0918");
    for (let j = 0; j < h - 4; j += 5) for (let k = 0; k < 3; k++) if (rnd(i * 31 + j, k) > 0.62) R(x + 2 + k * 3, 119 - h + j, 1, 2, "#e8c56a");
    if (on) { const c = neon[i % 5]; R(x, 115 - h, 11, 1, c); R(x, 116 - h, 1, h * 0.7, c); R(x + 10, 116 - h, 1, h * 0.7, c); }
  }
}
function roof() { R(0, 138, W, 42, "#1c1830"); R(0, 138, W, 2, "#3b3560"); for (let i = 0; i < 20; i++) R(i * 17 + 4, 146 + (i % 3) * 10, 9, 1, "#2a2546"); }
/** The board from the side: caps and stones; the king is the gold one, k how far out it has gone. */
function board(x, y, k = 0) {
  R(x, y, 92, 5, "#8a5a32"); R(x, y, 92, 1, "#b98148"); R(x + 8, y + 5, 5, 9, "#5e3b20"); R(x + 79, y + 5, 5, 9, "#5e3b20");
  [[12, "#d8443c"], [24, "#3d7dd8"], [66, "#d8443c"]].forEach(([a, c]) => { R(x + a, y - 3, 6, 3, c); R(x + a, y - 3, 6, 1, "#fff"); });
  [18, 34, 58, 73].forEach((a) => R(x + a, y - 3, 4, 3, "#9a9aa8"));
  const kx = x + 44 + 40 * ease(k); R(kx, y - 6, 7, 6, "#ffcf3f"); R(kx, y - 6, 7, 1, "#fff3b0");
}
function redsky(t, wind) {
  const c = ["#7a1026", "#a3182c", "#cf2f2c", "#e8552b", "#f47d2c", "#f9a53a", "#f47d2c", "#e8552b"];
  for (let x = 0; x < W; x += 4) for (let j = 0; j < 8; j++) R(x, j * 14 + Math.sin(x / 34 + j * 0.9 + t * 0.8 * wind) * 6 * (0.35 + wind * 0.65) - 8, 4, 24, c[j]);
  R(0, 104, W, 34, "#2a3358"); R(0, 104, W, 2, "#50609a");
  for (let i = 0; i < 24; i++) R(rnd(i, 7) * W, 106 + rnd(i, 8) * 14, 6, 1, "#7f5a72");
}
function deck() {
  for (let i = 0; i < 9; i++) R(i * 40, 96, 3, 40, "#2b1a20"); R(0, 96, W, 3, "#3d252b"); R(0, 112, W, 2, "#3d252b");
  R(0, 132, W, 48, "#6b4230"); for (let j = 0; j < 5; j++) R(0, 132 + j * 10, W, 1, "#4b2c22"); R(0, 132, W, 2, "#93604a");
}
/** His tour poster: in the wind, or hanging straight. */
function poster(x, y, t, wind) { for (let j = 0; j < 30; j++) { const d = Math.round(Math.sin(j / 5 + t * 7) * j / 9 * wind); R(x + d, y + j, 26, 1, j < 9 ? "#ff2d95" : "#f4f1e6"); if (j > 11 && j % 5 === 2) R(x + 4 + d, y + j, 17, 1, "#15131f"); if (j === 13) R(x + 2 + d, y + j, 22, 1, "#d8443c"); } }
function glove(k) {
  const y = 190 - 170 * ease(k), w = "#ffffff", v = "#cfd6ea", l = "#15131f";
  R(118, y + 60, 84, 130, l); R(122, y + 64, 76, 126, w); R(180, y + 64, 18, 126, v);
  [[100, 24], [122, 4], [146, 0], [170, 8]].forEach(([x, d]) => { R(x, y + d, 24, 76, l); R(x + 4, y + d + 4, 16, 76, w); R(x + 15, y + d + 4, 5, 72, v); });
  R(198, y + 58, 30, 26, l); R(198, y + 62, 26, 18, w); R(112, y + 128, 96, 12, l); R(116, y + 132, 88, 8, "#c6ff2e");
}
const LET = { N: ["#...#", "##..#", "#.#.#", "#..##", "#...#", "#...#", "#...#"], E: ["#####", "#....", "#....", "####.", "#....", "#....", "#####"], I: ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "#####"] };
function nei(t, k) {
  [..."NEI"].forEach((c, n) => LET[c].forEach((row, j) => [...row].forEach((q, i) => {
    const s = clamp(k * 3 - n * 0.5);
    if (q !== "#" || s <= 0) return;
    const x = 34 + n * 88 + i * 15, y = 8 + j * 13 + Math.round(Math.sin(x / 40 + t * 1.3) * 5);
    R(x + 3, y + 3, 15, 13, "#4a0d1c"); }))) ;
  [..."NEI"].forEach((c, n) => LET[c].forEach((row, j) => [...row].forEach((q, i) => {
    const s = clamp(k * 3 - n * 0.5);
    if (q !== "#" || s <= 0) return;
    const x = 34 + n * 88 + i * 15, y = 8 + j * 13 + Math.round(Math.sin(x / 40 + t * 1.3) * 5);
    R(x, y, 15, 13, s < 1 ? "#f9a53a" : "#fff3d8"); })));
}
function snow(t) {
  ["#0e1526", "#121b30", "#17233d", "#1d2c4a"].forEach((c, i) => R(0, i * 34, W, 34, c));
  R(196, 44, 44, 92, "#0a1020"); for (let j = 0; j < 26; j++) R(218 - j * 0.75, 18 + j, j * 1.5, 1, "#0a1020"); R(214, 60, 7, 14, "#e8c56a"); R(217, 6, 1, 12, "#0a1020"); R(214, 9, 7, 1, "#0a1020");
  R(0, 134, W, 46, "#cfdbee"); R(0, 134, W, 3, "#f3f8ff"); for (let i = 0; i < 9; i++) R(i * 37, 146 + (i % 4) * 8, 22, 1, "#aebfd8");
  R(76, 92, 40, 46, "#59637c"); R(80, 88, 32, 6, "#59637c"); R(76, 92, 3, 46, "#7d89a6"); R(80, 88, 32, 2, "#dfe8f6"); R(86, 104, 20, 2, "#3b435a"); R(86, 110, 20, 2, "#3b435a");
  for (let i = 0; i < 60; i++) { const y = (rnd(i, 5) * 180 + t * (12 + rnd(i, 6) * 14)) % 180; R(rnd(i, 4) * W + Math.sin(t + i) * 3, y, 1, 1, "#fff"); }
}
function quay(t) {
  ["#9fb9d8", "#afc6df", "#c2d4e6", "#d5e1ec"].forEach((c, i) => R(0, i * 27, W, 27, c));
  R(0, 98, W, 40, "#4b7299"); for (let i = 0; i < 26; i++) R((rnd(i, 1) * W + t * 5) % W, 101 + rnd(i, 2) * 34, 9, 1, "#7fa3c4");
  R(150, 58, 40, 46, "#7c4a38"); R(150, 58, 40, 2, "#b0745a"); for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) R(155 + k * 9, 66 + j * 9, 4, 5, "#e9d8a8"); R(146, 54, 48, 5, "#5c3428");
  R(0, 138, W, 42, "#8d8f98"); R(0, 138, W, 2, "#c4c6ce"); for (let i = 0; i < 9; i++) R(i * 40, 140, 1, 40, "#777982");
}
function stage(t) { R(0, 0, W, H, "#0d0a18"); for (let j = 0; j < 130; j++) { R(160 - 14 - j * 0.62, j, 28 + j * 1.24, 1, j % 2 ? "#1b1630" : "#1e1836"); } R(0, 130, W, 50, "#241c33"); R(0, 130, W, 2, "#4a3a63"); }
const plain = (c) => R(0, 0, W, H, c);
function rune(x, y, c) { R(x, y, 2, 22, c); R(x + 2, y + 2, 5, 2, c); R(x + 6, y + 4, 2, 6, c); R(x + 2, y + 10, 5, 2, c); }

// who: r the raven, b his brother, l Loki, v the viking, u from below; x and y in percent of the picture.
const SCENES = [
  { id: "Åpning", d: 6, wind: 0.5, draw(u) { night(0, u); roof(); board(114, 124, 0); art(SIT, 74, 99, 3); art(SIT, 206, 99, 3, true); },
    title: [0, 6, "Fuglen som lette etter broren sin", "Vårt eget verk, sett på som et verk"], notes: [[0, "Hva historien gjør, hvilke grep den bruker, og hva som ennå ikke holder."]] },
  { id: "Historien", d: 27, wind: 0.6, ev: [[2, "cap"], [17.4, "thud"]], draw(u) {
      if (u < 7) { const f = clamp((u - 4.6) / 1.6); night(clamp((u - 0.4) / 4), u); roof(); board(114, 124, (u - 1.2) / 1.2); art(SIT, 74, 99, 3); if (u < 4.6) art(u > 3 ? TILT : SIT, 206, 99, 3, true); else if (f < 1) art(DIVE, 214 + 70 * f, 96 - 40 * Math.sin(f * 2.4) + 60 * f * f, 3 - f); }
      else if (u < 12.6) { quay(u); spr("raven_dry", 16, 40, 2); spr("hero_surprised", 192, 40, 2); }
      else if (u < 20.4) { const dead = u >= 17.4, w = dead ? 0 : 1; redsky(u, w); deck(); poster(24, 58, u, w); art(CHAIR, 128, 114, 3); art(CHAIR, 206, 114, 3, true); spr(dead ? "loki_bald" : "loki_stand", 262, dead ? 82 : 68, 2, true); if (!dead) { art(SIT, 122, 87, 3); art(SIT, 60, 102, 3); } else { art(LIE, 140, 144, 3); art(TILT, 92, 116, 3); } }
      else { snow(u); art(SIT, 78, 52, 3); spr("him_lookUp0", 150, 104, 2, true); } },
    says: [[3.2, 7, "b", "Følg med.", 70, 40], [7.4, 12.6, "r", "Broren min kom ikke hjem i går.", 34, 4], [10, 12.6, "v", "Hm?", 78, 8], [14, 17.4, "r", "Han kom bare for parykken.", 34, 26], [21.4, 27, "r", "Nå er han død igjen.", 50, 6], [23.8, 27, "r", "Husker han aldri noe?", 56, 21]],
    notes: [[0, "To brødre i natta over Oslo. Den ene stuper alltid. Den andre husker alltid."], [7, "Den ene kommer ikke hjem. Hele spillet er å hjelpe ravnen å lete."], [12.6, "Dere finner ham på Ekeberg, i en stol Loke har holdt av."], [17.4, "Loke dreper ham."], [20.4, "Et minutt senere er ravnen mest irritert. Nå må han hente ham. Igjen."]] },
  { id: "Vitsen som kommer tilbake", d: 18, wind: 0.7, ev: [[0.7, "poof"], [11.4, "thud"]], draw(u) {
      if (u < 7.2) { quay(u); if (u < 0.7) spr("s_pose1", 146, 12, 1); else if (u < 6.6) { const up = clamp((u - 3) / 0.7), pull = clamp((u - 5.6) / 0.8), y = 6 + 60 * pull * pull; spr("hair", 138, y, 2); if (up > 0) { const top = 58 - 22 * up + 60 * pull * pull, fx = u < 4.8 ? Math.round(Math.sin(u * 7) * 5) : 0; R(164 + fx, top, 10, 70, "#15131f"); R(165 + fx, top, 8, 70, "#ff9a1f"); R(165 + fx, top - 6, 8, 7, "#f6cfae"); } R(150, 58, 40, 46, "#7c4a38"); R(146, 54, 48, 5, "#5c3428"); for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) R(155 + k * 9, 66 + j * 9, 4, 5, "#e9d8a8"); R(0, 100, W, 38, "#4b7299"); } }
      else { redsky(u, 1); deck(); spr("loki_wound1", 14, 20, 2); art(SIT, 196, 57, 3); spr("hair", 224, 56, 1); if (u > 11) glove((u - 11) / 0.45); } },
    says: [[7.6, 11.2, "b", "Følll mmed.", 78, 12]],
    notes: [[0, "Spillets første vits: Loke forsvinner. Parykken blir hengende."], [3, "En arm famler etter den. Man ler og glemmer det."], [7.2, "På Ekeberg tar broren den samme parykken."], [11, "Så kommer den samme hånda."], [13.6, "Et grep så gammelt som teateret: Det du lærte å le av, dreper."]] },
  { id: "Siste ord med full munn", d: 12.5, wind: 0.8, draw(u) { redsky(u, 1); deck(); art(TILT, 116, 58, 6); if (u > 4.4) spr("hair", 176, 74, 2); },
    says: [[0.6, 4.2, "b", "Følg med.", 24, 10], [4.6, 12.5, "b", "Følll mmed.", 24, 10]],
    notes: [[0, "Når slagordet blir de siste ordene, er det en klisjé."], [4.4, "Så han får det ikke sagt. Han har parykken i nebbet."], [8.4, "I en blindtest valgte seks av åtte dette framfor stillhet."]] },
  { id: "Klisjeen snudd", d: 17, wind: 1, ev: [[7.4, "nei"]], draw(u) {
      if (u < 6.4) { redsky(u, 1); R(0, 120, W, 60, "#2b1a20"); spr("loki_shout0", 76, 6, 3); [[118, 0], [196, 1]].forEach(([x, f]) => { R(x, 98, 24, 56, "#15131f"); R(x + 3, 101, 18, 50, "#fff"); R(x + (f ? 3 : 16), 101, 5, 50, "#cfd6ea"); for (let i = 1; i < 3; i++) R(x + 2 + i * 6, 101, 1, 20, "#15131f"); R(x, 144, 24, 10, "#c6ff2e"); }); }
      else { redsky(u, 0); deck(); nei(u, (u - 7.4) / 0.9); art(CRY, 120, 104, 4); } },
    says: [[0.8, 6.2, "l", "AAAH!", 88, 8]],
    notes: [[0, "Skrik på Ekeberg er en vits alle har sett. Loke gjør den for moro skyld."], [6.4, "Så holder ravnen seg for ørene, med nebbet lukket."], [9.6, "Ingen munn sier ordet. Det er himmelen som skriker."], [12.8, "Dom fra kritikeren som lette etter klisjeer: «Klisjeen er forarbeidet.»"]] },
  { id: "Det han ikke sier", d: 16, wind: 0.2, draw(u) { plain("#1a1626"); for (let i = 0; i < 8; i++) R(0, i * 24, W, 1, "#221d33"); spr(u >= 3.6 && u < 8 ? "raven_sharp" : "raven_dry", 12, 6, 3); },
    says: [[0.4, 3.4, "r", "Idiot.", 78, 4], [3.8, 8, "r", "Han hører dårlig når han er død.", 78, 4], [8.4, 16, "r", "Kommer du? Han hater å vente.", 78, 4]],
    notes: [[0, "Han sier aldri at han er lei seg. Kjærligheten kommer ut som ærend: bære, hente, vente."], [5.8, "En leser: «Han sier ‘idiot’ og mener ‘jeg er glad i deg’.»"], [10.6, "Seks av åtte lesere merket at han gir seg selv skylda. Han sier det aldri rett ut."]] },
  { id: "Spørsmålet som står åpent", d: 17, wind: 0.15, ev: [[1, "cap"]], draw(u) {
      plain("#20180f"); const s = 17, ox = 14, oy = 14;
      for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) R(ox + i * s, oy + j * s, s, s, (i + j) % 2 ? "#a5713f" : "#b98148");
      [[4, 2], [2, 4], [6, 4], [4, 6], [7, 2], [7, 6]].forEach(([i, j]) => { R(ox + i * s + 4, oy + j * s + 5, 9, 8, "#7d7d8a"); R(ox + i * s + 5, oy + j * s + 5, 7, 2, "#b4b4c0"); });
      [[3, 3], [5, 5]].forEach(([i, j]) => { R(ox + i * s + 3, oy + j * s + 4, 11, 10, "#d8443c"); R(ox + i * s + 4, oy + j * s + 5, 9, 2, "#fff"); });
      const k = ease((u - 0.3) / 0.8), kx = ox + (4 + 4 * k) * s; R(kx + 1, oy + 4 * s + 2, 15, 13, "#5a3d00"); R(kx + 2, oy + 4 * s + 2, 13, 12, "#ffcf3f"); R(kx + 4, oy + 4 * s + 4, 9, 2, "#fff3b0");
      if (u > 11) for (let i = 0; i < 8; i++) if (u > 11 + i * 0.2) R(184 + i * 15 + (i > 1 ? 6 : 0) + (i > 3 ? 6 : 0), 128, 12, 18, i < 2 ? "#c6ff2e" : i < 4 ? "#ff2d95" : "#8f88b8"); },
    lines: [[1.6, "Et feiltrekk?", 57, 8], [3, "Et innfall?", 57, 21], [4.4, "For broren sin?", 57, 34], [5.8, "Så han ikke hånda?", 57, 47], [11, "ja", 58, 85, 99, "t"], [11.4, "nei", 69, 85, 99, "t"], [11.8, "umulig å si", 80, 85, 99, "t"]],
    notes: [[0, "Mente han å dø? Hvert svar har sitt spor, og sporene motsier hverandre."], [7, "Før trodde seks av åtte lesere på det samme: et offer."], [11, "Nå sier to ja, to nei og fire at det er umulig å si. Vi svarer heller ikke."]] },
  { id: "Den som må rope", d: 19, wind: 0, ev: [[7, "call"], [12, "low"], [15, "wind"]], hold: 6.6, draw(u) {
      stage(u); art(CHAIR, 92, 108, 4); art(CHAIR, 184, 108, 4); if (u < 15) art(LIE, 186, 112, 3); else art(TILT, 190, 86, 3, true); art(SIT, 100, 86, 3); spr("him_stand0", 32, 104, 3);
      if (u > 15) for (let i = 0; i < 18; i++) R((rnd(i, 1) * W + (u - 15) * 150) % W, 20 + rnd(i, 2) * 90, 14, 1, "#6b6690"); },
    says: [[0.4, 3, "r", "…", 38, 32], [7, 11.4, "v", "Vindr?", 15, 40], [12, 19, "u", "Hviðuðr!", 52, 84]],
    notes: [[0, "Til slutt åpner ravnen nebbet, og det kommer ingenting."], [3.2, "Da er det du som må rope."], [7, "«Og hvem skulle ha hentet meg?» har ravnen spurt. Her får han svar."], [12, "Broren svarer med ordet for vind i dødsriket. Ingen forklarer det."]] },
  { id: "Kritikken", d: 25, wind: 0.1, draw(u) { plain("#efe6d2"); R(0, 0, W, 6, "#15131f"); R(0, 174, W, 6, "#15131f"); if (u > 19.4) spr("raven_pleased", 104, 58, 2); },
    lines: [[0.4, "«En fremdriftsmåler for oppstandelse.»", 6, 12, 7.4, "k"], [3.4, "Fjæra rørte seg litt for hver rune. Nå ligger den stille til han våkner.", 6, 48, 7.4, "k"], [7.6, "«Verkets sentrale handling er noe vi ser på.»", 6, 12, 13.2, "k"], [10, "Nå er det spilleren som roper.", 6, 48, 13.2, "k"], [13.4, "«Han kom ikke for din skyld.»", 6, 12, 19.2, "s"], [15.2, "«Han kom bare for parykken.»", 6, 48, 19.2, "k"], [19.6, "«Påstanden om at helheten er banal, kan jeg ikke bevise.»", 6, 6, 99, "k"]],
    notes: [[0, "Fire kritikere fikk teksten uten å vite hvem som skrev den. De er maskiner, som forfatteren."], [7.6, "Den hardeste innvendingen ga det beste grepet."], [13.4, "To dommere hadde hørt den første i mange filmer. Åtte av åtte valgte den nye."], [19.4, "Én fikk i oppgave å føre sak mot teksten. Slik endte prosedyren."]] },
  { id: "Slik holdt vi oss ærlige", d: 16.6, wind: 0.1, draw(u) { plain("#12203a"); for (let i = 0; i < (u < 5.4 ? 8 : 5); i++) { const a = i % 2, x = 26 + i * 35 + (u < 5.4 ? 0 : 52); R(x, 112, 22, 28, "#24406e"); R(x + 3, 102, 16, 14, "#e2c4a0"); R(x + 3, 101, 16, 4, ["#4a3020", "#15131f", "#b08a52", "#8b8b96"][i % 4]); R(x + 6, 108, 2, 2, "#15131f"); R(x + 14, 108, 2, 2, "#15131f"); if (u < 5.4) { R(x + 1, 122, 9, 12, a ? "#ff2d95" : "#c6ff2e"); R(x + 12, 122, 9, 12, a ? "#c6ff2e" : "#ff2d95"); } else if (u > 7) { R(x + 6, 124, 3, 3, "#c6ff2e"); R(x + 8, 126, 3, 3, "#c6ff2e"); R(x + 10, 123, 3, 3, "#c6ff2e"); R(x + 12, 120, 3, 3, "#c6ff2e"); } } R(0, 140, W, 40, "#0c162a"); },
    lines: [[5.4, "«Nå har han gått og dødd igjen.»", 6, 10, 99], [7.4, "Fem av fem dommere: godt norsk. Lars hørte feilen med en gang.", 6, 28, 99]],
    notes: [[0, "Ingen fikk vite hva som var nytt. Halvparten fikk versjonene i motsatt rekkefølge."], [5.4, "Vi la inn replikker vi visste var gale, for å se om dommerne tok dem."], [10.8, "Det gjorde de ikke. Så om norsken teller ikke dommen deres. Der bestemmer Lars."]] },
  { id: "Det som ennå er svakt", d: 18, wind: 0.3, draw(u) { snow(u); art(SIT, 78, 52, 3); if (u > 4.6) for (let i = 0; i < 16; i++) if (u > 4.6 + i * 0.08) R(150 + (i % 8) * 19, 78 + Math.floor(i / 8) * 20, 14, 14, i < 9 ? "#ff9a1f" : "#cfdbee"); },
    says: [[0.4, 18, "r", "Igjen.", 40, 12]],
    notes: [[0, "«Igjen» er det morsomste ordet i historien. Det koster også noe."], [4.6, "I ni av seksten lesninger gjør det skriket litt falskt. Nye replikker hjalp ikke."], [9.4, "Bare tid og stillhet er igjen å prøve."], [12.4, "Og ingen mennesker har lest dette ennå. Alle tallene kommer fra modeller."]] },
  { id: "Slutten", d: 14, wind: 0.6, ev: [[1.6, "thud"], [10.6, "cap"]], draw(u) { night(0, u); roof(); board(114, 124, 1); art(u > 8.4 ? TILT : SIT, 74, 99, 3); art(SIT, 214, 99, 3, true); spr("him_sit0", 144, (u < 1.6 ? 60 + 44 * ease(u / 1.6) : 104) - 14, 3); if (u > 10) { const k = ease((u - 10) / 0.7); R(100 + 20 * k, 112 + 9 * k, 6, 3, "#d8443c"); } if (u > 12.4) { const n = Math.ceil(clamp((u - 12.4) / 1.4) * 6); for (let j = 0; j < H; j += 6) R(0, j, W, n, "#0c0a1e"); } },
    says: [[2.2, 5, "v", "Var det viktig?", 50, 24], [5.2, 7.8, "r", "Nei.", 26, 32], [8.2, 12.6, "b", "Igjen?", 76, 32]],
    notes: [[0, "Vikingen har villet sitte siden første scene. Han setter seg på brettet."], [5.2, "Det er løgn. Åtte av åtte lesere skjønte det."], [8.2, "Første gang var ordet en klage. Nå er det en invitasjon."]] }
];
let acc = 0;
for (const s of SCENES) { s.at = acc; acc += s.d; }
const LENGTH = acc;
const sceneAt = (T) => { let k = 0; while (k < SCENES.length - 1 && T >= SCENES[k + 1].at) k++; return k; };
function drawAt(ctx, T) { g = ctx; const s = SCENES[sceneAt(T)]; R(0, 0, W, H, "#000"); s.draw(T - s.at); }
