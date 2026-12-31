import { expect, test } from "bun:test";
import { PAID } from "../levels/radhuset";
import { inLines, small, smallWidth } from "./small";
import { pix } from "./wig";

test("Loki's poster at Rådhuset says what Lars wrote, to the letter, every letter of it is drawn, and it fits (order 151)", () => {
  expect(PAID).toEqual({ nb: "Betalt av en president som ikke fikk prisen.", en: "Paid for by a president who did not get the prize." });
  for (const s of Object.values(PAID)) {
    const lines = inLines(s, 56);
    expect(lines.join(" ")).toBe(s);
    expect(lines.length).toBeLessThan(5);
    for (const l of lines) {
      expect(smallWidth(l)).toBeLessThanOrEqual(56);
      const p = pix(64, 10);
      small(p, l, 0, 0, "#000000");
      expect(p.c.filter(Boolean).length).toBeGreaterThan(l.length * 4);
    }
  }
});
