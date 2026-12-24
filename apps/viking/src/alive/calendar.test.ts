import { describe, expect, test } from "bun:test";
import { skyFor } from "@larshansen/pixelkit/oslo";
import { type Day, dayOf, momentOf, wallOf } from "./calendar";

// The map's calendar (order 127, ADR 0105). Every moment here is written as Oslo's clock shows it and read by `momentOf`, never this
// computer's clock: a test of the calendar that depends on the day it is run is the fault it is there to find.
const at = (text: string) => dayOf(momentOf(text)!);
const PLAIN: Day = { winter: false, jul: false, porridge: false, newYear: null, may17: false, midsummer: false };

describe("the map's calendar", () => {
  /** Each span: its first minute and its last, as Oslo's clock shows them. */
  const SPANS: [keyof Day, string, string][] = [
    ["winter", "2026-12-01T00:00", "2027-02-28T23:59"],
    ["winter", "2027-12-01T00:00", "2028-02-29T23:59"],
    ["jul", "2026-12-01T00:00", "2027-01-13T23:59"],
    ["porridge", "2026-12-23T00:00", "2026-12-26T23:59"],
    ["newYear", "2026-12-31T18:00", "2027-01-01T01:59"],
    ["may17", "2027-05-17T00:00", "2027-05-17T23:59"],
    ["midsummer", "2027-06-23T19:00", "2027-06-24T00:59"]
  ];
  const on = (d: Day, k: keyof Day) => d[k] !== false && d[k] !== null;
  for (const [k, from, to] of SPANS)
    test(`${k}: from ${from} to ${to}, and not the minute before or after`, () => {
      const a = momentOf(from)!.getTime();
      const b = momentOf(to)!.getTime();
      expect([a - 60_000, a, b, b + 60_000].map((ms) => on(dayOf(new Date(ms)), k))).toEqual([false, true, true, false]);
      // Its last second is in it too, and every quarter of an hour between.
      expect(on(dayOf(new Date(b + 59_999)), k)).toBe(true);
      for (let ms = a; ms <= b; ms += 900_000) expect(on(dayOf(new Date(ms)), k)).toBe(true);
    });

  test("New Year's night counts the seconds to midnight and on past it, over the change of year", () => {
    expect(at("2026-12-31T18:00").newYear).toBe(-6 * 3600);
    expect(at("2026-12-31T23:59:59").newYear).toBe(-1);
    expect(at("2027-01-01T00:00").newYear).toBe(0);
    expect(at("2027-01-01T01:59").newYear).toBe(7140);
    expect(at("2026-01-01T00:10").newYear).toBe(600);
    expect(dayOf(new Date(momentOf("2027-01-01T00:00")!.getTime() - 250)).newYear).toBe(-0.25);
  });

  test("it is Oslo's clock, whatever the visitor's: at 18:00 in Oslo it is New Year's night in Tokyo's and New York's zone too", () => {
    // The same moment written in three zones.
    for (const iso of ["2026-12-31T18:00:00+01:00", "2027-01-01T02:00:00+09:00", "2026-12-31T12:00:00-05:00"]) expect(dayOf(new Date(iso)).newYear).toBe(-6 * 3600);
    // And a visitor whose own clock says 18:00 on New Year's Eve, but Oslo's does not.
    expect(dayOf(new Date("2026-12-31T18:00:00+09:00")).newYear).toBeNull();
    const zone = process.env.TZ;
    for (const tz of ["Pacific/Auckland", "America/Los_Angeles", "Europe/Oslo", "UTC"]) {
      process.env.TZ = tz;
      expect(at("2026-12-24T17:00")).toEqual({ ...PLAIN, winter: true, jul: true, porridge: true });
      expect(at("2027-05-17T00:00")).toEqual({ ...PLAIN, may17: true });
      expect(momentOf("2027-06-23T19:00")!.toISOString()).toBe("2027-06-23T17:00:00.000Z");
    }
    if (zone === undefined) delete process.env.TZ;
    else process.env.TZ = zone;
  });

  test("the winter and 17 May are the kit's sky's, every day of a leap year", () => {
    for (let ms = Date.UTC(2028, 0, 1, 12); ms < Date.UTC(2029, 0, 1); ms += 24 * 3_600_000) {
      const now = new Date(ms);
      const sky = skyFor(now);
      const d = dayOf(now);
      expect([d.winter, d.may17]).toEqual([sky.snow, sky.flags]);
    }
  });

  test("a plain day has nothing", () => {
    for (const d of ["2026-10-14T03:00", "2026-10-14T12:00", "2026-10-14T18:15", "2026-10-14T22:00", "2027-05-16T12:00", "2027-06-23T12:00", "2027-08-01T23:00"]) expect(at(d)).toEqual(PLAIN);
  });

  test("a moment is read as Oslo's clock shows it, summer and winter; a day alone is its noon; what cannot be read is nothing", () => {
    expect(momentOf("2026-12-31T23:58")!.toISOString()).toBe("2026-12-31T22:58:00.000Z");
    expect(momentOf("2027-05-17")!.toISOString()).toBe("2027-05-17T10:00:00.000Z");
    expect(momentOf("jul")).toBeNull();
    const now = momentOf("2027-03-28T03:00")!;
    expect(now.toISOString()).toBe("2027-03-28T01:00:00.000Z");
    expect(new Date(wallOf(now)).toISOString()).toBe("2027-03-28T03:00:00.000Z");
    expect(new Date(wallOf(new Date(now.getTime() - 1))).toISOString()).toBe("2027-03-28T01:59:59.999Z");
  });
});
