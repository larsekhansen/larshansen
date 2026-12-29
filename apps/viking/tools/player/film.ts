// A session played again from its log at full speed, as a film with what the player said under it. The rules have no chance in them, so the
// same keys give the same run; each look's place is checked against the log, and the last line says so if one differs.
//
//   bun film.ts <dist> <session folder> [--q=<query>] [--phone=iphone-side] [--port=5210]      gives <session folder>/film.mp4
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { openPage } from "./page";

const args = process.argv.slice(2);
const opt = (n: string, or: string) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3) ?? or;
const [dist, dir] = args.filter((a) => !a.startsWith("--"));
/** A picture every this many steps: 20 a second. */
const EVERY = 3;
const looks = readFileSync(join(dir, "looks.jsonl"), "utf8").trim().split("\n").map((l) => JSON.parse(l)).filter((l) => l.parts);

// What was said, a caption a look, written first: how long each look lasted is in the log.
const time = (s: number) => new Date(s * 1000).toISOString().slice(11, 23).replace(".", ",");
let end = 0;
const said = looks.map((l, i) => {
  const from = end;
  for (const p of l.parts) end += p.steps;
  return `${i + 1}\n${time(from / 60)} --> ${time(end / 60)}\n${String(l.think ?? "").replace(/\s+/g, " ")}\n`;
});
writeFileSync(join(dir, "said.srt"), said.join("\n"));

const look = "scale=1266:-2:flags=area,pad=iw:ih+110:0:0:black,subtitles=said.srt:force_style='FontSize=9,MarginV=4,Outline=0,Shadow=0'";
const ffmpeg = Bun.spawn(
  ["nice", "-n", "10", "ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", String(60 / EVERY), "-i", "-", "-vf", look, "-c:v", "libx264", "-crf", "23", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "film.mp4"],
  { cwd: dir, stdin: "pipe", stdout: "inherit", stderr: "inherit" }
);
const page = await openPage(dist, opt("q", "?debug&told&level=radhuset&steps=0"), opt("phone", "iphone-side"), Number(opt("port", "5210")));
let step = 0;
let pictures = 0;
let off = 0;
for (const l of looks) {
  for (const p of l.parts)
    for (let left = p.steps; left > 0; ) {
      const k = Math.min(left, EVERY - (step % EVERY));
      await page.run(p.hold, k);
      step += k;
      left -= k;
      if (step % EVERY === 0) {
        ffmpeg.stdin.write(Buffer.from(await page.shot(true), "base64"));
        await ffmpeg.stdin.flush();
        pictures++;
      }
    }
  const f = await page.facts();
  if (f.x !== l.facts.x || f.y !== l.facts.y) off++;
}
await page.close();
ffmpeg.stdin.end();
await ffmpeg.exited;
console.log(`${join(dir, "film.mp4")}: ${(step / 60).toFixed(0)} s, ${pictures} pictures, ${off ? `NOT THE SAME RUN at ${off} of ${looks.length} looks` : "the same run as played"}`);
