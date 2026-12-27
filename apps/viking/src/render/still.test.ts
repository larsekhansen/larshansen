import { describe, expect, test } from "bun:test";

// Only when it moves (order 138, ADR 0117): what is far away stands still while the camera does. On an upright screen the far layers were
// placed round him where he was in that very frame, and the hills, the sun and whole towns jumped with him. A still picture never shows it.
// Every level and the encore, drawn behind the street onto canvases that write down what is done to them: once as he stands, and once for
// each height of a jump he makes from there. The sky, its lights, each far layer, what hangs on it and the light that falls from it are the
// same, mark for mark. And the camera's own walk over a jump on to something higher, and one down again: nothing far away hops as he lands.

// Worked out in `still.worker.ts`, three side by side.

const ask = (what: number | "jump") =>
  new Promise<{ wrong: string[]; marks: number }>((done, fail) => {
    const w = new Worker(new URL("./still.worker.ts", import.meta.url).href);
    w.onmessage = (e: MessageEvent<{ wrong: string[]; marks: number }>) => (w.terminate(), done(e.data));
    w.onerror = (e) => (w.terminate(), fail(new Error(e.message)));
    w.postMessage({ what });
  });

describe("what is far away stands still while the camera does (order 138, ADR 0117)", () => {
  const air = Promise.all([ask(0), ask(1)]);
  const jump = ask("jump");

  test("in the air: the sky, every far layer and the light on them as they are while he stands", async () => {
    const halves = await air;
    expect(halves.flatMap((h) => h.wrong)).toEqual([]);
    for (const { marks } of halves) expect(marks).toBeGreaterThan(50_000);
  }, 60_000);

  test("over a jump on to something two tiles higher, and one down again: still in the air, and as he lands on its way with the camera, never back", async () => {
    expect((await jump).wrong).toEqual([]);
  }, 60_000);
});
