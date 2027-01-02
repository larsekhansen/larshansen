import { expect, test } from "bun:test";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { BJORVIKA } from "../levels/bjorvika";
import { newPlay } from "../game/play";
import { AT } from "./raft";

// Order 160 (ADR 0169): Loki on the fjord, with the one he has in the chair. What he looks like is for the pictures; where he is and when he is at what is held here.

const RAFT = BJORVIKA.ravens!.raft!;
test("what he does comes in its order, and he points long enough to be seen at it", () => {
  const all = [AT.grips, AT.lifts, AT.round, AT.down, AT.points, AT.stands, AT.again];
  expect(all).toEqual([...all].sort((a, b) => a - b));
  expect(AT.stands - AT.points).toBeGreaterThan(120);
});
test("whoever runs has him in the picture till he has turned the chair and points, with nobody standing still", () => {
  // The upright picture is 216 wide, and its middle is at the viking's: half of its way goes past.
  const [w, him, v] = [216, -16, 2];
  let [from, to] = [-1, -1];
  for (let n = 0, middle = RAFT.x - 400; middle < RAFT.x + 400; n++, middle += v) {
    const x = RAFT.x + (middle - RAFT.x) * (1 - RAFT.at) + him;
    if (x > middle - w / 2 + 6 && x + 22 < middle + w / 2) from = from < 0 ? n : from, to = n;
  }
  expect(to - from).toBeGreaterThan(AT.points + 60);
});
test("he is out on the water, and where he lies there is nothing of the level", () => {
  const p = newPlay(BJORVIKA, { feel: SNAPPY, pole: true });
  for (let x = RAFT.x - 50; x <= RAFT.x + 50; x += 8) for (let y = RAFT.y - 50; y < RAFT.y; y += 8) expect(p.map.isSolid(Math.floor(x / 16), Math.floor(y / 16))).toBe(false);
});
